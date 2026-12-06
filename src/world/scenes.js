import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DodecahedronGeometry,
  DoubleSide, Group, IcosahedronGeometry, Line, LineBasicMaterial, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  OctahedronGeometry, PlaneGeometry, Points, PointsMaterial, SphereGeometry, SRGBColorSpace, TextureLoader,
  TorusGeometry, Vector3,
} from 'three';

const TAU = Math.PI * 2;
const createMaterial = (color, options = {}) => new MeshStandardMaterial({ color, roughness: .7, flatShading: true, ...options });
const surface = (geometry, material, x = 0, y = 0, z = 0) => {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  return mesh;
};
const radians = (position, count) => position * TAU / count;

function trace(points, color, opacity = 1) {
  return new Line(new BufferGeometry().setFromPoints(points), new LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
}

function stars(count, radius, color, size) {
  const vertices = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const spin = (index * 2.399963) % TAU;
    const spread = radius * (.22 + (index * .618 % .75));
    vertices.set([Math.cos(spin) * spread, -.4 + (index * .427 % 1) * 13, Math.sin(spin) * spread], index * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(vertices, 3));
  return new Points(geometry, new PointsMaterial({ color, size, transparent: true, opacity: .73 }));
}

function lamp(color, y) {
  const node = new Group();
  node.add(surface(new SphereGeometry(.15, 12, 8), new MeshBasicMaterial({ color }), 0, y));
  for (const [radius, opacity] of [[.25, .22], [.42, .11]]) {
    node.add(surface(new SphereGeometry(radius, 12, 8), new MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }), 0, y));
  }
  return node;
}

function terrain(radius, seed) {
  const rings = 10;
  const segments = 42;
  const vertices = [];
  const colors = [];
  const indices = [];
  const low = new Color('#442223');
  const high = new Color('#d67e4e');
  for (let ring = 0; ring <= rings; ring += 1) {
    const ratio = ring / rings;
    for (let sector = 0; sector < segments; sector += 1) {
      const angle = radians(sector, segments);
      const edge = 1 + .11 * Math.sin(angle * 5 + seed) + .1 * Math.cos(angle * 3 - seed);
      const height = (1 - ratio) ** .68 * (.2 + .75 * (Math.sin(ratio * 11 + angle * 3 + seed) * .5 + .5));
      vertices.push(Math.cos(angle) * radius * ratio * edge, height, Math.sin(angle) * radius * ratio * edge);
      colors.push(...low.clone().lerp(high, Math.min(1, height ** 1.4)).toArray());
      if (!ring) continue;
      const next = (sector + 1) % segments;
      const a = (ring - 1) * segments + sector, b = ring * segments + sector;
      const c = ring * segments + next, d = (ring - 1) * segments + next;
      indices.push(a, d, b, d, c, b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(vertices), 3));
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const top = createMaterial(0xffffff, { vertexColors: true, side: DoubleSide });
  const piece = new Group();
  piece.add(surface(geometry, top));
  piece.add(surface(new ConeGeometry(radius * .98, radius * .62, 16, 1, false), createMaterial('#382124'), 0, -radius * .31));
  piece.children[1].rotation.z = Math.PI;
  for (let ring = 1; ring <= 4; ring += 1) {
    const points = Array.from({ length: 49 }, (_, sector) => {
      const angle = radians(sector, 48);
      const size = radius * (ring * .19 + .025 * Math.sin(angle * 5 + seed));
      return new Vector3(Math.cos(angle) * size, .98 + .03 * Math.cos(angle * 4 + seed), Math.sin(angle) * size);
    });
    piece.add(trace(points, '#f7a16d', .28));
  }
  return piece;
}

function orbitStations(world, objectBuilder) {
  const stations = [];
  const positions = [[-3.1, 0, 3], [.15, .95, -.05], [3.7, .05, 2.75], [2, .4, -4.25]];
  for (const [index, coords] of positions.entries()) {
    const object = objectBuilder(index);
    object.position.set(...coords);
    object.userData.station = index;
    stations.push(object);
    world.add(object);
  }
  return stations;
}

export function traverses(world) {
  world.add(stars(900, 26, '#d58f6e', .042));
  const stations = orbitStations(world, (index) => {
    const size = [2.4, 3.1, 2.35, 2.15][index];
    const node = terrain(size, index * 1.7 + .4);
    const monument = new Group();
    const stone = createMaterial(['#e3a46b', '#a65e49', '#d2ad71', '#cbb4ab'][index]);
    const geometry = [new DodecahedronGeometry(.55, 0), new BoxGeometry(.82, 2.38, .52), new OctahedronGeometry(.75), new CylinderGeometry(.29, .45, 1.15, 6)][index];
    monument.add(surface(geometry, stone, 0, index === 1 ? 2 : 1.5));
    monument.add(lamp(index === 3 ? '#f6e1d0' : '#ffc392', index === 1 ? 3.4 : 2.6));
    node.add(monument);
    return node;
  });
  const end = new Vector3();
  for (let index = 0; index < stations.length - 1; index += 1) {
    const origin = stations[index].position;
    const destination = stations[index + 1].position;
    const points = Array.from({ length: 35 }, (_, sample) => end.clone().lerpVectors(origin, destination, sample / 34)
      .add(new Vector3(0, 1.6 + Math.sin(sample / 34 * Math.PI) * .85, -.6)));
    world.add(trace(points, '#ffb17c', .45));
  }
  return stations;
}

function circuit(index) {
  const group = new Group();
  const palette = ['#89ffe3', '#6eeefa', '#b6f0aa', '#d8ffed'];
  const color = palette[index];
  const base = surface(new CylinderGeometry(1.33, 1.48, .23, 6), createMaterial('#153d44', { metalness: .58, roughness: .38 }), 0, .02);
  group.add(base);
  const object = surface(new IcosahedronGeometry(index === 1 ? 1.03 : .76, index === 1 ? 1 : 0),
    createMaterial(color, { wireframe: true, emissive: color, emissiveIntensity: .34 }), 0, 1.16);
  group.add(object);
  const ring = surface(new TorusGeometry(1.52, .018, 6, 62), new MeshBasicMaterial({ color }), 0, .2);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  const nodes = 5 + index;
  for (let step = 0; step < nodes; step += 1) {
    const angle = radians(step, nodes);
    const corner = new Vector3(Math.cos(angle) * .61, 1.19 + Math.sin(step * 2.3) * .4, Math.sin(angle) * .61);
    const outer = new Vector3(Math.cos(angle) * 1.48, .4, Math.sin(angle) * 1.48);
    group.add(trace([new Vector3(0, 1.13, 0), corner, outer], color, .53));
    group.add(surface(new SphereGeometry(.075, 12, 8), new MeshBasicMaterial({ color }), outer.x, outer.y, outer.z));
  }
  return group;
}

export function interferences(world) {
  world.add(stars(650, 26, '#8ee2cb', .035));
  const side = 18, lines = 34, part = side * 2 / lines;
  for (let column = 0; column <= lines; column += 1) {
    const x = -side + part * column;
    world.add(trace([new Vector3(x, -.34, -side), new Vector3(x, -.34, side)], '#4d947c', column % 4 === 0 ? .25 : .1));
    world.add(trace([new Vector3(-side, -.34, x), new Vector3(side, -.34, x)], '#4d947c', column % 4 === 0 ? .25 : .1));
  }
  const stations = orbitStations(world, circuit);
  for (const station of stations.slice(1)) {
    const { x, z } = station.position;
    world.add(trace([new Vector3(-3.1, .1, 3), new Vector3(x, .1, 3), new Vector3(x, .1, z)], '#a6ffde', .4));
  }
  return stations;
}

export function correspondances(world, invalidated) {
  const images = [
    '/assets/images/projects/faso-pratique-home.webp',
    '/assets/images/projects/civilisation-assets.webp',
    '/assets/images/projects/le-tiekson-carte.webp',
    '/assets/images/projects/axiane-cabinets-dashboard.webp',
  ];
  const textureLoader = new TextureLoader();
  const stations = orbitStations(world, (index) => {
    const node = new Group();
    const paper = createMaterial(['#e1c48f', '#ede1c5', '#e3b58f', '#f7e6be'][index]);
    const frame = surface(new BoxGeometry(2.78, 2, .05), paper, 0, 1.07);
    node.add(frame);
    const graphic = new MeshBasicMaterial({ color: '#b89270' });
    node.add(surface(new PlaneGeometry(2.54, 1.74), graphic, 0, 1.07, .034));
    const texture = textureLoader.load(images[index], () => invalidated());
    texture.colorSpace = SRGBColorSpace;
    graphic.color.set('#ffffff');
    graphic.map = texture;
    node.rotation.y = (.6 - index * .24);
    return node;
  });
  for (let line = 0; line < 16; line += 1) {
    const steps = Array.from({ length: 38 }, (_, column) => new Vector3(-6 + column * .39, -.22, -9 + line * .88 + Math.sin(column / 7 + line / 4) * .65));
    world.add(trace(steps, '#c5906c', line % 4 === 0 ? .52 : .25));
  }
  return stations;
}
