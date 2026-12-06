let engine;

async function getRapier() {
  engine ??= import('@dimforge/rapier3d-compat').then(async ({ default: rapier }) => {
    await rapier.init();
    return rapier;
  });
  return engine;
}

export async function makeWalkPhysics(colliders, spawn) {
  const RAPIER = await getRapier();
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  for (const { type, x, y, z, width, height, depth, angle } of colliders) {
    const descriptor = type === 'cylinder'
      ? RAPIER.ColliderDesc.cylinder(height / 2, width / 2)
      : RAPIER.ColliderDesc.cuboid(width / 2, height / 2, depth / 2);
    descriptor.setTranslation(x, y, z);
    if (angle) descriptor.setRotation({ x: 0, y: Math.sin(angle / 2), z: 0, w: Math.cos(angle / 2) });
    world.createCollider(descriptor);
  }
  const controller = world.createCharacterController(.035);
  controller.enableAutostep(.24, .38, false);
  controller.enableSnapToGround(.24);
  const player = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(...spawn));
  const capsule = world.createCollider(RAPIER.ColliderDesc.capsule(.49, .31), player);
  world.step();
  return {
    move(translation, dt) {
      controller.computeColliderMovement(capsule, translation);
      const moved = controller.computedMovement();
      const last = player.translation();
      player.setNextKinematicTranslation({ x: last.x + moved.x, y: last.y + moved.y, z: last.z + moved.z });
      world.timestep = dt;
      world.step();
      return { position: player.translation(), grounded: controller.computedGrounded() };
    },
    teleport(x, z) {
      player.setTranslation({ x, y: .85, z }, true);
      world.step();
    },
    sightDistance(origin, direction, length) {
      const hit = world.castRay(new RAPIER.Ray(origin, direction), length, true, undefined, undefined, capsule, player);
      return hit ? Math.max(.6, hit.timeOfImpact - .14) : length;
    },
    dispose() { world.free(); },
  };
}
