"""Produce the isolated Bobo-Dioulasso art pass, its lighting bake, and scene source."""
import math
from pathlib import Path
import sys
from random import Random

import bpy
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
from build import Model, PALETTE, material

args = sys.argv[sys.argv.index("--") + 1:]
output, originals, source = map(lambda value: Path(value).resolve(), args[:3])
output.mkdir(parents=True, exist_ok=True)
source.mkdir(parents=True, exist_ok=True)

SURFACES = {
    "clay": "clay", "clay_warm": "clay", "clay_shadow": "clay", "plaster": "clay",
    "clay_tower": "clay", "terracotta": "clay",
    "rock": "rock", "rock_mid": "rock", "rock_edge": "rock",
    "sand": "sand", "sand_lit": "sand", "wood": "wood", "wood_lit": "wood",
}
PALETTE.update({
    "clay_tower": ("ae673b", .93), "terracotta": ("9a502e", .92),
    "cloth_gold": ("e1a34b", .93), "cloth_wine": ("733955", .95),
    "millet": ("e4ad55", .9), "produce": ("a94e37", .87), "leaf": ("52643b", .93),
})

def section(x, y, z, width, depth, rough):
    return [(x+dx*width + rough[i]*.05, y+dy*depth + rough[i]*.06, z)
            for i,(dx,dy) in enumerate([(-.42,-.50),(.37,-.50),(.50,-.37),(.50,.37),(.37,.50),(-.39,.50),(-.50,.36),(-.50,-.34)])]

def rounded_section(x, y, z, width, depth, rough, ring):
    outline = []
    for i, jitter in enumerate(rough):
        angle = math.tau * i / len(rough)
        horiz = math.copysign(abs(math.cos(angle)) ** .49, math.cos(angle))
        along = math.copysign(abs(math.sin(angle)) ** .49, math.sin(angle))
        radial = 1 + .022 * jitter + .018 * math.sin(i*1.41 + ring*.38)
        outline.append((x + horiz*width*.5*radial, y + along*depth*.5*radial, z))
    return outline

def tower(m, x, y, width, height, depth):
    rough = [m.random.uniform(-1,1) for i in range(8)]
    wall_variation = [m.random.uniform(-1,1) for i in range(28)]
    tiers = []
    for i in range(16):
        t = i / 15
        scale = 1 - .60 * (t ** .78)
        tiers.append(rounded_section(x+.18*t,y+.09*t,height*t,width*scale,depth*scale,wall_variation,i))
    m.loft("clay_tower",tiers)
    for dx, dy, peak in [(-.15,-.14,.42),(.18,-.15,.62),(-.13,.14,.48),(.18,.16,.34)]:
        px, py = x+dx*width+.18, y+dy*depth+.09
        m.loft("clay_tower",[section(px,py,height-.23,.37,.36,rough),
                             section(px,py,height-.07,.32,.30,rough),
                             section(px,py,height+peak*.61,.18,.17,rough),
                             section(px,py,height+peak,.07,.07,rough)])
    for i in range(7):
        z=.86+i*(height-.9)/7
        t=z/height
        edge=1-.60*(t**.78)
        center_x, center_y=x+.18*t,y+.09*t
        for j in (-.39,-.07,.23):
            m.beam("wood_lit",(center_x+width*edge*j,center_y-depth*edge*.34,z),
                   (center_x+width*edge*j+.05,center_y-depth*edge*.54-.36-.06*(i%2),z+.025),.051,8,.76)
        for side in (-1,1):
            m.beam("wood",(center_x+side*width*edge*.34,center_y-.11,z),
                   (center_x+side*(width*edge*.51+.33),center_y-.09,z+.044),.046,7,.64)
    m.beam("wood_lit",(x+.12,y+.08,height-.2),(x+.15,y+.13,height+.63),.043,7,.56)
    for xx in (x-width*.27,x+width*.28):
        rib = [section(xx,y-depth*.48,.18,width*.25,.55,rough),
               section(xx,y-depth*.47,height*.36,width*.18,.38,rough),
               section(xx,y-depth*.33,height*.67,width*.07,.18,rough)]
        m.loft("clay",rib)
    m.arch("ink",x,y-depth*.37,height*.55,width*.14,height*.084,.05)

def abutment(m,x,y,h):
    rough=[.4,-.7,.3,.2,.6,-.33,.15,-.31]
    m.loft("clay_warm",[section(x,y,0,.62,.97,rough),section(x,y+.10,h*.50,.49,.73,rough),section(x,y+.20,h-.18,.27,.39,rough),section(x,y+.21,h,.18,.27,rough)])
    m.ellipse("clay_warm",x,y+.21,h,.115,.15,.145,10)

def clay_jar(m, x, y, z, radius, height, open_top=True):
    profile = [(0,.64),(.07,.81),(.24,1),(.48,1.05),(.67,.96),(.85,.67),(1,.72)]
    if open_top:
        profile.extend([(1,.60),(.93,.59),(.76,.55)])
    rings = [[(x+radius*r*math.cos(i*math.tau/14),
               y+radius*r*math.sin(i*math.tau/14), z+height*u) for i in range(14)] for u,r in profile]
    m.loft("terracotta", rings)

def awning(m, x, y, width, depth, color):
    # Sagging canvas with unequal eaves. Longitudinal strips are separate material islands.
    ground=0
    poles=[(x-width/2,y-depth/2,1.56), (x+width/2,y-depth/2,1.50), (x-width/2,y+depth/2,1.94),(x+width/2,y+depth/2,1.88)]
    for px,py,pz in poles: m.beam("wood",(px,py,ground),(px,py,pz),.061,8,.77)
    m.beam("wood_lit",poles[0],poles[1],.047,6)
    m.beam("wood_lit",poles[2],poles[3],.049,6)
    stripe_colors = (color,"cloth_gold","cloth_wine",color,"cream")
    def canvas(t, v):
        return (x+width*(t-.5), y+depth*(v-.5),
                1.55 + .38*v - .12*math.sin(math.pi*t)*math.sin(math.pi*v)+.052*math.sin(t*23+v*2))
    for i in range(15):
        left, right = i/15, (i+1)/15
        stripe = stripe_colors[i % len(stripe_colors)]
        for j in range(8):
            low, high = j/8, (j+1)/8
            m.mesh(stripe,[canvas(left,low),canvas(right,low),canvas(right,high),canvas(left,high)],[(0,1,2,3)])
        a,b = canvas(left,0),canvas(right,0)
        eave = [(a[0],a[1]-.027,a[2]-.16),(b[0],b[1]-.027,b[2]-.16),
                ((a[0]+b[0])/2,a[1]-.035,min(a[2],b[2])-.235)]
        m.mesh(stripe,[a,eave[0],eave[2],eave[1],b],[(0,1,2,3,4)])
    for v in (.04,.91):
        for i in range(15):
            m.beam("wood_lit",canvas(i/15,v),canvas((i+1)/15,v),.018,5)
    for i in range(7):
        m.panel("wood_lit",x+(i-3)*width*.105,y,.64,width*.10,depth*.54,.064,.017)
    for i in range(5):
        xx = x+(i-2)*width*.15
        yy = y-.07 + .12*(i%2)
        clay_jar(m,xx,yy,.70,.115,.102,False)
        produce = ("millet","leaf","produce")[i%3]
        for j in range(7):
            a = math.tau * j / 7
            m.ellipse(produce,xx+math.cos(a)*.078,yy+math.sin(a)*.075,.825+.014*(j%3),.043,.043,.039,6)
        m.ellipse(produce,xx,yy,.861,.042,.048,.037,6)
    for dx in (-.35,.33):
        clay_jar(m, x+width*dx, y-depth*.34, 0, .185, .36)

def house(m,x,y,w,d,h):
    rough=[.12,.28,-.43,.43,.3,-.48,.65,.3]
    m.loft("clay",[section(x,y,0,w,d,rough),section(x,y,h-.13,w*.91,d*.95,rough),section(x,y,h,w*.92,d*.97,rough)])
    m.loft("clay_shadow",[section(x,y,h,w*.94,d*.98,rough),section(x,y,h+.15,w*.95,d*.99,rough)])
    f=y-d*.48
    m.arch("wood",x+w*.15,f-.045,.05,.50,.92,.07)
    m.arch("ink",x-w*.25,f-.058,.70,.25,.35,.052)
    for i in range(5):
        xx=x+w*(i*.18-.36)
        m.beam("wood",(xx,f+.13,h-.16),(xx,f-.21,h-.12),.043,7,.65)
    clay_jar(m,x+w*.35,f-.19,0,.24,.55)
    clay_jar(m,x+w*.48,f-.12,0,.15,.34)

def landscape():
    m=Model(4606)
    m.island("sand")
    # Two main towers, low roof, close succession of vertical earthen buttresses.
    m.loft("clay",[section(0,2.52,0,10.35,5.25,[0]*8),section(0,2.5,2.52,10.10,5.02,[-.3,1,.4,.6,-.25,1,.3,0]),
                  section(0,2.5,2.74,10.24,5.11,[0]*8)])
    m.panel("clay_shadow",0,2.5,2.73,9.95,4.99,.23,.14)
    tower(m,-1.46,1.62,2.64,6.83,2.46)
    tower(m,2.34,1.98,2.03,5.59,2.25)
    for x,y,h in [(-4.75,.34,3.55),(-3.64,.38,3.15),(-2.87,.35,2.74),(-1.04,-.02,3.05),(1.16,.13,3.36),(1.99,.23,3.34),(3.36,.63,2.94),(4.19,.60,3.61),(4.90,.82,3.39)]:
        abutment(m,x,y,h)
    for side in (1,-1):
        for j in range(6):
            abutment(m,side*4.86,1.31+j*.64,m.random.uniform(2.94,3.51))
        for j in range(8):
            x=-4.55+j*1.3
            xx=x+side*.04
            m.beam("wood",(xx,5.02,2.24),(xx,5.37,2.24),.049,7)
    m.arch("clay_warm",.05,-.20,.04,1.49,2.06,.22)
    m.arch("clay_shadow",.05,-.332,.042,1.18,1.9,.062)
    m.arch("turquoise",.05,-.38,.10,.95,1.67,.022)
    for x in (-.31,-.13,.05,.23,.40):
        arch_height=1.285+math.sqrt(.475**2-(x-.05)**2)
        m.beam("wood",(x,-.395,.12),(x,-.395,arch_height),.009,5)
    m.panel("clay_shadow",.05,-.44,.016,1.27,.47,.084,.025)
    m.ellipse("gold",.03,-.415,.77,.033,.02,.031,8)
    for x in (-3.90,-2.36,2.68,3.96):
        m.arch("ink",x,-.163,1.49,.27,.51,.035)
        m.ellipse("clay_shadow",x,-.18,1.41,.18,.2,.044,8)
    for x,y,w,d,h in [(-6.8,2.15,2.3,1.8,1.95),(-6.4,4.24,2.35,2.03,1.81),(6.75,2.83,2.18,2.35,2.31),
                      (5.84,4.51,1.52,1.82,1.62),(-4.91,6.05,2.15,1.58,1.98),(3.84,6.44,2.1,1.72,1.79)]:
        house(m,x,y,w,d,h)
    for x,y,w,d,shade in [(-3.97,-4.88,2.63,1.58,"fabric"),(3.54,-3.96,2.21,1.65,"cream"),
                          (5.45,-4.68,1.98,1.48,"turquoise"),(5.85,-1.69,1.75,1.38,"fabric"),(-6.21,-2.42,1.48,1.38,"cream")]:
        awning(m,x,y,w,d,shade)
    for x,y,z in [(-4.51,-2.04,1.66),(4.66,-2.46,1.65),(1.84,-7.2,1.65),(-5.84,5.3,1.54),(6.0,.22,1.57)]:
        m.lantern(x,y,z)
    for i in range(182):
        x,y=m.random.uniform(-9.2,9.2),m.random.uniform(-9.1,8.5)
        if x*x+y*y>79 or (-2<x<2 and -8.5<y<-.15):
            continue
        altitude=m.random.uniform(.04,.18)
        m.ellipse(m.random.choice(("rock_edge","clay_shadow","sand_lit")),x,y,altitude*.39,
                  m.random.uniform(.10,.31),m.random.uniform(.09,.24),altitude,7)
    for i in range(33):
        y=-7.62+i*.234
        for sign in (-1,1):
            x=sign*(1.34 + .30*math.sin(y*.65))
            m.ellipse(m.random.choice(("rock_edge","clay_shadow","sand_lit")),x+m.random.uniform(-.06,.06),y,.017,.127,.106,.039,7)
    return m

def bake(objects):
    vertices, faces = [], []
    for obj in objects:
        mesh = obj.data
        start = len(vertices)
        vertices.extend(tuple(vertex.co) for vertex in mesh.vertices)
        mesh.calc_loop_triangles()
        faces.extend(tuple(start+i for i in triangle.vertices) for triangle in mesh.loop_triangles if triangle.area > 1e-8)
    bvh = BVHTree.FromPolygons(vertices, faces, all_triangles=True)
    rng=Random(344)
    offsets=[(math.cos(i*2.39)*.61, math.sin(i*2.39)*.61) for i in range(7)]
    for obj in objects:
        mesh=obj.data
        mesh.uv_layers.new(name="Surface")
        mesh.color_attributes.new(name="Ambient occlusion", type="BYTE_COLOR", domain="CORNER")
        mesh.color_attributes.active_color_index=0
        ao=mesh.color_attributes["Ambient occlusion"]
        uv=mesh.uv_layers["Surface"]
        for face in mesh.polygons:
            normal=face.normal
            transverse=normal.cross(Vector((0,0,1)))
            if transverse.length<.05: transverse=normal.cross(Vector((0,1,0)))
            transverse.normalize()
            vertical=normal.cross(transverse)
            index=max(range(3),key=lambda axis:abs(normal[axis]))
            axes=[axis for axis in range(3) if axis!=index]
            scale=.91 if SURFACES.get(obj.name) == "clay" else .45
            for loop in face.loop_indices:
                p=mesh.vertices[mesh.loops[loop].vertex_index].co
                uv.data[loop].uv=(p[axes[0]]*scale,p[axes[1]]*scale)
                origin=p+normal*.037
                blocked=0
                for a,b in offsets:
                    hit,_,_,distance=bvh.ray_cast(origin,(normal+transverse*a+vertical*b).normalized(),2.75)
                    if hit is not None:
                        blocked+=1-distance/2.75
                shade=max(.43,1-.67*blocked/len(offsets))
                shade*=rng.uniform(.968,1)
                ao.data[loop].color=(shade,shade,shade,1)
        if obj.name.startswith("moss") or obj.name in {"clay_tower", "terracotta"}:
            for face in mesh.polygons:
                face.use_smooth=abs(face.normal.z)<.93 or obj.name.startswith("moss")

def prepare_material(obj):
    slug=SURFACES.get(obj.name)
    if not slug: return
    mat=obj.data.materials[0]
    nodes=mat.node_tree.nodes
    links=mat.node_tree.links
    bsdf=nodes.get("Principled BSDF")
    factor=tuple(bsdf.inputs["Base Color"].default_value)
    color=nodes.new("ShaderNodeTexImage")
    color.image=bpy.data.images.load(str(originals/f"{slug}-color.jpg"),check_existing=True)
    color.image.pack()
    tone=nodes.new("ShaderNodeMixRGB")
    tone.blend_type="MULTIPLY"
    tone.inputs[0].default_value=.65
    tone.inputs[2].default_value=factor
    links.new(color.outputs["Color"],tone.inputs[1])
    links.new(tone.outputs[0],bsdf.inputs["Base Color"])
    normal=nodes.new("ShaderNodeTexImage")
    normal.image=bpy.data.images.load(str(originals/f"{slug}-normal.jpg"),check_existing=True)
    normal.image.colorspace_settings.name="Non-Color"
    normal.image.pack()
    bump=nodes.new("ShaderNodeNormalMap")
    bump.inputs["Strength"].default_value=.56
    links.new(normal.outputs["Color"],bump.inputs["Color"])
    links.new(bump.outputs["Normal"],bsdf.inputs["Normal"])
    roughness=nodes.new("ShaderNodeTexImage")
    roughness.image=bpy.data.images.load(str(originals/f"{slug}-arm.jpg"),check_existing=True)
    roughness.image.colorspace_settings.name="Non-Color"
    roughness.image.pack()
    split=nodes.new("ShaderNodeSeparateColor")
    links.new(roughness.outputs["Color"],split.inputs["Color"])
    links.new(split.outputs["Green"],bsdf.inputs["Roughness"])

def prop(source_file, filename, only=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source_file))
    if only:
        for obj in list(bpy.context.scene.objects):
            if obj.type!="MESH" or not obj.name.startswith(only):
                bpy.data.objects.remove(obj,do_unlink=True)
    for obj in list(bpy.context.scene.objects):
        if obj.type!="MESH":
            continue
        if filename=="acacia.glb":
            # The source contains a display stand. Retain the tree and its textured roots.
            heights=[(obj.matrix_world @ vertex.co).z for vertex in obj.data.vertices]
            floor=min(heights)
            height=max(heights)-floor
            editor=bmesh.new()
            editor.from_mesh(obj.data)
            platform=[face for face in editor.faces if all((obj.matrix_world @ vertex.co).z < floor + height*.045 for vertex in face.verts)]
            bmesh.ops.delete(editor,geom=platform,context="FACES")
            editor.to_mesh(obj.data)
            editor.free()
            obj.data.update()
        if filename=="shrub.glb":
            bpy.context.view_layer.objects.active=obj
            reducer=obj.modifiers.new("Web geometry","DECIMATE")
            reducer.ratio=.18
            bpy.ops.object.modifier_apply(modifier=reducer.name)
        for mat in obj.data.materials:
            if mat and mat.use_nodes:
                for node in mat.node_tree.nodes:
                    cap=640 if filename=="shrub.glb" else 1024
                    if node.type=="TEX_IMAGE" and node.image and max(node.image.size)>cap:
                        w,h=node.image.size[:]
                        ratio=cap/max(w,h)
                        node.image.scale(round(w*ratio),round(h*ratio))
                        node.image.pack()
    bpy.ops.export_scene.gltf(filepath=str(output/filename), export_format="GLB",
        export_image_format="WEBP", export_image_quality=86,
        export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7, export_animations=False)

bpy.ops.wm.read_factory_settings(use_empty=True)
objects=[]
for name, (vertices,faces) in landscape().parts.items():
    geom=bpy.data.meshes.new(name)
    geom.from_pydata(vertices,[],faces)
    geom.validate()
    geom.update()
    obj=bpy.data.objects.new(name,geom)
    geom.materials.append(material(name))
    objects.append(obj)
    bpy.context.collection.objects.link(obj)
print("Baking ambient occlusion into Blender vertex colours",flush=True)
bake(objects)
bpy.ops.export_scene.gltf(filepath=str(output/"dioulassoba.glb"),export_format="GLB",
    export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=7,
    export_vertex_color="NAME",export_vertex_color_name="Ambient occlusion",export_all_vertex_colors=False,export_animations=False)
for obj in objects:
    prepare_material(obj)
camera=bpy.data.objects.new("Camera",bpy.data.cameras.new("Camera"))
camera.location=(9.4,-16.5,8.0)
camera.rotation_euler=(Vector((0,.5,2))-camera.location).to_track_quat("-Z","Y").to_euler()
camera.data.lens=42
bpy.context.collection.objects.link(camera)
bpy.context.scene.camera=camera
world=bpy.data.worlds.new("Coucher du soleil")
bpy.context.scene.world=world
world.use_nodes=True
env=world.node_tree.nodes.new("ShaderNodeTexEnvironment")
env.image=bpy.data.images.load(str(output/"safari-sunset.hdr"))
env.image.pack()
world.node_tree.links.new(env.outputs["Color"],world.node_tree.nodes["Background"].inputs["Color"])
bpy.ops.wm.save_as_mainfile(filepath=str(source/"dioulassoba.blend"),compress=True)
if "--skip-props" not in args[3:]:
    prop(originals/"acacia.glb","acacia.glb")
    prop(originals/"searsia_lucida/searsia_lucida.gltf","shrub.glb","searsia_lucida_a")
