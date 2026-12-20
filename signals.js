'use strict';

// A schematic inference pass. Geometry is illustrative and uses the walkthrough's toy vocabulary.
(() => {
  const panel = document.querySelector('.theater');
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) { panel.hidden = true; return; }
  const scrub = panel.querySelector('input');
  const play = panel.querySelector('button');
  const label = panel.querySelector('output');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cyan = '#77eaff', gold = '#ffb563', white = '#fff6e3';
  const cues = ['The question enters', 'Text splits into tokens', 'Layers combine context', 'Choose a continuation', 'Feed the answer back'];
  let time = 0, running = false, previous = 0, request, visible = true;
  const clamp = x => Math.min(1, Math.max(0, x));

  function render() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, devicePixelRatio);
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr);
      canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const compact = matchMedia('(max-width:705px)').matches;
    const width = compact ? 470 : 1060, height = compact ? 500 : 346;
    ctx.scale(w/width,h/height);
    const {city,scores} = examples[country.value];
    const tokens = ['What','·is','·the','·capital','·of','·'+country.value,'?'];
    const stage = Math.min(4,Math.floor(time));
    const show = (x,y,text,size,color=white) => {
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.font = size + 'px Mono, monospace';
      ctx.fillText(text,x,y);
    };
    function dot([x,y],r,c,glow=0) {
      ctx.fillStyle = c;
      ctx.shadowColor = c; ctx.shadowBlur = glow;
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
      ctx.shadowBlur = 0;
    }
    // Cubic paths carry both the wire and the signal, including the return loop.
    function wire(a,b,c,d,color,alpha,phase) {
      ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.globalAlpha = alpha;
      ctx.beginPath(); ctx.moveTo(...a); ctx.bezierCurveTo(...b,...c,...d); ctx.stroke();
      ctx.globalAlpha = 1;
      if (phase < 0 || phase > 1) return;
      for (let k=7;k>=0;k--) {
        const f = Math.max(0,phase-k*.018), g = 1-f;
        ctx.globalAlpha = 1-k/8;
        dot(a.map((x,i)=>x*g*g*g+3*b[i]*g*g*f+3*c[i]*g*f*f+d[i]*f*f*f),3-k*.3,color,k?0:12);
      }
      ctx.globalAlpha = 1;
    }
    function connect(a,d,color,alpha,phase) {
      const x = (a[0]+d[0])/2;
      wire(a,[x,a[1]],[x,d[1]],d,color,alpha,phase);
    }

    const mid = compact ? 214 : 159;
    const dx = compact ? 47 : 107;
    const x0 = compact ? 116 : 225;
    const gap = compact ? 42 : 36;
    const sweep = clamp((time-1.6)/1.6);
    // Project four sheets of activations, with a slow change in viewing angle.
    function point(layer,row,z) {
      const yaw = .55 + .3*Math.sin(time*1.1);
      const depth = (z-3) * (compact ? 8 : 17);
      const perspective = 680/(680+depth*Math.cos(yaw));
      return [x0 + layer*dx + depth*Math.sin(yaw)*perspective,
        mid + ((row-3)*gap - depth*.32)*perspective];
    }
    for (let i=0;i<7;i++) {
      const hot = i===3 || i===5;
      const y = mid + (i-3)*gap;
      const x = compact ? 50 : 93;
      const color = hot ? gold : cyan;
      const arrival = clamp(time*1.9-i*.135);
      ctx.globalAlpha = .45+.55*arrival;
      show(x,y+5,time<.6 ? tokens[i].trim().replace('·','') : tokens[i],compact?16:18,hot?gold:white);
      ctx.globalAlpha = 1;
      connect([x+(compact?38:54),y],point(0,i,3),color,.36,(time-.72-i*.05)*1.6);
    }
    for (let l=0;l<4;l++) {
      const power = .15+.85*Math.exp(-Math.pow((sweep*4-l)*1.3,2));
      for (let i=0;i<7;i++) {
        const a = point(l,i,3);
        if (l<3) {
          for (let j=i;j<7;j++) {
            const hot = (i===3 || i===5) && j===6;
            connect(a,point(l+1,j,3),hot?gold:cyan,hot?.72:.08+.2*power,
              (hot || i===j) ? (time-1.58-l*.42-i*.014)/.46 : -1);
          }
        }
        for (let z=6;z>=0;z--) {
          const v = (Math.sin(7*i+2*l+19*z+country.selectedIndex)+1)/2;
          const p = point(l,i,z);
          const active = z===3;
          ctx.globalAlpha = active ? 1 : .22+.58*v*power;
          dot(p,active?3+power*2:1.2+v,active && (i===3||i===5||i===6)?gold:cyan,active?8:0);
        }
      }
    }
    const last = point(3,6,3);
    const selected = country.selectedIndex;
    const targetX = compact ? 339 : 800;
    Object.values(examples).forEach(({city:word},i)=>{
      const hot = i===selected && time>=3, color = hot?gold:cyan;
      const y = mid+(i-1)*(compact?78:74);
      connect(last,[targetX,y],color,hot?.85:.34,(time-2.95-i*.04)*2);
      const length = (compact?1.12:2.05);
      const progress = clamp((time-3)*2.1);
      const center = targetX+length*50;
      ctx.fillStyle = '#294554'; ctx.fillRect(targetX,y,length*100,4);
      ctx.fillStyle = color; ctx.fillRect(targetX,y,length*scores[i]*progress,4);
      show(center,y-12,word,compact?17:19,hot?gold:white);
      show(center,y+27,progress===1?scores[i]+'%':'···',compact?15:16,color);
    });
    const tailY = compact ? 410 : 315;
    const end = [targetX+(compact?112:205),mid+(selected-1)*(compact?78:74)];
    if (stage===4) {
      const turn = [width*.76,tailY];
      wire(end,[width+6,end[1]],[width,tailY],turn,gold,.8,(time-4)*3);
      wire(turn,[width*.3,tailY],[compact?48:93,tailY],[compact?48:93,mid+gap*3+13],
        gold,.8,(time-4.333)*1.65);
    }
    if (stage===4) {
      ctx.fillStyle = '#07121e';
      ctx.fillRect(width/2-110,tailY-10,220,36);
      show(width/2,tailY+7,city+(time>4.5?' .  →  stop':' →  .'),compact?20:19,gold);
    }
    if (compact) show(width/2,472,'Tokens → layers → next word',17,cyan);
    else {
      show(92,23,'TOKENS',13,cyan);
      show(386,23,'TRANSFORMER LAYERS',13,cyan);
      show(900,23,'TOY PROBABILITIES',13,cyan);
    }
    scrub.value = time*1000;
    label.textContent = cues[stage];
    scrub.setAttribute('aria-valuetext',cues[stage]);
  }

  function tick(now) {
    if (!running || !visible) return;
    if (previous) time = Math.min(5,time+Math.min(80,now-previous)/3200);
    previous = now;
    const step = Math.min(4,Math.floor(time));
    if (step !== position) showStep(step,true);
    render();
    if (time===5) setRunning(false);
    else request = requestAnimationFrame(tick);
  }
  function setRunning(value) {
    cancelAnimationFrame(request);
    running = value; previous = 0;
    play.textContent = value ? 'Ⅱ Pause' : time===5 ? '↻ Replay' : '▶ Play';
    if (running && visible) request = requestAnimationFrame(tick);
  }
  play.onclick = () => {
    if (time===5) time=0;
    setRunning(!running);
  };
  scrub.oninput = () => {
    time = Number(scrub.value)/1000;
    setRunning(false);
    showStep(Math.min(4,Math.floor(time)),true);
    render();
  };
  panel.addEventListener('seekstep',()=>{
    time = position===0 ? 0 : position+.8;
    setRunning(false);
    render();
  });
  new ResizeObserver(render).observe(canvas);
  new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting;
    setRunning(running);
  }).observe(canvas);
  document.fonts.ready.then(render);
  reduced.onchange = () => setRunning(false);
  render();
})();
