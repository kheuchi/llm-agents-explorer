# LLM & Agents

An interactive guide to artificial intelligence for curious readers. Start with [History](https://kheuchi.github.io/llm-agents-explorer/) or jump to [How LLMs work](https://kheuchi.github.io/llm-agents-explorer/llms.html).

## History

[What’s in a name?](https://kheuchi.github.io/llm-agents-explorer/#names) opens the book with a short reflection on language in the Quran and Genesis. The dated history asks whether ancient societies saw AI coming, then follows a line through nine chapters. It passes the first neural models, language models, agents and recent mathematical proofs, and ends with open questions about new architectures, robots and artificial general intelligence.

Choose the prologue or any of the nine illustrated chapters on the cover to jump straight to that scene. The page guides you one step at a time with **Next** and **Back**, so you can go at your own pace. Chapter 01 shows ten real objects, from the Ishango bone to an Inca khipu. Select an underlined name or invention to see its photo, a short explanation and its sources. The book has 73 entries and 86 source links, including translations in the prologue. Eight side stories add extra scenes. The original chapter links still work. Open **Contents** for the complete reading list.

## How LLMs work

Choose a country and guess which city the model will favor. Tap a token to inspect its ID and embedding. Select a position to see which words it can use. Compare the top prediction with a random sample, then build the reply a piece at a time. Play or scrub through all five steps, or open a question for a closer look.

[Train a model](https://kheuchi.github.io/llm-agents-explorer/llms.html#training) using six fictional records. Change the examples, train one step at a time and compare the probabilities, loss and predictions. Expand the math to inspect the next update.

[Explore a neural network in 3D](https://kheuchi.github.io/llm-agents-explorer/network.html). Does “bank” mean a financial institution or the edge of a river? Change the last words of a sentence, trace the signals through two hidden layers, then open a neuron. Adjust its weights, bias and activation function. The percentages come from a small classifier with hand-set weights. Its light pulses illustrate the order of the calculation. It has no language-generation capability.

The exercises run locally. The walkthrough uses illustrative tokens, embeddings, attention weights and probabilities. Sampling draws from the three displayed probabilities. The weather examples are scripted. The training exercise computes its own probabilities using logistic regression. Only opening the optional LeNet-1 video loads the YouTube player.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000/). The site needs no build step. GitHub Pages serves the root of the `main` branch.

## Files

- `index.html` holds the story, detail buttons and chapter source lists.
- `book.css` and `book.js` handle the timeline, contents, side stories and optional sound. All pages use the shared fonts and navigation styles in `book.css`.
- `guides.js` runs the step-by-step guides and photo tours. Their text lives in `index.html`.
- `entries.js` holds the words of every entry. `atlas.js` shows them with photo credits and small drawings, and `atlas.css` styles the guides, tours and entries. Each citation pairs a chapter ID with a zero-based link index in that chapter’s or side story’s template.
- `llms.html`, `llms.css` and `llms.js` contain the interactive walkthrough. `overview.css` styles the chapter map. `signals.js` draws the signal paths using WebGL2 or Canvas, and `cinema.css` styles playback and plots. `training.js` fits the small model in the training experiment.
- `network.html`, `network.css` and `network.js` provide the experiment and neuron inspector. `network-model.js` contains the forward pass. `network-view.js` handles camera motion, playback, labels and the Canvas fallback. `network-gpu.js` draws the WebGL2 scene with custom shaders and locally hosted [Three.js 0.180.0](https://www.npmjs.com/package/three/v/0.180.0) under its [MIT license](assets/vendor/three/LICENSE). The walkthrough shares that renderer and its fallback uses the same scene layout.
- [Illustrations, credits, licenses and prompts](ILLUSTRATIONS.md) documents the artwork. Font licenses are in `assets/fonts/`.
- [Project guidance](AGENTS.md) records the learning path and editorial choices.

## Quick checks

1. Follow the prologue link and all nine chapter links and check their headings, keyboard focus and progress numbers, then follow the cover to the prologue, open its sources and begin the numbered timeline. Open an entry, step through its diagram, follow a source and close the dialog with Escape.
2. In chapters 01, 02 and 09, follow each photo tour from the first stop to the last, go back one step and start again. Every photo should appear with its credit.
3. Follow the guides in chapters 03 to 08 to the end. The words and the drawing should agree at every step. Open LeCun’s demo and close it. Check the player is removed.
4. Open all eight side stories, and follow the guide in **Guess the next word**.
5. Try all three countries. Check the guess, token IDs, causal attention shares and probabilities. Sample several times and verify that the chosen city carries through to the reply. Try manual steps, Play, scrubbing, the deeper questions and Start again. Follow the link back to the perceptron.
6. From a reset, predict wool, train ten steps, then predict barley. Change four barley examples to wool. Check that the prediction stays the same until training again. Verify both moving dots agree with the displayed scores after each update. Verify loss falls as training progresses on the same examples.
7. In the 3D experiment, switch between cash, fishing and yesterday. From a reset with cash selected, open A1 and drag its cash weight to −4. The financial-bank probability should fall from 86.3% to 48.2%. Verify the calculation and reset. Try a neuron in layer B, play a single pass, scrub and use the camera controls. Repeat with WebGL2 disabled.
8. Open **The math breakthroughs**. Points A, B and C should all land on (−0.25, 0, 0). Recheck the status of each result.
9. Check keyboard navigation, phone and desktop layouts, reduced motion and the browser console.

Run the classifier checks with Node.js 21.6 or newer using `node --experimental-default-type=module --test network-model.test.mjs`. The website itself runs without Node.js.
