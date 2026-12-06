import { AdditiveBlending, BackSide, CanvasTexture, Color, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial } from 'three';

const noise = `
float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float billow(vec2 p) {
  float a=0.; float w=.56;
  for (int i=0; i<4; i++) { a+=noise(p)*w; p=mat2(1.59,1.14,-1.14,1.59)*p+13.4; w*=.48; }
  return a;
}`;

export function skyDome(detail = false) {
  const sky = new Mesh(new SphereGeometry(143, 38, 22), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { day: { value: 0 }, time: { value: 0 }, detail: { value: Number(detail) }, panorama: { value: null }, hasPanorama: { value: false } },
    vertexShader: `varying vec3 world; void main(){ world=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `
      varying vec3 world;
      uniform float day;
      uniform float time;
      uniform float detail;
      uniform sampler2D panorama;
      uniform bool hasPanorama;
      ${noise}
      void main(){
        vec3 d=normalize(world);
        float h=clamp(d.y*.9+.35,0.,1.);
        vec3 zenith=mix(vec3(.016,.022,.074),vec3(.11,.31,.64),day);
        vec3 horizon=mix(vec3(.105,.077,.171),vec3(.44,.67,.85),day);
        zenith=mix(zenith,vec3(.007,.015,.045),detail*(1.-day));
        horizon=mix(horizon,vec3(.107,.061,.099),detail*(1.-day));
        vec3 c=mix(horizon,zenith,smoothstep(.04,.79,h));
        vec3 sunset=normalize(vec3(.67,.03,-.57));
        float warmth=pow(max(0.,dot(d,sunset)),5.)*.9;
        c+=mix(vec3(.24,.052,.026),vec3(.21,.105,.038),day)*warmth;
        vec2 uv=vec2(atan(d.z,d.x)*4.3,d.y*6.4);
        float cloud=billow(uv+vec2(time*.013,6.1));
        float cloudMask=smoothstep(.42,.72,cloud)*(1.-smoothstep(-.16,.75,d.y));
        vec3 clouds=mix(vec3(.116,.127,.225),vec3(.56,.64,.78),day);
        clouds+=warmth*vec3(.20,.095,.075);
        c=mix(c,clouds,cloudMask*(.88-detail*.37));
        if (hasPanorama && day < .5) {
          float bearing=atan(d.x,-d.z)+.49;
          vec2 backdrop=vec2(.5+bearing/1.76,.79+d.y*1.45);
          vec2 feather=smoothstep(vec2(0.),vec2(.18,.24),min(backdrop,1.-backdrop));
          vec3 landscape=texture2D(panorama,clamp(backdrop,0.,1.)).rgb;
          c=mix(c,landscape,feather.x*feather.y);
        }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10;
  return sky;
}

let glowImage;
export function halo(color, size, opacity = .33) {
  if (!glowImage) {
    glowImage = document.createElement('canvas');
    glowImage.width = glowImage.height = 64;
    const context = glowImage.getContext('2d');
    const gradient = context.createRadialGradient(32,32,1,32,32,32);
    gradient.addColorStop(0,'rgba(255,255,255,.92)');
    gradient.addColorStop(.28,'rgba(255,255,255,.40)');
    gradient.addColorStop(1,'rgba(255,255,255,0)');
    context.fillStyle = gradient;
    context.fillRect(0,0,64,64);
  }
  const texture = new CanvasTexture(glowImage);
  const object = new Sprite(new SpriteMaterial({
    map: texture, color, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending, toneMapped: false,
  }));
  object.scale.set(size,size,1);
  return object;
}

export function fallingWater({ width = .76, drop = 5.3, tint = '#a9d8ff', rockLip = .48, density = .32 } = {}) {
  const sheet = new Mesh(new PlaneGeometry(width, drop, 8, 17), new ShaderMaterial({
    uniforms: { time: { value: 0 }, color: { value: new Color(tint) }, rockLip: { value: rockLip }, density: { value: density } }, transparent: true, depthWrite: false, side: DoubleSide,
    vertexShader: `varying vec2 tex;
      uniform float rockLip;
      void main(){
        tex=uv;
        vec3 p=position;
        p.z+=pow(1.-uv.y,rockLip>.6?.19:2.)*rockLip + sin(uv.x*13.)*.046;
        p.x*=mix(1.35,.86,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `
      varying vec2 tex; uniform float time; uniform float density; uniform vec3 color;
      void main(){
        float st=sin(tex.x*61.+sin(tex.y*20.+time*3.)*.8);
        float flow=sin(tex.y*31.+time*5.+st*1.7);
        float edge=smoothstep(0.,.16,tex.x)*(1.-smoothstep(.84,1.,tex.x));
        float taper=smoothstep(0.,.24,tex.y);
        float detail=sin(tex.y*69.+time*9.+tex.x*36.);
        float a=(density+.19*st+.13*flow+.075*detail)*edge*taper;
        gl_FragColor=vec4(color*(.69+flow*.18+detail*.07),a);
        #include <colorspace_fragment>
      }`,
  }));
  return sheet;
}

export function cliffMist() {
  const mist = new Mesh(new PlaneGeometry(96, 96), new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide, fog: false,
    uniforms: { time: { value: 0 }, color: { value: new Color('#af9dbb') } },
    vertexShader: `varying vec2 tex; void main(){ tex=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `
      varying vec2 tex;
      uniform float time;
      uniform vec3 color;
      ${noise}
      void main(){
        float cloud=billow(tex*vec2(16.,11.)+vec2(time*.021,-time*.012));
        float edge=1.-smoothstep(.24,.51,length(tex-.5));
        float cover=smoothstep(.35,.76,cloud)*edge;
        gl_FragColor=vec4(color,cover*.57);
        #include <colorspace_fragment>
      }`,
  }));
  mist.rotation.x = -Math.PI / 2;
  return mist;
}
