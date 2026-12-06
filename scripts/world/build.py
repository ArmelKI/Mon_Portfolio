"""Author the portfolio's real-time environments in Blender and export GLB."""
from collections import defaultdict
from math import cos, sin, tau
from pathlib import Path
from random import Random
import sys

import bpy
from mathutils import Vector

OUT = Path(sys.argv[sys.argv.index("--") + 1]).resolve() if "--" in sys.argv else Path("public/assets/world")
OUT.mkdir(parents=True, exist_ok=True)

PALETTE = {
    "rock": ("50394c", .96), "rock_mid": ("6d4e50", .95), "rock_edge": ("8b6156", .92),
    "clay": ("b46436", .91), "clay_warm": ("d68c4e", .88), "clay_shadow": ("874421", .92),
    "sand": ("a97b51", .94), "sand_lit": ("c69a68", .91), "moss": ("587048", .89),
    "moss_dark": ("304b37", .92), "moss_lit": ("829452", .88), "wood": ("573529", .83),
    "wood_lit": ("855234", .8), "stone": ("a6a0a9", .86), "stone_dark": ("564f66", .9),
    "stone_light": ("d4bc9e", .83), "plaster": ("e0ceb1", .85), "ink": ("24253a", .77),
    "slate": ("3f4b65", .87), "slate_hi": ("65758b", .88), "glass": ("437e9b", .26),
    "vermilion": ("b33535", .69), "vermilion_dark": ("662332", .79), "cream": ("f1d8ae", .88),
    "pink": ("d681b8", .86), "pink_hi": ("f6aed5", .79), "pink_lo": ("9d558f", .9),
    "fabric": ("985143", .94), "turquoise": ("367a79", .9), "gold": ("c69a46", .46),
    "amber": ("ffc164", .48), "cyan": ("62bcf2", .4), "violet": ("9a70f7", .44),
    "room": ("252635", .62), "room_trim": ("44435b", .71), "display": ("273748", .28),
    "floor": ("48435c", .55), "rail": ("898fa5", .41), "water": ("689ec7", .45),
}
LUMINOUS = {"amber": .52, "cyan": .65, "violet": .72}

def linear(component):
    x = int(component, 16) / 255
    return x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4

def material(name):
    hex_color, roughness = PALETTE[name]
    color = tuple(linear(hex_color[i:i+2]) for i in (0, 2, 4))
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    if name in LUMINOUS:
        shader.inputs["Emission Color"].default_value = (*color, 1)
        shader.inputs["Emission Strength"].default_value = LUMINOUS[name]
    if name in {"gold", "rail"}:
        shader.inputs["Metallic"].default_value = .38
    return mat

class Model:
    def __init__(self, seed):
        self.parts = defaultdict(lambda: ([], []))
        self.random = Random(seed)

    def mesh(self, name, verts, faces):
        v, f = self.parts[name]
        offset = len(v)
        v.extend(verts)
        f.extend(tuple(offset + item for item in face) for face in faces)

    def loft(self, mat, sections):
        segments = len(sections[0])
        verts = [point for ring in sections for point in ring]
        faces = [tuple(reversed(range(segments)))]
        for layer in range(len(sections) - 1):
            base = layer * segments
            faces += [(base+i, base+(i+1)%segments, base+segments+(i+1)%segments, base+segments+i) for i in range(segments)]
        end = (len(sections)-1) * segments
        faces.append(tuple(range(end, end+segments)))
        self.mesh(mat, verts, faces)

    def panel(self, mat, x, y, z, width, depth, height, bevel=.05):
        shade = min(width, depth, height, bevel * 3) / 3
        def ring(level, w, d):
            hw, hd = w / 2, d / 2
            return [(x+dx, y+dy, level) for dx,dy in [
                (-hw+shade,-hd),(hw-shade,-hd),(hw,-hd+shade),(hw,hd-shade),
                (hw-shade,hd),(-hw+shade,hd),(-hw,hd-shade),(-hw,-hd+shade)]]
        self.loft(mat, [ring(z,width-shade,depth-shade), ring(z+shade,width,depth),
                        ring(z+height-shade,width,depth), ring(z+height,width-shade,depth-shade)])

    def ellipse(self, mat, x, y, z, rx, ry, rz, segments=9):
        rings = []
        for latitude in (-1.54, -.8, -.37, 0, .39, .87, 1.54):
            rings.append([(x + rx*cos(latitude)*cos(i*tau/segments),
                           y + ry*cos(latitude)*sin(i*tau/segments), z + rz*sin(latitude)) for i in range(segments)])
        self.loft(mat, rings)

    def beam(self, mat, start, end, size, sides=6, taper=1):
        a,b = Vector(start), Vector(end)
        axis = (b-a).normalized()
        normal = axis.cross(Vector((0,0,1)))
        if normal.length < .02:
            normal = axis.cross(Vector((0,1,0)))
        normal.normalize()
        cross = axis.cross(normal)
        self.loft(mat, [[tuple(center + (normal*cos(i*tau/sides)+cross*sin(i*tau/sides))*size*scale)
                        for i in range(sides)] for center,scale in [(a,1),(b,taper)]])

    def arch(self, mat, x, y, ground, width, height, depth):
        shoulder = height - width / 2
        outline = [(x-width/2, ground), (x+width/2, ground)]
        outline += [(x+cos(i*tau/20)*width/2, ground+shoulder+sin(i*tau/20)*width/2) for i in range(11)]
        self.loft(mat, [[(a,y+offset,b) for a,b in outline] for offset in (-depth/2,depth/2)])

    def tree(self, x, y, s, spring=False):
        wood = "wood" if spring else "wood_lit"
        self.beam(wood, (x,y,0), (x-.2*s,y+.13*s,2.4*s), .26*s, 9, .53)
        for i in range(8):
            angle = i*tau/8 + self.random.uniform(-.26,.26)
            bx,by = x+cos(angle)*s*self.random.uniform(.8,1.55), y+sin(angle)*s*self.random.uniform(.7,1.25)
            bz = s*self.random.uniform(2.5,3.8)
            self.beam(wood, (x-.14*s, y+.08*s, (1.3+i*.14)*s), (bx,by,bz), .12*s, 7,.25)
            colors = ("pink_lo", "pink", "pink_hi") if spring else ("moss_dark", "moss", "moss_lit")
            for j,color in enumerate(colors):
                self.ellipse(color,bx+self.random.uniform(-.33,.33)*s,by,bz+(j-.3)*.29*s,
                             s*(.9-j*.12),s*(.68-j*.08),s*(.53-j*.07))

    def island(self, top):
        count=56
        radii = [10.7 + .62*cos(i*tau*5/count)+self.random.uniform(-.31,.31) for i in range(count)]
        rings = []
        for level, scale in [(-5.4,.51),(-4.3,.77),(-2.7,.89),(-.83,1.02),(-.18,1.0),(0,.91)]:
            rings.append([(radii[i]*scale*cos(i*tau/count), radii[i]*scale*sin(i*tau/count),
                          level + (self.random.uniform(-.3,.3) if level < -.2 else 0)) for i in range(count)])
        for k in range(len(rings)-1):
            for i in range(count):
                color = self.random.choice(("rock","rock","rock_mid")) if k < 2 else self.random.choice(("rock_mid","rock_edge","rock_mid"))
                j = (i+1)%count
                self.mesh(color,[rings[k][i],rings[k][j],rings[k+1][j],rings[k+1][i]],[(0,1,2,3)])
        for i in range(count):
            self.mesh(top,[(0,0,0),rings[-1][i],rings[-1][(i+1)%count]],[(0,1,2)])
        for i in range(150):
            x,y = self.random.uniform(-10,10), self.random.uniform(-10,10)
            if x*x+y*y > 80:
                continue
            z=.008
            color = self.random.choice((top,top,"rock_edge" if top=="sand" else "moss_dark"))
            stretch=self.random.uniform(.08,.26)
            self.mesh(color,[(x,y,z),(x+stretch,y+.10,z),(x+.19,y+.18,z),(x-.13,y+.07,z)],[(0,1,2,3)])

    def tiles(self, x, y, size_x, size_y, step=.58):
        for row in range(int(size_y/step)):
            for column in range(int(size_x/step)):
                color=self.random.choice(("stone","stone","stone_light","stone_dark"))
                ox=x-size_x/2+step*(column+.5)
                oy=y-size_y/2+step*(row+.5)
                self.panel(color, ox,oy,.006,step-.03,step-.036,.045,.02)

    def ring(self, mat, x, y, z, radius, thickness, segments=48):
        points = [(x+radius*cos(i*tau/segments),y+radius*sin(i*tau/segments),z) for i in range(segments)]
        for a,b in zip(points,points[1:]+points[:1]):
            self.beam(mat,a,b,thickness,7)

    def lantern(self,x,y,z,color="amber"):
        self.beam("ink",(x,y,0),(x,y,z),.055,7)
        self.panel("ink",x,y,z-.24,.35,.27,.12)
        self.panel(color,x,y,z-.12,.235,.21,.33)
        self.panel("ink",x,y,z+.21,.35,.3,.10)
        self.ellipse("gold",x,y,z+.34,.06,.06,.075,7)

    def export(self, filename):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        for name, (vertices,faces) in self.parts.items():
            mesh=bpy.data.meshes.new(name)
            mesh.from_pydata(vertices,[],faces)
            mesh.update()
            obj=bpy.data.objects.new(name,mesh)
            mesh.materials.append(material(name))
            bpy.context.collection.objects.link(obj)
        bpy.ops.export_scene.gltf(filepath=str(OUT/(filename+".glb")), export_format="GLB",
                                  export_yup=True, export_animations=False, export_lights=False,
                                  export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7)

def bobo():
    m=Model(165)
    m.island("sand")
    m.panel("clay",0,2,0,9.5,4.3,2.2,.2)
    m.panel("clay_warm",0,2,2.03,9.68,4.52,.23,.09)
    m.panel("clay_shadow",0,2.5,2.2,9.0,3.5,.30,.15)
    for x,w,h in [(-3.2,1.6,4.7),(0,2.35,6.6),(3.25,1.5,4.4)]:
        def tower(z,width,depth):
            return [(x+dx*width,1.2+dy*depth,z) for dx,dy in [
                (-.42,-.5),(.42,-.5),(.5,-.35),(.5,.4),(.38,.5),(-.38,.5),(-.5,.4),(-.5,-.35)]]
        m.loft("clay_warm",[tower(0,w,1.83),tower(.35,w,1.8),tower(h-.22,w*.53,.9),tower(h,w*.44,.73)])
        for z in [1.1,1.75,2.42,3.03,3.66,4.24,4.85,5.43,6.02]:
            if z>=h-.18: break
            tw=w*(1-(.45*z/h))
            for frac in (-.38,.08,.42):
                xx=x+tw*frac
                m.beam("wood",(xx,.93-z*.018,z),(xx+.07,.11+z*.035,z+.06),.06,5,.64)
            for side in (-1,1):
                m.beam("wood",(x+side*tw*.39,1.44,z),(x+side*(tw*.55+.33),1.48,z+.07),.054,5,.7)
        m.arch("ink",x,.375,2.7 if h>5 else 2.46,.31,.52,.025)
        for side in (-1,1):
            m.beam("clay_shadow",(x+side*w*.17,.89,h-.02),(x+side*w*.14,.83,h+.43),.069,5,.5)
    for x in [-4.6,-2.36,-1.62,1.62,2.37,4.6]:
        m.loft("clay_shadow",[[(x+a,y,.02) for a,y in [(-.29,-.65),(.29,-.65),(.19,.2),(-.19,.2)]],
                              [(x+a,y,2.25) for a,y in [(-.13,-.25),(.13,-.25),(.12,.2),(-.12,.2)]]])
    m.arch("clay_shadow",0,.22,.07,1.28,1.87,.13)
    m.arch("wood",0,.13,.12,.87,1.55,.09)
    for index in range(8):
        xx=-4.5+index*1.25
        m.panel("clay",xx,4.12,2.18,.37,.45,.43,.09)
    for x,y,s in [(-7.3,2.5,1.16),(6.9,3.5,1.12),(-7.15,-3.35,.96),(6.55,-4.75,.71),(-3.8,6.1,.69)]:
        m.tree(x,y,s)
    for x,y,cover in [(-3.0,-5.7,"fabric"),(3.75,-4.0,"cream"),(5.35,-4.47,"turquoise")]:
        for dx in (-.69,.69):
            for dy in (-.52,.52):
                m.beam("wood_lit",(x+dx,y+dy,0),(x+dx,y+dy,1.75),.057,6)
        m.loft(cover,[[(x-.79,y-.65,1.68),(x+.79,y-.65,1.68),(x+.79,y+.65,1.68),(x-.79,y+.65,1.68)],
                      [(x-.63,y-.6,1.85),(x+.63,y-.6,1.85),(x+.63,y+.6,1.85),(x-.63,y+.6,1.85)]])
        m.panel("wood",x,y-.1,.64,1.36,.74,.15,.043)
        for i in range(4):
            m.ellipse(m.random.choice(("gold","clay","turquoise")),x-.48+i*.3,y-.1,.84,.13,.13,.09)
    for x,y in [(-4.82,-2.2),(4.5,-1.89),(1.8,-7.2)]:
        m.lantern(x,y,1.58)
    return m

def roof(m, x, y, z, w, d):
    count=32
    # Raised eaves and long swept corners shape the tiled pagoda silhouette.
    def ring(s, height, sweep):
        out=[]
        for i in range(count):
            angle=i*tau/count
            xx=cos(angle); yy=sin(angle)
            factor=max(abs(xx),abs(yy))
            xx/=factor; yy/=factor
            corner=abs(xx*yy)**5
            out.append((x+xx*w*s,y+yy*d*s,z+height+corner*sweep))
        return out
    m.loft("slate",[ring(1,.02,.22),ring(1.02,.16,.28),ring(.78,.30,.15),ring(.49,.59,.07),ring(.36,.69,.01)])
    for i in range(count):
        aa=ring(1.01,.12,.27)[i]; bb=ring(.39,.69,.02)[i]
        m.beam("slate_hi",aa,bb,.032,5,.62)
    for i in range(count):
        perimeter=ring(1.02,.105,.27)
        m.beam("vermilion_dark",perimeter[i],perimeter[(i+1)%count],.059,6)

def chiba():
    m=Model(617)
    m.island("moss")
    m.tiles(0,-2.9,3.2,8.8,.52)
    m.panel("stone",0,1,.02,5.6,4.5,.42,.18)
    for index, (width, z) in enumerate([(2.83,.4),(2.3,2.02),(1.83,3.47),(1.39,4.79)]):
        depth=width*.81
        m.panel("vermilion",.35,1.45,z,width*1.65,depth*1.55,1.04,.10)
        for cx in (-.53,-.18,.18,.53):
            px=.35+width*cx
            m.panel("cream",px,1.45-depth*.79,z+.23,width*.25,.07,.61,.03)
            for j in (0,1,2):
                m.panel("vermilion_dark",px+width*(j-1)*.063,1.45-depth*.84,z+.22,.04,.055,.65)
        roof(m,.35,1.45,z+1.01,width,depth)
    m.beam("gold",(.35,1.45,6.34),(.35,1.45,7.35),.087,8,.35)
    for i in range(5): m.ellipse("gold",.35,1.45,6.5+.14*i,.23-.028*i,.23-.028*i,.045,10)
    for x,y,s in [(-5.6,2.5,1.05),(6,2.5,.87),(-6.8,-2.4,.73),(5.4,-3.5,.83),(3.9,6.6,.72),(-3.4,6.2,.89)]:
        m.tree(x,y,s,True)
    for x in (-1.38,1.38):
        m.beam("vermilion",(x,-5.72,.1),(x*.95,-5.72,2.47),.13,10,.89)
        m.beam("ink",(x,-5.72,0),(x,-5.72,.42),.16,9)
        m.lantern(x*1.87,-4.4,1.38)
    m.panel("vermilion",-0.0,-5.72,2.28,3.49,.24,.21)
    m.beam("ink",(-1.92,-5.72,2.65),(1.92,-5.72,2.65),.14,8)
    for side in (-1,1):
        m.beam("ink",(side*1.9,-5.72,2.65),(side*2.15,-5.72,2.83),.124,7,.54)
    return m

def mansard(m,x,y,z,w,d):
    ring=lambda a,b,c:[(x-a,y-b,c),(x+a,y-b,c),(x+a,y+b,c),(x-a,y+b,c)]
    m.loft("slate",[ring(w,d,z),ring(w*.87,d*.72,z+1.35),ring(w*.48,d*.32,z+1.66)])
    for xx in range(round(-w)+1,round(w),2):
        m.arch("stone_light",x+xx,y-d*.82,z+.23,.62,.78,.26)
        m.arch("glass",x+xx,y-d*.96,z+.30,.34,.49,.06)
        m.beam("slate_hi",(x+xx-.44,y-d*.84,z+.82),(x+xx,y-d*.63,z+1.13),.07,5)
        m.beam("slate_hi",(x+xx+.44,y-d*.84,z+.82),(x+xx,y-d*.63,z+1.13),.07,5)

def nancy():
    m=Model(184)
    m.island("stone_dark")
    m.tiles(0,-2.3,13,9.1,.7)
    for x,y,w in [(0,2.65,11.0),(-6.9,.9,2.25),(6.9,.9,2.25)]:
        m.panel("stone_light",x,y,0,w,3.25,3.7,.10)
        for z in (.17,1.32,2.55,3.63):
            m.panel("plaster",x,y-.03,z,w+.16,3.42,.15,.04)
        front=y-1.64
        bays=9 if w>3 else 2
        for i in range(bays):
            xx=x+(i-(bays-1)/2)*(w/(bays+.3))
            for z in (.38,1.63,2.76):
                m.arch("plaster",xx,front-.036,z,.66,.82,.16)
                m.arch("glass",xx,front-.134,z+.075,.43,.66,.043)
                m.panel("gold",xx,front-.153,z+.25,.014,.025,.5,.006)
                m.panel("stone",xx,front-.11,z-.06,.72,.26,.08,.03)
        mansard(m,x,y,3.72,w*.52,1.73)
    for side in (-1,1):
        x=side*5.45
        for xx in (x-1.12,x+1.12):
            m.panel("stone_light",xx,-3.9,.04,.29,.45,2.65)
            m.ellipse("gold",xx,-3.9,2.8,.12,.11,.14)
        arch = [(x+cos(i*tau/28)*1.12,-3.91,2.03+sin(i*tau/28)*1.03) for i in range(15)]
        for a,b in zip(arch,arch[1:]): m.beam("gold",a,b,.08,6)
        for i in range(11):
            a=x-1+i*.2
            m.beam("gold",(a,-3.91,.1),(a,-3.91,2.1+.92*(1-((a-x)/1.12)**2)),.032,5,.86)
    for x,y in [(-6.8,-4.46),(6.8,-4.46),(-4.8,0),(4.8,0)]:
        m.lantern(x,y,1.95)
    m.panel("stone_light",0,-3.15,.06,1.05,.82,.83,.10)
    m.ellipse("stone",0,-3.15,1.39,.24,.18,.56)
    m.ellipse("stone",0,-3.15,1.94,.13,.12,.14)
    for x,y,s in [(-7.2,5.6,.82),(7.2,5.6,.94),(6.86,-6.0,.62),(-6.94,-5.5,.72)]:
        m.tree(x,y,s)
    return m

def timber_house(m, x,y,w,d,h, color):
    m.panel("plaster",x,y,0,w,d,h,.07)
    top=h+w*.51
    m.loft(color,[[(x-w*.57,y-d*.56,h),(x+w*.57,y-d*.56,h),(x+w*.57,y+d*.56,h),(x-w*.57,y+d*.56,h)],
                  [(x-.11,y-d*.61,top),(x+.11,y-d*.61,top),(x+.11,y+d*.61,top),(x-.11,y+d*.61,top)]])
    f=y-d*.51
    m.mesh("cream",[(x-w*.49,f,h),(x+w*.49,f,h),(x,f,top-.11)],[(0,1,2)])
    for z in [.13,1.04,2.06,h-.12]:
        m.beam("wood",(x-w*.5,f-.035,z),(x+w*.5,f-.035,z),.07,5)
    for dx in (-w*.49,0,w*.49):
        m.beam("wood",(x+dx,f-.035,.13),(x+dx,f-.035,h),.075,5)
    for sign in (-1,1):
        for start,end in [((x,f-.052,h-.01),(x+sign*w*.49,f-.052,h+.02)),
                          ((x,f-.042,top-.12),(x+sign*w*.49,f-.042,h+.02)),
                          ((x+sign*w*.43,f-.039,1.08),(x+sign*w*.08,f-.039,2.02))]:
            m.beam("wood",start,end,.078,6)
        for z in (1.25,2.21):
            m.panel("wood_lit",x+sign*w*.24,f-.065,z,.54,.11,.54)
            m.panel("amber",x+sign*w*.24,f-.13,z+.065,.37,.061,.41)
            m.panel("wood",x+sign*w*.24,f-.17,z+.1,.036,.034,.36)
    m.arch("wood",x,f-.08,.07,.51,.81,.115)

def schiltigheim():
    m=Model(916)
    m.island("moss")
    m.tiles(0,-2.5,14,7,.68)
    for x,y,w,d,h,col in [(-4.45,2.36,3.2,3.3,3.1,"vermilion_dark"),(-1,2.7,3.0,3.8,3.64,"slate"),
                           (2.12,2.26,2.6,3.8,3.1,"vermilion_dark"),(4.96,2.82,2.9,3.5,4,"slate")]:
        timber_house(m,x,y,w,d,h,col)
    for x in (-6.5,6.7):
        m.tree(x,4,.83)
        m.lantern(x,-1.55,1.58)
    # Tram has a rounded continuous envelope, inset windows, and steel rail.
    for y in (-2.43,-3.5):
        m.beam("rail",(-7.8,y,.078),(7.8,y,.078),.036,5)
    m.panel("cream",1.3,-2.96,.28,5.4,1.03,1.04,.28)
    m.panel("slate",1.3,-2.96,1.31,5.43,1.04,.22,.22)
    m.panel("violet",1.3,-2.96,.34,5.4,1.06,.12)
    for i in range(8): m.panel("glass",-1.02+i*.66,-3.50,.68,.51,.043,.48,.06)
    for x in (-.73,3.28):
        for y in (-3.46,-2.47): m.ellipse("ink",x,y,.27,.20,.105,.20)
    m.panel("stone_light",0,-6.9,.04,5.14,1.6,.48,.20)
    for side in (-1,1):
        m.panel("stone",0,-6.9+side*.74,.52,5.14,.20,.55,.09)
        for i in range(8): m.panel("stone_light",-2.4+i*.69,-6.9+side*.75,.97,.16,.25,.17)
    m.tree(-6.9,-4.58,.82)
    m.tree(6.31,-4.75,.83)
    return m

def interior(is_lab):
    m=Model(447 if is_lab else 399)
    m.panel("floor",0,0,-.45,24,20.2,.45,.2)
    m.panel("room",0,9,.0,24,1,7.4,.15)
    for x in (-11.6,11.6): m.panel("room",x,0,0,.65,19,7.18,.14)
    for x in (-9.3,-5,0,5,9.3):
        m.panel("room_trim",x,8.35,0,.28,.44,7.2)
        m.panel("glass",x,8.39,1.62,3.72,.13,4.01,.04)
        m.panel("slate",x,8.03,2,3.51,.06,3.29,.04)
        for i in range(13):
            bx=x+m.random.uniform(-1.73,1.73)
            h=m.random.uniform(.15,1.5)
            m.panel("ink",bx,7.98,2.04,.13,.06,h,.008)
            m.panel(m.random.choice(("cyan","amber","violet")),bx,7.941,2.205,.044,.026,.057,.006)
    for x in (-10,0,10):
        for y in (-7.2,-2.2,3,7.2):
            m.panel("ink",x,y,6.3,7.7,.15,.14)
            m.panel("amber" if is_lab else "violet",x,y,6.26,4.9,.09,.055,.017)
    for x in range(-11,12,2):
        m.panel("room_trim", x,-.7,.008,.03,18,.005,.002)
    m.ring("room_trim",0,2.4,6.12,3.8,.21,56)
    m.ring("cyan" if is_lab else "amber",0,2.4,5.98,3.74,.063,56)
    m.ring("cyan" if is_lab else "amber",0,2.4,6.08,3.95,.055,56)
    for i in range(5):
        x=-9.2+4.55*i
        m.panel("room_trim",x,8.15,5.76,3.77,.22,.21)
        m.panel("amber",x,8.012,5.80,3.5,.05,.056,.008)
        for k in range(5):
            m.panel("room_trim",x-1.6+k*.8,8.00,2.02,.105,.055,3.48)
    if is_lab:
        for x,y in [(-4,1.2),(4,1.2),(0,-4.3)]:
            m.panel("room",x,y,.88,5.1,2.27,.26,.18)
            for side in (-1,1):
                m.panel("ink",x+side*2,y,0,.29,1.52,1.0,.09)
            m.panel("cyan",x,y-1.11,1.0,4.8,.044,.06,.008)
        for i,x in enumerate((-5.7,-2.7,2.3,5.67)):
            m.panel("ink",x,1.83,1.5,2.37,.19,1.54,.12)
            m.panel("display",x,1.71,1.65,2.12,.04,1.24,.04)
            for j in range(6):
                m.panel("cyan",x-.78+j*.26,1.677,1.86,.125,.024,.15+(j%3)*.13,.006)
        m.ellipse("cream",-2.54,-4.5,1.57,.35,.31,.40)
        m.ellipse("cream",-2.54,-4.58,2.05,.45,.34,.36)
        m.ellipse("ink",-2.54,-4.84,2.07,.36,.15,.24)
        for x in (-2.67,-2.41):
            m.ellipse("cyan",x,-4.96,2.08,.075,.025,.066)
        for x,y in [(-5.3,-1.17),(5.4,-1.26),(-2.2,-4.97)]:
            m.ellipse("room_trim",x,y,.71,.43,.33,.13)
            m.beam("rail",(x,y,.03),(x,y,.64),.075,8)
            m.ellipse("room_trim",x,y-.26,1.04,.34,.079,.37)
            for i in range(5):
                a=i*tau/5
                m.beam("rail",(x,y,.12),(x+cos(a)*.37,y+sin(a)*.37,.095),.041,6)
        for x in (-7.7,7.7):
            m.panel("wood",x,3.38,.1,1.4,.6,3.41,.11)
            for z in (.52,1.14,1.78,2.40,3.02):
                m.panel("amber",x,3.01,z-.06,1.24,.033,.039,.007)
                for j in range(6):
                    m.panel(m.random.choice(("cream","vermilion_dark","slate","gold")),x-.52+j*.19,3.31,z,.112,.44,m.random.uniform(.27,.53),.011)
        m.panel("ink",.97,-4.25,1.17,2.42,1.43,.12,.05)
        for i in range(15):
            m.panel("cyan",-.10+i*.15,-4.21,1.3,.033,1.04,.008,.003)
    else:
        for index,x in enumerate((-8.5,-4.25,0,4.25,8.5)):
            m.panel("room",x,2.45,.02,3.66,2.18,.37,.19)
            m.panel("violet",x,1.36,.10,3.42,.066,.09,.016)
            m.panel("ink",x,3.22,.36,3.49,.43,3.71,.19)
            m.panel("room_trim",x,2.98,.82,3.32,.08,2.88,.085)
        m.ring("amber",0,2.4,.048,5.85,.024,70)
        m.ring("violet",0,2.4,.052,6.06,.022,64)
        for sign in (-1,1):
            xx=sign*9.39
            for i in range(8):
                m.panel("room_trim",xx,4.2+i*.45,.0,2.1,.48,.10+i*.18,.05)
                m.panel("amber",xx,3.99+i*.45,.07+i*.18,1.9,.031,.040,.008)
            m.beam("rail",(xx-sign*.96,4.1,.85),(xx-sign*.96,7.65,2.38),.048,8)
        m.panel("room",0,-4.5,.01,5.79,1.43,.48,.17)
        m.panel("violet",0,-5.22,.125,5.65,.042,.062,.015)
    for x,y in [(-9.57,6.4),(9.77,6.1),(-9.4,-6.77)]:
        m.panel("room_trim",x,y,.01,.9,.9,.86,.20)
        for i in range(12):
            a=i*tau/12
            m.beam("moss",(x,y,.82),(x+.67*cos(a),y+.65*sin(a),1.78+(i%3)*.28),.046,6,.45)
            m.ellipse("moss_dark",x+.5*cos(a),y+.48*sin(a),1.71+(i%3)*.27,.32,.28,.16)
    return m

def pavilion():
    m=Model(238)
    m.panel("stone_dark",0,0,-.4,22,18,.4,.18)
    m.tiles(0,0,20,16,.67)
    for scale,level in [(1.0,4.65),(.93,4.88),(.75,5.06)]:
        m.ring("wood_lit",0,1.1,level,7.6*scale,.18,60)
    m.ring("amber",0,1.1,4.46,7.48,.065,64)
    for i in range(10):
        angle=i*tau/10
        x,y=7.6*cos(angle),1.1+7.6*sin(angle)
        m.beam("wood",(x,y,0),(x,y,4.75),.19,9,.61)
        m.beam("wood_lit",(x,y,4.02),(x*.70,(y-1.1)*.70+1.1,4.985),.11,9,.46)
        if i not in (6,7,8):
            m.lantern(x*.89,(y-1.1)*.89+1.1,1.42)
    m.panel("wood",1.3,-.25,.78,5.6,1.54,.21,.23)
    m.panel("amber",1.3,-1.04,.91,4.9,.027,.039,.008)
    for x in (-.81,3.34): m.panel("ink",x,-.25,0,.32,1.15,.82,.068)
    m.panel("ink",.97,.24,.99,1.38,.57,.11,.08)
    m.panel("slate",.97,.53,1.05,1.4,.12,.91,.08)
    m.panel("display",.97,.466,1.15,1.22,.04,.68,.04)
    m.ring("gold",3.17,-.37,1.04,.39,.07,36)
    m.ellipse("glass",3.17,-.37,1.5,.4,.4,.4,14)
    for x,y,s in [(-7.3,1.95,.91),(7.7,2.72,.87),(-6.51,-4.59,.66),(6.69,-5.22,.61)]:
        m.tree(x,y,s)
    m.panel("water",-4.9,1.6,.044,2.35,3.63,.045,.02)
    return m

def avatar():
    m=Model(283)
    m.ellipse("ink",0,0,1.08,.32,.203,.49)
    m.ellipse("room_trim",0,.04,1.48,.29,.26,.23)
    m.ellipse("wood_lit",0,-.015,1.7,.207,.19,.228)
    m.ellipse("ink",0,.01,1.84,.215,.19,.15)
    for i in range(14):
        angle=i*tau/14
        m.ellipse("ink",.18*cos(angle),.146*sin(angle),1.85+m.random.uniform(.01,.08),.078,.075,.075,7)
    for sign in (-1,1):
        m.beam("slate",(sign*.13,0,1),(sign*.17,0,.285),.116,9,.69)
        m.ellipse("ink",sign*.16,-.056,.13,.106,.17,.10,8)
        m.beam("ink",(sign*.258,0,1.39),(sign*.415,.015,.88),.096,8,.69)
        m.ellipse("wood_lit",sign*.419,.012,.82,.070,.062,.10,7)
    m.ellipse("slate",0,.235,1.17,.239,.181,.339)
    m.ellipse("ink",0,.357,1.05,.198,.071,.15,9)
    m.beam("violet",(-.10,.405,1.20),(.10,.405,1.20),.018,6)
    return m

if __name__ == "__main__":
    for name, build in [
        ("bobo", bobo), ("chiba", chiba), ("nancy", nancy), ("schiltigheim", schiltigheim),
        ("lab", lambda:interior(True)), ("showroom", lambda:interior(False)), ("contact", pavilion), ("avatar", avatar),
    ]:
        print("Authoring", name, flush=True)
        build().export(name)
