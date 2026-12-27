'use strict';

/* A miniature language model. It trains in the reader's browser, on the sentences below.
   Each word gets three numbers, so its place can be drawn in 3D without any distortion.
   One attention step and one hidden layer turn the words so far into a score for every next word.
   A fixed starting seed gives every reader the same lesson. */
const TINY = (() => {
  const countries = ['senegal', 'japan', 'italy', 'kenya'];
  const cities = ['dakar', 'tokyo', 'rome', 'nairobi'];
  const lines = [];
  countries.forEach((country, i) => {
    const capital = 'the capital of ' + country + ' is ' + cities[i];
    lines.push(capital, capital, cities[i] + ' is a city', cities[i] + ' is a big city', country + ' is a country',
      country + ' is a big country', 'she lives in ' + country, 'she lives in ' + cities[i]);
  });
  lines.push(
    'the cat drinks milk', 'the cat eats fish', 'the cat sleeps', 'the cat runs',
    'the dog drinks water', 'the dog eats meat', 'the dog sleeps', 'the dog runs',
    'the horse drinks water', 'the horse eats grass', 'the horse sleeps', 'the horse runs',
    'the bird drinks water', 'the bird eats seeds', 'the bird sleeps',
    'milk is a drink', 'water is a drink',
    'fish is a food', 'meat is a food', 'grass is a food', 'seeds is a food',
    'she drinks water', 'she drinks milk', 'she eats fish', 'she eats meat');
  for (let i = 0; i < 2; i++) for (const animal of ['cat', 'dog', 'horse', 'bird']) lines.push('the ' + animal + ' is an animal');
  const text = lines.map(line => (line + ' .').split(' '));
  const words = [...new Set(text.flat())];
  const id = Object.fromEntries(words.map((word, i) => [word, i]));
  const kinds = {
    country: countries, city: cities, animal: ['cat', 'dog', 'horse', 'bird'],
    food: ['milk', 'water', 'fish', 'meat', 'grass', 'seeds']
  };
  const kind = word => Object.keys(kinds).find(name => kinds[name].includes(word)) || 'small';

  // Every place where a next word can be hidden and guessed.
  const examples = text.flatMap(line => line.slice(1).map((word, i) =>
    ({context: line.slice(0, i + 1).map(w => id[w]), next: id[word]})));

  const N = words.length, X = 3, D = 8, K = 4, H = 14, L = Math.max(...text.map(line => line.length)) - 1;
  const shapes = {place: [N, X], lift: [D, X], order: [L, D], ask: [K, D], match: [K, D], carry: [D, D],
    mix: [H, D], mixBias: [H, 1], out: [N, H], outBias: [N, 1]};
  const at = {};
  let size = 0;
  for (const [name, [rows, cols]] of Object.entries(shapes)) {
    at[name] = size;
    size += rows * cols;
  }

  function begin() {
    let seed = 4825;                                   // chosen because the final map is easy to read
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const w = new Float64Array(size);
    for (const [name, [rows, cols]] of Object.entries(shapes)) {
      if (name.endsWith('Bias')) continue;
      const scale = name === 'place' ? .5 : name === 'out' ? .25 : .45;
      for (let i = 0; i < rows * cols; i++) w[at[name] + i] = (random() * 2 - 1) * scale;
    }
    return w;
  }
  const softmax = scores => {
    const top = Math.max(...scores), e = scores.map(s => Math.exp(s - top));
    const sum = e.reduce((a, b) => a + b);
    return e.map(v => v / sum);
  };
  // Multiply a table of weights by a list of numbers.
  const times = (w, name, x, from = 0) => {
    const [rows, cols] = shapes[name];
    return Array.from({length: rows}, (_, r) => {
      let sum = 0;
      for (let c = 0; c < cols; c++) sum += w[at[name] + r * cols + c] * x[from + c];
      return sum;
    });
  };

  // One forward pass: from the words so far to a score for every possible next word.
  function run(w, context) {
    const last = context.length - 1;
    const h = context.map((token, i) => times(w, 'lift', w, at.place + token * X)
      .map((v, d) => v + w[at.order + (last - i) * D + d]));
    const q = times(w, 'ask', h[last]);
    const k = h.map(v => times(w, 'match', v));
    const attention = softmax(k.map(v => v.reduce((sum, n, j) => sum + n * q[j], 0) / 2));
    const carried = h.map(v => times(w, 'carry', v));
    const z = h[last].map((v, d) => v + carried.reduce((sum, c, i) => sum + attention[i] * c[d], 0));
    const y = times(w, 'mix', z).map((v, i) => Math.tanh(v + w[at.mixBias + i]));
    const scores = softmax(times(w, 'out', y).map((v, i) => v + w[at.outBias + i]));
    return {context, h, q, k, attention, carried, z, y, scores};
  }

  // The same pass written for speed, followed by the mistake travelling backward.
  // It adds up, for every weight, how the score would change if that weight changed.
  const buffer = n => new Float64Array(n);
  const h = buffer(L * D), q = buffer(K), k = buffer(L * K), c = buffer(L * D), a = buffer(L), z = buffer(D),
    y = buffer(H), o = buffer(N), dh = buffer(L * D), dq = buffer(K), dk = buffer(K), dc = buffer(D), dz = buffer(D), dy = buffer(H);
  const {place, lift, order, ask, match, carry, mix, mixBias, out, outBias} = at;
  const forward = (w, table, rows, cols, x, xi, y, yi) => {
    for (let r = 0; r < rows; r++) {
      let sum = 0;
      for (let j = 0; j < cols; j++) sum += w[table + r * cols + j] * x[xi + j];
      y[yi + r] = sum;
    }
  };
  const backward = (w, g, table, rows, cols, error, ei, x, xi, into, ii) => {
    for (let r = 0; r < rows; r++) {
      const e = error[ei + r];
      for (let j = 0; j < cols; j++) {
        g[table + r * cols + j] += e * x[xi + j];
        into[ii + j] += e * w[table + r * cols + j];
      }
    }
  };
  function learn(w, g, {context, next}, share) {
    const n = context.length, last = (n - 1) * D;
    for (let i = 0; i < n; i++) {
      forward(w, lift, D, X, w, place + context[i] * X, h, i * D);
      for (let d = 0; d < D; d++) h[i * D + d] += w[order + (n - 1 - i) * D + d];
    }
    forward(w, ask, K, D, h, last, q, 0);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      forward(w, match, K, D, h, i * D, k, i * K);
      forward(w, carry, D, D, h, i * D, c, i * D);
      let s = 0;
      for (let j = 0; j < K; j++) s += q[j] * k[i * K + j];
      sum += a[i] = Math.exp(s / 2);
    }
    for (let d = 0; d < D; d++) z[d] = h[last + d];
    for (let i = 0; i < n; i++) {
      a[i] /= sum;
      for (let d = 0; d < D; d++) z[d] += a[i] * c[i * D + d];
    }
    forward(w, mix, H, D, z, 0, y, 0);
    for (let i = 0; i < H; i++) y[i] = Math.tanh(y[i] + w[mixBias + i]);
    forward(w, out, N, H, y, 0, o, 0);
    sum = 0;
    for (let i = 0; i < N; i++) sum += o[i] = Math.exp(o[i] + w[outBias + i]);
    const loss = -Math.log(o[next] / sum);

    dh.fill(0); dq.fill(0); dz.fill(0); dy.fill(0);
    for (let i = 0; i < N; i++) g[outBias + i] += o[i] = (o[i] / sum - (i === next ? 1 : 0)) * share;
    backward(w, g, out, N, H, o, 0, y, 0, dy, 0);
    for (let i = 0; i < H; i++) g[mixBias + i] += dy[i] *= 1 - y[i] * y[i];
    backward(w, g, mix, H, D, dy, 0, z, 0, dz, 0);
    let mean = 0;
    for (let i = 0; i < n; i++) for (let d = 0; d < D; d++) mean += a[i] * c[i * D + d] * dz[d];
    for (let d = 0; d < D; d++) dh[last + d] = dz[d];
    for (let i = 0; i < n; i++) {
      let e = -mean;
      for (let d = 0; d < D; d++) {
        e += c[i * D + d] * dz[d];
        dc[d] = a[i] * dz[d];
      }
      e *= a[i] / 2;
      backward(w, g, carry, D, D, dc, 0, h, i * D, dh, i * D);
      for (let j = 0; j < K; j++) {
        dq[j] += e * k[i * K + j];
        dk[j] = e * q[j];
      }
      backward(w, g, match, K, D, dk, 0, h, i * D, dh, i * D);
    }
    backward(w, g, ask, K, D, dq, 0, h, last, dh, last);
    for (let i = 0; i < n; i++) {
      for (let d = 0; d < D; d++) g[order + (n - 1 - i) * D + d] += dh[i * D + d];
      backward(w, g, lift, D, X, dh, i * D, w, place + context[i] * X, g, place + context[i] * X);
    }
    return loss;
  }

  const rounds = 500, every = 4;
  const history = [];                                  // {round, loss, w}
  const w = begin(), m = new Float64Array(size), v = new Float64Array(size);
  let round = 0;
  function train() {
    const g = new Float64Array(size);
    let loss = 0;
    for (const example of examples) loss += learn(w, g, example, 1 / examples.length);
    if (round % every === 0 || round === 1) history.push({round, loss: loss / examples.length, w: w.slice()});
    round++;
    for (let i = 0; i < size; i++) {
      m[i] = .9 * m[i] + .1 * g[i];
      v[i] = .999 * v[i] + .001 * g[i] ** 2;
      w[i] -= .02 * (m[i] / (1 - .9 ** round) / (Math.sqrt(v[i] / (1 - .999 ** round)) + 1e-8) + (i < N * X ? .3 : .01) * w[i]);
    }
  }
  // Train in short slices so the page stays smooth.
  const done = new Promise(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      const end = performance.now() + 10;
      while (round <= rounds && performance.now() < end) train();
      if (round <= rounds) channel.port2.postMessage(0);
      else {channel.port1.close(); resolve(history)}
    };
    channel.port2.postMessage(0);
  });

  return {words, id, kind, text, examples, size, rounds, history, done, shapes, at,
    run: (step, sentence) => run(step.w, sentence.map(word => id[word])),
    // Correct one single guess, and keep how far each weight moved.
    nudge(step, sentence, next, rate) {
      const g = buffer(size);
      learn(step.w, g, {context: sentence.map(word => id[word]), next: id[next]}, 1);
      return {w: step.w.map((value, i) => value - rate * g[i]), moved: g.map(e => Math.abs(rate * e))};
    },
    places: step => words.map((_, i) => [0, 1, 2].map(x => step.w[at.place + i * X + x]))};
})();
