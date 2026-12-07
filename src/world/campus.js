import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DirectionalLight,
  FogExp2, GridHelper, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight, Points,
  PointsMaterial, Raycaster, RingGeometry, Scene, SphereGeometry, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gsap } from 'gsap';
import { workstationTexture } from './labScreens';
import { cliffMist, fallingWater, halo, skyDome } from './atmosphere';
import { boboBaobabs, boboMarkers, districtSites, podiums, workstations } from './campusData';
import { createBoboVisit, marketColliders, marketSpawn } from './boboVisit';

const store = new URL('/assets/world/', location.origin);
const manifest = { world: districtSites.map(item => item.id), bobo: ['bobo/dioulassoba'], lab: ['lab'], showroom: ['showroom'], contact: ['contact'] };
const movementCodes = new Map([
  ['KeyW', 'forward'], ['KeyZ', 'forward'], ['ArrowUp', 'forward'],
  ['KeyS', 'back'], ['ArrowDown', 'back'],
  ['KeyA', 'left'], ['KeyQ', 'left'], ['ArrowLeft', 'left'],
  ['KeyD', 'right'], ['ArrowRight', 'right'],
]);
const palette = {
  evening: { bg: '#121b3c', fog: '#1e2a53', key: '#ffd0a0', fill: '#a5baff', energy: 3.5, ambient: 1.55 },
  day: { bg: '#779ed0', fog: '#93afcd', key: '#fff0d3', fill: '#c4e3ff', energy: 3.25, ambient: 2.05 },
};
const boboEvening = { bg: '#292239', fog: '#78617c', key: '#ffc292', fill: '#b8bcff', energy: 3.65, ambient: .94 };
const mobile = () => matchMedia('(max-width: 700px)').matches;

function beam(from, to, width, material) {
  const offset = new Vector3().subVectors(to, from);
  const object = new Mesh(new BoxGeometry(width, offset.length(), width), material);
  object.position.copy(from).lerp(to, .5);
  object.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), offset.normalize());
  return object;
}

function atmosphere(scene) {
  const random = Array.from({ length: 540 }, (_, i) => Math.sin(i * 156.73 + 438.31) * 42378.54);
  const values = random.map((n, i) => ((n - Math.floor(n)) - .5) * (i % 3 === 1 ? 72 : 195));
  const points = new Points(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(values), 3)),
    new PointsMaterial({ color: '#b6c8ff', size: .095, transparent: true, opacity: .8, depthWrite: false }));
  points.position.y = 22;
  scene.add(points);
  return points;
}

function colorBeacon(color) {
  const group = new Group();
  const luminous = new MeshBasicMaterial({ color, transparent: true, opacity: .85 });
  const ring = new Mesh(new RingGeometry(.43, .52, 40), luminous);
  ring.rotation.x = -Math.PI / 2;
  const gem = new Mesh(new SphereGeometry(.15, 12, 9), luminous);
  gem.position.y = .32;
  const aura = halo(color, 1.6, .48);
  aura.position.y = .31;
  group.add(ring, gem, aura);
  return group;
}

function solid(colliders, x, z, width, depth, height, bottom = 0) {
  colliders.push({ type: 'box', x, y: bottom + height / 2, z, width, depth, height });
}

function deck(scene, colliders, x, z) {
  const distance = Math.hypot(x, z);
  const ax = x / distance, az = z / distance;
  const from = new Vector3(ax * 3.15, -.17, az * 3.15);
  const to = new Vector3(x - ax * 7.6, -.17, z - az * 7.6);
  const length = from.distanceTo(to);
  const angle = -Math.atan2(z, x);
  const platform = new Mesh(new BoxGeometry(length, .34, 2.64), new MeshStandardMaterial({ color: '#4d4268', roughness: .8 }));
  platform.rotation.y = angle;
  platform.position.copy(from).lerp(to, .5);
  scene.add(platform);
  colliders.push({ type: 'box', x: platform.position.x, y: -.17, z: platform.position.z, width: length, height: .34, depth: 2.64, angle });
  const amber = new MeshBasicMaterial({ color: '#f9ba80' });
  for (const sign of [-1, 1]) {
    const side = new Vector3(-az * sign * 1.17, .24, ax * sign * 1.17);
    scene.add(beam(from.clone().add(side), to.clone().add(side), .078, amber));
    for (let d = 1; d < length - 1; d += 2.9) {
      const spark = halo('#f6a66f', 1.25, .48);
      spark.position.copy(from.clone().lerp(to, d / length).add(side));
      scene.add(spark);
    }
    for (let d = 2; d < length - 1; d += 2.3) {
      const base = from.clone().lerp(to, d / length).add(side);
      scene.add(beam(base, base.clone().add(new Vector3(0, .45, 0)), .09, amber));
    }
  }
}

function hub(scene, colliders) {
  const stone = new MeshStandardMaterial({ color: '#554775', roughness: .54, metalness: .31 });
  const pedestal = new Mesh(new CylinderGeometry(4.3, 3.6, 1.1, 12), stone);
  pedestal.position.y = -.55;
  scene.add(pedestal);
  colliders.push({ type: 'cylinder', x: 0, y: -.55, z: 0, width: 8.6, height: 1.1 });
  const globe = new Mesh(new SphereGeometry(1.48, 24, 16), new MeshBasicMaterial({ color: '#c38dff', wireframe: true, transparent: true, opacity: .57 }));
  globe.position.y = 2.9;
  scene.add(globe);
  const aura = halo('#ad65ff', 5.8, .56);
  aura.position.copy(globe.position);
  scene.add(aura);
  const plinth = new Mesh(new CylinderGeometry(1.34, 1.56, .48, 16), stone);
  plinth.position.y = .24;
  scene.add(plinth);
  colliders.push({ type: 'cylinder', x: 0, y: .24, z: 0, width: 3.04, height: .48 });
  return globe;
}

export async function createCampus(holder, area, options) {
  const { signal, onSelect, onReady, reducedMotion, projectImages = {} } = options;
  const isBobo = area === 'bobo';
  const walkIn = isBobo && options.visit;
  const exterior = area === 'world' || isBobo;
  const firstView = walkIn
    ? { point: new Vector3(2.4, 4.65, 12.15), at: new Vector3(.1, 1.65, 2.7) }
    : isBobo
    ? { point: new Vector3(11.9, 8.15, 21.3), at: new Vector3(-1.55, .50, -1.25) }
    : area === 'world'
    ? { point: new Vector3(-5.3, 35, 57), at: new Vector3(-5.3, -.04, 0) }
    : { point: new Vector3(-4.3, 5.6, 15.6), at: new Vector3(-1.6, 1.28, -.8) };
  const draco = new DRACOLoader().setDecoderPath('/assets/world/draco/').setWorkerLimit(mobile() ? 1 : 2);
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const names = walkIn ? [...manifest[area], 'bobo/marche'] : manifest[area];
  const assets = names.map(async name => [name, (await loader.loadAsync(new URL(name + '.glb', store).href)).scene]);
  let files;
  try {
    files = await Promise.all(assets);
  } finally {
    draco.dispose();
  }
  if (signal.aborted) {
    for (const [, object] of files) disposeTree(object);
    return null;
  }

  const renderer = new WebGLRenderer({ antialias: !mobile(), alpha: false, powerPreference: 'high-performance' });
  const gl = renderer.getContext();
  const rendererInfo = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName = rendererInfo ? gl.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL) : '';
  const software = /swiftshader|llvmpipe|software renderer/i.test(rendererName);
  const constrained = mobile() || software;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.23;
  renderer.shadowMap.enabled = !constrained;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new Scene();
  let boboNeedsRender = true;
  const camera = new PerspectiveCamera(38, 1, .12, 230);
  camera.position.copy(firstView.point);
  const sun = new DirectionalLight('#ffd0a0', 3.5);
  sun.position.set(-15, 20, 18);
  sun.castShadow = !constrained;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -34;
  sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 29;
  sun.shadow.camera.bottom = -29;
  sun.shadow.normalBias = .035;
  const hemisphere = new HemisphereLight('#9cb7ff', '#635956', 1.55);
  const bounce = new AmbientLight('#b7c8f5', .55);
  scene.add(sun, hemisphere, bounce);
  const fog = new FogExp2('#1e2a53', exterior ? .0073 : .014);
  scene.fog = fog;
  scene.background = new Color('#121b3c');
  const stars = area === 'world' ? atmosphere(scene) : null;
  const sky = exterior ? skyDome(isBobo) : null;
  if (sky) scene.add(sky);
  const falls = [];
  let animatingMonitor;
  let screenTick = -1;

  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', options.canvasLabel);
  holder.replaceChildren(canvas);
  const orbit = new OrbitControls(camera, canvas);
  if (isBobo && reducedMotion) orbit.addEventListener('change', () => { boboNeedsRender = true; });
  orbit.target.copy(firstView.at);
  orbit.maxPolarAngle = Math.PI * .505;
  orbit.minPolarAngle = .23;
  orbit.minDistance = area === 'world' ? 8 : 3.8;
  orbit.maxDistance = area === 'world' ? 104 : 29;
  orbit.enableDamping = !reducedMotion;
  orbit.dampingFactor = .09;
  orbit.update();

  const colliders = [];
  const spawn = walkIn ? marketSpawn : [0, .85, area === 'world' ? 2.9 : isBobo ? 5.85 : 6.7];
  let walk = null;
  let playerAt = { x: spawn[0], y: spawn[1], z: spawn[2] };
  const models = new Map(files);
  const points = new Map();
  const picks = [];
  const beacons = [];
  let visit = null;
  let globe;
  if (area === 'world') {
    globe = hub(scene, colliders);
    const colors = ['#ffc872', '#a2c3ff', '#d2a4ff', '#dcabff'];
    for (const [index, site] of districtSites.entries()) {
      const [x, z] = site.at;
      const model = models.get(site.id);
      model.position.set(x, 0, z);
      model.traverse(object => { if (object.isMesh) { object.castShadow = true; object.receiveShadow = true; } });
      scene.add(model);
      for (const [ox, oz] of [[-2.8, 8.45], [5.2, 7.6]]) {
        const waterfall = fallingWater();
        waterfall.position.set(x + ox, -2.35, z + oz);
        scene.add(waterfall);
        falls.push(waterfall);
        const mist = halo('#a6afff', 5.6, .34);
        mist.position.set(x + ox, -4.4, z + oz + .28);
        scene.add(mist);
      }
      colliders.push({ type: 'cylinder', x, y: -.23, z, width: 18.5, height: .46 });
      site.solids.forEach(([ox, oz, w, d, h]) => solid(colliders, x + ox, z + oz, w, d, h));
      deck(scene, colliders, x, z);
      const beacon = colorBeacon(colors[index]);
      beacon.position.set(x + site.goal[0], .08, z - site.goal[1]);
      beacon.userData.pick = site.id;
      scene.add(beacon);
      points.set(site.id, beacon.position);
      beacons.push(beacon);
      picks.push(beacon);
    }
  } else if (isBobo) {
    const island = models.get('bobo/dioulassoba');
    island.traverse(mesh => { if (mesh.isMesh) { mesh.castShadow = true; mesh.receiveShadow = true; } });
    scene.add(island);
    colliders.push({ type: 'cylinder', x: 0, y: -.23, z: 0, width: 18.5, height: .46 });
    [[0,-2.5,10.45,5.25,3],[-3.97,4.88,2.63,1.46,1.56],[3.54,3.96,2.21,1.65,1.54],
      [5.45,4.68,1.98,1.48,1.55],[5.85,1.69,1.75,1.38,1.55],[-6.21,2.42,1.48,1.38,1.56],
      [-6.8,-2.15,2.3,1.8,1.95],[6.75,-2.83,2.18,2.35,2.31]].forEach(args => solid(colliders, ...args));
    for (const { x, z, trunk } of boboBaobabs) {
      colliders.push({ type: 'cylinder', x, y: 1.15, z, width: trunk, height: 2.3 });
    }
    if (walkIn) {
      const market = models.get('bobo/marche');
      visit = createBoboVisit(market, reducedMotion, options.onVisitChange, onSelect, options.onGuide);
      scene.add(market);
      colliders.push(...marketColliders);
    }
    for (const { id, x, z, tint } of walkIn ? [] : boboMarkers) {
      const beacon = colorBeacon(tint);
      beacon.position.set(x, .06, z);
      beacon.userData.pick = id;
      points.set(id, beacon.position);
      picks.push(beacon);
      beacons.push(beacon);
      scene.add(beacon);
    }
    sun.position.set(12, 11, 8);
    sun.shadow.camera.left = -14;
    sun.shadow.camera.right = 14;
    sun.shadow.camera.top = 13;
    sun.shadow.camera.bottom = -13;
    sun.shadow.normalBias = .018;
    sun.shadow.mapSize.set(1536,1536);
    renderer.toneMappingExposure = 1.11;
    bounce.intensity = .32;
    switchLighting(false);
    const fall = fallingWater({ width: 1.06, drop: 6.7, tint: '#c4e0e7', rockLip: 1.92, density: .55 });
    fall.position.set(4.65, -3.36, 9.77);
    fall.rotation.y = .45;
    const stream = fallingWater({ width: .87, drop: 1.27, tint: '#acc7c2', rockLip: 0, density: .53 });
    stream.position.set(4.38, .025, 9.17);
    stream.rotation.set(Math.PI / 2, 0, -.45);
    scene.add(fall, stream);
    const vapor = halo('#c2b9d1', 4.7, .28);
    vapor.position.set(5.4, -6.25, 11.35);
    scene.add(vapor);
    const mist = cliffMist();
    mist.position.set(0, -6.9, 0);
    scene.add(mist);
    falls.push(fall, stream, mist);
    const lamps = [[-4.51,2.04],[4.66,2.46],[1.84,7.2]];
    for (const [x,z] of lamps) {
      const light = new PointLight('#ffc07f', 18, 8, 2);
      light.position.set(x, 1.62, z);
      if (!constrained) scene.add(light);
      const glow = halo('#ffb575', 1.3, .50);
      glow.position.copy(light.position);
      scene.add(glow);
    }
    const sculptingLoader = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('/assets/world/draco/').setWorkerLimit(1));
    holder.dataset.art = 'loading';
    import('./boboLook').then(({ finishBobo }) => finishBobo(scene, island, sky, sculptingLoader, renderer, signal, constrained))
      .then(finished => {
        if (signal.aborted) return;
        boboNeedsRender = true;
        holder.dataset.art = finished ? 'ready' : 'partial';
      })
      .catch(() => { if (!signal.aborted) holder.dataset.art = 'partial'; })
      .finally(() => sculptingLoader.dracoLoader.dispose());
  } else {
    const room = models.get(area);
    room.traverse(object => { if (object.isMesh) { object.castShadow = true; object.receiveShadow = true; } });
    scene.add(room);
    for (const [x, y, z, color] of [[-5,4,0,'#ffb672'],[4,3.8,0,area === 'lab' ? '#58cfff' : '#b56fff'],[1,2.4,-5,'#ffaf7a']]) {
      const light = new PointLight(color, 36, 16, 1.65);
      light.position.set(x,y,z);
      scene.add(light);
      if (z !== 0) {
        const lightGlow = halo(color, 3.55, .19);
        lightGlow.position.copy(light.position);
        scene.add(lightGlow);
      }
    }
    solid(colliders, 0, 0, 23.8, 20, .5, -.5);
    for (const sign of [-1, 1]) {
      solid(colliders, sign * 11.6, 0, .65, 19, 7);
      solid(colliders, 0, sign * 9.6, 23, .6, 6.9);
    }
    const grid = new GridHelper(22, 22, area === 'lab' ? '#3d6c7f' : '#655578', '#373249');
    grid.position.y = .012;
    scene.add(grid);
    if (area === 'lab') {
      for (const [x, z] of [[-4, -1.2], [4, -1.2], [0, 4.3]]) solid(colliders, x, z, 5.12, 2.3, 1.14);
      for (const station of workstations) {
        if (station.id !== 'prototype') {
          const report = workstationTexture(station.id);
          const monitor = new Mesh(new PlaneGeometry(1.98, 1.10), new MeshBasicMaterial({ color: report.color, map: report.texture, toneMapped: false }));
          monitor.position.set(station.x, 2.26, -1.636);
          monitor.userData.pick = station.id;
          scene.add(monitor);
          picks.push(monitor);
          if (station.id === 'agents') animatingMonitor = report;
        }
        const beacon = colorBeacon('#81d7ff');
        beacon.position.set(station.x, .06, station.id === 'prototype' ? 6.1 : .55);
        beacon.userData.pick = station.id;
        points.set(station.id, beacon.position);
        picks.push(beacon);
        beacons.push(beacon);
        scene.add(beacon);
      }
    } else if (area === 'showroom') {
      const textureLoader = new TextureLoader();
      podiums.forEach((slug, index) => {
        const x = (index - 2) * 4.25;
        solid(colliders, x, -2.5, 3.66, 2.18, 3.8);
        const view = new Mesh(new PlaneGeometry(3.07, 1.88), new MeshBasicMaterial({ color: '#c6b6ff' }));
        view.position.set(x, 2.38, -2.91);
        view.userData.pick = slug;
        picks.push(view);
        scene.add(view);
        const source = projectImages[slug];
        if (source) textureLoader.load(source, (texture) => {
          if (signal.aborted) { texture.dispose(); return; }
          texture.colorSpace = SRGBColorSpace;
          view.material.color.set('#fff');
          view.material.map = texture;
          const aspect = texture.image.width / texture.image.height;
          view.geometry.dispose();
          view.geometry = new PlaneGeometry(Math.min(3.07, 1.88 * aspect), Math.min(1.88, 3.07 / aspect));
          view.material.needsUpdate = true;
        });
        points.set(slug, new Vector3(x, 0, -.99));
      });
      solid(colliders, 0, 4.5, 5.8, 1.45, .5);
    } else {
      solid(colliders, 1.3, .25, 5.6, 1.54, 1.06);
      const beacon = colorBeacon('#ffc28e');
      beacon.position.set(1.3, .055, 2.45);
      beacon.userData.pick = 'email';
      points.set('email', beacon.position);
      picks.push(beacon);
      beacons.push(beacon);
      scene.add(beacon);
    }
  }

  let motion = 'orbit';
  let yaw = Math.PI;
  let pitch = isBobo ? -.04 : -.17;
  let vertical = 0;
  let visible = true;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  const arrivalDuration = 1.65;
  let arrival = walkIn && !reducedMotion ? 0 : arrivalDuration;
  let pressedAt = null;
  let targetId = null;
  let focusTween = null;
  const keys = new Map();
  let touch = null;
  const ray = new Raycaster();
  const heading = new Vector3();
  const look = new Vector3();
  const cameraGoal = new Vector3();
  const watch = new IntersectionObserver(([event]) => { visible = event.isIntersecting; });
  watch.observe(holder);
  function resize() {
    const width = Math.max(1, holder.clientWidth), height = Math.max(1, holder.clientHeight);
    renderer.setPixelRatio(software ? .65 : Math.min(window.devicePixelRatio || 1, mobile() ? 1.15 : 1.55));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = walkIn ? 53 : area === 'world' && width < height ? 52 : 39;
    camera.updateProjectionMatrix();
    boboNeedsRender = true;
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(holder);
  resize();

  function go(x, z) {
    walk?.teleport(x, z);
    playerAt = { x, y: .85, z };
    vertical = 0;
  }

  function focus(id) {
    targetId = id;
    const point = points.get(id);
    focusTween?.kill();
    const aim = point ? new Vector3(point.x, area === 'world' ? 1.6 : 1.7, point.z - (area === 'world' ? 4.3 : 1.1)) : firstView.at;
    if (motion === 'walk') {
      if (point) go(point.x, point.z + 1.25);
      return;
    }
    const shot = point ? new Vector3(point.x + (area === 'world' ? 9 : 3.3), area === 'world' ? 10.1 : 4.3, point.z + (area === 'world' ? 12 : 7.5)) : firstView.point;
    focusTween = gsap.timeline({ defaults: { duration: reducedMotion ? 0 : .92, ease: 'power2.inOut' } });
    focusTween.to(orbit.target, { x: aim.x, y: aim.y, z: aim.z }, 0).to(camera.position, { x: shot.x, y: shot.y, z: shot.z }, 0);
  }

  async function setMode(next) {
    if (motion === next) return true;
    if (next === 'walk' && !walk) {
      const { makeWalkPhysics } = await import('./walkPhysics');
      if (signal.aborted) return false;
      const physics = await makeWalkPhysics(colliders, spawn);
      if (signal.aborted) {
        physics.dispose();
        return false;
      }
      walk = physics;
    }
    motion = next;
    orbit.enabled = motion === 'orbit';
    canvas.dataset.motion = next;
    if (!walkIn) canvas.focus({ preventScroll: true });
    if (next === 'walk' && targetId) focus(targetId);
    if (next === 'orbit') focus(targetId);
    return true;
  }
  function direction(key, down) {
    touch = down ? key : touch === key ? null : touch;
    if (down) { arrival = arrivalDuration; boboNeedsRender = true; }
  }

  function closest() {
    if (visit) { boboNeedsRender = true; return visit.interact(playerAt); }
    const position = playerAt;
    let match = null;
    let distance = 3.4;
    for (const [id, point] of points) {
      const candidate = Math.hypot(point.x - position.x, point.z - position.z);
      if (candidate < distance) { match = id; distance = candidate; }
    }
    if (match) onSelect(match);
  }

  function keydown(event) {
    if (motion !== 'walk') return;
    if (event.code === 'KeyE' || event.code === 'Enter') { event.preventDefault(); if (!event.repeat) closest(); }
    const input = movementCodes.get(event.code);
    if (input) { event.preventDefault(); keys.set(event.code, input); arrival = arrivalDuration; boboNeedsRender = true; }
  }
  function keyup(event) { keys.delete(event.code); }
  const useSignal = { signal };
  canvas.addEventListener('keydown', keydown, useSignal);
  window.addEventListener('keyup', keyup, useSignal);
  canvas.addEventListener('blur', () => keys.clear(), useSignal);
  canvas.addEventListener('pointerdown', event => {
    pressedAt = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, dragged: false };
    if (motion === 'walk') canvas.setPointerCapture(event.pointerId);
  }, useSignal);
  canvas.addEventListener('pointermove', event => {
    if (motion !== 'walk' || !pressedAt) return;
    arrival = arrivalDuration;
    boboNeedsRender = true;
    yaw -= (event.clientX - pressedAt.lastX) * .007;
    pitch = Math.max(-.55, Math.min(.60, pitch + (event.clientY - pressedAt.lastY) * .006));
    pressedAt.lastX = event.clientX;
    pressedAt.lastY = event.clientY;
    if (Math.hypot(event.clientX - pressedAt.x, event.clientY - pressedAt.y) > 5) pressedAt.dragged = true;
  }, useSignal);
  canvas.addEventListener('pointercancel', () => { pressedAt = null; }, useSignal);
  canvas.addEventListener('pointerup', event => {
    const start = pressedAt;
    pressedAt = null;
    if (!start || start.dragged || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5 || event.button > 0) return;
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(new Vector2((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2), camera);
    if (visit) { visit.pick(ray, playerAt); return; }
    let pick = ray.intersectObjects(picks)[0]?.object;
    while (pick && !pick.userData.pick) pick = pick.parent;
    if (pick?.userData.pick) onSelect(pick.userData.pick);
  }, useSignal);

  function switchLighting(day) {
    const desired = day ? palette.day : isBobo ? boboEvening : palette.evening;
    scene.background.set(desired.bg);
    fog.color.set(desired.fog);
    sun.color.set(desired.key);
    hemisphere.color.set(desired.fill);
    sun.intensity = desired.energy;
    hemisphere.intensity = desired.ambient;
    if (stars) stars.visible = !day;
    if (sky) sky.material.uniforms.day.value = Number(day);
    renderer.shadowMap.needsUpdate = true;
    boboNeedsRender = true;
  }

  function walking(dt) {
    const active = new Set([...keys.values(), touch]);
    const drive = Number(active.has('forward')) - Number(active.has('back'));
    const strafe = Number(active.has('right')) - Number(active.has('left'));
    heading.set(Math.sin(yaw), 0, Math.cos(yaw));
    const pace = dt * (isBobo ? 2.48 : 5.05) / (drive && strafe ? Math.SQRT2 : 1);
    vertical = Math.max(-18, vertical - dt * 13);
    const moved = walk.move({
      x: (drive * heading.x - strafe * heading.z) * pace,
      y: vertical * dt,
      z: (drive * heading.z + strafe * heading.x) * pace,
    }, dt);
    if (moved.grounded) vertical = 0;
    const at = moved.position;
    const advance = Math.hypot(at.x - playerAt.x, at.z - playerAt.z);
    playerAt = at;
    if (at.y < -6) go(spawn[0], spawn[2]);
    const bob = !reducedMotion && advance > .003 ? Math.sin(elapsed * 12) * .017 : 0;
    cameraGoal.set(playerAt.x, playerAt.y + .74 + bob, playerAt.z);
    camera.position.copy(cameraGoal);
    look.copy(cameraGoal).addScaledVector(heading, 2.8);
    look.y += pitch * 2.8;
    if (visit) {
      visit.update(playerAt, elapsed, dt);
      if (arrival < arrivalDuration) {
        arrival += dt;
        const progress = Math.min(1, arrival / arrivalDuration);
        const ease = progress * progress * (3 - 2 * progress);
        camera.position.lerpVectors(firstView.point, cameraGoal, ease);
        look.lerp(firstView.at, 1 - ease);
      }
    }
    camera.lookAt(look);
    canvas.dataset.position = [at.x, at.y, at.z].map(value => value.toFixed(2)).join(',');
  }

  function draw(stamp) {
    frame = requestAnimationFrame(draw);
    if (!visible || document.hidden || (mobile() && stamp - last < 28)) { return; }
    const dt = last ? Math.min((stamp - last) / 1000, .12) : .016;
    last = stamp;
    elapsed += dt;
    if (visit && reducedMotion && !boboNeedsRender && !keys.size && !touch) return;
    if (motion === 'walk') walking(dt);
    else {
      orbit.update();
      if (isBobo && reducedMotion && !boboNeedsRender) return;
    }
    boboNeedsRender = false;
    if (!reducedMotion && globe) globe.rotation.y = elapsed * .34;
    if (!reducedMotion && sky) sky.material.uniforms.time.value = elapsed;
    if (!reducedMotion) for (const waterfall of falls) waterfall.material.uniforms.time.value = elapsed;
    if (!reducedMotion) beacons.forEach((beacon, index) => { beacon.children[1].position.y = .27 + Math.sin(elapsed * 2.4 + index) * .09; });
    const step = Math.floor(elapsed * 1.33);
    if (!reducedMotion && animatingMonitor && step !== screenTick) {
      screenTick = step;
      animatingMonitor.update(step);
    }
    renderer.render(scene, camera);
    if (options.onProject && motion === 'orbit' && exterior) {
      for (const [id, point] of points) {
        const projected = new Vector3(point.x, point.y + .8, point.z).project(camera);
        const x = (1 + projected.x) / 2, y = (1 - projected.y) / 2;
        options.onProject({ id, x, y, visible: projected.z < 1 && x > .20 && x < .96 && y > .09 && y < .9 });
      }
    }
  }
  if (walkIn) {
    try {
      if (!await setMode('walk')) { dispose(); return null; }
    } catch (error) {
      dispose();
      throw error;
    }
  }
  frame = requestAnimationFrame(draw);
  onReady();
  return {
    focus, setMode, direction, closest, switchLighting,
    zoom(amount) {
      if (motion !== 'orbit') return;
      const delta = camera.position.clone().sub(orbit.target);
      const length = Math.max(orbit.minDistance, Math.min(orbit.maxDistance, delta.length() * amount));
      camera.position.copy(orbit.target).add(delta.setLength(length));
      orbit.update();
    },
    focusWalk: () => canvas.focus({ preventScroll: true }),
    dispose,
  };

  function dispose() {
    cancelAnimationFrame(frame);
    focusTween?.kill();
    resizeObserver.disconnect();
    watch.disconnect();
    orbit.dispose();
    walk?.dispose();
    visit?.dispose();
    disposeTree(scene);
    renderer.dispose();
    canvas.remove();
  }
}

function disposeTree(group) {
  group.traverse(object => {
    object.geometry?.dispose();
    if (!object.material) return;
    for (const lens of ['map','normalMap','roughnessMap','aoMap','metalnessMap','alphaMap']) object.material[lens]?.dispose();
    object.material.dispose();
  });
}
