import { Box3, PMREMGenerator, RepeatWrapping, SRGBColorSpace, TextureLoader, Vector2, Vector3 } from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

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
  { source: 'acacia.glb', instances: [[-7.5,-2.63,5.7,.53],[7.12,-4.2,5.07,-1.2],[-7.14,4.31,3.72,.54],[7.8,3.14,3.15,2.1],[-4.75,-6.76,3.06,.25]] },
  { source: 'shrub.glb', instances: [[-5.8,4.15,.88,0],[5.3,6.1,.68,2],[-7.4,1.14,1.09,.9],[6.68,-2.14,.86,1.6],[6.59,4.89,.61,1.2],[-3.4,6.85,.71,.73],[-6.3,-4.32,.93,.8],[5.28,-5.69,.75,.91],[1.87,8.64,.74,2.72],[7.53,1.24,.89,.53]] },
];

export async function finishBobo(scene, island, sky, loader, renderer, signal) {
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
  const vegetationReady = Promise.all(foliage.map(async plant => [plant.instances, (await loader.loadAsync(path + plant.source)).scene]));
  const environmentReady = new HDRLoader().loadAsync(path + 'safari-sunset.hdr');
  const panoramaReady = textures.loadAsync('/assets/images/universe/bobo/horizon.webp');
  const settled = await Promise.allSettled([texturesReady, vegetationReady, environmentReady, panoramaReady]);
  const [tileSets, plantSets, hdr, panorama] = settled.map(result => result.status === 'fulfilled' ? result.value : null);
  if (signal.aborted) {
    tileSets?.forEach(([, maps]) => maps.forEach(map => map.dispose()));
    hdr?.dispose();
    panorama?.dispose();
    if (plantSets) for (const [, root] of plantSets) releasePlant(root);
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
  if (plantSets) for (const [instances, root] of plantSets) {
    root.updateMatrixWorld(true);
    if (instances === foliage[0].instances) {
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
  return Boolean(tileSets && plantSets && hdr && panorama);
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
