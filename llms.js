'use strict';

(() => {
  // A fixed vocabulary and a few made-up distributions keep the comparison reproducible.
  const examples = [
    {city:'Dakar',scores:[78,14,8],id:37,vector:[.8,-.4,.6,.1,-.7,.3]},
    {city:'Tokyo',scores:[5,92,3],id:52,vector:[-.1,.8,.2,-.4,.5,.9]},
    {city:'Rome',scores:[9,6,85],id:64,vector:[.2,.3,-.6,.6,.8,-.5]}
  ];
  const vocabulary = [
    [11,[.3,.8,-.4,.2,.1,-.6]], [4,[-.1,.4,.7,-.9,.2,.4]],
    [2,[-.4,-.7,.3,.5,-.4,.8]], [21,[.9,-.6,.3,.8,.2,-.1]],
    [6,[-.2,.8,.4,-.7,.3,-.6]], null, [8,[.4,.6,.1,-.8,.7,-.3]]
  ];
  // Each row is an illustrative, causal attention distribution in percent.
  const rows = [[100],[42,58],[27,31,42],[39,16,12,33],[11,8,7,52,22],
    [8,6,4,42,12,28],[7,4,3,31,5,45,5]];
  const steps = [
    ['Guess the reply', 'Your question is the prompt. Which city will the model favor?', 'Split the prompt',
      'Is it searching the web?', 'This simulation uses a fixed set of examples. A language model draws on patterns learned during training. An app can also give it a search tool.', 'Try a tool in History', 'index.html#final'],
    ['Pick a piece', 'Tap a token to see its numbers. A dot marks a space.', 'Follow attention',
      'Is a token a word?', 'It can be a word, part of one, or punctuation. A tokenizer assigns each piece an ID. The model uses that ID to look up a list of learned numbers, called an embedding.', 'More about tokens', 'https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens'],
    ['What can it see?', 'Attention mixes clues from the past and present. Tap a token to see which clues it uses.', 'See the odds',
      'Inside a Transformer', 'Attention mixes information from visible positions. A Transformer repeats this with many attention heads and layers. Other neural networks transform the mixtures. Here you see one invented head.', 'Step inside a neural network', 'network.html'],
    ['Which comes next?', '', 'Build the reply',
      'Can a likely answer be wrong?', 'Yes. These percentages describe how often a token would be sampled. They don’t measure truth. The real output vocabulary is much larger than these three cities.', 'Explore a prediction in 3D', 'network.html'],
    ['One piece at a time', 'The city joins the question as context. What will the model add next?', 'Start again',
      'Why does text stream?', 'An app can show a token as soon as it arrives. The model keeps extending the context until it emits a stop token or reaches a limit.', 'Try training a model', '#training']
  ];
  const el = selector => document.querySelector(selector);
  const country=el('#country'), pieces=el('.pieces'), result=el('#result');
  const route=[...document.querySelectorAll('.route button')];
  const activity=el('#activity'), next=el('#forward'), more=el('#more');
  const field=createSignals(el('#field'),setPosition);
  let index=0, step=0, token=5, position=6, guess=null, chosen=0, samples=0, reply=0;
  let time=0;
  const city = i=>examples[i].city;
  const tokens=()=>['What','·is','·the','·capital','·of','·'+country.value,'?'];
  const row = i => (i+.5)/7*100+'%';
  const chips = tokens().map((t,i)=>{
    const chip=document.createElement('button');
    chip.onclick=()=>{
      if (step===2) position=i;
      else token=i;
      jump(step===2?2:1);
    };
    pieces.append(chip);
    return chip;
  });
  const button = (parent,text,action)=>{
    const b=document.createElement('button');
    b.textContent=text;
    b.onclick=action;
    parent.append(b);
    return b;
  };
  function chooseGuess(i) {
    guess=i;
    jump(1);
    chips[token].focus({preventScroll:true});
  }
  function show() {
    const current=examples[index];
    const [title,prompt,action,deep] = steps[step];
    const words=tokens();
    const [id,vector]=vocabulary[token] || [current.id,current.vector];
    const weights=rows[position];
    const heading=[
      ['Your words','Model layers','Next token'],
      ['Tokens','Look up ID','Embedding'],
      ['Position','Attention share','Mix'],
      ['Context','Output scores','Chance'],
      ['Context','Predict again','Reply']
    ][step];
    el('.visual').dataset.step=step;
    el('#stage-title').textContent=title;
    el('#prompt').textContent=prompt;
    el('#back').disabled=step===0;
    el('#learn').textContent=deep+' ↗';
    next.textContent=action+(step===4?' ↺':' →');
    route.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
    document.querySelectorAll('.beam-labels span').forEach((el,i)=>el.textContent=heading[i]);
    chips.forEach((chip,i)=>{
      chip.textContent=step===0?words[i].replace('·',''):words[i];
      chip.setAttribute('aria-label',(step===2?'Show attention at ':'Inspect token ')+words[i].replace('·',''));
      chip.className=step===2 && i>position?'masked':step===0 && (i===3 || i===5)?'clue':'';
      chip.setAttribute('aria-pressed',String(step===1 && i===token || step===2 && i===position));
    });
    result.replaceChildren();
    activity.replaceChildren();
    if (step===0) {
      const spot=button(result,'?',()=>jump(3));
      spot.className='mystery';
      spot.setAttribute('aria-label','Reveal the prediction');
      examples.forEach(({city},i)=>{
        const b=button(activity,city,()=>chooseGuess(i));
        b.className='bet';
        b.setAttribute('aria-pressed',String(guess===i));
      });
    } else if (step===1) {
      result.innerHTML='<span class="id">#'+id+'</span><div class="vector">'+
        vector.map(v=>'<span class="'+(v<0?'negative':'positive')+'" style="--v:'+Math.abs(v)+'">'+v.toFixed(1)+'</span>').join('')+'</div>';
      activity.innerHTML='<div class="selected">'+words[token]+' <span>→ ID '+id+'</span></div>'+
        '<p>Each ID points to a list of numbers called an <strong>embedding</strong>.</p>';
    } else if (step===2) {
      result.innerHTML=weights.map((w,i)=>'<span class="portion" style="top:'+row(i)+'">'+w+'%</span>').join('')+
        '<span class="mix">'+words[position]+'</span>';
      const best=weights.indexOf(Math.max(...weights));
      activity.innerHTML='<div class="selected">'+words[position]+' <span>sees '+weights.length+' of 7</span></div>'+
        '<p>Most weight goes to <strong>'+words[best]+' ('+weights[best]+'%)</strong></p>';
    } else if (step===3) {
      el('#prompt').textContent=guess===null?'Sampling lets even a less likely city win. Try a few draws.':
        (guess===index?'You guessed it! ':'You picked '+city(guess)+'. ')+city(index)+' leads. Sample to give the others a chance.';
      result.innerHTML='<div class="scores">'+examples.map((e,i)=>
        '<div class="'+(chosen===i?'chosen':'')+'"><span>'+e.city+'</span><b>'+current.scores[i]+'%</b><i style="--score:'+current.scores[i]+'%"></i></div>').join('')+'</div>';
      activity.innerHTML='<div class="draw" role="status"></div><div class="picks"></div>';
      const picks=el('.picks');
      button(picks,'Top pick',()=>select(index,false));
      button(picks,'Sample ↻',()=>{
        let draw=Math.random()*100;
        const pick=current.scores.findIndex(n=>(draw-=n)<0);
        select(pick,true);
      });
      showDraw();
    } else {
      result.innerHTML='<div class="answer" aria-live="polite"></div>';
      activity.innerHTML='<div class="loop" aria-live="polite"></div>';
      showReply();
    }
    field.scene({step,token,position,weights,vector,chosen,scores:current.scores,reply});
    if (step===1 && guess!==null) el('#prompt').textContent='You picked '+city(guess)+'. Tap a token to see its numbers. A dot marks a space.';
  }
  function showDraw(){
    el('.draw').textContent=(samples?'Draw '+samples:'Top pick')+' → '+city(chosen)+(chosen!==index?' · incorrect':'');
    el('.picks button').setAttribute('aria-pressed',String(!samples));
    el('.picks button:last-child').setAttribute('aria-pressed',String(!!samples));
  }
  function select(i,sample){
    field.pause();
    chosen=i;
    samples=sample?samples+1:0;
    document.querySelectorAll('.scores div').forEach((bar,j)=>bar.classList.toggle('chosen',j===i));
    showDraw();
    field.scene({step,chosen,scores:examples[index].scores});
  }
  function showReply(){
    el('.answer').textContent=city(chosen)+(reply?'.':'');
    el('.loop').textContent=city(chosen)+(reply?' → .':'')+(reply===2?' → stop':'');
    next.textContent=['Add a period →','Read stop token →','Start again ↺'][reply];
    el('#prompt').textContent=reply===0?steps[4][1]:reply===1?'The period joins the context too. Will the model keep writing?':
      (chosen===index?'The stop token ends the reply. Try another country.':
      'The model stopped, but the answer is wrong. The capital is '+city(index)+'.');
  }
  function setPosition(t,force=false) {
    const before=step,oldReply=reply;
    time=t;
    step=Math.min(4,Math.floor(t));
    reply=step===4?Math.min(2,Math.floor((t-4)*3)):0;
    if (step!==before || force) show();
    else if (step===4 && oldReply!==reply) showReply();
    el('#scrub').value=Math.round(time*1000);
    if (step!==before || force) {
      el('#count').textContent='0'+(step+1)+' / 05';
      el('#scrub').setAttribute('aria-valuetext',route[step].textContent.slice(2)+' · '+(step+1)+' of 5');
    }
  }
  function jump(t) {
    field.pause();
    setPosition(t,true);
    field.seek(t);
    const panel=el('#inspect');
    if (innerWidth<=940 && panel.getBoundingClientRect().bottom>innerHeight && panel.offsetHeight<=innerHeight) {
      panel.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }
  function reset(){
    index=country.selectedIndex;
    chosen=index; token=5; position=6; guess=null; samples=0;
    field.pause();
    setPosition(0,true);
    field.seek(0);
  }
  country.onchange=()=>{
    const keep=step;
    index=country.selectedIndex;
    chosen=index; guess=null; samples=0;
    jump(keep);
  };
  route.forEach((button,i)=>button.onclick=()=>jump(i));
  el('#back').onclick=()=>jump(Math.max(0,step-1));
  next.onclick=()=>{
    if (step<4) jump(step+1);
    else if (reply<2) jump(reply===0?4.4:5);
    else reset();
  };
  el('#play').onclick=()=>{
    if (time>=5) reset();
    field.toggle();
  };
  el('#scrub').oninput=e=>{
    field.pause();
    setPosition(Number(e.target.value)/1000);
    field.seek(time,true);
  };
  el('#learn').onclick=()=>{
    field.pause();
    const [,,,title,note,label,href]=steps[step];
    el('#more-title').textContent=title;
    more.querySelector('p').textContent=note;
    const link=more.querySelector('a');
    link.textContent=label+' ↗';
    link.href=href;
    link.onclick=()=>more.close();
    more.showModal();
  };
  const concepts=[
    'Artificial intelligence is the broad field. Some systems follow rules written by hand.',
    'Machine learning is part of AI. A model learns patterns by adjusting its parameters from examples.',
    'Deep learning uses neural networks with many layers. Each layer transforms the signals it receives.',
    'Large language models use deep learning to predict tokens from context. Generating a reply uses what the model learned during training.'
  ];
  const family=[...document.querySelectorAll('#family button')];
  family.forEach((b,i)=>b.onclick=()=>{
    family.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
    el('#meaning').textContent=concepts[i];
  });
  family[1].click();
  reset();
})();
