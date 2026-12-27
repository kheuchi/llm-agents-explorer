'use strict';

/* Guided walkthroughs. The page tells the story one step at a time.
   Readers choose the pace with Back and Next. Without JavaScript, every step is listed. */
const GUIDES = (() => {
  const one = (selector, root = document) => root.querySelector(selector);
  const many = (selector, root = document) => [...root.querySelectorAll(selector)];

  // 1943. Signals arrive and the neuron counts them.
  function neuron(step, box) {
    one('.photo', box).hidden = step > 0;
    one('.board', box).hidden = step === 0;
    const count = [0, 0, 1, 2, 2][step];
    many('.switches span', box).forEach((el, i) => el.classList.toggle('on', i < count));
    many('.board path', box).forEach((el, i) => el.classList.toggle('on', i < 3 ? i < count : count > 1));
    one('.lamp', box).classList.toggle('on', count > 1);
    one('.lamp', box).textContent = count > 1 ? 'ON' : 'OFF';
  }

  // 1958. Two numbers change after each mistake.
  function cards(step, box) {
    const [mark, left, right, says, good] = [
      [0, null, null, ''], [0, 1, -1, ''], [0, 1, -1, 'right', false], [0, 0, -1, 'left', true],
      [1, 0, -1, 'left', false], [1, 0, 1, 'right', true], [1, 0, 1, 'right', true]
    ][step];
    one('.ticket i', box).style.left = mark ? '75%' : '25%';
    one('.ticket', box).setAttribute('aria-label', 'A card with a dot on the ' + (mark ? 'right' : 'left'));
    many('.weights b', box).forEach((el, i) => {
      const value = i ? right : left;
      el.textContent = value === null ? '?' : (value > 0 ? '+' : value < 0 ? '−' : '') + Math.abs(value);
      el.classList.toggle('changed', (step === 3 && !i) || (step === 5 && !!i));
    });
    const verdict = one('.verdict', box);
    verdict.textContent = says ? 'The machine says “' + says + '” ' + (good ? '✓' : '✗') : ' ';
    verdict.classList.toggle('wrong', good === false);
  }

  // 1989. A small window looks for one flat line.
  const seven = '000000000011111110000000110000001100000011000000110000000110000000110000000000000';
  const tiles = (bits, size) => Array.from(bits, (bit, i) =>
    '<rect x="' + i % size * 100 / size + '" y="' + Math.floor(i / size) * 100 / size + '" width="' + 89 / size +
    '" height="' + 89 / size + '" fill="' + (bit === '1' ? '#73e6e1' : '#244455') + '"/>').join('');
  function digits(step, box) {
    one('.photo', box).hidden = step > 0;
    one('.scanplate', box).hidden = step === 0;
    const image = one('.scanimage', box);
    if (!one('svg', image)) image.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 100 100">' + tiles(seven, 9) + '</svg>');
    const place = [null, null, [0, 4], [3, 0], [5, 6], null][step];
    const lens = one('.lens', box);
    lens.hidden = !place;
    one('.seen', box).classList.toggle('quiet', !place);
    if (!place) return;
    const [x, y] = place;
    lens.style.transform = 'translate(' + 100 * x / 3 + '%,' + 100 * y / 3 + '%)';
    const inside = Array.from({length: 9}, (_, i) => seven[9 * (y + Math.floor(i / 3)) + x + i % 3]).join('');
    one('.seen svg', box).innerHTML = tiles(inside, 3);
    one('.seen span', box).textContent = inside.slice(3, 6) === '111' ? 'Flat line found ✓' : 'No flat line';
  }

  // 2017. One word changes the meaning of another.
  function context(step, box) {
    const loans = step >= 3;
    box.classList.toggle('alt', loans);
    box.classList.toggle('linked', step > 0 && step !== 3);
    one('.tokens b:last-child', box).textContent = loans ? 'a loan' : 'fishing';
    one('.meaning', box).textContent = ['Which bank?', 'Clue: fishing', 'The side of a river', 'Which bank now?', 'A place for money', 'Attention finds the clue'][step];
  }

  // 2003. Illustrative scores for the next word.
  function words(step, box) {
    const table = [{}, {milk: 68, water: 17, tea: 9, other: 6}, {milk: 68, water: 17, tea: 9, other: 6}, {sofa: 55, bed: 28, rug: 12, other: 5}][step];
    one('.phrase', box).textContent = step === 3 ? 'The cat sleeps on the …' : 'The cat drinks …';
    one('.bars', box).innerHTML = Object.entries(table).map(([word, p]) =>
      '<div>' + word + '<i style="width:' + p + '%"></i>' + p + '%</div>').join('');
  }

  // 2018. The answer grows one piece at a time.
  const pieces = ['The', ' sky', ' over', ' Dakar', ' is', ' clear', ' and', ' blue', '.'];
  function predict(step, box) {
    one('.stream', box).replaceChildren(...pieces.slice(0, [2, 3, 4, 5, 9, 9][step]).map(piece => {
      const el = document.createElement('span');
      el.textContent = piece;
      return el;
    }));
  }

  // 2026. The counterexample is calculated here, with exact binary fractions.
  const points = [[0, 0, -.25], [1, -1.5, 6.5], [-1, 1.5, 6.5]];
  const formula = ([x, y, z]) => {
    const u = 1 + x * y, v = 4 + 3 * x * y;
    return [u ** 3 * z + y * y * u * v, y + 3 * x * u * u * z + 3 * x * y * y * v, 2 * x - 3 * x * x * y - x ** 3 * z];
  };
  const show = list => '(' + list.map(n => String(n + 0).replace('-', '−')).join(', ') + ')';
  function collide(step, box) {
    const sent = Math.max(0, Math.min(3, step - 1));
    many('svg > path', box).forEach((el, i) => el.classList.toggle('on', i < sent));
    many('svg g', box).forEach((el, i) => el.classList.toggle('on', i < sent));
    one('.landing', box).textContent = step < 5 && sent ? 'ABC'[sent - 1] + ' lands on ' + show(formula(points[sent - 1])) : ' ';
  }

  // The simulated weather question.
  function weather(step, box) {
    many('.path li', box).forEach((el, i) => el.classList.toggle('on', i <= step));
  }

  const draw = {neuron, cards, digits, context, words, predict, collide, weather};

  function start(box) {
    const steps = many('.says > li', box);
    const name = box.dataset.guide;
    const bar = document.createElement('div');
    bar.className = 'pace';
    bar.innerHTML = '<button class="back">← Back</button><span></span><button class="next">Next →</button>';
    box.append(bar);
    box.classList.add('ready');
    one('.says', box).setAttribute('aria-live', 'polite');
    const [back, next] = many('button', bar);
    let now = 0;
    const go = step => {
      now = step;
      steps.forEach((el, i) => el.classList.toggle('shown', i === now));
      one('span', bar).textContent = (now + 1) + ' of ' + steps.length;
      back.disabled = now === 0;
      many('img', steps[now + 1] || box).forEach(img => img.loading = 'eager');
      next.textContent = now === steps.length - 1 ? 'Start again ↺' : 'Next →';
      draw[name]?.(now, box);
      box.dispatchEvent(new CustomEvent('step', {detail: now}));
    };
    // On a small screen, bring the next photo back into view.
    const turn = step => {
      go(step);
      if (box.matches('.tour') && box.getBoundingClientRect().top < 0) {
        box.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
    };
    back.onclick = () => turn(now - 1);
    next.onclick = () => turn((now + 1) % steps.length);
    go(0);
    return go;
  }
  const all = many('.guide').map(box => [box, start(box)]);
  return {go: (root, step) => all.find(([box]) => box === root)[1](step),
    restart: root => all.forEach(([box, go]) => root.contains(box) && go(0))};
})();
