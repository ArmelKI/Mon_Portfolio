import { PointLight } from 'three';
import { gsap } from 'gsap';

export const marketSpawn = [.12, .85, 6.56];
const objects = [
  { id: 'carnet', x: .55, z: 1.77, reach: 1.23 },
  { id: 'comptoir', x: -1.04, z: 2.52, reach: 1.22 },
];

export const marketColliders = [
  ...[-1.68, 1.68].flatMap(x => [1.24, 4.15].map(z => ({ type: 'cylinder', x, y: 1.25, z, width: .32, height: 2.5 }))),
  { x: .74, y: .45, z: 1.48, width: 1.42, depth: .53, height: .90 },
  { x: -1.27, y: .45, z: 2.62, width: 1.42, depth: .54, height: .90 },
];

export function marketZone({ x, z }) {
  return Math.abs(x) < 1.82 && z > 1.74 && z < 4.11 ? 'marche' : 'allee';
}

export function marketObject(position) {
  if (marketZone(position) !== 'marche') return null;
  let closest = null;
  let nearest = Infinity;
  for (const { id, x, z, reach } of objects) {
    if (id === 'comptoir' && position.x > -.18) continue;
    const distance = Math.hypot(position.x - x, position.z - z);
    if (distance < reach && distance < nearest) {
      closest = id;
      nearest = distance;
    }
  }
  return closest;
}

export function createBoboVisit(root, reducedMotion, onChange, onInteract, onGuide) {
  const guide = root.getObjectByName('Guide');
  const eyes = root.getObjectByName('YeuxGuide');
  const hinge = root.getObjectByName('CharniereCarnet');
  guide.position.set(1, .05, 4.92);
  guide.rotation.y = Math.PI;
  const lamp = new PointLight('#ffbb78', 7.8, 4.6, 2);
  lamp.position.set(.03, 1.94, 2.59);
  root.add(lamp);
  root.traverse(object => {
    if (!object.isMesh) return;
    object.receiveShadow = true;
    // The guide is animated while the market's shadows are baked once per light setting.
    let underGuide = false;
    for (let parent = object.parent; parent; parent = parent.parent) {
      if (parent === guide) underGuide = true;
    }
    object.castShadow = !underGuide && object.name !== 'Auvent tissé';
  });

  let zone;
  let nearby;
  let tween;
  const discovered = new Set();
  function update(position, time, dt) {
    const nextZone = marketZone(position);
    const nextObject = marketObject(position);
    if (nextZone !== zone || nextObject !== nearby) {
      zone = nextZone;
      nearby = nextObject;
      onChange({ zone, nearby, discovered: [...discovered] });
    }
    const inside = zone === 'marche';
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 2.6);
    guide.position.x += ((inside ? 1.35 : 1.03) - guide.position.x) * ease;
    guide.position.z += ((inside ? 2.16 : 4.92) - guide.position.z) * ease;
    guide.position.y = reducedMotion ? .065 : .105 + Math.sin(time * 3.2) * .075;
    guide.rotation.y = Math.atan2(position.x - guide.position.x, position.z - guide.position.z);
    const blink = Math.max(0, 1 - Math.abs(time % 4.9 - 3.7) / .086);
    eyes.scale.y = reducedMotion ? 1 : 1 - .86 * blink;
  }
  function interact(position) {
    const id = marketObject(position);
    if (!id) return;
    if (id === 'carnet' && !discovered.has(id)) {
      if (reducedMotion) hinge.rotation.z = 2.49;
      else tween = gsap.to(hinge.rotation, { z: 2.49, duration: .55, ease: 'power2.out' });
    }
    discovered.add(id);
    onChange({ zone, nearby, discovered: [...discovered] });
    onInteract(id);
  }
  function pick(ray, position) {
    const [hit] = ray.intersectObjects([guide, hinge]);
    if (!hit) return;
    let node = hit.object;
    while (node && node !== guide && node !== hinge) node = node.parent;
    if (node === guide) onGuide();
    if (node === hinge && marketObject(position) === 'carnet') interact(position);
  }
  return { update, interact, pick, dispose: () => tween?.kill() };
}
