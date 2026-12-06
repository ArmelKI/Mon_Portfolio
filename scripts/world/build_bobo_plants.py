"""Prepare two small GLBs from the CC0 vegetation sources in CREDITS.md."""
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Vector


def export_plants(source, export_path, names, texture_size):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    for obj in list(bpy.context.scene.objects):
        keep = obj.type == 'MESH' and (names is None or obj.name in names)
        if not keep:
            bpy.data.objects.remove(obj, do_unlink=True)
    meshes = list(bpy.context.scene.objects)
    assert meshes, source
    for obj in meshes:
        obj.data.transform(obj.matrix_world)
        if names:
            bounds = [vertex.co for vertex in obj.data.vertices]
            low = [min(vertex[axis] for vertex in bounds) for axis in range(3)]
            high = [max(vertex[axis] for vertex in bounds) for axis in range(3)]
            obj.data.transform(Matrix.Translation(Vector((-(low[0] + high[0])/2, -(low[1] + high[1])/2, -low[2]))))
        obj.matrix_world = Matrix.Identity(4)
    for img in bpy.data.images:
        width, height = img.size[:]
        if width and height and max(width, height) > texture_size:
            factor = texture_size / max(width, height)
            img.scale(round(width * factor), round(height * factor))
            img.pack()
    bpy.ops.export_scene.gltf(filepath=str(export_path), export_format='GLB', export_image_format='WEBP',
        export_image_quality=86, export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
        export_animations=False)


if __name__ == '__main__':
    original, destination = map(lambda value: Path(value).resolve(), sys.argv[sys.argv.index('--') + 1:])
    destination.mkdir(parents=True, exist_ok=True)
    export_plants(original/'tevy'/'baobab.gltf', destination/'baobab.glb', None, 1024)
    export_plants(original/'grass-dry.gltf', destination/'herbes.glb',
        {'grass_medium_01_small_a_LOD0','grass_medium_01_mid_b_LOD0'}, 512)
