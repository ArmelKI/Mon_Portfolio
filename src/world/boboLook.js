import { Box3, InstancedMesh, Object3D, PMREMGenerator, RepeatWrapping, SRGBColorSpace, TextureLoader, Vector2, Vector3 } from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { boboBaobabs } from './campusData';

const path = '/assets/world/bobo/';
const materials = {
  clay: ['clay', '#ffe4ba', .53],
  clay_warm: ['clay', '#ffcc95', .65],
  clay_shadow: ['clay', '#d2a183', .52],
  clay_tower: ['clay', '#f7cb9e', .72],
  terracotta: ['clay', '#c69372', .62],
  plaster: ['clay', '#fff1d2', .43],
  rock: ['rock', '#958081', .83],
  rock_mid: ['rock', '#bb957e', .81],
  rock_edge: ['rock', '#d1ab99', .77],
  sand: ['sand', '#ffedcf', .48],
  sand_lit: ['sand', '#fad4a1', .43],
  wood: ['wood', '#c19c80', .67],
  wood_lit: ['wood', '#edd2ae', .62],
};

const foliage = [
  { source: 'acacia.glb', instances: [[-7.35,-3.04,4.85,.53],[7.12,-4.2,5.07,-1.2],[-4.75,-6.76,3.06,.25]] },
  { source: 'baobab.glb', instances: boboBaobabs.map(({ x, z, height, rotation }) => [x, z, height, rotation]) },
  { source: 'shrub.glb', instances: [[-5.8,4.15,.88,0],[5.3,6.1,.68,2],[-7.4,1.14,1.09,.9],[6.68,-2.14,.86,1.6],[6.59,4.89,.61,1.2],[-3.4,6.85,.71,.73],[-6.3,-4.32,.93,.8],[5.28,-5.69,.75,.91],[1.87,8.64,.74,2.72],[7.53,1.24,.89,.53]] },
];
const grassPatches = [
  [-7.55,3.32,.37],[-7.19,3.75,.26],[-6.85,4.09,.22],[-7.75,.59,.32],[-7.91,-.15,.42],
  [-7.4,-5.24,.32],[-6.72,-5.5,.39],[-5.58,-6.18,.23],[-5.14,-7.12,.27],[-4.57,-7.34,.40],
  [-4.26,6.51,.27],[-3.63,6.4,.22],[-5.6,5.9,.38],[-5.92,5.17,.23],[-5.45,3.87,.28],
  [-3.02,7.36,.34],[-2.35,8.27,.28],[.37,8.73,.32],[.78,8.65,.24],
  [2.77,7.78,.24],[3.25,8.03,.30],[4.12,8.12,.29],[5.53,7.38,.29],[5.69,6.96,.21],
  [6.9,5.76,.36],[7.44,4.66,.35],[7.88,3.8,.29],[7.75,2.06,.31],[7.45,1.3,.32],
  [7.75,-1.48,.36],[6.68,-5.57,.30],[5.93,-6.86,.27],[4.18,-7.21,.26],[-1.71,-8.12,.35],
];

function scatterGrass(scene, root, smallScreen) {
  const meshes = [];
  root.traverse(object => { if (object.isMesh) meshes.push(object); });
  const patches = smallScreen ? grassPatches.filter((_, index) => index % 2 === 0) : grassPatches;
  for (const [variant, source] of meshes.entries()) {
    const placements = patches.filter((_, index) => index % meshes.length === variant);
    if (!placements.length) continue;
    source.geometry.computeBoundingBox();
    const { min, max } = source.geometry.boundingBox;
    const tuft = new InstancedMesh(source.geometry, source.material, placements.length);
    const plant = new Object3D();
    placements.forEach(([x, z, height], index) => {
      const scale = height / (max.y - min.y);
      plant.position.set(x, .011 - min.y * scale, z);
      plant.rotation.y = index * 2.399 + variant;
      plant.scale.setScalar(scale);
      plant.updateMatrix();
      tuft.setMatrixAt(index, plant.matrix);
    });
    tuft.receiveShadow = !smallScreen;
    scene.add(tuft);
  }
}

export async function finishBobo(scene, island, sky, loader, renderer, signal, constrained) {
  const textures = new TextureLoader();
  const maxAnisotropy = Math.min(6, renderer.capabilities.getMaxAnisotropy());
  const jobs = Object.fromEntries(['clay','rock','sand','wood'].map(name => [name,
    Promise.all(['color','normal','arm'].map(async channel => {
      const t = await textures.loadAsync(path + name + '-' + channel + '.webp');
      if (channel === 'color') t.colorSpace = SRGBColorSpace;
      t.wrapS = t.wrapT = RepeatWrapping;
      t.anisotropy = maxAnisotropy;
      return t;
    })),
  ]));
  const texturesReady = Promise.all(Object.entries(jobs).map(async ([name, promise]) => [name, await promise]));
  const vegetationReady = Promise.allSettled(foliage.map(async plant => [plant, (await loader.loadAsync(path + plant.source)).scene]));
  const grassReady = loader.loadAsync(path + 'herbes.glb').then(gltf => gltf.scene);
  const environmentReady = constrained ? Promise.resolve(null) : new HDRLoader().loadAsync(path + 'safari-sunset.hdr');
  const panoramaReady = textures.loadAsync('/assets/images/universe/bobo/horizon.webp');
  const settled = await Promise.allSettled([texturesReady, vegetationReady, environmentReady, panoramaReady, grassReady]);
  const [tileSets, vegetation, hdr, panorama, grass] = settled.map(result => result.status === 'fulfilled' ? result.value : null);
  const plantSets = vegetation.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
  if (signal.aborted) {
    tileSets?.forEach(([, maps]) => maps.forEach(map => map.dispose()));
    hdr?.dispose();
    panorama?.dispose();
    for (const [, root] of plantSets) releasePlant(root);
    if (grass) releasePlant(grass);
    return false;
  }
  if (tileSets) {
    const tiles = new Map(tileSets);
    island.traverse(mesh => {
      if (!mesh.isMesh || !materials[mesh.material.name]) return;
      const [type, tint, bump] = materials[mesh.material.name];
      const [map, normalMap, arm] = tiles.get(type);
      Object.assign(mesh.material, { map, normalMap, roughnessMap: arm, aoMap: arm, aoMapIntensity: .82, roughness: .97 });
      mesh.material.color.set(tint);
      mesh.material.normalScale = new Vector2(bump,bump);
      mesh.material.needsUpdate = true;
    });
  }
  for (const [{ instances, source }, root] of plantSets) {
    root.updateMatrixWorld(true);
    if (source === 'acacia.glb') {
      root.traverse(child => { if (child.isMesh) child.material.color.multiplyScalar(.63); });
    }
    const bounds = new Box3().setFromObject(root);
    const size = bounds.getSize(new Vector3());
    for (const [x,z,height,angle] of instances) {
      const clone = root.clone(true);
      const scale = height / size.y;
      clone.scale.setScalar(scale);
      clone.rotation.y = angle;
      clone.position.set(x, -bounds.min.y * scale, z);
      clone.traverse(child => { if (child.isMesh) { child.castShadow = true; child.receiveShadow = true; } });
      scene.add(clone);
    }
  }
  if (grass) scatterGrass(scene, grass, constrained);
  if (hdr) {
    const pmrem = new PMREMGenerator(renderer);
    const lighting = pmrem.fromEquirectangular(hdr);
    scene.environment = lighting.texture;
    scene.environmentIntensity = .44;
    scene.environmentRotation.y = -.72;
    hdr.dispose();
    pmrem.dispose();
    signal.addEventListener('abort', () => lighting.dispose(), { once:true });
  }
  if (panorama) {
    panorama.colorSpace = SRGBColorSpace;
    sky.material.uniforms.panorama.value = panorama;
    sky.material.uniforms.hasPanorama.value = true;
    signal.addEventListener('abort', () => panorama.dispose(), { once:true });
  }
  renderer.shadowMap.needsUpdate = true;
  return Boolean(tileSets && plantSets.length === foliage.length && grass && (constrained || hdr) && panorama);
}

function releasePlant(root) {
  root.traverse(object => {
    object.geometry?.dispose();
    object.material?.map?.dispose();
    object.material?.normalMap?.dispose();
    object.material?.roughnessMap?.dispose();
    object.material?.dispose();
  });
}
