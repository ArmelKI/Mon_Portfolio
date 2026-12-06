import {
  AmbientLight, Color, DirectionalLight, FogExp2, Group, PerspectiveCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { correspondances, interferences, traverses } from './scenes.js';

const looks = {
  traversees: { build: traverses, fog: '#160f15', light: '#ffd0a5', veil: .032 },
  interferences: { build: interferences, fog: '#06161b', light: '#afe9d7', veil: .04 },
  correspondances: { build: correspondances, fog: '#f0e2c7', light: '#fff2db', veil: .022 },
};

function destroy(group) {
  group.traverse(object => {
    object.geometry?.dispose();
    if (object.material) {
      object.material.map?.dispose();
      object.material.dispose();
    }
  });
  group.clear();
}

export function createViewport(holder, onStation, { reducedMotion = false, onFrame } = {}) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  holder.append(renderer.domElement);
  holder.dataset.webgl = 'ready';

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, .1, 70);
  const ambient = new AmbientLight(0xffead9, 1.45);
  const key = new DirectionalLight(0xffffff, 3.1);
  key.position.set(-5, 9, 6);
  const fill = new DirectionalLight(0xc0adff, 1.1);
  fill.position.set(6, 4, -4);
  const world = new Group();
  scene.add(ambient, key, fill, world);
  const pointerRay = new Raycaster();
  const pointerNdc = new Vector2();
  const desired = new Vector3();
  const target = new Vector3();
  const shownTarget = new Vector3();
  const projection = new Vector3();
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let selected = -1;
  let stations = [];
  let previousTime = 0;
  let drag = null;
  let orbit = .54;
  let heading = orbit;
  let momentum = 0;
  let frame = 0;
  let onScreen = true;
  let isMobile = false;

  function schedule() {
    if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    const elapsed = Math.min(40, previousTime ? now - previousTime : 16);
    previousTime = now;
    if (!drag && momentum) {
      orbit += momentum * elapsed;
      momentum *= .89 ** (elapsed / 16);
      if (Math.abs(momentum) < .00004) momentum = 0;
    }
    const ease = reducedMotion ? 1 : 1 - Math.exp(-elapsed / 115);
    heading += (orbit - heading) * ease;
    const station = stations[selected];
    const distance = station ? (isMobile ? 13 : 11.6) : (isMobile ? 24 : 23);
    const vertical = station ? 7.6 : (isMobile ? 13.6 : 12.6);
    const base = station?.position ?? { x: 0, z: 0 };
    desired.set(base.x + Math.sin(heading) * distance, vertical, base.z + Math.cos(heading) * distance);
    target.set(base.x - (isMobile ? .1 : station ? 1.15 : 3.4), isMobile ? -2.25 : 1.15, base.z + (isMobile ? 2.2 : 0));
    camera.position.lerp(desired, ease);
    shownTarget.lerp(target, ease);
    camera.lookAt(shownTarget);
    renderer.render(scene, camera);
    if (onFrame) {
      onFrame(stations.map(station => {
        projection.copy(station.position);
        projection.y += 3.2;
        projection.project(camera);
        return { x: (projection.x + 1) * .5, y: (1 - projection.y) * .5, visible: projection.z < 1 };
      }));
    }
    if (momentum || Math.abs(heading - orbit) > .002 || camera.position.distanceTo(desired) > .025 || shownTarget.distanceTo(target) > .02) schedule();
  }

  function resize() {
    const width = holder.clientWidth, height = holder.clientHeight;
    if (!width || !height) return;
    isMobile = width <= 670;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.6));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = isMobile ? 48 : 39;
    camera.updateProjectionMatrix();
    schedule();
  }

  function show(mode) {
    const look = looks[mode];
    selected = -1;
    orbit = .54;
    heading = orbit;
    momentum = 0;
    destroy(world);
    scene.fog = new FogExp2(new Color(look.fog), look.veil);
    key.color.set(look.light);
    stations = look.build(world, schedule);
    camera.position.set(13, 13, 22);
    shownTarget.set(-3.4, 1.05, 0);
    resize();
  }

  function focus(index) {
    selected = index;
    momentum = 0;
    orbit = .5;
    schedule();
  }

  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button > 0) return;
    momentum = 0;
    drag = { start: event.clientX, x: event.clientX, last: performance.now(), speed: 0 };
    canvas.setPointerCapture(event.pointerId);
  }, options);
  canvas.addEventListener('pointermove', event => {
    if (!drag || !event.isPrimary) return;
    const now = performance.now();
    const difference = event.clientX - drag.x;
    orbit -= difference * .006;
    drag.speed = -difference * .006 / Math.max(12, now - drag.last);
    drag.x = event.clientX;
    drag.last = now;
    if (Math.abs(drag.start - drag.x) > 4) holder.dataset.dragging = 'true';
    schedule();
  }, options);
  function release(event) {
    if (!drag || !event.isPrimary) return;
    const moved = Math.abs(drag.start - drag.x) > 4;
    if (event.type === 'pointerup' && !moved) {
      const box = canvas.getBoundingClientRect();
      pointerNdc.set((event.clientX - box.left) / box.width * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
      pointerRay.setFromCamera(pointerNdc, camera);
      for (const hit of pointerRay.intersectObjects(stations)) {
        let object = hit.object;
        while (object && !Number.isInteger(object.userData.station)) object = object.parent;
        if (object) {
          onStation(object.userData.station);
          break;
        }
      }
    } else if (moved && !reducedMotion && performance.now() - drag.last < 100) {
      momentum = Math.max(-.006, Math.min(.006, drag.speed)) * .6;
    }
    drag = null;
    delete holder.dataset.dragging;
    schedule();
  }
  canvas.addEventListener('pointerup', release, options);
  canvas.addEventListener('pointercancel', release, options);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) schedule();
  });
  visibility.observe(holder);
  const resizes = new ResizeObserver(resize);
  resizes.observe(holder);
  document.addEventListener('visibilitychange', schedule, options);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    holder.dataset.webgl = 'unavailable';
  }, options);
  canvas.addEventListener('webglcontextrestored', () => {
    holder.dataset.webgl = 'ready';
    schedule();
  }, options);
  return {
    show,
    focus,
    dispose() {
      onScreen = false;
      if (frame) cancelAnimationFrame(frame);
      listeners.abort();
      visibility.disconnect();
      resizes.disconnect();
      destroy(world);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      delete holder.dataset.webgl;
    },
  };
}
