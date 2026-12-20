import * as T from './assets/vendor/three/three.module.min.js';
import {webgl} from './network-gpu.js';
import {sizes, cues} from './network-model.js';

const clamp = (x,min,max) => Math.min(max,Math.max(min,x));
const cyan = new T.Color(.14,.79,1);
const gold = new T.Color(1,.49,.115);
const blue = new T.Color(.14,.36,.95);
const mint = new T.Color(.23,.97,.86);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const byId = id => document.getElementById(id);
const letters = ['','A','B',''];

export function createView(onPick) {
  const view = byId('view'), labels = byId('labels');
  const camera = new T.PerspectiveCamera(26,1,.1,100);
  const projected = new T.Vector3();
  const nodes = [], edges = [];
  let width, height, dpr, backend, state, selection, previousSelection;
  let elapsed=0, phase=.36, running=!reduced.matches, once=false, frameId, last=0;
  let focus=0, yaw=0, pitch=0, zoom=1, dirty=true, shown=true;
  const time = byId('time');
  function label(cls,name,button=false) {
    const el = document.createElement(button?'button':'span');
    el.className = cls;
    el.textContent = name;
    labels.append(el);
    return el;
  }
  const headers = ['Clues','Layer A','Layer B','Result'].map(s=>label('depth',s));
  const layers = sizes.map((n,l) => Array.from({length:n},(_,i)=>{
    const editable = l===1 || l===2;
    const name = editable ? letters[l]+(i+1) : l===0 ? cues[i] : ['Money','River'][i];
    const node = {layer:l,index:i,pos:new T.Vector3(),color:new T.Color(),name,
      element:label(editable?'node':'text',editable?'':name,editable),editable};
    if (editable) {
      const tooltip = document.createElement('span');
      tooltip.textContent = name;
      node.element.append(tooltip);
      node.element.setAttribute('aria-label','Inspect neuron '+name);
      node.element.onclick = ()=>onPick(l,i);
    }
    nodes.push(node);
    return node;
  }));
  for (const to of nodes) {
    if (!to.layer) continue;
    for (const from of layers[to.layer-1]) {
      edges.push({from,to,color:new T.Color(),curve:new T.CubicBezierCurve3(
        from.pos,new T.Vector3(),new T.Vector3(),to.pos)});
    }
  }
  const detail = label('text lit','');
  const inputNames = layers[1].map(()=>label('text',''));
  const detailTitle = label('depth','');
  const product = label('product','');
  function screen(pos) {
    projected.copy(pos).project(camera);
    return [(1+projected.x)*width/2,(1-projected.y)*height/2];
  }

  // On devices without WebGL2 the same graph and camera feed a small 2D painter.
  function fallback(canvas) {
    const ctx = canvas.getContext('2d');
    const rgb = c=>'rgb('+[c.r,c.g,c.b].map(n=>Math.round(n*255)).join(',')+')';
    return {
      update(){},
      resize(w,h,r){canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r)},
      draw(cam,t) {
        ctx.clearRect(0,0,width,height);
        for (const e of edges) {
          if (!e.alpha) continue;
          const {v0,v1,v2,v3}=e.curve;
          ctx.beginPath();ctx.moveTo(...screen(v0));
          ctx.bezierCurveTo(...screen(v1),...screen(v2),...screen(v3));
          ctx.strokeStyle = ctx.fillStyle = rgb(e.color);
          ctx.globalAlpha = e.alpha*(.2+.63*e.energy);
          ctx.stroke();
          if (t>=e.from.layer && t<e.to.layer && e.energy>0) {
            ctx.beginPath();ctx.arc(...screen(e.curve.getPoint(t-e.from.layer)),3,0,Math.PI*2);ctx.fill();
          }
        }
        for (const n of nodes) {
          if (!n.alpha) continue;
          const [x,y]=screen(n.pos), r = n.radius*width*zoom/(16-9*focus);
          ctx.globalAlpha = n.alpha;
          const g = ctx.createRadialGradient(x,y,0,x,y,r*1.8);
          g.addColorStop(0,'white');g.addColorStop(.38,rgb(n.color));g.addColorStop(1,'transparent');
          ctx.fillStyle = g;ctx.fillRect(x-2*r,y-2*r,4*r,4*r);
        }
        ctx.globalAlpha=1;
      }
    };
  }
  function setup(simple=false) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    view.querySelector('canvas')?.remove();
    view.prepend(canvas);
    if (!simple && canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})) {
      try {
        backend = webgl(canvas,nodes,edges);
        canvas.addEventListener('webglcontextlost',()=>setup(true),{once:true});
        byId('mode').textContent='3D signal path';
      } catch {setup(true);return}
    } else {
      backend = fallback(canvas);
      byId('mode').textContent='Canvas view';
    }
    resize();
  }
  function resize() {
    width = view.clientWidth; height = view.clientHeight;
    if (!width || !height) return;
    dpr = Math.min(devicePixelRatio,1.8,Math.sqrt(2000000/(width*height)));
    backend.resize(width,height,dpr);
    camera.aspect = width/height;
    camera.fov = T.MathUtils.radToDeg(2*Math.atan(8/(20*camera.aspect)));
    camera.updateProjectionMatrix();
    dirty=true; wake();
  }
  function selectedNode() {
    const pick = selection || previousSelection;
    return pick && layers[pick.layer][pick.index];
  }
  function geometry() {
    const pick = selectedNode();
    const span = Math.min(12.5,8.35/camera.aspect);
    const base = width<560 ? .245 : .20;
    const spacing = clamp(5.2-750/width,2.88,3.42);
    const fan = Math.min(5.3,3.54/camera.aspect);
    for (const node of nodes) {
      const {layer:l,index:i} = node;
      const isTarget = node===pick;
      const incoming = pick && l===pick.layer-1;
      const v = state.values[l][i];
      const offset = i/(sizes[l]-1)-.5;
      const depth = Math.sin(i*2.35+l*.76);
      const x = (l-1.5)*spacing + Math.abs(offset)*depth*.32;
      const spread = l===1 ? 1 : l===3 ? .49 : .83;
      const y = -offset*span*spread;
      node.pos.set(
        T.MathUtils.lerp(x,incoming?-1.9:1.55,focus),
        T.MathUtils.lerp(y,incoming?-offset*fan:0,focus),
        depth*(l===0 || l===3 ? .65 : 1.32)*(1-focus)
      );
      node.alpha = incoming || isTarget ? 1 : 1-focus;
      node.radius = T.MathUtils.lerp(base*(.81+.38*Math.min(1,v)),isTarget ? .68 : .074,focus);
      node.energy = Math.min(v,1);
      const winner = l===3 && v>.5;
      const hot = (l===0&&v===1) || winner || v>.55;
      node.color.copy(hot ? gold : l===2 ? mint : cyan);
      if (incoming) node.color.lerp(i===(selection || previousSelection).source ? gold : cyan,focus);
      if (isTarget) node.color.lerp(gold,focus);
      node.element.classList.toggle('lit',hot);
    }
    for (const edge of edges) {
      const {to,from,curve} = edge;
      const value = state.values[from.layer][from.index];
      const product = value*state.model[to.layer-1][to.index].weights[from.index];
      const inspected = to===pick, chosen = inspected && from.index===(selection || previousSelection).source;
      const hot = product>.35 && to.energy>.45;
      edge.energy = clamp(Math.abs(product),0,1);
      edge.alpha = inspected ? 1 : (1-focus)**2;
      edge.color.copy(hot?gold:product<0?blue:cyan);
      if (inspected) edge.color.lerp(chosen?gold:cyan,focus);
      const s = .24*Math.cos((to.index+2)*from.index+to.layer)*(1-focus);
      curve.v1.copy(from.pos); curve.v1.x+=1.38; curve.v1.y+=s;
      curve.v2.copy(to.pos); curve.v2.x-=1.38; curve.v2.z-=s;
    }
    backend.update();
  }

  function place(el,x,y,offset='-50%') {
    if (el.hidden) el.hidden = false;
    el.style.transform = 'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) translate('+offset+',-50%)';
  }
  function project() {
    const distance = (20-11.4*focus)/zoom;
    const sway = .12*Math.sin(elapsed*.34)*(1-focus);
    const angle = yaw-.12*(1-focus)+sway;
    camera.position.set(distance*Math.sin(angle)*Math.cos(pitch),
      distance*Math.sin(pitch),distance*Math.cos(angle)*Math.cos(pitch));
    const shift = height<430 ? -.15 : -.08;
    camera.lookAt(0,shift,0);
    camera.updateMatrixWorld();
    const pick = selectedNode();
    for (const node of nodes) {
      const el = node.element;
      if (focus>.25) {if (!el.hidden) el.hidden=true;continue}
      const [x,y] = screen(node.pos);
      if (node.editable) place(el,x,y);
      else {
        const input = node.layer===0;
        const pad = Math.max(12,width*.023);
        place(el,input?Math.max(width<470 ? 49:57,x-pad):Math.min(width-(width<470?37:48),x+pad),
          y,input?'-100%':'0%');
      }
    }
    const showTitles = focus<.18 && zoom<1.17 && Math.abs(yaw)<.6 && Math.abs(pitch)<.24;
    headers.forEach((el,i)=>{
      if (el.hidden===showTitles) el.hidden=!showTitles;
      if (showTitles) place(el,screen(layers[i][0].pos)[0],Math.max(58,height*.13));
    });
    inputNames.forEach((el,i)=>{
      if (focus<.75 || !pick || i>=sizes[pick.layer-1]) { if (!el.hidden) el.hidden=true;return }
      const node = layers[pick.layer-1][i];
      const [x,y] = screen(node.pos);
      el.textContent = node.name+' '+state.values[node.layer][i].toFixed(width<560 && !node.editable ? 0:2);
      el.classList.toggle('lit',(selection || previousSelection).source===i);
      place(el,Math.max(width<560?50:86,x-16),y,'-100%');
    });
    if (pick && focus>.75) {
      const [x,y] = screen(pick.pos);
      const gap = Math.min(height*.32,18+width*.133*zoom);
      detail.textContent = pick.name+' → '+state.values[pick.layer][pick.index].toFixed(3);
      detailTitle.textContent = state.model[pick.layer-1][pick.index].fn;
      place(detail,x,y+gap);
      place(detailTitle,x,y-gap);
      const {layer,index,source} = selection || previousSelection;
      const v = state.values[layer-1][source];
      const w = state.model[layer-1][index].weights[source];
      product.textContent = v.toFixed(3)+' × '+w.toFixed(2)+' = '+(v*w).toFixed(3);
      if (width>=520 && Math.abs(yaw)<.52 && Math.abs(pitch)<.24 && zoom<1.17) {
        const edge = edges.find(e=>e.to===pick && e.from.index===source);
        const [px,py] = screen(edge.curve.getPoint(.37));
        place(product,px,py+(py<y?-24:24));
      } else product.hidden=true;
    } else if (!detail.hidden) detail.hidden=detailTitle.hidden=product.hidden=true;
  }
  function wake() {
    if (!frameId && shown && !document.hidden) frameId=requestAnimationFrame(frame);
  }
  // Don't spend additional GPU time on displays that refresh above 60 Hz.
  const interval = 1000/60;
  let nextFrame=0;
  function frame(now) {
    frameId=0;
    if (!state || !shown || document.hidden) return;
    if (!dirty && !cameraMoved && last && now<nextFrame-.6 && (running || focus!==(selection?1:0))) {
      wake();
      return;
    }
    nextFrame = (!last || dirty || cameraMoved || nextFrame<=now-interval ? now : nextFrame)+interval;
    const dt = last ? Math.min((now-last)/1000,.065) : 0;
    last = now;
    const goal = selection?1:0;
    if (focus!==goal) {
      focus += (goal-focus)*(1-Math.exp(-dt*5.8));
      if (Math.abs(goal-focus)<.004 || reduced.matches) focus=goal;
      dirty=true;
    }
    if (running) {
      if (!reduced.matches) elapsed += dt;
      phase+=dt*.64;
      if (phase>=3) {
        if (once) {phase=3;play(false)}
        else phase%=3;
      }
    }
    if (dirty) geometry();
    if (dirty || cameraMoved || (running && !reduced.matches && focus<1)) project();
    dirty=cameraMoved=false;
    const signal = selection ? selection.layer-1+phase/3 : phase;
    backend.draw(camera,signal,elapsed);
    time.value = Math.round(phase*1000);
    time.style.setProperty('--progress',phase/3*100+'%');
    if (running || focus!==goal) wake();
  }
  function play(start,single=false) {
    running=start;once=single;last=0;
    if (running && phase>=3) phase=0;
    byId('play').textContent = running?'Ⅱ Pause':'▶ Play';
    wake();
  }
  let cameraMoved=true;
  function home() { yaw=0;pitch=0;zoom=1;cameraMoved=true;wake() }
  function magnify(ratio) {zoom=clamp(zoom*ratio,.7,2.1);cameraMoved=true;wake()}
  function orbit(dx,dy) {yaw+=dx;pitch=clamp(pitch+dy,-1.18,1.18);cameraMoved=true;wake()}
  byId('home').onclick = home;
  byId('near').onclick = ()=>magnify(1.16);
  byId('far').onclick = ()=>magnify(1/1.16);
  byId('play').onclick = ()=>play(!running);
  byId('trace').onclick = ()=>{phase=0;play(true,true)};
  time.oninput=()=>{phase=Number(time.value)/1000;play(false)};
  function updateHint() {
    const inactive = selection && state.values[selection.layer-1][selection.source]===0;
    byId('hint').textContent = inactive ? 'Input is 0 · Its weight has no effect' : document.body.classList.contains('expanded')?
      'Drag to orbit · Scroll to zoom · Esc to exit' : selection ?
      'Gold marks the input you can adjust' : 'Drag to orbit · Select a neuron in layer A or B';
  }
  function expand() {
    const expanded=document.body.classList.toggle('expanded');
    byId('expand').setAttribute('aria-pressed',String(expanded));
    byId('expand').title=byId('expand').ariaLabel=expanded?'Exit expanded view':'Expand view';
    updateHint();
  }
  byId('expand').onclick=expand;
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !document.querySelector('dialog[open]')) {
      if (document.body.classList.contains('expanded')) expand();
      else if (selection) onPick(null);
    }
  });
  view.addEventListener('keydown',e=>{
    const action = {ArrowLeft:()=>orbit(-.12,0),ArrowRight:()=>orbit(.12,0),
      ArrowUp:()=>orbit(0,.1),ArrowDown:()=>orbit(0,-.1),
      '+':()=>magnify(1.16),'=':()=>magnify(1.16),'-':()=>magnify(1/1.16),Home:home}[e.key];
    if (action) {e.preventDefault();action()}
  });
  view.addEventListener('wheel',e=>{
    if (!document.body.classList.contains('expanded') && !e.shiftKey) return;
    e.preventDefault(); magnify(Math.exp(-e.deltaY*.001));
  },{passive:false});
  const pointers = new Map();
  function separation() {
    const [a,b]=pointers.values();
    return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
  }
  view.addEventListener('pointerdown',e=>{
    if (e.target.closest('button')) return;
    view.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  });
  view.addEventListener('pointermove',e=>{
    const prev=pointers.get(e.pointerId);
    if (!prev) return;
    const old = pointers.size===2 ? separation():0;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if (old) magnify(separation()/old);
    else orbit((prev.x-e.clientX)*.008,(e.clientY-prev.y)*.008);
  });
  view.addEventListener('lostpointercapture',e=>pointers.delete(e.pointerId));
  new ResizeObserver(resize).observe(view);
  new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;last=0;if (shown) wake()}).observe(view);
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  reduced.addEventListener('change',()=>play(false));
  setup();
  play(running);
  return (next,pick,refocus=false)=>{
    state=next;
    previousSelection=selection || previousSelection;
    selection=pick;
    updateHint();
    dirty=true;
    if (refocus) {home();phase=0}
    wake();
  };
}
