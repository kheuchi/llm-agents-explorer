'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const chapters = all('main section');
const last = chapters.length - 1;
const narrow = matchMedia('(max-width: 800px), (max-aspect-ratio: 6/5)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pad = n => String(n).padStart(2, '0');
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => x * x * (3 - 2 * x);
const stage = $('#stage');
const contents = $('#contents');
const notes = $('#notes');
const stepper = $('.stepper');
const progress = $('.progress');
const title = $('header');
const scenes = chapters.map((section, i) => {
  const plate = $('.plate', section);
  const paper = section.style.getPropertyValue('--paper');
  plate.dataset.scene = section.id;
  plate.style.setProperty('--paper', paper);
  section.style.setProperty('--next', chapters[i + 1]?.style.getPropertyValue('--paper') || paper);
  const lights = {
    scribe: ['#ffb445', 73, 31, 24], logic: ['#fff8d5', 55, 24, 31],
    lab: ['#ffe2a6', 61, 25, 30], cat: ['#85faff', 78, 20, 58],
    final: ['#a8cfff', 53, 12, 72]
  }[section.id];
  if (lights) {
    const [color, left, top, range] = lights;
    for (let j = 0; j < 20; j++) {
      const mote = document.createElement('i');
      mote.className = 'mote';
      const size = 1 + j % 3;
      mote.style.cssText = '--glow:' + color + ';--speed:' + (4+j%6) + 's;--delay:-' + (j*.72) +
        's;left:' + (left + j*7 % (98-left)) + '%;top:' + (top + j*13 % range) + '%;width:' +
        size + 'px;height:' + size + 'px';
      plate.append(mote);
    }
  }
  const link = document.createElement('a');
  link.href = '#' + section.id;
  const label = i === 1 ? 'Prologue' : $('.label', section).textContent.trim().slice(2).trim();
  link.innerHTML = '<span>' + (i < 2 ? '—' : pad(i-1)) + '</span>' + (section.dataset.name || 'Cover') +
    '<small>' + (i ? label : '') + '</small>';
  $('nav', contents).append(link);
  const thread = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  thread.classList.add('thread');
  thread.setAttribute('aria-hidden', 'true');
  thread.innerHTML = '<path pathLength="1" stroke-dasharray="1" /><g class="emblem"></g><circle class="mark" r="4"/>';
  section.append(thread);
  return {section, plate, paper, link, thread, path: $('path', thread), marker: $('circle', thread)};
});

// The same pen crosses each seam, passing through a period-specific milestone.
function emblem(index) {
  if (index < 1) return '';
  if (index === 2 || index === 4) {
    return '<circle r="11"/><circle r="8" stroke-dasharray="2.1 2.1" stroke-width="5"/><circle r="3" class="solid"/>';
  }
  if (index < 5) return '<path d="M0 -12L8 0L0 12L-8 0Z"/><path d="M0 -6L4 0L0 6L-4 0Z" class="solid"/>';
  if (index < 8) return '<circle r="9"/><circle class="solid" r="4"/>';
  if (index < 11) return '<rect x="-8" y="-8" width="16" height="16"/><path class="solid" d="M-4 -4h8v8h-8z"/>';
  if (index < 13) return '<path d="M0 -10L-8 6H8Z"/>' + [[0,-10],[-8,6],[8,6]].map(([x,y]) =>
    '<circle cx="' + x + '" cy="' + y + '" r="3.5" class="solid"/>').join('');
  return '<rect x="-13" y="-10" width="26" height="20" rx="4"/><path d="M-6 0H6M2 -4L6 0L2 4"/>';
}
function trace(scene, position) {
  // The line changes material with the subject, independent of chapter numbering.
  const era = {debut:0, names:1, scribe:2, engine:4, neuron:5, cards:7,
    digits:9, attention:12, llm:13, final:14};
  const index = era[scene.section.id] ?? position;
  const {section, path, thread, height} = scene;
  const w = section.clientWidth;
  const mobile = narrow.matches;
  const x = Math.round(w * (mobile ? .047 : .041));
  const label = $('.label', section);
  const y = label.offsetTop + label.offsetParent.offsetTop + label.offsetHeight / 2;
  const elbow = Math.min(18, x * .45);
  const seam = mobile ? w * .33 : w * .38;
  const gap = Math.min(height * .108, 116);
  const end = height - gap;
  let d;
  if (index === 0) {
    const rect = $('.start span').getBoundingClientRect();
    const cx = rect.x + rect.width / 2;
    const cy = rect.bottom - section.getBoundingClientRect().top + 5;
    d = 'M' + cx + ' ' + cy + ' C' + cx + ' ' + (cy + 48) + ' ' +
        (mobile ? x : seam * .81) + ' ' + (height - gap * .67) + ' ' + seam + ' ' + height;
  } else {
    const roundStart = index < 5 || index > 11;
    const roundEnd = index < 4 || index >= 11;
    const lead = Math.min(y - 32, gap);
    d = 'M' + seam + ' 0 ';
    d += roundStart
      ? 'C' + seam + ' ' + lead * .65 + ' ' + x + ' ' + lead * .29 + ' ' + x + ' ' + lead
      : 'v' + lead * .44 + 'H' + (x + elbow) + 'l-' + elbow + ' ' + elbow;
    d += 'V' + y;
    path.setAttribute('d', d);
    scene.startLength = path.getTotalLength();
    if (position !== last) {
      if (index < 4) {
        d += 'C' + x * 1.65 + ' ' + (y + 90) + ' ' + x * .28 + ' ' + (end - 160) + ' ' + x + ' ' + end;
      } else if (index < 10) {
        d += 'v58l' + elbow + ' ' + elbow + 'v52l-' + elbow + ' ' + elbow + 'V' + end;
      } else d += 'V' + end;
      path.setAttribute('d', d);
      scene.endLength = path.getTotalLength();
      d += roundEnd
        ? 'C' + x + ' ' + (height - gap * .36) + ' ' + seam + ' ' + (height - gap * .85) + ' ' + seam + ' ' + height
        : 'l' + elbow + ' ' + elbow + 'H' + seam + 'V' + height;
    }
  }
  path.setAttribute('d', d);
  path.setAttribute('stroke-width', index === 4 ? 2.6 : 1.65);
  if ([4,8,9,10].includes(index)) {
    const texture = path.cloneNode();
    texture.removeAttribute('pathLength');
    texture.setAttribute('stroke-dasharray', index === 4 ? '6 11' : '1 8');
    texture.setAttribute('stroke-width', index === 4 ? 8 : 4);
    texture.style.opacity = '.4';
    $('.texture', thread)?.remove();
    texture.classList.add('texture');
    thread.prepend(texture);
  }
  const glyph = $('.emblem', thread);
  glyph.innerHTML = emblem(index);
  glyph.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + (mobile ? .7 : 1) + ')');
  scene.length = path.getTotalLength();
  scene.node = y;
  scene.end = end;
}

// Match the drawing speed to page height even along the long horizontal curves.
function draw(scene, index, cursor) {
  const {length, node, end, height, startLength, endLength, path, marker} = scene;
  let amount;
  if (!index) amount = clamp(.15 + .85 * (cursor - innerHeight * .77) / Math.max(1, height - innerHeight * .77));
  else if (cursor < node || index === last) amount = clamp(cursor / node) * startLength / length;
  else if (cursor < end) amount = (startLength + (endLength - startLength) * (cursor - node) / (end - node)) / length;
  else amount = (endLength + (length - endLength) * clamp((cursor - end) / (height - end))) / length;
  const drawn = reduced.matches ? 1 : amount;
  path.style.strokeDashoffset = 1 - drawn;
  marker.style.opacity = drawn > 0 && drawn < .999 ? 1 : 0;
  if (drawn > 0 && drawn < .999) {
    const tip = path.getPointAtLength(length * drawn);
    marker.setAttribute('cx', tip.x);
    marker.setAttribute('cy', tip.y);
  }
}

let active = -1;
let cinematic;
let scrollFrame = 0;
function measure() {
  cinematic = !narrow.matches && !reduced.matches;
  document.body.classList.toggle('film', cinematic);
  for (const {section, plate} of scenes) {
    if (cinematic && plate.parentNode !== stage) stage.append(plate);
    if (!cinematic && plate.parentNode !== section) section.prepend(plate);
    plate.style.maskImage = '';
    plate.style.removeProperty('--zoom');
    plate.style.visibility = '';
  }
  scenes.forEach((s, i) => {
    s.top = s.section.offsetTop;
    s.height = s.section.offsetHeight;
    trace(s, i);
  });
  render();
}

function setCurrent(index) {
  if (active === index) return;
  scenes[active]?.link.removeAttribute('aria-current');
  active = index;
  const current = scenes[index];
  current.link.setAttribute('aria-current', 'location');
  title.style.color = current.section.classList.contains('night') ? '#fff' : '';
  title.style.setProperty('--header', current.paper);
  stepper.hidden = index === 0;
  $('span', stepper).textContent = index === 1 ? 'Prologue' : pad(index-1) + ' / ' + pad(last-1);
  const [prev, next] = all('a', stepper);
  prev.href = scenes[Math.max(0, index - 1)].link.hash;
  next.href = scenes[Math.min(last, index + 1)].link.hash;
  next.setAttribute('aria-disabled', String(index === last));
  next.tabIndex = index === last ? -1 : 0;
  if (audio) soundScene();
}

function render() {
  scrollFrame = 0;
  const y = window.scrollY;
  const h = window.innerHeight;
  const middle = y + h * .5;
  let current = 0;
  for (let i = 0; i <= last; i++) {
    const s = scenes[i];
    const distance = s.top - middle;
    if (distance <= 1) current = i;
    const visible = distance < h * .5 && distance + s.height > -h * .5;
    s.plate.classList.toggle('lit', visible);
    if (cinematic) {
      s.plate.style.visibility = visible ? 'visible' : 'hidden';
      if (visible) {
        const seam = s.top - y;
        const feather = Math.max(0, Math.min(h * .14, seam, h - seam));
        s.plate.style.maskImage = i && seam > -feather ?
          'linear-gradient(transparent ' + (seam - feather) + 'px, #000 ' + (seam + feather) + 'px)' : 'none';
        const shift = clamp(.5 - (distance + s.height * .5) / h) - .5;
        s.plate.style.setProperty('--zoom', 1 + Math.abs(shift) * .105);
      }
    }
    if (visible) draw(s, i, y + h * .77 - s.top);
  }
  document.body.classList.toggle('reading', y > 55);
  setCurrent(current);
  progress.style.transform = 'scaleX(' + clamp(y / (document.documentElement.scrollHeight - h)) + ')';
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(render);
}, {passive: true});
window.addEventListener('resize', measure);
reduced.addEventListener('change', measure);
narrow.addEventListener('change', measure);

// Every scene has a shareable URL. Preserve native keyboard and touch scrolling.
for (const modal of all('dialog')) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
  });
}
$('#menu').onclick = () => {
  contents.showModal();
  contents.scrollTop = Math.max(0, scenes[active].link.offsetTop - contents.clientHeight * .42);
};
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  if (link.getAttribute('aria-disabled') === 'true') return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  contents.close();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  const nearby = Math.abs(target.offsetTop - scrollY) < innerHeight * 1.7;
  target.scrollIntoView({behavior: !reduced.matches && nearby ? 'smooth' : 'instant'});
});
for (const button of all('.sources')) {
  button.onclick = () => {
    const selected = button.closest('section, .story');
    const refs = $('#references');
    refs.replaceChildren();
    for (const section of all('main [data-name]')) {
      if (selected && section !== selected && section.dataset.parent !== selected.id) continue;
      const heading = document.createElement('h3');
      heading.textContent = section.dataset.name;
      refs.append(heading, $('template', section).content.cloneNode(true));
    }
    notes.showModal();
    notes.scrollTop = 0;
  };
}

// A side story keeps its original URL and returns the reader to the right chapter.
for (const button of all('.more')) {
  const story = document.getElementById(button.getAttribute('aria-controls'));
  button.onclick = () => {
    story.showModal();
    story.scrollTop = 0;
  };
  story.addEventListener('close', () => {
    if (location.hash === '#' + story.id) history.replaceState(null, '', '#' + story.dataset.parent);
  });
}
function openLinkedStory() {
  const linked = document.getElementById(location.hash.slice(1));
  if (!linked?.matches('dialog.story') || linked.open) return;
  document.getElementById(linked.dataset.parent).scrollIntoView();
  linked.showModal();
  linked.scrollTop = 0;
}
window.addEventListener('hashchange', openLinkedStory);
window.addEventListener('load', openLinkedStory);

// Only contact YouTube after a reader asks to watch the demonstration.
const film = $('#film');
$('.film-link').onclick = () => {
  const player = document.createElement('iframe');
  player.title = 'Yann LeCun’s restored LeNet-1 handwriting demo';
  player.src = 'https://www.youtube-nocookie.com/embed/H0oEr40YhrQ';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.allow = 'encrypted-media; picture-in-picture; fullscreen';
  $('.player', film).replaceChildren(player);
  if (audio) audio.suspend();
  film.showModal();
  film.scrollTop = 0;
};
film.addEventListener('close', () => {
  $('.player', film).replaceChildren();
  if (audio) audio.resume();
});

// Small experiments. All values and examples are local.
const inputs = all('.switches button');
const wires = all('.board path');
const lamp = $('.lamp');
function threshold() {
  let total = 0;
  inputs.forEach((button, i) => {
    const on = button.getAttribute('aria-pressed') === 'true';
    wires[i].classList.toggle('on', on);
    if (on) total++;
  });
  const fires = total >= 2;
  wires[3].classList.toggle('on', fires);
  lamp.classList.toggle('on', fires);
  lamp.textContent = Number(fires);
  $('.circuit output').textContent = total + ' of 3 signals · neuron ' + (fires ? 'active' : 'inactive');
}
inputs.forEach(button => button.onclick = () => {
  button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
  threshold();
});
threshold();

const training = $('.machine .action');
const weights = [1, -1];
const side = ['left', 'right'];
let trial = 0;
let corrected = false;
function displayCard() {
  const target = trial % 2;
  const guess = Number(weights[target] > 0);
  $('.ticket i').style.left = target ? '75%' : '25%';
  $('.ticket').setAttribute('aria-label', 'Mark on the ' + side[target]);
  let result = 'Model prediction: ' + side[guess];
  if (corrected) {
    if (guess !== target) {
      weights[target] += target - guess;
      result = 'Incorrect. Mark on the ' + side[target] + '. Weight ' + (target ? 'R increases.' : 'L decreases.');
    } else result = 'Correct! The weights stay the same.';
  }
  all('.weights span').forEach((el,i) => el.textContent = (i ? 'R' : 'L') + ' · ' + (weights[i] > 0 ? '+' : '') + weights[i]);
  $('.machine output').textContent = result;
  training.textContent = corrected ? (trial === 5 ? 'Start over' : 'Next card') : 'Reveal the answer';
}
training.onclick = () => {
  if (corrected && ++trial === 6) {
    trial = 0;
    weights.splice(0, 2, 1, -1);
  }
  corrected = !corrected;
  displayCard();
};
displayCard();

const examples = [
  {milk:68, water:17, tea:9, other:6},
  {sofa:55, bed:28, rug:12, other:5},
  {mouse:71, fly:15, ball:8, other:6}
];
const sentence = $('#sentence');
sentence.onchange = () => {
  $('.bars').innerHTML = Object.entries(examples[sentence.selectedIndex]).map(([word,p]) =>
    '<div>' + word + '<i style="width:' + p + '%"></i>' + p + ' %</div>').join('');
};
sentence.onchange();

function choice(root, change) {
  const options = all(root + ' .options button');
  options.forEach((button, i) => button.onclick = () => {
    options.forEach(el => el.setAttribute('aria-pressed', button === el));
    change(i);
  });
  options[0].click();
}
choice('.context', index => {
  $('.context').classList.toggle('alt', !!index);
  $('.tokens b:last-child').textContent = index ? 'loans' : 'fishing';
  $('.context output').textContent = index ? 'Loans suggest a financial institution.' : 'Fishing suggests a riverbank.';
});
const text = ['The', ' sky', ' over', ' Dakar', ' is', ' a', ' clear', ' bright', ' blue', '.'];
const stream = $('.stream');
const advance = $('.predict .action');
function predict(n) {
  stream.replaceChildren(...text.slice(0,n).map(t => {
    const box = document.createElement('span');
    box.textContent = t;
    return box;
  }));
  advance.disabled = n === text.length;
  $('.predict output').textContent = n + ' tokens in context' + (advance.disabled ? ' · end of sentence' : '');
}
advance.onclick = () => predict(stream.children.length + 1);
$('.predict .reset').onclick = () => predict(2);
$('.compare').onclick = () => $('#weather').showModal();
choice('#weather', index => {
  const steps = index ? ['Question', 'LLM', 'Weather service', 'LLM', 'Answer'] : ['Question', 'LLM', 'Answer'];
  const message = index ? 'The agent asks the service about Dakar. Suppose the tool returns “26 °C, overcast.” The model can now cite that reading in its answer.' :
    'The model can describe the climate in Dakar. Without a recent observation, it cannot verify the current temperature.';
  $('#route').innerHTML = '<ol>' + steps.map(step => '<li>' + step + '</li>').join('') + '</ol><p>' + message + '</p>';
});

// Opt-in ambient chord. The acoustic texture follows the current era.
let audio, master, interval;
const sound = $('#sound');
if (!window.AudioContext) sound.hidden = true;
function soundScene() {
  const t = audio.currentTime;
  const digital = scenes[active].section.classList.contains('digital');
  const mechanical = !digital && !['neuron','cards'].includes(scenes[active].section.id);
  const chord = mechanical ? [146.83,220,293.66,329.63,440] :
    !digital ? [130.81,196,261.63,311.13,392] : [164.81,246.94,329.63,369.99,493.88];
  const note = chord[2 + Math.floor(Math.random() * 3)];
  [chord[0],chord[1],note,note*2.002].forEach((f,i) => {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = !mechanical && i === 2 ? 'triangle' : 'sine';
    osc.frequency.value = f;
    const start = t + i * .28;
    env.gain.setValueAtTime(0,start);
    env.gain.linearRampToValueAtTime([.11,.07,.045,.009][i],start + (i < 2 ? 1.8 : .18));
    env.gain.exponentialRampToValueAtTime(.0001,start + 8);
    osc.connect(env).connect(master);
    osc.start(start);
    osc.stop(start + 8.1);
  });
}
sound.onclick = async () => {
  if (audio) {
    clearInterval(interval);
    const old = audio;
    master.gain.setTargetAtTime(0, old.currentTime, .05);
    setTimeout(() => old.close(), 300);
    audio = null;
  } else {
    audio = new AudioContext();
    master = audio.createGain();
    master.gain.value = .45;
    master.connect(audio.destination);
    const starting = audio;
    await starting.resume();
    if (starting !== audio) return;
    soundScene();
    interval = setInterval(soundScene, 4250);
  }
  sound.setAttribute('aria-pressed', !!audio);
  sound.title = (audio ? 'Turn off' : 'Turn on') + ' ambient sound';
};
measure();
document.fonts.ready.then(measure);
const observer = new ResizeObserver(() => {
  if (scenes.some(s => s.section.offsetHeight !== s.height)) measure();
});
chapters.forEach(section => observer.observe(section));
