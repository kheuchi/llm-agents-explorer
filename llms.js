'use strict';

// This miniature vocabulary is fixed so readers can compare the same three paths.
const examples = {
  Senegal: {city: 'Dakar', scores: [78, 14, 8]},
  Japan: {city: 'Tokyo', scores: [5, 92, 3]},
  Italy: {city: 'Rome', scores: [9, 6, 85]}
};

const country = document.querySelector('#country');
const diagram = document.querySelector('.visual');
const options = [...document.querySelectorAll('.route button')];
const explanation = document.querySelector('.explanation');
const back = document.querySelector('#back');
const forward = document.querySelector('#forward');
let position = 0;

function showStep(step, fromAnimation = false) {
  const name = country.value;
  const stepChanged = position !== step;
  const {city, scores} = examples[name];
  const tokens = ['What', ' is', ' the', ' capital', ' of', ' ' + name, '?'];
  const stages = [
    {
      title: 'What goes in?',
      text: 'Your question is the prompt. A chat app may also send instructions and earlier messages. Together, they give the model context for its reply.',
      deeper: 'Does the model look this up?',
      detail: 'A text model can draw on patterns learned during training. An app can also give it a search tool. In this example there’s no search, so the model has no way to check a fact against a live source.',
      label: 'Your message',
      visual: '<div class="bubble">What is the capital of <em>' + name + '</em>?</div>'
    },
    {
      title: 'Break the text into tokens',
      text: 'A tokenizer splits text into pieces called tokens. Each piece has a number in a vocabulary. In this example, a small dot marks a space at the start of a token.',
      deeper: 'Is a token always a word?',
      detail: 'A token can be a whole word, part of a word or punctuation. A different tokenizer might split “' + name + '” into several pieces. The model turns each token number into a list of numbers called an embedding.',
      label: 'One possible split',
      visual: '<div class="pieces">' + tokens.map(token =>
        '<span>' + token.replace(' ', '·') + '</span>').join('') + '</div>'
    },
    {
      title: 'Which words matter here?',
      text: 'A Transformer is a stack of layers that process the tokens. At the end of the question, the model can combine clues from “capital” and “' + name + '” to predict what comes next.',
      deeper: 'How does attention help?',
      detail: 'Attention lets a position weigh information from other positions it can see. Here the last position can use the whole question. Other parts of each layer transform that mixture. The lines illustrate possible connections. Actual attention weights vary by layer and input.',
      label: 'Context at the last position',
      visual: '<div class="clues"><span>capital</span><span>' + name + '</span>' +
        '<svg viewBox="0 0 280 60" aria-hidden="true"><path d="M66 0C66 35 140 18 140 54 M214 0C214 35 140 18 140 54 M132 46L140 55 148 46"/></svg><span>?</span></div>'
    },
    {
      title: 'Choose the next token',
      text: 'The model scores possible continuations. These scores can be turned into probabilities. We’ve limited the choices to three city names and picked the most likely one, ' + city + '.',
      deeper: 'Can the same prompt get a different answer?',
      detail: 'Yes. An app can sample from the probabilities to give other tokens a chance. A likely continuation can still be wrong. The bars show invented probabilities for the next token. They can’t tell you whether a fact is true.',
      label: 'Illustrative probabilities',
      visual: '<div class="scores">' + Object.values(examples).map(({city: candidate}, i) =>
        '<div' + (candidate === city ? ' class="chosen"' : '') + '><span>' + candidate +
        '</span><i style="--score:' + scores[i] + '%"></i>' + scores[i] + '%</div>').join('') + '</div>'
    },
    {
      title: 'Repeat until the reply ends',
      text: 'The model now sees the question followed by “' + city + '”. It predicts again. Here it adds a period, then a stop token. The app turns the generated tokens back into the text you see.',
      deeper: 'Why do replies appear a little at a time?',
      detail: 'An app can display the first pieces while the model is still generating later ones. That’s called streaming. The app can also stop generation when it reaches a length limit.',
      label: 'Reply to your question',
      visual: '<div class="answer">' + city + '<em>.</em></div><div class="loop">' + city + ' → . → stop</div>'
    }
  ];
  const current = stages[step];
  if (stepChanged) explanation.querySelector('details').open = false;
  position = step;
  options.forEach((button, i) => button.setAttribute('aria-pressed', String(i === step)));
  diagram.innerHTML = '<small>' + current.label + '</small>' + current.visual;
  explanation.querySelector('#count').textContent = 'Step ' + (step + 1) + ' of ' + stages.length;
  explanation.querySelector('h2').textContent = current.title;
  explanation.querySelector('p').textContent = current.text;
  explanation.querySelector('summary').textContent = current.deeper;
  explanation.querySelector('details p').textContent = current.detail;
  back.disabled = step === 0;
  forward.textContent = step === stages.length - 1 ? 'Start again ↺' : 'Next step →';

  if (fromAnimation) return;
  document.querySelector('.theater').dispatchEvent(new Event('seekstep'));
  // Keep the new diagram in view after moving on from a long explanation.
  if (stepChanged && (diagram.getBoundingClientRect().top < 0 ||
      explanation.querySelector('h2').getBoundingClientRect().bottom > innerHeight)) {
    document.querySelector('.route').scrollIntoView({block: 'center'});
  }
}

country.addEventListener('change', () => showStep(position));
options.forEach((button, i) => button.addEventListener('click', () => showStep(i)));
back.addEventListener('click', () => showStep(position - 1));
forward.addEventListener('click', () => showStep((position + 1) % options.length));
showStep(0);
