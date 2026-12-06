// Repack the upstream meshopt/KTX2 sources into a Blender-friendly glTF.
import assert from 'node:assert/strict';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { deflateSync, crc32 } from 'node:zlib';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const input = resolve(process.argv[2]);
const output = resolve(process.argv[3]);
await mkdir(output, { recursive: true });
const libraries = new URL('../../node_modules/three/examples/jsm/libs/basis/', import.meta.url);
const loader = join(output, 'basis-transcoder.cjs');
await copyFile(new URL('basis_transcoder.js', libraries), loader);
const basis = await createRequire(import.meta.url)(loader)({ wasmBinary: await readFile(new URL('basis_transcoder.wasm', libraries)) });
basis.initializeBasis();
await MeshoptDecoder.ready;

const file = await readFile(input);
assert.equal(file.toString('ascii', 0, 4), 'glTF');
const jsonSize = file.readUInt32LE(12);
const gltf = JSON.parse(file.subarray(20, 20 + jsonSize));
const binary = file.subarray(28 + jsonSize);
const buffer = [];
let offset = 0;

function pngChunk(type, payload) {
  const body = Buffer.concat([Buffer.from(type), payload]);
  const byteLength = Buffer.alloc(4), checksum = Buffer.alloc(4);
  byteLength.writeUInt32BE(payload.length);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([byteLength, body, checksum]);
}

function encodeRgba(width, height, bytes) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4);
  header[8] = 8; header[9] = 6;
  const lines = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) bytes.copy(lines, (width * 4 + 1) * y + 1, y * width * 4, (y + 1) * width * 4);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), pngChunk('IHDR', header),
    pngChunk('IDAT', deflateSync(lines, { level: 8 })), pngChunk('IEND', Buffer.alloc(0))]);
}

for (const [index, image] of gltf.images.entries()) {
  assert.equal(image.mimeType, 'image/ktx2');
  const view = gltf.bufferViews[image.bufferView];
  const ktx = new basis.KTX2File(binary.subarray(view.byteOffset, view.byteOffset + view.byteLength));
  try {
    assert.ok(ktx.isValid() && ktx.startTranscoding());
    const width = ktx.getWidth(), height = ktx.getHeight();
    const rgba = 13; // Basis Universal RGBA32
    const data = Buffer.alloc(ktx.getImageTranscodedSizeInBytes(0, 0, 0, rgba));
    assert.ok(ktx.transcodeImage(data, 0, 0, 0, rgba, 0, -1, -1));
    const name = `baobab-${index}.png`;
    await writeFile(join(output, name), encodeRgba(width, height, data));
    image.uri = name;
    delete image.bufferView;
    delete image.mimeType;
  } finally { ktx.close(); ktx.delete(); }
}

for (const view of gltf.bufferViews) {
  const meshopt = view.extensions?.EXT_meshopt_compression;
  let bytes;
  if (meshopt) {
    bytes = Buffer.alloc(meshopt.count * meshopt.byteStride);
    MeshoptDecoder.decodeGltfBuffer(bytes, meshopt.count, meshopt.byteStride,
      binary.subarray(meshopt.byteOffset, meshopt.byteOffset + meshopt.byteLength), meshopt.mode, meshopt.filter);
    delete view.extensions.EXT_meshopt_compression;
  } else {
    bytes = binary.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength);
  }
  view.buffer = 0; view.byteOffset = offset;
  const padding = (4 - bytes.byteLength % 4) % 4;
  buffer.push(bytes, Buffer.alloc(padding));
  offset += bytes.byteLength + padding;
}
for (const texture of gltf.textures) {
  texture.source = texture.extensions.KHR_texture_basisu.source;
  delete texture.extensions.KHR_texture_basisu;
}
const removed = ['EXT_meshopt_compression','KHR_texture_basisu'];
gltf.extensionsUsed = gltf.extensionsUsed.filter(flag => !removed.includes(flag));
gltf.extensionsRequired = gltf.extensionsRequired.filter(flag => !removed.includes(flag));
gltf.buffers = [{ byteLength: offset, uri: 'baobab.bin' }];
await writeFile(join(output, 'baobab.bin'), Buffer.concat(buffer));
await writeFile(join(output, 'baobab.gltf'), JSON.stringify(gltf));
