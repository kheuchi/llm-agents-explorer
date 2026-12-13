'use strict';

// Binary next-word prediction for a fixed prefix, trained with batch gradient descent.
(() => {
  const panel = document.querySelector('#training');
  const get = selector => panel.querySelector(selector);
  const initial = ['barley', 'barley', 'wool', 'barley', 'barley', 'barley'];
  const rate = 1.5;
  let endings, bias, losses, steps;
  const probability = () => 1 / (1 + Math.exp(-bias));
  const fraction = () => endings.filter(x => x === 'barley').length / endings.length;
  const loss = () => Math.log1p(Math.exp(bias)) - fraction() * bias;
  const nextBias = () => bias - rate * (probability() - fraction());
  const percent = n => (n * 100).toFixed(1) + '%';
  const rounded = n => n.toFixed(3);

  function drawLoss() {
    // Keep a stable vertical scale for the current set of examples.
    const max = Math.max(losses[0], 0.01);
    const points = losses.map((value, i) => [
      6 + 208 * i / Math.max(10, losses.length - 1),
      60 - 54 * value / max
    ]);
    const [x, y] = points[points.length - 1];
    const chart = get('.loss svg');
    chart.querySelector('polyline').setAttribute('points', points.join(' '));
    chart.querySelector('circle').setAttribute('cx', x);
    chart.querySelector('circle').setAttribute('cy', y);
    const last = rounded(losses[losses.length - 1]);
    chart.setAttribute('aria-label', 'Loss on these examples, from ' + rounded(losses[0]) + ' to ' + last);
    get('#loss').textContent = 'Loss ' + last;
    get('#steps').textContent = 'Step ' + steps;
  }

  function update(message) {
    const p = probability();
    const count = endings.filter(x => x === 'barley').length;
    get('#mix').textContent = count + ' barley · ' + (endings.length - count) + ' wool';
    get('#grain-score').textContent = 'Barley ' + percent(p);
    get('#wool-score').textContent = 'Wool ' + percent(1 - p);
    get('.distribution i').style.width = percent(p);
    get('.completion span').textContent = '…';
    get('.math').textContent = [
      'Current bias b = ' + rounded(bias),
      'p = sigmoid(b) ≈ ' + rounded(p),
      'y = ' + count + '/' + endings.length + ' ≈ ' + rounded(fraction()),
      'Next bias = b − 1.5 × (p − y) ≈ ' + rounded(nextBias())
    ].join('\n');
    drawLoss();
    get('.feedback').textContent = message;
  }

  function label(button, i) {
    const name = endings[i];
    button.className = name;
    button.setAttribute('aria-label', 'Boat ' + (i + 1) + ', ' + name + '. Change to ' +
      (name === 'wool' ? 'barley' : 'wool'));
    button.innerHTML = '<svg aria-hidden="true"><use href="#' + name + '-icon"/></svg>' + name;
  }

  const tiles = initial.map((_, i) => {
    const button = document.createElement('button');
    get('.cargo').append(button);
    button.addEventListener('click', () => {
      endings[i] = endings[i] === 'barley' ? 'wool' : 'barley';
      label(button, i);
      losses = [loss()];
      update('The examples changed. The model still gives barley ' + percent(probability()) +
        '. Predict now, then train and compare.');
    });
    return button;
  });

  function reset() {
    endings = initial.slice();
    bias = Math.log(1 / 3);
    steps = 0;
    losses = [loss()];
    tiles.forEach(label);
    update('Five boats carry barley, yet the model favors wool. How many steps will it take to change its prediction?');
  }

  function train(n) {
    const before = probability();
    for (let i = 0; i < n; i++) {
      bias = nextBias();
      steps++;
      losses.push(loss());
    }
    const p = probability();
    const report = 'Step ' + steps + (percent(before) === percent(p)
      ? '. Barley is holding at ' + percent(p) + '. '
      : '. Barley went from ' + percent(before) + ' to ' + percent(p) + '. ');
    update(report + (Math.abs(fraction() - p) < 0.005
      ? 'That’s close to the examples. Change a few endings and try again.'
      : 'The model is moving toward the share of barley in your examples, ' + percent(fraction()) + '.'));
  }

  get('#one').addEventListener('click', () => train(1));
  get('#ten').addEventListener('click', () => train(10));
  get('#restart').addEventListener('click', reset);
  get('#predict-word').addEventListener('click', () => {
    const p = probability();
    const word = p >= 0.5 ? 'barley' : 'wool';
    get('.completion span').textContent = word + '.';
    get('.feedback').textContent = 'The boat carries ' + word + '. ' +
      (p === 0.5 ? 'It’s a tie, so we pick barley by convention. ' :
        percent(p) === '50.0%' ? 'The model uses the unrounded scores to break this apparent tie. ' : '') +
      'Inference left the model at step ' + steps + ' with a barley probability of ' + percent(p) + '.';
  });
  reset();
})();
