"""Build the walkable canopy, reading table, notebook and guide for Bobo."""
from math import cos, pi, sin, tau
from pathlib import Path
import sys

import bpy

sys.path.insert(0, str(Path(__file__).parent))
from build import Model, PALETTE, material

folder, fabric_path, blend = map(Path, sys.argv[sys.argv.index('--') + 1:])
out = folder / 'marche.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
PALETTE.update({
    'indigo': ('564969', .86), 'leather': ('502632', .84),
    'paper': ('f0d7a2', .93), 'paper_edge': ('ba8857', .98), 'writing': ('674c4a', .9), 'terracotta': ('a85837', .9),
    'ceramic': ('bc692f', .82), 'teal_glaze': ('397e77', .59),
    'housing': ('e7d4be', .38), 'rubber': ('544055', .82), 'visor': ('18142b', .27),
})


def named_empty(name, location=(0, 0, 0)):
    node = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(node)
    node.location = location
    return node


def objects(model, parent=None, smooth=()):
    for name, (vertices, polygons) in model.parts.items():
        data = bpy.data.meshes.new(name)
        data.from_pydata(vertices, [], polygons)
        data.update()
        ob = bpy.data.objects.new(name, data)
        bpy.context.collection.objects.link(ob)
        ob.parent = parent
        data.materials.append(material(name))
        if name in smooth:
            for polygon in data.polygons:
                polygon.use_smooth = True


def cloth_surface(name, fn, parent=None, nx=42, ny=24):
    points = [fn(i / nx, j / ny) for j in range(ny + 1) for i in range(nx + 1)]
    faces = [(j * (nx + 1) + i, j * (nx + 1) + i + 1,
              (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i)
             for j in range(ny) for i in range(nx)]
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    uvs = data.uv_layers.new(name='Tissage')
    for i, loop in enumerate(data.loops):
        uvs.data[i].uv = (loop.vertex_index % (nx + 1) / nx, loop.vertex_index // (nx + 1) / ny)
    for polygon in data.polygons:
        polygon.use_smooth = True
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    ob.parent = parent
    mat = material('indigo')
    image = mat.node_tree.nodes.new('ShaderNodeTexImage')
    image.image = bpy.data.images.load(str(fabric_path.resolve()), check_existing=True)
    image.image.pack()
    mat.node_tree.links.new(image.outputs['Color'], mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    data.materials.append(mat)
    return ob


def jar(model, x, y, z, radius, height, glaze):
    profile = [(0, .60), (.08, .73), (.31, .99), (.59, 1), (.81, .78), (1, .52),
               (1.01, .43), (.90, .43), (.27, .73), (.10, .57)]
    model.loft(glaze, [[(x + cos(i * tau / 24) * radius * r, y + sin(i * tau / 24) * radius * r, z + h * height)
                       for i in range(24)] for h, r in profile])
    for h in (.28, .34, .70):
        ring = [(x + cos(i * tau / 32) * radius * (1 if h < .4 else .96),
                 y + sin(i * tau / 32) * radius * (1 if h < .4 else .96), z + h * height) for i in range(32)]
        for a, b in zip(ring, ring[1:] + ring[:1]):
            model.beam('paper_edge', a, b, .0055, 5)


def market():
    m = Model(108)
    roof = cloth_surface('Auvent tissé', lambda u, v: ((u - .5) * 3.64, -4.25 + 3.1 * v,
                         2.45 + v * .48 - .21 * sin(u*pi)*sin(v*pi) + .038 * sin(u*23 + v*3)))
    cloth_surface('Bandeau tissé', lambda u, v: ((u - .5) * 3.64, -4.26 - .04*sin(v*pi),
                  2.44 - v * (.31 + .025*sin(u*39)) + .038*sin(u*23)))
    roof.name = 'Auvent tissé'
    for x in (-1.68, 1.68):
        for y, h in [(-4.15, 2.46), (-1.24, 2.94)]:
            m.ellipse('rock_edge', x, y, .075, .155, .148, .088, 12)
            m.beam('wood', (x, y, .09), (x+.04, y+.025, h), .074, 9, .92)
            m.beam('wood_lit', (x, y, h-.49), (x + (.36 if x < 0 else -.36), y, h-.05), .046, 7)
            for d in (-.06, -.036, -.012, .012, .036):
                m.beam('cream', (x-.084, y-.058, h+d-.04), (x+.085, y+.06, h+d), .010, 6)
        m.beam('wood', (x,-4.17,2.42),(x,-1.18,2.88),.054,9)
    for i, y in enumerate([-4.13, -3.70, -3.24, -2.80, -2.35, -1.90, -1.21]):
        h = 2.46 + .15*(y+4.15) - (.094 if i not in (0, 6) else 0)
        m.beam('wood_lit', (-1.78,y,h),(1.78,y,h),.028,8)
    for x, y in [(-1.61,-4.10),(1.60,-4.10),(-1.28,-1.24)]:
        h = 1.92 if y < -2 else 2.12
        m.beam('gold',(x,y,h+.18),(x,y,h-.05),.012,8)
        m.ellipse('amber',x,y,h-.12,.078,.073,.105,16)
        for i in range(8):
            a=i*tau/8
            m.beam('gold',(x+.092*cos(a),y+.092*sin(a),h-.23),(x+.09*cos(a),y+.09*sin(a),h-.03),.008,6)
        m.ellipse('wood',x,y,h-.24,.102,.102,.019,20)
    for col in range(8):
        for row in range(9):
            x, y = (col - 3.5) * .412, -4.09 + row * .326
            shade = m.random.choice(['terracotta','clay_warm','sand','sand_lit','stone_light'])
            m.panel(shade,x+m.random.uniform(-.015,.015),y,.008,.394,.304,.019,.016)
    for x, y in [(.74,-1.48),(-1.27,-2.62)]:
        m.panel('wood',x,y,.70,1.42,.51,.088,.034)
        m.panel('wood_lit',x,y,.773,1.47,.56,.052,.025)
        for dx in (-.62,.62):
            for dy in (-.2,.2):
                m.beam('wood',(x+dx,y+dy,.06),(x+dx,y+dy,.743),.051,8)
        m.beam('wood_lit',(x-.64,y+.18,.29),(x+.64,y+.18,.29),.032,8)
        for dx in (-.56,.54):
            jar(m,x+dx,y+.20,.830,.101,.166,'teal_glaze' if dx<0 else 'ceramic')
    for x, y, r, h in [(1.48,-4.53,.145,.32),(-1.68,-4.45,.19,.40),(-1.82,-3.22,.19,.31),
                        (1.63,-1.49,.18,.38),(-1.77,-1.74,.19,.28)]:
        jar(m,x,y,.015,r,h,'ceramic')
    for i in range(14):
        x,y = -1.28 + m.random.uniform(-.34,.34),-2.65 + m.random.uniform(-.18,.18)
        m.ellipse(m.random.choice(('gold','moss_lit','clay_warm')),x,y,.865,.057,.061,.05,12)
    objects(m, smooth=('ceramic','teal_glaze'))
    book = Model(81)
    book.panel('leather', .47, -1.49, .823, .590, .38, .027, .022)
    book.panel('paper_edge', .47, -1.49, .851, .564, .351, .039, .017)
    book.panel('paper', .47, -1.49, .887, .561, .345, .010, .013)
    for i in range(8):
        y = -1.617+i*.028
        book.beam('writing',(.259,y,.899),(.385+i%3*.037,y+.003,.899),.0025,5)
        book.beam('writing',(.505,y,.899),(.677+i%2*.033,y+.002,.899),.0021,5)
    objects(book)
    cover = named_empty('CharniereCarnet',(.178,-1.49,.903))
    lid = Model(4)
    lid.panel('leather', .292, 0, -.006, .598, .38, .027, .021)
    for x in (.064,.519):
        lid.beam('gold',(x,-.15,.023),(x,.15,.023),.007,8)
    objects(lid, cover)
    emblem = bpy.data.curves.new('Date du carnet', type='FONT')
    emblem.body = '2016'
    emblem.size = .092
    emblem.align_x = 'CENTER'
    emblem.align_y = 'CENTER'
    graphic = bpy.data.objects.new('2016', emblem)
    bpy.context.collection.objects.link(graphic)
    graphic.parent = cover
    graphic.location = (.292, 0, .024)
    graphic.data.materials.append(material('gold'))
    bpy.context.view_layer.objects.active = graphic
    graphic.select_set(True)
    bpy.ops.object.convert(target='MESH')
    graphic.select_set(False)


def guide():
    root = named_empty('Guide')
    m = Model(9)
    m.ellipse('housing',0,0,.37,.242,.201,.217,32)
    m.ellipse('rubber',0,0,.414,.247,.206,.077,32)
    m.ellipse('housing',0,0,.71,.320,.240,.218,36)
    m.ellipse('visor',0,-.165,.711,.256,.116,.127,32)
    for sign in (-1, 1):
        m.ellipse('rubber',sign*.293,.008,.709,.056,.129,.120,22)
        m.ellipse('gold',sign*.334,.008,.709,.022,.080,.083,22)
        m.ellipse('violet',sign*.347,.008,.709,.013,.047,.050,18)
        m.ellipse('housing',sign*.207,.014,.327,.070,.080,.137,20)
    m.ellipse('gold',0,-.196,.366,.086,.016,.076,24)
    m.ellipse('violet',0,-.211,.366,.047,.011,.044,16)
    m.ellipse('rubber',0,0,.171,.16,.14,.047,28)
    m.ellipse('amber',0,0,.138,.119,.10,.018,24)
    objects(m, root, smooth=('housing','visor','rubber','gold','violet'))
    eyes = named_empty('YeuxGuide', (0,-.267,.715))
    eyes.parent = root
    face = Model(5)
    for sign in (-1, 1):
        face.ellipse('cyan',sign*.088,-.005,0,.036,.012,.043,20)
    objects(face, eyes, smooth=('cyan',))


market()
guide()
for obj in bpy.context.scene.objects:
    if obj.type == 'MESH':
        obj.data.validate()
        obj.data.update()
bpy.ops.wm.save_as_mainfile(filepath=str(blend.resolve()), compress=True)
bpy.ops.export_scene.gltf(filepath=str(out.resolve()), export_format='GLB', export_animations=False,
                          export_image_format='JPEG', export_image_quality=86,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7)
