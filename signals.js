'use strict';

// The HTML controls and both renderers share positions in a unit rectangle.
function createSignals(field, move) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const play=document.querySelector('#play');
  const cyan='#48cdea', gold='#ffad51', mint='#5af1cb', violet='#b186ff';
  let nodes=[], edges=[], layers=0, step=0;
  let width=1,height=1,dpr=1,time=0,clock=0,phase=0,previous=0,frame=0;
  let playing=false, visible=true, drift=0;
  const canvas=document.createElement('canvas');
  field.append(canvas);
  const ctx=canvas.getContext('2d');
  let gpu;
  function node(x,y,z,color,energy,radius=1){
    const n={x,y,z,color,energy,radius};
    nodes.push(n);
    return n;
  }
  function edge(a,b,layer,strength,color=cyan) {
    edges.push({a,b,layer,strength,color});
    layers=Math.max(layers,layer+1);
  }
  function scene(data) {
    nodes=[];edges=[];layers=0;
    step=data.step;
    const {token,vector,position,weights,scores,chosen}=data;
    const y=i=>(i+.5)/7;
    const source=(i,hot)=>node(.222,y(i),0,hot?gold:cyan,hot ? .97:.32,.66);
    if (step===1) {
      const start=source(token,true);
      const id=node(.45,.5,0,gold,1,1.3);
      edge(start,id,0,1,gold);
      vector.forEach((v,i)=>{
        const color=v>0?mint:violet;
        edge(id,node(.77,(i+.5)/6,0,color,Math.abs(v),.95),1,Math.abs(v),color);
      });
    } else if (step===2) {
      const out=node(.79,.5,0,gold,1,1.5);
      const high=Math.max(...weights);
      weights.forEach((w,i)=>{
        const hot=w===high;
        const color=hot?gold:cyan;
        const relay=node(.52,y(i),0,color,w/high,.55+w/high*.72);
        edge(source(i,hot),relay,0,w/high,color);
        edge(relay,out,1,w/high,color);
      });
    } else {
      const odds=step===3, loop=step===4;
      const right=odds ? .65:loop ? .71:.865;
      let prior=Array.from({length:7},(_,i)=>source(i,i===5 || i===3));
      const count=odds?2:3;
      for(let l=0;l<count;l++) {
        const col=Array.from({length:7},(_,i)=>{
          const hot=i===3 || i===5 || (l>0 && i===6);
          const z=1.35*Math.sin(2.42*i+l*.9);
          const x=.22+(right-.22)*(l+1)/(count+1)+.018*z;
          const yy=.5+(y(i)-.5)*(.85+.16*Math.cos(l*3))-.018*z;
          return node(x,yy,z,hot?gold:l===1?mint:cyan,hot ? .92:.27+.22*Math.cos(i+l),hot?1.09:.78);
        });
        prior.forEach((a,i)=>col.forEach((b,j)=>{
          if (j<i) return;
          const hot=(i===3 || i===5 || i===6) && (i===j || j===6);
          edge(a,b,l,hot ? .94:i===j ? .45:.055,hot?gold:l===1?mint:cyan);
        }));
        prior=col;
      }
      if (odds) {
        scores.forEach((v,i)=>{
          const color=i===chosen?gold:cyan;
          edge(prior[6],node(right,(i+.5)/3,0,color,v/100,1),count,v/100,color);
        });
      } else {
        const out=node(loop?right-.055:right,.5,0,gold,1,loop?1.3:0);
        prior.forEach((n,i)=>edge(n,out,count,i===6?1:.1,i===6?gold:cyan));
        if(loop){
          const turn=node(.47,.975,0,mint,.8,.62);
          edge(out,turn,count+1,.88,mint);
          edge(turn,nodes[6],count+2,.88,mint);
        }
      }
    }
    gpu?.update();
    phase=0;
    drift=reduced.matches || playing?0:1;
    draw();
    wake();
  }
  function resize(){
    width=Math.max(1,field.clientWidth);
    height=Math.max(1,field.clientHeight);
    dpr=Math.min(devicePixelRatio,1.8,Math.sqrt(1500000/(width*height)));
    canvas.width=Math.round(width*dpr);
    canvas.height=Math.round(height*dpr);
    ctx?.setTransform(dpr,0,0,dpr,0,0);
    gpu?.update();
    draw();
  }
  // Start with Canvas immediately. Keep it if WebGL2 is unavailable or lost.
  function paint() {
    if (!ctx) return;
    ctx.clearRect(0,0,width,height);
    function dot(x,y,c,r){
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(x*width,y*height,r,0,Math.PI*2);ctx.fill();
    }
    for (const {a,b,color,layer,strength} of edges) {
      const m=(a.x+b.x)*.5;
      ctx.strokeStyle=color;ctx.globalAlpha=.12+.7*strength;
      ctx.beginPath();ctx.moveTo(a.x*width,a.y*height);
      ctx.bezierCurveTo(m*width,a.y*height,m*width,b.y*height,b.x*width,b.y*height);ctx.stroke();
      const f=phase*layers-layer,g=1-f;
      if(f>=0 && f<=1)dot(g*g*g*a.x+3*g*f*m+f*f*f*b.x,(g*g*g+3*g*g*f)*a.y+(f*f*f+3*g*f*f)*b.y,color,1+2*strength);
    }
    ctx.globalAlpha=1;
    for(const n of nodes){
      if (!n.radius) continue;
      ctx.shadowBlur=15;ctx.shadowColor=n.color;
      dot(n.x,n.y,n.color,n.radius*(width<500?4:7));
      dot(n.x,n.y,'#fff',n.radius*1.6);
    }
    ctx.shadowBlur=0;
  }
  async function upgrade() {
    const target=document.createElement('canvas');
    if(!target.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))return;
    const [T,{webgl}]=await Promise.all([import('./assets/vendor/three/three.module.min.js'),import('./network-gpu.js')]);
    const camera=new T.PerspectiveCamera(30,1,.1,100);
    camera.position.z=20;
    // The largest view has 7 input positions, three sheets of 7 and an output.
    const spheres=Array.from({length:30},()=>({pos:new T.Vector3(),color:new T.Color(),alpha:0}));
    const strands=Array.from({length:96},()=>({curve:new T.CubicBezierCurve3(),color:new T.Color(),alpha:0,from:{}}));
    const renderer=webgl(target,spheres,strands);
    let sized='';
    function update(){
      const key=[width,height,dpr].join('/');
      if (key!==sized) {
        renderer.resize(width,height,dpr);
        camera.aspect=width/height;
        camera.fov=T.MathUtils.radToDeg(2*Math.atan(.4/camera.aspect));
        camera.updateProjectionMatrix();
        sized=key;
      }
      spheres.forEach((s,i)=>{
        const n=nodes[i];
        if (!n) {s.alpha=0;return}
        const k=16*(1-n.z/20);
        s.pos.set((n.x-.5)*k,(.5-n.y)*k/camera.aspect,n.z);
        s.color.setStyle(n.color,T.LinearSRGBColorSpace);
        s.radius=n.radius*Math.max(.14,Math.min(.22,96/width));
        s.energy=n.energy;
        s.layer=0;
        s.alpha=n.radius?1:0;
        n.point=s.pos;
      });
      strands.forEach((s,i)=>{
        const e=edges[i];
        if (!e) {s.alpha=0;return}
        const {a,b,layer,strength,color}=e;
        s.alpha=strength<.12 ? .54:1;
        s.energy=strength;
        s.color.setStyle(color,T.LinearSRGBColorSpace);
        s.from.layer=layer;
        const {v0,v1,v2,v3}=s.curve;
        v0.copy(a.point);v3.copy(b.point);
        v1.copy(v0);v1.x=(v0.x+v3.x)*.5;
        v2.copy(v3);v2.x=v1.x;
      });
      renderer.update();
    }
    target.addEventListener('webglcontextlost',()=>{
      gpu=null;target.remove();canvas.hidden=false;draw();
    },{once:true});
    update();
    renderer.draw(camera,phase*layers,clock);
    field.append(target);
    canvas.hidden=true;
    gpu={update,draw:()=>renderer.draw(camera,phase*layers,clock)};
  }
  function draw(){
    if(!nodes.length)return;
    if(gpu)gpu.draw();
    else paint();
  }
  function wake(){
    if (!frame && visible && !document.hidden && (playing || drift>0)) frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=0;
    if(!visible || document.hidden)return;
    if(previous && now-previous<15){wake();return}
    const dt=previous?Math.min(.075,(now-previous)/1000):0;
    previous=now;
    if(!reduced.matches)clock+=dt;
    if(playing){
      time=Math.min(5,time+dt/4.2);
      move(time);
      phase=time===5?1:time%1;
      if(time===5)pause();
    }else if(drift>0){
      drift=Math.max(0,drift-dt/3.5);
      phase=1-drift;
    }
    draw();wake();
  }
  function label(){
    play.textContent=playing?'Ⅱ Pause':time>=5?'↻ Replay':'▶ Play';
  }
  function pause(){
    cancelAnimationFrame(frame);
    frame=previous=drift=0;playing=false;label();
  }
  function seek(t,scrub=false){
    if (scrub) pause();
    time=t;
    phase=t>=5?1:t%1;
    label();draw();
  }
  function toggle(){
    if(playing){pause();return}
    previous=drift=0;playing=true;label();wake();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;previous=0;wake()}).observe(field);
  new ResizeObserver(resize).observe(field);
  document.addEventListener('visibilitychange',()=>{previous=0;wake()});
  reduced.addEventListener('change',pause);
  resize();
  upgrade().catch(error=>console.warn('Using the Canvas diagram.',error));
  return {scene,seek,pause,toggle};
}
