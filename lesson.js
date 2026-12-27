/* The training lesson. One 3D scene follows the text from web pages to a trained model.
   Every score, place and link comes from the miniature model in tiny-model.js. */
import * as T from './assets/vendor/three/three.module.min.js';
import {webgl} from './scene-gpu.js';

const one = (selector, root = document) => root.querySelector(selector);
const many = (selector, root = document) => [...root.querySelectorAll(selector)];
const lesson = one('#lesson'), view = one('#view'), labels = one('#labels');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
const percent = p => (p < .005 ? '<1' : Math.round(100 * p)) + '%';

const sentence = ['the', 'capital', 'of', 'senegal', 'is'], answer = 'dakar';
const shownGuesses = ['dakar', 'tokyo', 'rome', 'nairobi', 'milk', 'cat'];
const tint = Object.fromEntries(Object.entries({
  country: '#ffab4a', city: '#ff7b8d', animal: '#7deaa6', food: '#5fc9ff', small: '#5b7f98',
  cyan: '#2fb9e8', mint: '#48e6cf', gold: '#ffa02e', bright: '#ffd08a', blue: '#3f62e8'
}).map(([name, color]) => [name, new T.Color(color)]));

/* The objects. Each one glides from where it is to where the current step wants it. */
const nodes = [], edges = [];
function node(name, layer, color, parent = labels) {
  const n = {name, layer, pos: new T.Vector3(), color: color.clone(), alpha: 0, radius: .1, energy: .4,
    to: {pos: new T.Vector3(), color: color.clone(), alpha: 0, radius: .1, energy: .4}};
  nodes.push(n);
  return n;
}
const words = TINY.words.map((word, i) => {
  const n = node(word, 0, tint[TINY.kind(word)]);
  n.kind = TINY.kind(word);
  n.el = document.createElement('span');
  n.el.className = 'word ' + n.kind;
  n.el.innerHTML = '<b></b><small></small>';
  one('b', n.el).textContent = word;
  labels.append(n.el);
  n.shift = 0;
  return n;
});
const word = name => words[TINY.id[name]];
const mixed = Array.from({length: TINY.shapes.mix[1]}, () => node('', 1, tint.cyan));
const hidden = Array.from({length: TINY.shapes.mix[0]}, () => node('', 2, tint.mint));
const gap = node('?', 3, tint.gold);
gap.el = document.createElement('span');
gap.el.className = 'word gap';
gap.el.innerHTML = '<b>?</b><small></small>';
labels.append(gap.el);
function edge(from, to, layer, info) {
  const e = {from, to, layer, ...info, color: tint.cyan.clone(), alpha: 0, energy: 0,
    curve: new T.CubicBezierCurve3(from.pos, new T.Vector3(), new T.Vector3(), to.pos),
    to_: {color: tint.cyan.clone(), alpha: 0, energy: 0}};
  edges.push(e);
}
sentence.forEach((name, i) => mixed.forEach((m, j) => edge(word(name), m, 0, {i, j, part: 'in'})));
mixed.forEach((m, i) => hidden.forEach((h, j) => edge(m, h, 1, {i, j, part: 'mix'})));
hidden.forEach((h, i) => shownGuesses.forEach(name => edge(h, word(name), 2, {i, j: TINY.id[name], part: 'out'})));
// Five strands side by side make one bold line.
for (let strand = -2; strand < 3; strand++) {
  sentence.forEach((name, i) => edge(word(name), gap, 0, {i, strand, part: 'look'}));
  edge(word('senegal'), word('senegal'), 0, {strand, part: 'near'});
}

const columns = many('.column', labels);
const pages = many('.page', labels).map((el, i) => {
  // Two loose rings of pages around the middle.
  const angle = i * 2.4, r = 1.1 + 2.9 * Math.sqrt((i + .5) / 15);
  return {el, bad: el.classList.contains('bad'), pos: new T.Vector3(0, 6, 0), alpha: 0,
    home: new T.Vector3(1.32 * r * Math.cos(angle), .68 * r * Math.sin(angle), 1.7 * Math.sin(i * 1.9)),
    to: {pos: new T.Vector3(), alpha: 0}};
});

/* The camera and the picture */
const camera = new T.PerspectiveCamera(30, 1, .1, 100);
const spot = new T.Vector3();
let width = 1, height = 1, wide = 1, backend, drawn = false, settled = false;
let turn = 0, tilt = 0, spin = 0, cloud = 1, cloudTo = 1, aside = 0;
function screen(pos) {
  spot.copy(pos).project(camera);
  return [(1 + spot.x) * width / 2, (1 - spot.y) * height / 2];
}
// Without WebGL2, a small painter draws the same scene.
function painter(canvas) {
  const pen = canvas.getContext('2d');
  return {
    update() {},
    resize(w, h, r) {canvas.width = w * r; canvas.height = h * r; pen.setTransform(r, 0, 0, r, 0, 0)},
    draw() {
      pen.clearRect(0, 0, width, height);
      for (const e of edges) {
        if (e.alpha < .02) continue;
        const {v0, v1, v2, v3} = e.curve;
        pen.globalAlpha = e.alpha * (.15 + .75 * e.energy);
        pen.strokeStyle = '#' + e.color.getHexString();
        pen.lineWidth = 1 + 2 * e.energy;
        pen.beginPath();
        pen.moveTo(...screen(v0));
        pen.bezierCurveTo(...screen(v1), ...screen(v2), ...screen(v3));
        pen.stroke();
      }
      for (const n of nodes) {
        if (n.alpha < .02) continue;
        pen.globalAlpha = n.alpha;
        pen.fillStyle = '#' + n.color.getHexString();
        pen.beginPath();
        pen.arc(...screen(n.pos), n.radius * height / (.54 * camera.position.length()), 0, 7);
        pen.fill();
      }
      pen.globalAlpha = 1;
    }
  };
}
function setup(simple = false) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  one('canvas', view)?.remove();
  view.prepend(canvas);
  if (!simple && canvas.getContext('webgl2', {alpha: true, antialias: true, powerPreference: 'low-power'})) {
    try {
      backend = webgl(canvas, nodes, edges);
      canvas.addEventListener('webglcontextlost', () => setup(true), {once: true});
    } catch {return setup(true)}
  } else if (!simple) return setup(true);
  else backend = painter(canvas);
  resize();
}
function resize() {
  width = view.clientWidth;
  height = view.clientHeight;
  if (!width || !height) return;
  backend.resize(width, height, Math.min(devicePixelRatio, 1.8, Math.sqrt(2e6 / (width * height))));
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  wide = clamp(camera.aspect / 1.75, .5, 1.15);
  if (ready) arrange();
  wake();
}

/* What each step looks like */
let now = 0, ready = false, clock = 0, entered = 0, first, last, nudged, neighbour, moment = 0;
const steps = ['collect', 'clean', 'cut', 'place', 'connect', 'guess', 'check', 'adjust', 'repeat', 'look', 'big', 'result'];
const is = (...names) => names.includes(steps[now]);

function arrange() {
  const snapshot = is('repeat') ? moment : 0;
  const state = is('look') ? last : is('repeat') ? first : is('adjust') && entered > 2.6 ? nudged : first;
  const result = TINY.run(state, sentence);
  const span = .536 * camera.aspect * reach();
  const row = (i, count, y = 0) => new T.Vector3((i - (count - 1) / 2) * span * .84 / count, y, 0);
  for (const n of nodes) n.to.alpha = 0;
  for (const e of edges) e.to_.alpha = 0;
  words.forEach(n => {n.to.color.copy(tint[n.kind]); n.to.energy = .5; n.mode = ''; n.score = null});
  gap.mode = '';

  pages.forEach(p => {
    const on = is('collect') || (is('clean') && !p.bad);
    p.to.alpha = on ? 1 : 0;
    p.to.pos.copy(p.home);
    p.to.pos.x *= wide;
    if (is('clean') && p.bad) {
      p.to.alpha = entered > 2.4 ? 0 : 1;
      if (entered > 2.4) p.to.pos.y -= 7;
    }
    if (!is('collect', 'clean')) p.to.pos.multiplyScalar(.2);
    if (is('cut') && p === pages[0]) {
      p.to.alpha = 1;
      p.to.pos.set(0, 1.75, 0);
    }
  });
  if (is('cut')) {
    const line = [...sentence, answer, '.'], narrow = width < 560;
    // Longer words need more room.
    const place = (list, i, y) => {
      const room = list.map(name => name.length + 3.2), sum = room.reduce((a, b) => a + b);
      const middle = room.slice(0, i).reduce((a, b) => a + b, 0) + room[i] / 2;
      return new T.Vector3((middle / sum - .5) * span * (narrow ? .9 : .78), y, 0);
    };
    line.forEach((name, i) => {
      const n = word(name);
      n.mode = 'tile';
      n.to.alpha = .001;
      n.to.pos.copy(!narrow ? place(line, i, -.9) : i < 4 ? place(line.slice(0, 4), i, -.3) : place(line.slice(4), i - 4, -2));
    });
  }
  if (is('place', 'repeat')) {
    const spots = placesAt(snapshot);
    words.forEach((n, i) => {
      const small = n.kind === 'small';
      n.to.pos.fromArray(spots[i]).multiplyScalar(cloud);
      n.to.alpha = small ? .55 : 1;
      n.to.radius = small ? .07 : .15;
      n.mode = small ? '' : 'dot';
      n.to.energy = small ? .2 : .7;
    });
    if (is('place')) {
      edges.filter(e => e.part === 'near').forEach(e => {
        e.curve.v3 = word(neighbour).pos;
        Object.assign(e.to_, {alpha: 1, energy: 1});
        e.to_.color.copy(tint.bright);
      });
      for (const name of ['senegal', neighbour]) {word(name).mode = 'dot picked'; word(name).to.radius = .2}
    }
  }
  if (is('connect', 'guess', 'check', 'adjust')) {
    const column = (list, x, tall, z = 0) => list.forEach((n, i) => {
      n.to.pos.set(x * wide, is('connect') ? -.25 - ((i + .5) / list.length - .5) * tall : .15 - ((i + .5) / list.length - .5) * tall * .85, z * Math.sin(i * 2.3 + x));
      n.to.alpha = 1;
    });
    const input = sentence.map(word), output = shownGuesses.map(word);
    column(input, -3.5, 4.8);
    column(mixed, -1.35, 5, .9);
    column(hidden, 1, 5.3, .9);
    column(output, 3.15, 4.9);
    const most = list => Math.max(...list.map(Math.abs));
    const zTop = most(result.z), yTop = most(result.y);
    mixed.forEach((n, i) => {n.to.energy = Math.abs(result.z[i]) / zTop; n.to.radius = .11 + .08 * n.to.energy});
    hidden.forEach((n, i) => {n.to.energy = Math.abs(result.y[i]) / yTop; n.to.radius = .1 + .08 * n.to.energy});
    input.forEach(n => {n.mode = 'left'; n.to.radius = .16; n.to.color.copy(tint.cyan)});
    output.forEach(n => {
      n.mode = 'right';
      n.to.radius = .16;
      n.to.color.copy(tint.cyan);
      n.to.energy = .4;
      if (!is('connect')) n.score = result.scores[TINY.id[n.name]];
      if (is('check', 'adjust') && n.name === answer) {n.mode = 'right correct'; n.to.color.copy(tint.gold); n.to.energy = 1; n.to.radius = .22}
    });
    const flow = {
      in: e => result.attention[e.i] * result.carried[e.i][e.j] + (e.i === sentence.length - 1 ? result.h[e.i][e.j] : 0),
      mix: e => state.w[TINY.at.mix + e.j * mixed.length + e.i] * result.z[e.i],
      out: e => state.w[TINY.at.out + e.j * hidden.length + e.i] * result.y[e.i]
    };
    const moved = {
      in: e => result.attention[e.i] * nudged.moved.slice(TINY.at.carry + e.j * mixed.length, TINY.at.carry + (e.j + 1) * mixed.length).reduce((a, b) => a + b),
      mix: e => nudged.moved[TINY.at.mix + e.j * mixed.length + e.i],
      out: e => nudged.moved[TINY.at.out + e.j * hidden.length + e.i]
    };
    for (const part of ['in', 'mix', 'out']) {
      const list = edges.filter(e => e.part === part);
      const values = list.map(is('adjust') ? moved[part] : flow[part]);
      const top = most(values);
      list.forEach((e, i) => {
        e.to_.alpha = 1;
        e.to_.energy = Math.abs(values[i]) / top;
        e.to_.color.copy(is('adjust') ? tint.gold : values[i] < 0 ? tint.blue : tint.cyan);
      });
    }
  }
  if (is('look')) {
    const narrow = width < 560;
    sentence.forEach((name, i) => {
      const n = word(name);
      n.mode = 'tile plain' + (name === 'senegal' ? ' picked' : '');
      n.to.alpha = .001;
      n.to.pos.copy(narrow ? row(i < 3 ? i : i - 3, 3, i < 3 ? .6 : -.7) : row(i, 6, -.8));
    });
    gap.mode = 'tile answer';
    gap.to.alpha = .001;
    gap.to.pos.copy(narrow ? row(2, 3, -.7) : row(5, 6, -.8));
    edges.filter(e => e.part === 'look').forEach(e => {
      e.to_.alpha = 1;
      e.to_.energy = result.attention[e.i];
      e.to_.color.copy(result.attention[e.i] > .3 ? tint.bright : tint.cyan);
    });
  }
  if (is('place', 'repeat')) cloudTo = fit(snapshot);
  paintLabels(result);
  paintBoard(result);
  settled = false;
}

// Between two saved rounds, slide in a straight line.
function placesAt(position) {
  const i = Math.min(Math.floor(position), TINY.history.length - 1), part = position - i;
  const a = maps[i], b = maps[Math.min(i + 1, maps.length - 1)];
  const spots = a.map((spot, n) => spot.map((v, x) => v + (b[n][x] - v) * part));
  // Keep the colored words in the middle of the picture.
  const shown = spots.filter((_, n) => words[n].kind !== 'small');
  const middle = [0, 1, 2].map(x => shown.reduce((sum, spot) => sum + spot[x], 0) / shown.length);
  return spots.map(spot => spot.map((v, x) => v - middle[x]));
}
let maps = [];
// Draw the map at a size that fills the picture.
const fit = at => 2.75 / Math.max(...placesAt(at).filter((_, i) => words[i].kind !== 'small').map(spot => Math.hypot(...spot)));

// Turn the whole space so the final groups spread out in front of the reader. Distances stay the same.
function facing(all) {
  const kinds = ['country', 'city', 'animal', 'food'], end = all[all.length - 1];
  const middles = kinds.map(kind => [0, 1, 2].map(x => {
    const group = end.filter((_, i) => words[i].kind === kind);
    return group.reduce((sum, spot) => sum + spot[x], 0) / group.length;
  }));
  const [a, b, c, d] = middles.map(m => new T.Vector3(...m));
  const sides = [b, c, d].map(v => v.clone().sub(a)).concat([c, d].map(v => v.clone().sub(b)), d.clone().sub(c)).sort((p, q) => q.length() - p.length());
  const across = sides[0].normalize();
  const up = sides.slice(1).map(v => v.addScaledVector(across, -v.dot(across))).sort((p, q) => q.length() - p.length())[0].normalize();
  const toward = across.clone().cross(up);
  return all.map(map => map.map(spot => [across, up, toward].map(axis => axis.dot(new T.Vector3(...spot)))));
}

function paintLabels(result) {
  for (const n of [...words, gap]) {
    n.el.className = 'word ' + (n.kind || 'gap') + ' ' + n.mode;
    n.el.hidden = !n.mode;
    const small = one('small', n.el);
    small.textContent = n.mode === 'tile' ? 'no. ' + (TINY.id[n.name] + 1) : n.score != null ? percent(n.score) : '';
    n.el.style.setProperty('--p', n.score != null ? clamp(n.score * 100, 1.5, 100) + '%' : '0%');
  }
  if (is('look')) {
    one('b', gap.el).textContent = answer;
    one('small', gap.el).textContent = percent(result.scores[TINY.id[answer]]);
  }
}
function paintBoard(result) {
  const network = is('connect', 'guess', 'check', 'adjust');
  columns.forEach(el => el.hidden = !network);
  one('#others').hidden = !is('guess', 'check', 'adjust');
  one('#others').textContent = '+ ' + (TINY.words.length - shownGuesses.length) + ' other words: ' +
    percent(1 - shownGuesses.reduce((sum, name) => sum + result.scores[TINY.id[name]], 0));
  one('#kinds').hidden = !is('place', 'repeat');
  one('#hint').hidden = !is('place', 'connect', 'guess', 'repeat');
  one('#progress').hidden = !is('repeat');
  one('#photo').hidden = !is('big');
  one('#reply').hidden = !is('result');
  const score = one('#mistake');
  score.hidden = !is('check', 'adjust');
  if (is('check', 'adjust')) {
    const before = -Math.log(TINY.run(first, sentence).scores[TINY.id[answer]]);
    const after = -Math.log(result.scores[TINY.id[answer]]);
    one('b', score).textContent = is('adjust') && entered > 2.6 ? before.toFixed(1) + ' → ' + after.toFixed(1) : before.toFixed(1);
  }
}
function paintProgress() {
  const steps = TINY.history, i = Math.min(Math.round(moment), steps.length - 1);
  const x = round => 4 + 192 * Math.sqrt(round / TINY.rounds), y = loss => 6 + 42 * (1 - loss / steps[0].loss);
  one('#round').textContent = steps[i].round;
  one('#error').textContent = steps[i].loss.toFixed(2);
  one('#dakar').textContent = percent(TINY.run(steps[i], sentence).scores[TINY.id[answer]]);
  one('#progress polyline').setAttribute('points', steps.slice(0, i + 1).map(s => x(s.round) + ',' + y(s.loss)).join(' '));
}

// How far back the camera stands, so that everything fits.
const reach = () => Math.max(3.35 / .268, 4.75 * wide / (.268 * camera.aspect));

/* Place the words over the picture. Labels that would overlap move apart. */
function project() {
  const swing = still.matches ? 0 : is('place', 'repeat') ? .5 * Math.sin(spin) : .14 * Math.sin(clock * .4);
  const flat = is('collect', 'clean', 'cut', 'look') ? .45 : 1;
  const angle = turn + swing * flat;
  camera.position.setFromSphericalCoords(reach(), Math.PI / 2 - tilt, angle);
  camera.lookAt(0, 0, 0);
  // Leave room for the counter.
  aside += ((is('repeat') ? 1 : 0) - aside) * (still.matches ? 1 : .06);
  if (wide < .8) camera.setViewOffset(width, height, 0, -46 * aside, width, height);
  else camera.setViewOffset(width, height, -105 * aside, 0, width, height);
  camera.updateMatrixWorld();
  const size = camera.position.length();
  const dots = [];
  for (const n of [...words, gap]) {
    if (!n.mode) continue;
    const [x, y] = screen(n.pos);
    if (n.mode.startsWith('dot')) dots.push({n, x, y});
    else n.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(' +
      (n.mode === 'left' ? 'calc(-100% - 14px)' : n.mode.startsWith('right') ? '16px' : '-50%') + ',-50%)';
  }
  if (is('connect', 'guess', 'check', 'adjust')) [-3.5, -.2, 3.15].forEach((x, i) => {
    spot.set(x * wide, 0, 0);
    columns[i].style.transform = 'translateX(' + screen(spot)[0].toFixed(1) + 'px) translateX(-50%)';
  });
  dots.sort((a, b) => a.y - b.y);
  dots.forEach(d => d.want = d.y - 17);
  for (let pass = 0; pass < 24; pass++) dots.forEach((a, i) => dots.slice(i + 1).forEach(b => {
    const close = 18 - Math.abs(b.want - a.want);
    if (close <= 0 || Math.abs(b.x - a.x) > (a.n.name.length + b.n.name.length) * 4.4 + 4) return;
    const push = (b.want >= a.want ? 1 : -1) * close / 2;
    a.want -= push;
    b.want += push;
  }));
  dots.forEach(d => {
    d.n.shift += (d.want - d.y - d.n.shift) * (still.matches ? 1 : .12);
    d.n.el.style.transform = 'translate(' + d.x.toFixed(1) + 'px,' + (d.y + d.n.shift).toFixed(1) + 'px) translate(-50%,-50%)';
  });
  for (const p of pages) {
    p.el.hidden = p.alpha < .02;
    if (p.el.hidden) continue;
    const [x, y] = screen(p.pos), scale = clamp(size / camera.position.distanceTo(p.pos), .6, 1.5) * clamp(height / 560, .72, 1.1) * (wide < .8 ? .82 : 1);
    p.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) perspective(700px) rotateY(' +
      (-9 * p.pos.x / wide - angle * 40).toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
    p.el.style.opacity = p.alpha;
    p.el.style.zIndex = Math.round(20 + 5 * p.pos.z);
  }
}

/* Move everything a little closer to its place, then draw. */
let frameId = 0, before = 0, visible = true, dragged = false;
function wake() {
  if (!frameId && visible && !document.hidden && ready) frameId = requestAnimationFrame(frame);
}
function glide(from, to, amount) {
  from.pos?.lerp(to.pos, amount);
  from.color?.lerp(to.color, amount);
  let left = from.pos ? from.pos.distanceTo(to.pos) : 0;
  for (const key of ['alpha', 'radius', 'energy']) {
    if (to[key] === undefined) continue;
    from[key] += (to[key] - from[key]) * amount;
    left += Math.abs(to[key] - from[key]);
  }
  return left;
}
function frame(time) {
  frameId = 0;
  const dt = before ? Math.min((time - before) / 1000, .06) : 0;
  before = time;
  const old = entered;
  entered += dt;
  if (!still.matches) {clock += dt; if (!dragged) spin += dt * .35}
  if ((is('adjust') && old <= 2.6 && entered > 2.6) || (is('clean') && old <= 2.4 && entered > 2.4)) arrange();
  if (is('repeat') && moment < TINY.history.length - 1) {
    moment = still.matches ? TINY.history.length - 1 : (TINY.history.length - 1) * clamp((entered - 1.6) / 13, 0, 1) ** 1.7;
    paintProgress();
    cloudTo = fit(moment);
    settled = false;
  }
  const ease = still.matches ? 1 : 1 - Math.exp(-dt * (is('repeat') && entered > 1.6 ? 12 : 3.6));
  if (Math.abs(cloudTo - cloud) > .01) {cloud += (cloudTo - cloud) * ease; settled = false}
  if (is('place', 'repeat') && !settled) {
    const spots = placesAt(is('repeat') ? moment : 0);
    words.forEach((n, i) => n.to.pos.fromArray(spots[i]).multiplyScalar(cloud));
  }
  if (!settled) {
    let left = 0;
    for (const n of nodes) left += glide(n, n.to, ease);
    for (const p of pages) left += glide(p, p.to, ease);
    for (const e of edges) {
      left += glide(e, e.to_, ease);
      const {v0, v1, v2, v3} = e.curve;
      if (e.part === 'look') {
        const rise = .5 + .3 * v0.distanceTo(v3);
        v1.set(v0.x + (v3.x - v0.x) * .2, v0.y + rise * 1.5 + e.strand * .035, .3);
        v2.set(v3.x - (v3.x - v0.x) * .2, v3.y + rise * 1.5 + e.strand * .035, .3);
      } else if (e.part === 'near') {
        v1.lerpVectors(v0, v3, .33);
        v2.lerpVectors(v0, v3, .67);
        v1.x += e.strand * .04;
        v2.x += e.strand * .04;
      } else {
        const pull = (v3.x - v0.x) * .42;
        v1.set(v0.x + pull, v0.y, v0.z);
        v2.set(v3.x - pull, v3.y, v3.z);
      }
    }
    backend.update();
    settled = left < .02 && !(is('repeat') && moment < TINY.history.length - 1);
  }
  project();
  // Light runs forward with a guess, and backward with a correction.
  let light = -9;
  if (!still.matches) {
    if (is('connect', 'guess')) light = (clock * .8) % 3.8;
    else if (is('check')) light = 3;
    else if (is('adjust')) light = entered < 2.6 ? 3.1 - entered * 1.25 : (entered - 2.6) * 1.1 % 4;
    else if (is('look')) light = (clock * .6) % 1.6;
  }
  backend.draw(camera, light, clock);
  if (!still.matches || !settled) wake();
}

/* The reader's controls: Next, Back, the four parts, and dragging to turn the picture. */
const rail = many('#parts button');
const starts = [0, 3, 5, 10];
function show(step) {
  now = step;
  entered = moment = 0;
  if (!dragged) spin = 0;
  turn = tilt = 0;
  dragged = false;
  before = 0;
  view.dataset.step = steps[now];
  const part = starts.findLastIndex(start => start <= now);
  rail.forEach((el, i) => i === part ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current'));
  if (!ready) return;
  if (is('repeat')) paintProgress();
  arrange();
  wake();
}
lesson.addEventListener('step', e => show(e.detail));
rail.forEach((el, i) => el.onclick = () => GUIDES.go(lesson, starts[i]));

function orbit(x, y) {
  dragged = true;
  turn += x;
  tilt = clamp(tilt + y, -1.1, 1.1);
  wake();
}
view.addEventListener('pointerdown', e => {if (!e.target.closest('a,button')) view.setPointerCapture(e.pointerId)});
view.addEventListener('pointermove', e => {if (view.hasPointerCapture(e.pointerId)) orbit(-e.movementX * .007, e.pointerType === 'mouse' ? e.movementY * .006 : 0)});
view.addEventListener('keydown', e => {
  const move = {ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1]}[e.key];
  if (move) {e.preventDefault(); orbit(...move)}
});
new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; before = 0; wake()}).observe(view);
document.addEventListener('visibilitychange', () => {before = 0; wake()});
still.addEventListener('change', () => {settled = false; wake()});

TINY.done.then(history => {
  first = history[0];
  last = history[history.length - 1];
  maps = facing(history.map(step => TINY.places(step)));
  cloud = cloudTo = fit(0);
  const map = maps[0], home = map[TINY.id.senegal];
  const away = i => Math.hypot(...map[i].map((v, x) => v - home[x]));
  neighbour = TINY.words.filter(w => !['small', 'country', 'city'].includes(TINY.kind(w))).sort((a, b) => away(TINY.id[a]) - away(TINY.id[b]))[0];
  nudged = TINY.nudge(first, sentence, answer, .7);
  const score = state => percent(TINY.run(state, sentence).scores[TINY.id[answer]]);
  const facts = {neighbour, start: score(first), nudged: score(nudged), end: score(last), weights: TINY.size, tokens: TINY.words.length,
    number: TINY.id[answer] + 1, lines: TINY.text.length, rounds: TINY.rounds};
  many('[data-fact]').forEach(el => el.textContent = facts[el.dataset.fact]);
  ready = true;
  setup();
  new ResizeObserver(resize).observe(view);
  show(many('.says > li', lesson).findIndex(el => el.classList.contains('shown')));
});
