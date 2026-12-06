"""Author the stylized, rigged Bobo visitor from the Pack 05 character board."""
from collections import defaultdict
from math import cos, pi, sin, tau
from pathlib import Path
from random import Random
import sys

import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
parts = defaultdict(list)


def linear(value):
    return value / 12.92 if value <= .04045 else ((value + .055) / 1.055) ** 2.4


def surface(name, tone, roughness=.8, metal=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    color = tuple(linear(int(tone[i:i+2],16)/255) for i in (0,2,4)) + (1,)
    mat.diffuse_color = color
    shader.inputs['Base Color'].default_value = color
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Metallic'].default_value = metal
    return mat


hoodie = surface('Violet · coton', '59417b')
ribbing = surface('Violet · bord-côte', '332748')
seam = surface('Violet · surpiqûre', '755b91')
shirt = surface('Sous-pull', 'e4d7cb')
cargo = surface('Pantalon cargo', '302c43')
cargo_flap = surface('Rabats cargo', '3b344b')
sole = surface('Caoutchouc', 'e1d3cb')
shoe = surface('Baskets violettes', '695584')
leather = surface('Sac · toile', '302a40')
leather_face = surface('Sac · poche', '433a56')
leather_trim = surface('Sac · sangle', '806050')
bronze = surface('Boucles et anneaux', 'be9060', .46, .38)
mark = surface('Broderie AK', 'ceafff', .78)
skin = surface('Peau', '815035', .7)
lip = surface('Lèvres', '59372d', .76)
hair = surface('Cheveux · boucles', '211b29')
hair_light = surface('Cheveux · reflets', '302333')
frames = surface('Monture', '302638', .38, .13)
white = surface('Blanc des yeux', 'a99389', .49)
pupil = surface('Iris', '2b252b', .35)


def mesh(name, mat, vertices, faces, weights):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vertices, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    data.materials.append(mat)
    for key, values in weights.items():
        vertex_group = obj.vertex_groups.new(name=key)
        for indices, amount in values:
            vertex_group.add(indices, amount, 'REPLACE')
    for polygon in data.polygons:
        polygon.use_smooth = True
    parts[mat.name].append(obj)
    return obj


def shell(name, mat, profile, bindings, sides=24, square=1):
    vertices, faces = [], [tuple(reversed(range(sides)))]
    for x,y,z,rx,ry in profile:
        for index in range(sides):
            c,s = cos(index*tau/sides), sin(index*tau/sides)
            vertices.append((x + rx * (1 if c >= 0 else -1) * abs(c)**square,
                             y + ry * (1 if s >= 0 else -1) * abs(s)**square,z))
    for ring in range(len(profile)-1):
        a, b = ring*sides, (ring+1)*sides
        for index in range(sides):
            n = (index+1)%sides
            faces.append((a+index,a+n,b+n,b+index))
    faces.append(tuple(range(len(vertices)-sides,len(vertices))))
    weights = defaultdict(list)
    for ring, weight in enumerate(bindings):
        ids = list(range(ring*sides,(ring+1)*sides))
        for bone, amount in weight.items():
            weights[bone].append((ids,amount))
    return mesh(name, mat, vertices, faces, weights)


def bulb(name, mat, center, size, bone, sides=16, square=1):
    x,y,z = center
    rx,ry,rz = size
    angles = [-1.52,-1.23,-.88,-.54,-.22,.13,.44,.76,1.08,1.39,1.52]
    loops = [(x,y,z+rz*sin(t),rx*cos(t),ry*cos(t)) for t in angles]
    return shell(name,mat,loops,[{bone:1}]*len(loops),sides,square)


def piping(name, mat, points, radius, bone):
    data = bpy.data.curves.new(name, 'CURVE')
    data.dimensions = '3D'
    data.bevel_depth = radius
    data.bevel_resolution = 2 if radius > .01 else 1
    spline = data.splines.new('BEZIER')
    spline.bezier_points.add(len(points)-1)
    for point, position in zip(spline.bezier_points, points):
        point.co = position
        point.handle_left_type = point.handle_right_type = 'AUTO'
    obj = bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    obj.data.materials.append(mat)
    obj.vertex_groups.new(name=bone).add(list(range(len(obj.data.vertices))),1,'REPLACE')
    obj.select_set(False)
    parts[mat.name].append(obj)


def stitch_band(name, material, x, direction, top, bone):
    y = -.064
    for n in range(3):
        z = top-.023*n
        piping(name,material,[(x-.028*direction,y,z),(x,y-.006,z-.014),(x+.028*direction,y,z)],.0026,bone)


def costume():
    points = [(0,0,.90,.156,.118),(0,0,.945,.181,.129),(0,0,.979,.175,.131),(0,0,1.01,.172,.131)]
    shell('Sous-pull ourlet',shirt,points,[{'hips':1}]*4,32,.84)
    points = [(0,0,.953,.161,.131),(0,0,.977,.174,.132),(0,0,1.016,.177,.133),(0,0,1.042,.174,.131)]
    shell('Bord-côte de taille',ribbing,points,[{'hips':1}]*4,32,.82)
    points = [(0,0,1.019,.165,.128),(0,0,1.053,.177,.140),(0,0,1.115,.179,.146),
              (0,-.002,1.217,.186,.141),(0,0,1.339,.204,.123),(0,.008,1.405,.207,.110),
              (0,.006,1.444,.164,.093),(0,.012,1.477,.097,.083)]
    bind = [{'hips':1},{'hips':1},{'hips':.60,'chest':.40},{'chest':1},{'chest':1},{'chest':1},{'chest':1},{'chest':1}]
    shell('Volume du sweat',hoodie,points,bind,32,.82)
    bulb('Poche kangourou',hoodie,(0,.127,1.136),(.133,.030,.081),'hips',24,.66)
    for direction in (-1,1):
        piping('Entrée de poche',seam,[(direction*.082,.149,1.190),(direction*.101,.157,1.157),
            (direction*.122,.146,1.125)],.0035,'hips')
        piping('Cordon',shirt,[(direction*.053,.114,1.474),(direction*.055,.112,1.401),
            (direction*.063,.132,1.326),(direction*.062,.139,1.291)],.0032,'chest')
    bulb('Capuche pliée',hoodie,(0,-.053,1.448),(.145,.118,.089),'chest',24,.85)
    piping('Bord de capuche',seam,[(-.113,.046,1.44),(-.138,-.016,1.47),(-.111,-.103,1.509),
        (0,-.133,1.519),(.111,-.103,1.509),(.138,-.016,1.47),(.113,.046,1.44)],.011,'chest')
    bulb('Racine des jambes',cargo,(0,-.006,.885),(.163,.119,.110),'hips',24,.78)
    for side, sign in [('L',1),('R',-1)]:
        upper, lower = 'upper_arm.'+side,'forearm.'+side
        points = [(sign*.318,.047,1.043,.043,.041),(sign*.315,.043,1.081,.047,.044),
                  (sign*.309,.030,1.108,.060,.054),(sign*.300,.012,1.157,.054,.053),
                  (sign*.280,-.002,1.217,.061,.061),(sign*.254,-.003,1.299,.067,.067),
                  (sign*.225,.002,1.367,.074,.073),(sign*.197,.001,1.418,.043,.048)]
        bindings = [{lower:1}]*3 + [{upper:.45,lower:.55}] + [{upper:1}]*4
        shell('Manche '+side,hoodie,points,bindings,24,.92)
        bulb('Poignet textile',ribbing,(sign*.318,.047,1.057),(.045,.044,.032),lower)
        bulb('Dos de la main',skin,(sign*.325,.051,1.004),(.033,.033,.052),lower)
        bulb('Pouce',skin,(sign*.301,.069,1.012),(.014,.019,.027),lower,12)
        stitch_band('Points du galon',bronze,sign*.277,sign,1.315,upper)
        thigh, shin, foot = 'thigh.'+side,'shin.'+side,'foot.'+side
        points = [(sign*.109,.005,.135,.049,.048),(sign*.108,0,.18,.057,.058),
                  (sign*.111,.004,.254,.067,.063),(sign*.112,.009,.349,.067,.066),
                  (sign*.112,.010,.471,.069,.069),(sign*.106,.005,.535,.073,.072),
                  (sign*.099,-.009,.633,.081,.088),(sign*.095,-.012,.752,.089,.092),
                  (sign*.091,-.008,.866,.080,.091),(sign*.092,-.008,.933,.066,.086)]
        bindings = [{shin:1}]*4 + [{thigh:.35,shin:.65},{thigh:.65,shin:.35}] + [{thigh:1}]*3 + [{'hips':1}]
        shell('Jambe cargo '+side,cargo,points,bindings,24,.87)
        bulb('Poche cuisse',cargo_flap,(sign*.161,-.010,.692),(.023,.055,.083),thigh,16,.48)
        piping('Piqûre de poche',seam,[(sign*.181,-.059,.733),(sign*.184,-.013,.726),
            (sign*.180,.039,.735)],.002,thigh)
        bulb('Bord du pantalon',ribbing,(sign*.11,.003,.149),(.051,.055,.032),shin)
        sole_profile = [(sign*.109,.056,.014,.058,.108),(sign*.109,.056,.020,.069,.120),
                        (sign*.109,.054,.043,.069,.120),(sign*.109,.051,.056,.061,.112)]
        shell('Semelle '+side,sole,sole_profile,[{foot:1}]*4,24,.75)
        points = [(sign*.109,.054,.049,.063,.112),(sign*.109,.052,.064,.064,.112),
                  (sign*.109,.046,.09,.062,.105),(sign*.109,.020,.112,.057,.079),
                  (sign*.109,.004,.143,.049,.051),(sign*.109,-.002,.155,.048,.045)]
        shell('Chaussure '+side,shoe,points,[{foot:1}]*len(points),24,.80)
        bulb('Bout de basket',shirt,(sign*.109,.129,.072),(.057,.041,.025),foot,16,.83)
        for y,z in [( .053,.121),(.074,.112),(.095,.103)]:
            piping('Lacet',shirt,[(sign*.109-.027,y,z),(sign*.109,y+.008,z+.001),(sign*.109+.027,y,z)],.003,foot)
    bulb('Corps du sac',leather,(0,-.164,1.247),(.158,.113,.221),'chest',28,.70)
    bulb('Poche du sac',leather_face,(0,-.253,1.184),(.144,.043,.108),'chest',24,.60)
    piping('Fermeture de la poche',leather_trim,[(-.122,-.267,1.191),(-.08,-.293,1.235),
        (0,-.299,1.247),(.08,-.293,1.235),(.122,-.267,1.191)],.0046,'chest')
    piping('Anse textile',leather_trim,[(-.063,-.164,1.433),(-.048,-.169,1.485),(0,-.169,1.499),
        (.047,-.169,1.485),(.062,-.164,1.432)],.009,'chest')
    for sign in (-1,1):
        piping('Sangle du sac',leather_trim,[(sign*.084,-.113,1.443),(sign*.126,-.038,1.462),
            (sign*.148,.068,1.417),(sign*.148,.096,1.336),(sign*.136,.114,1.222),
            (sign*.126,.117,1.163),(sign*.158,.030,1.125),(sign*.149,-.123,1.097)],.017,'chest')
        bulb('Boucle du sac',bronze,(sign*.144,.111,1.263),(.016,.006,.019),'chest',12,.46)
        piping('Piqûre de bord',leather_trim,[(sign*.097,-.243,1.425),(sign*.143,-.235,1.352),
            (sign*.150,-.244,1.267),(sign*.142,-.243,1.169),(sign*.08,-.254,1.093)],.004,'chest')
    bulb('Tirette métallique',bronze,(.087,-.296,1.225),(.008,.003,.014),'chest',10)
    logo = bpy.data.curves.new('Broderie du sac','FONT')
    logo.body = 'AK'; logo.size = .062; logo.align_x = 'CENTER'; logo.extrude = .0008
    obj = bpy.data.objects.new('Broderie du sac',logo)
    bpy.context.collection.objects.link(obj)
    obj.rotation_euler.x = pi/2
    obj.location = (0,-.299,1.152)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    obj.data.materials.append(mark)
    obj.vertex_groups.new(name='chest').add(list(range(len(obj.data.vertices))),1,'REPLACE')
    obj.select_set(False)
    parts[mark.name].append(obj)


def face():
    bulb('Cou',skin,(0,.005,1.484),(.061,.060,.073),'head',20)
    points = [(0,.001,1.498,.035,.044),(0,.011,1.522,.060,.062),(0,.008,1.56,.075,.069),
              (0,.006,1.606,.088,.081),(0,.001,1.655,.089,.086),(0,-.007,1.703,.084,.085),
              (0,-.010,1.733,.068,.071),(0,-.014,1.758,.038,.047),(0,-.014,1.766,.019,.022)]
    shell('Visage stylisé',skin,points,[{'head':1}]*len(points),32,.95)
    bulb('Nez stylisé',skin,(0,.082,1.61),(.019,.024,.030),'head',16)
    for sign in (-1,1):
        bulb('Oreille',skin,(sign*.087,.001,1.620),(.015,.021,.027),'head',14)
        bulb('Œil',white,(sign*.037,.076,1.637),(.021,.012,.013),'head',14)
        bulb('Iris',pupil,(sign*.036,.087,1.638),(.009,.005,.010),'head',12)
        outline = [(sign*x,.089+(.009 if x < .026 else 0),z) for x,z in
                   [(.013,1.648),(.029,1.661),(.057,1.656),(.065,1.641),(.054,1.621),(.024,1.626),(.013,1.648)]]
        piping('Cerclage des lunettes',frames,outline,.0028,'head')
        piping('Branche des lunettes',frames,[(sign*.061,.088,1.652),(sign*.083,.051,1.648),
            (sign*.092,.009,1.637)],.0026,'head')
    piping('Pont des lunettes',frames,[(-.015,.099,1.647),(0,.104,1.652),(.015,.099,1.647)],.0024,'head')
    piping('Lèvre',lip,[(-.016,.071,1.564),(0,.078,1.558),(.016,.071,1.564)],.0026,'head')
    bulb('Base de boucle',hair,(0,-.014,1.717),(.094,.090,.061),'head',24)
    rng = Random(865)
    for latitude, count, size in [(0,18,.018),(.30,19,.021),(.57,16,.022),(.88,13,.022),(1.17,8,.021),(1.42,3,.019)]:
        for i in range(count):
            theta = (i/count + .023*latitude)*tau
            offset = rng.uniform(-.004,.004)
            x=(.090*cos(latitude)+offset)*cos(theta)
            y=(.082*cos(latitude)+offset)*sin(theta)-.014
            z=1.717+.069*sin(latitude)+rng.uniform(-.006,.006)
            if latitude == 0 and y > .045:
                z += .018
            factor = rng.uniform(.72,1.16)
            bulb('Boucle',hair_light if rng.random()<.30 else hair,(x,y,z),
                (size*factor*.91,size*factor*.87,size*factor),'head',10)


def skeleton():
    data = bpy.data.armatures.new('Armature visiteur')
    rig = bpy.data.objects.new('Visiteur de Bobo',data)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(name, start, end, parent=None):
        item = data.edit_bones.new(name)
        item.head, item.tail = start,end
        if parent: item.parent = data.edit_bones[parent]
    bone('hips',(0,0,.927),(0,0,1.11))
    bone('chest',(0,0,1.11),(0,0,1.43),'hips')
    bone('head',(0,0,1.47),(0,0,1.76),'chest')
    for side, sign in [('L',1),('R',-1)]:
        bone('upper_arm.'+side,(sign*.198,0,1.396),(sign*.284,.002,1.185),'chest')
        bone('forearm.'+side,(sign*.284,.002,1.185),(sign*.315,.046,1.042),'upper_arm.'+side)
        bone('thigh.'+side,(sign*.091,0,.928),(sign*.111,.012,.515),'hips')
        bone('shin.'+side,(sign*.111,.012,.515),(sign*.109,0,.143),'thigh.'+side)
        bone('foot.'+side,(sign*.109,0,.143),(sign*.109,.14,.045),'shin.'+side)
    bpy.ops.object.mode_set(mode='OBJECT')
    rig.select_set(False)
    return rig


def merge_by_surface(rig):
    for name, meshes in parts.items():
        bpy.ops.object.select_all(action='DESELECT')
        for obj in meshes: obj.select_set(True)
        obj = meshes[0]
        bpy.context.view_layer.objects.active = obj
        if len(meshes) > 1: bpy.ops.object.join()
        obj.name = name
        modifier = obj.modifiers.new('Armature de marche','ARMATURE')
        modifier.object = rig
        obj.parent = rig
        obj.select_set(False)


def author_clips(rig):
    rig.animation_data_create()
    for name, frames in [('Idle',73),('Walk',31)]:
        action = bpy.data.actions.new(name)
        rig.animation_data.action = action
        poses = rig.pose.bones
        for frame in range(1,frames+1,3):
            phase = (frame-1)/(frames-1)*tau
            step = sin(phase)
            poses['hips'].location.y = .022*abs(step) if name=='Walk' else .004*sin(phase)
            poses['hips'].rotation_mode='XYZ'
            poses['hips'].rotation_euler.y = .062*cos(phase) if name=='Walk' else .012*sin(phase)
            poses['chest'].rotation_mode='XYZ'
            poses['chest'].rotation_euler.y = -.046*cos(phase) if name=='Walk' else -.016*sin(phase)
            poses['head'].rotation_mode='XYZ'
            poses['head'].rotation_euler.x = .024*cos(phase*2) if name=='Walk' else .018*sin(phase)
            for side, sign in [('L',1),('R',-1)]:
                swing = sign*step if name=='Walk' else 0
                rotations = {'thigh': .34*swing,'shin': -.44*max(0,swing), 'foot': .16*max(0,swing),
                    'upper_arm': -.28*swing,'forearm': .11+ .11*max(0,-swing)}
                for limb, angle in rotations.items():
                    pose = poses[limb+'.'+side]
                    pose.rotation_mode='XYZ'
                    pose.rotation_euler.x = angle
            for pose in poses:
                pose.keyframe_insert(data_path='rotation_euler',frame=frame,group=pose.name)
            poses['hips'].keyframe_insert(data_path='location',frame=frame,group='hips')
        track = rig.animation_data.nla_tracks.new()
        track.name = name
        strip = track.strips.new(name,1,action)
        strip.action_slot = action.slots[0]
        rig.animation_data.action = None
    bpy.context.scene.render.fps = 30
    bpy.context.scene.frame_start = 1
    bpy.context.scene.frame_end = 73
    bpy.context.scene.frame_set(1)


if __name__ == '__main__':
    output, source = map(lambda value: Path(value).resolve(),sys.argv[sys.argv.index('--')+1:])
    costume()
    face()
    rig = skeleton()
    merge_by_surface(rig)
    author_clips(rig)
    bpy.ops.wm.save_as_mainfile(filepath=str(source),compress=True)
    bpy.ops.export_scene.gltf(filepath=str(output),export_format='GLB', export_animation_mode='NLA_TRACKS',
        export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=7,export_animations=True)
