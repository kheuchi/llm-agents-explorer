import {initialModel, evaluate, cues, sizes, activation} from './network-model.js';
import {createView} from './network-view.js';

const $ = id=>document.getElementById(id);
let model=initialModel(), pick=null, state;
const render = createView(inspect);
const number = n=>n.toFixed(3);
const idOf = (l,i)=>l===0?cues[i]:(l===1?'A':'B')+(i+1);
const node = ()=>model[pick.layer-1][pick.index];

function inspect(layer,index) {
  pick=layer ? {layer,index,source:0}:null;
  document.querySelector('.lab').classList.toggle('focus',!!pick);
  $('edit').hidden=!pick;
  $('panel-label').textContent=pick?'Hidden layer '+(layer===1?'A':'B'):'Prediction';
  $('inspect').innerHTML=pick?'← Full network':'Inside a neuron <span>→</span>';
  if (pick) {
    $('unit').textContent='Neuron '+idOf(layer,index);
    const inputs=state.values[layer-1];
    $('source').replaceChildren(...inputs.map((value,i)=>new Option(idOf(layer-1,i),String(i))));
    pick.source=inputs.indexOf(Math.max(...inputs));
    $('function').value=node().fn;
    $('bias').value=node().bias;
  }
  update(true);
  if (pick && document.activeElement.matches('.node')) $('source').focus({preventScroll:true});
  if (!pick) $('inspect').focus({preventScroll:true});
  if (innerWidth<=920) {
    document.querySelector('.stage').scrollIntoView({block:'start',behavior:'instant'});
  } else if (!document.body.classList.contains('expanded')) {
    document.querySelector('.lab').scrollIntoView({block:'nearest',behavior:'instant'});
  }
}

function update(refocus=false) {
  const cue=$('clue').selectedIndex;
  state={model,...evaluate(model,cue)};
  const [p,q]=state.values[3];
  const tie=Math.abs(p-q)<.0005;
  $('decision').textContent=tie?'Too close to call':p>q?'A financial bank':'A riverbank';
  $('reason').textContent=cue===4?'None of the four cue words appeared. Only the biases and later connections can influence this result.':
    '“'+cues[cue]+'” is the only active clue. It enters as 1, while the other words enter as 0.';
  $('tip').textContent=cue===0 && model[0][0].weights[0]===3 ?
    'Can a single connection flip the prediction? Open neuron A1 and drag the weight for “cash” from 3 to −4.' :
    'Each hidden neuron combines signals from the layer before it. Change a weight to see how much one connection matters.';
  $('money').textContent=(p*100).toFixed(1)+'%';
  $('water').textContent=(q*100).toFixed(1)+'%';
  document.querySelectorAll('.meter i').forEach((el,i)=>el.style.width=state.values[3][i]*100+'%');
  if (pick) {
    const {layer,index,source}=pick;
    const values=state.values[layer-1];
    const neuron=node();
    const weight=neuron.weights[source];
    $('source').selectedIndex=source;
    [...$('source').options].forEach((item,i)=>item.textContent=idOf(layer-1,i)+' · '+number(values[i]));
    $('weight').value=weight;
    $('weight-value').textContent=weight.toFixed(2);
    $('bias-value').textContent=neuron.bias.toFixed(2);
    for (const slider of [$('weight'),$('bias')]) {
      slider.style.setProperty('--progress',((Number(slider.value)+4)/8*100)+'%');
    }
    const z=state.sums[layer-1][index];
    $('sum').textContent=number(z);
    $('value').textContent=number(state.values[layer][index]);
    plot(z,neuron.fn);
  }
  render(state,pick,refocus);
}

function plot(z,fn) {
  const svg=$('plot');
  const range=Math.max(5,Math.abs(z)+.1);
  const x=t=>78+73*t/range;
  const y=t=>74-68*activation(fn,t)/(fn==='ReLU'?range:1);
  svg.querySelector('polyline').setAttribute('points',Array.from({length:101},(_,i)=>{
    const t=(i/50-1)*range;
    return [x(t),y(t)];
  }).join(' '));
  svg.querySelector('.guide').setAttribute('d','M5 '+y(z)+'H'+x(z)+'V74');
  svg.querySelector('circle').setAttribute('cx',x(z));
  svg.querySelector('circle').setAttribute('cy',y(z));
}
function cycle(delta) {
  const n=sizes[1]+sizes[2];
  const k=(pick.index+(pick.layer===1?0:sizes[1])+delta+n)%n;
  inspect(k<sizes[1]?1:2,k<sizes[1]?k:k-sizes[1]);
}
$('inspect').onclick=()=>{
  const cue=$('clue').selectedIndex;
  if (pick) inspect(null);
  else inspect(1,[0,1,4,5,0][cue]);
};
$('prior').onclick=()=>cycle(-1);
$('next').onclick=()=>cycle(1);
$('clue').onchange=()=>{
  if (pick?.layer===1 && $('clue').selectedIndex<4) pick.source=$('clue').selectedIndex;
  update();
};
$('reset').onclick=()=>{
  model=initialModel();
  if (pick) {
    $('function').value=node().fn;
    $('bias').value=node().bias;
  }
  update();
};
$('source').onchange=()=>{pick.source=$('source').selectedIndex;update()};
$('weight').oninput=()=>{node().weights[pick.source]=Number($('weight').value);update()};
$('bias').oninput=()=>{node().bias=Number($('bias').value);update()};
$('function').onchange=()=>{node().fn=$('function').value;update()};
$('math').onclick=()=>{
  const {layer,index}=pick;
  const {weights,bias,fn}=node();
  const inputs=state.values[layer-1];
  $('calc-name').textContent=$('unit').textContent;
  const table=$('calculation').querySelector('tbody');
  table.replaceChildren();
  inputs.forEach((v,i)=>{
    const row=table.insertRow();
    [idOf(layer-1,i),number(v),weights[i].toFixed(2),number(v*weights[i])].forEach(s=>row.insertCell().textContent=s);
  });
  const z=state.sums[layer-1][index];
  $('equation').textContent=number(z-bias)+(bias<0?' − ':' + ')+number(Math.abs(bias))+
    ' = '+number(z)+' → '+fn+' → '+number(state.values[layer][index]);
  $('definition').textContent=fn==='ReLU'?'ReLU passes positive values through and replaces negatives with zero.':
    'Sigmoid converts the sum z to 1 / (1 + exp(−z)). A sum of zero gives 0.5. Larger sums approach 1.';
  $('calculation').showModal();
};
update();
