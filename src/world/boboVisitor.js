import { AnimationMixer, CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export async function loadBoboVisitor(reducedMotion) {
  const draco = new DRACOLoader().setDecoderPath('/assets/world/draco/').setWorkerLimit(1);
  let gltf;
  try {
    gltf = await new GLTFLoader().setDRACOLoader(draco).loadAsync('/assets/world/bobo/visiteur.glb');
  } finally {
    draco.dispose();
  }

  const object = new Group();
  object.add(gltf.scene, contactShadow());
  const mixer = new AnimationMixer(gltf.scene);
  const idle = mixer.clipAction(gltf.animations.find(({ name }) => name === 'Idle'));
  const walk = mixer.clipAction(gltf.animations.find(({ name }) => name === 'Walk'));
  let active = idle;
  idle.play();
  mixer.update(0);

  return {
    object,
    update(dt, speed) {
      if (reducedMotion) return;
      const next = speed > .13 ? walk : idle;
      if (next !== active) {
        next.reset().setEffectiveWeight(1).play().crossFadeFrom(active, .19, false);
        active = next;
      }
      if (next === walk) walk.setEffectiveTimeScale(Math.max(.75, Math.min(1.48, speed / 2.2)));
      mixer.update(dt);
    },
    dispose() {
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
    },
  };
}

function contactShadow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(32, 32, 1, 32, 32, 30);
  gradient.addColorStop(0, 'rgba(24,16,24,.76)');
  gradient.addColorStop(.52, 'rgba(24,16,24,.39)');
  gradient.addColorStop(1, 'rgba(24,16,24,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const shadow = new Mesh(new PlaneGeometry(.94, .88), new MeshBasicMaterial({
    map: new CanvasTexture(canvas), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .015;
  return shadow;
}
