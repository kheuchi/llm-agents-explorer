# LLM & Agents

An interactive guide to artificial intelligence for curious readers. Start with [History](https://kheuchi.github.io/llm-agents-explorer/) or jump to [How LLMs work](https://kheuchi.github.io/llm-agents-explorer/llms.html).

## History

[What’s in a name?](https://kheuchi.github.io/llm-agents-explorer/#names) opens the book with a short reflection on language in the Quran and Genesis. The dated history asks whether ancient societies saw AI coming, then follows a line through nine chapters. It passes the first neural models, language models, agents and recent mathematical proofs, and ends with open questions about new architectures, robots and artificial general intelligence.

Choose the prologue or any of the nine illustrated chapters on the cover to jump straight to that scene. The page guides you one step at a time with **Next** and **Back**, so you can go at your own pace. Chapter 01 shows ten real objects, from the Ishango bone to an Inca khipu. Select an underlined name or invention to see its photo, a short explanation and its sources. The book has 73 entries and 86 source links, including translations in the prologue. Eight side stories add extra scenes. The original chapter links still work. Open **Contents** for the complete reading list.

## How LLMs work

The page starts with an overview of the three stages: preparation, training and inference. The first round of [training](https://kheuchi.github.io/llm-agents-explorer/llms.html#training) is ready. The other lessons will follow.

The lesson has twelve short steps in four parts. It collects text, cleans it and cuts it into tokens. It gives each word a place in space, builds a network, hides a word and guesses, checks the answer and corrects the weights. Then it repeats, and words of the same kind gather. **Next** and **Back** set the pace. Drag the picture, or use the arrow keys, to turn it.

A miniature language model trains in the browser while the page loads. It has one attention step, one hidden layer and three numbers per word. Its scores, word positions and attention lines are calculated. The web pages in the first two steps and the reply in the last step are examples written for the lesson.

Everything runs locally. Only opening the optional LeNet-1 video in History loads the YouTube player.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000/). The site needs no build step. GitHub Pages serves the root of the `main` branch.

## Files

- `index.html` holds the story, detail buttons and chapter source lists.
- `book.css` and `book.js` handle the timeline, contents, side stories and optional sound. All pages use the shared fonts and navigation styles in `book.css`.
- `guides.js` runs the step-by-step guides and photo tours. Their text lives in `index.html`.
- `entries.js` holds the words of every entry. `atlas.js` shows them with photo credits and small drawings, and `atlas.css` styles the guides, tours and entries. Each citation pairs a chapter ID with a zero-based link index in that chapter’s or side story’s template.
- `llms.html` and `llms.css` hold the overview and the training lesson. `overview.css` styles the History chapter map.
- `tiny-model.js` holds the miniature model, its sentences and its training loop. `lesson.js` turns each step into a picture and handles the camera, labels and Canvas fallback. `scene-gpu.js` draws the scene with WebGL2, custom shaders and locally hosted [Three.js 0.180.0](https://www.npmjs.com/package/three/v/0.180.0) under its [MIT license](assets/vendor/three/LICENSE).
- `network.html` forwards old links to the lesson.
- [Illustrations, credits, licenses and prompts](ILLUSTRATIONS.md) documents the artwork. Font licenses are in `assets/fonts/`.
- [Project guidance](AGENTS.md) records the learning path and editorial choices.

## Quick checks

1. Follow the prologue link and all nine chapter links and check their headings, keyboard focus and progress numbers, then follow the cover to the prologue, open its sources and begin the numbered timeline. Open an entry, step through its diagram, follow a source and close the dialog with Escape.
2. In chapters 01, 02 and 09, follow each photo tour from the first stop to the last, go back one step and start again. Every photo should appear with its credit.
3. Follow the guides in chapters 03 to 08 to the end. The words and the drawing should agree at every step. Open LeCun’s demo and close it. Check the player is removed.
4. Open all eight side stories, and follow the guide in **Guess the next word**.
5. On the LLM page, follow training from step 1 to step 12, go back a step and start again. Try the four part buttons. The red pages should fall away in step 2.
6. In steps 6 to 8, Dakar’s score should be the same in the text and the picture. After one correction the score rises and the mistake falls.
7. In step 9, wait for round 500. Countries, cities, animals and food should each form a group. In step 10, the brightest line should lead to Senegal. Repeat with WebGL2 disabled and with reduced motion.
8. Open **The math breakthroughs**. Points A, B and C should all land on (−0.25, 0, 0). Recheck the status of each result.
9. Check keyboard navigation, phone and desktop layouts, reduced motion and the browser console.
