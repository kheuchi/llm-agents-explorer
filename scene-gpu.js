import * as T from './assets/vendor/three/three.module.min.js';

// The sphere uses real surface normals. The filaments and glints ride on top of it.
const coreVertex = `
  varying vec3 vNormal, vLocal, vTint;
  varying float vLevel;
  attribute float level;
  void main() {
    vLocal = position;
    vNormal = normalMatrix * normal;
    vTint = instanceColor;
    vLevel = level;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
  }`;
const coreFragment = `
  varying vec3 vNormal, vLocal, vTint;
  varying float vLevel;
  uniform float clock;
  void main(){
    vec3 n = normalize(vNormal);
    vec3 p = vLocal;
    float rim = pow(1.-abs(n.z),2.);
    float d = dot(n,normalize(vec3(-.38,.55,.74)));
    float a = sin(6.*p.x+sin(7.*p.y+clock)+p.z*3.) +
              sin(8.*p.y-1.6*clock+sin(4.*p.x+2.*p.z));
    float veins = pow(1.-abs(sin(8.*p.z+1.6*a+clock)),8.);
    float pool = max(.0,.4+.4*a);
    float kernel = pow(max(n.z,0.),15.);
    vec3 c = vTint*(.08+.3*max(d,0.)+.21*pool+veins*.5+rim*3.2+kernel*1.35);
    c *= .56+.72*vLevel;
    c += vec3(.9,.96,1.)*(pow(max(d,0.),35.)*.9+rim*.58+kernel*.54);
    gl_FragColor = vec4(c,1.);
  }`;

// Signal time is in layer units. Contributions fix brightness and direction
// of travel stays input → output even for inhibitory (negative) weights.
const wave = `
  uniform float phase;
  uniform float clock;
  float pulse(float path) {
    float lag = phase - path;
    return exp(-abs(lag)*35.) + .42*exp(-abs(lag-.03)*10.);
  }`;
const filamentVertex = wave + `
  attribute vec3 tint;
  attribute float path, strength, opacity;
  varying vec4 vColor;
  void main(){
    float heat = pulse(path)*strength;
    vColor = vec4(tint + heat*.41, opacity * (.21 + .6*strength + heat*.85));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;
const sparkVertex = wave + `
  attribute vec3 tint;
  attribute float path, strength, opacity, size, kind;
  uniform float scale;
  varying vec4 vColor;
  varying float blur;
  void main(){
    vec3 p = position;
    float flicker = .66+.33*sin(2.2*clock+size*98.+path*217.);
    float energy = pulse(path)*strength;
    float radius = size;
    blur = 0.;
    float light = 0.;
    if (kind < .5) {
      // Flecks of dust suspended at different depths.
      p.y += .07*sin(clock*.4+p.x*4.);
      light = opacity*flicker;
    } else if (kind < 1.5) {
      // Scatter and bright moving fronts on the axon paths.
      light = opacity*(.13+.7*strength+energy*2.35)*flicker;
      radius += energy*6.;
      p.y += .018*sin(13.*clock+path*19.+size);
    } else if (kind < 2.5) {
      // Node halos.
      light = opacity*(.11+strength*.32+.24*energy);
      blur = 1.;
    } else {
      // Orbiting particle shell, with independent azimuth and inclination.
      float angle = path*6.28318 + clock*(.19+size*.09);
      float y = sin(45.2*size+path*830.);
      float r = sqrt(max(0.,1.-y*y));
      vec3 dir = vec3(cos(angle)*r,y,sin(angle)*r);
      p += dir * opacity * (1.13+.5*fract(path*27.3));
      light = (.15+strength*.82)*flicker;
      radius *= .85 + opacity*.65;
    }
    vec4 pos = modelViewMatrix * vec4(p,1.);
    gl_Position = projectionMatrix * pos;
    gl_PointSize = clamp(radius*scale / max(1.,-pos.z),1.,420.);
    vColor = vec4(tint+vec3(.22*energy),light);
  }`;
const sparkFragment = `
  varying float blur;
  varying vec4 vColor;
  void main(){
    float r = length(gl_PointCoord-.5)*2.;
    if (r>1.) discard;
    float k = mix(1.-smoothstep(.06,1.,r),pow(1.-r,3.),blur);
    gl_FragColor = vec4(vColor.rgb,vColor.a*k);
  }`;

function attributes(geometry,fields,count) {
  for (const [name,n] of Object.entries(fields)) {
    const attr = new T.BufferAttribute(new Float32Array(count*n),n);
    geometry.setAttribute(name,attr.setUsage(T.DynamicDrawUsage));
  }
  return geometry.attributes;
}
function changed(attrs) {
  for (const attr of Object.values(attrs)) attr.needsUpdate = true;
}

export function webgl(canvas,nodes,edges) {
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene = new T.Scene();
  const uniforms = {phase:{value:0},clock:{value:0},scale:{value:1}};
  const sphere = new T.SphereGeometry(1,38,26);
  const levels = new T.InstancedBufferAttribute(new Float32Array(nodes.length),1);
  sphere.setAttribute('level',levels);
  const cores = new T.InstancedMesh(sphere,new T.ShaderMaterial({
    uniforms,vertexShader:coreVertex,fragmentShader:coreFragment
  }),nodes.length);
  const light = {uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false};
  const strands = new T.BufferGeometry();
  const fields = {position:3,tint:3,path:1,strength:1,opacity:1};
  const segments = 24;
  const wires = attributes(strands,fields,edges.length*segments*2);
  const lines = new T.LineSegments(strands,new T.ShaderMaterial({
    ...light,vertexShader:filamentVertex,
    fragmentShader:'varying vec4 vColor; void main(){gl_FragColor=vColor;}'
  }));
  const dust = 900, perEdge = 44, perNode = 60;
  const clouds = new T.BufferGeometry();
  const max = dust + edges.length*perEdge + nodes.length*(perNode+1);
  const particles = attributes(clouds,{...fields,size:1,kind:1},max);
  const sparks = new T.Points(clouds,new T.ShaderMaterial({
    ...light,vertexShader:sparkVertex,fragmentShader:sparkFragment
  }));
  for (const mesh of [cores,lines,sparks]) {
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  const matrix = new T.Matrix4(), p = new T.Vector3();
  // Constant seeds keep the same dust and particle positions while editing.
  let seed = 17;
  const random = () => (seed = seed*16807%2147483647)/2147483647;
  const jitter = Array.from({length:max},()=>[random(),random(),random(),random()]);
  for (let i=0;i<dust;i++) {
    particles.position.setXYZ(i,random()*30-15,random()*21-10.5,random()*20-15);
    particles.tint.setXYZ(i,.44,.74,.96);
    particles.opacity.setX(i,.17+random()*.55);
    particles.size.setX(i,.8+random()**3*3.6);
  }

  function update() {
    let count = dust, segment = 0, visible = 0;
    function write(attr,id,point,color,path,strength,opacity) {
      attr.position.setXYZ(id,point.x,point.y,point.z);
      attr.tint.setXYZ(id,color.r,color.g,color.b);
      attr.path.setX(id,path);
      attr.strength.setX(id,strength);
      attr.opacity.setX(id,opacity);
    }
    function emit(point,color,path,strength,opacity,size,kind) {
      write(particles,count,point,color,path,strength,opacity);
      particles.size.setX(count,size);
      particles.kind.setX(count++,kind);
    }
    for (const node of nodes) {
      const {pos,radius,color,energy,alpha,layer} = node;
      if (alpha<.01) continue;
      const r = radius*alpha;
      matrix.makeScale(r,r,r).setPosition(pos);
      cores.setMatrixAt(visible,matrix);
      cores.setColorAt(visible,color);
      levels.setX(visible++,energy);
      emit(pos,color,layer,energy,alpha,r*550,2);
      for (let j=0;j<perNode;j++) {
        const [u,v] = jitter[count];
        emit(pos,color,u,energy,r,.9+v*1.9,3);
      }
    }
    cores.count = visible;
    cores.instanceMatrix.needsUpdate = levels.needsUpdate = true;
    if (cores.instanceColor) cores.instanceColor.needsUpdate = true;
    for (const edge of edges) {
      const {curve,color,energy,alpha,layer} = edge;
      if (alpha<.01) continue;
      for (let j=0;j<=segments;j++) {
        const t = j/segments;
        curve.getPoint(t,p);
        for (let k=0;k<(j===0||j===segments?1:2);k++) {
          write(wires,segment++,p,color,layer+t,energy,alpha);
        }
      }
      for (let j=0;j<perEdge;j++) {
        const [u,v,w,s] = jitter[count], t = (j+u)/perEdge;
        curve.getPoint(t,p);
        const scatter = .035+.19*s**4;
        p.y += (v-.5)*scatter;
        p.z += (w-.5)*scatter;
        emit(p,color,layer+t,energy,alpha,.6+1.9*v,1);
      }
    }
    strands.setDrawRange(0,segment);
    clouds.setDrawRange(0,count);
    changed(wires); changed(particles);
  }
  return {
    update,
    resize(w,h,dpr) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(w,h,false);
      uniforms.scale.value = dpr*Math.max(12,Math.min(28,w/44));
    },
    draw(camera,phase,clock) {
      uniforms.phase.value = phase;
      uniforms.clock.value = clock;
      renderer.render(scene,camera);
    }
  };
}
