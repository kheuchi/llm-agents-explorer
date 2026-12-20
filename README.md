# LLM & Agents

An interactive guide to artificial intelligence for curious readers. Start with [History](https://kheuchi.github.io/llm-agents-explorer/) or jump to [How LLMs work](https://kheuchi.github.io/llm-agents-explorer/llms.html).

## History

[What’s in a name?](https://kheuchi.github.io/llm-agents-explorer/#names) opens the book with a short reflection on language in the Quran and Genesis. The dated history begins with records and calculation in Sumer, Babylonia and Egypt. Follow the line through eight chapters to the first neural models, modern language models and agents.

Select a portrait on the nine-person overview or an underlined name or invention to explore a three-step diagram and its sources. The book has 49 entries and 44 source links, including translations in the prologue. Open any of the six side stories for an extra scene or experiment. The original chapter links still work. Open **Contents** for the complete reading list.

## How LLMs work

Choose a country, press Play or scrub the animated diagram and follow a question through five steps, from the prompt to the reply. Expand a question under each diagram to dig deeper. **Where does ML fit?** introduces machine learning, training and inference.

[Train a model](https://kheuchi.github.io/llm-agents-explorer/llms.html#training) using six fictional records. Change the examples, train one step at a time and compare the probabilities, loss and predictions. Expand the math to inspect the next update.

The exercises run locally. The country walkthrough and weather examples are scripted. The training exercise computes its own probabilities using logistic regression. Only opening the optional LeNet-1 video loads the YouTube player.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000/). The site needs no build step. GitHub Pages serves the root of the `main` branch.

## Files

- `index.html` holds the story, detail buttons and chapter source lists.
- `book.css` and `book.js` handle the timeline, contents, optional sound and exercises. Both pages use the shared fonts and navigation styles in `book.css`.
- `atlas.css` and `atlas.js` handle the entries and convolution demo. Each citation pairs a chapter ID with a zero-based link index in that chapter’s or side story’s template.
- `llms.html`, `llms.css` and `llms.js` contain the interactive walkthrough. `overview.css` styles the portrait map. `signals.js` renders the illustrative signal paths with Canvas, and `cinema.css` styles playback and plots. `training.js` fits the small model in the training experiment.
- [Illustrations, credits, licenses and prompts](ILLUSTRATIONS.md) documents the artwork. Font licenses are in `assets/fonts/`.
- [Project guidance](AGENTS.md) records the learning path and editorial choices.

## Quick checks

1. Open the portrait entries in chronological order, then follow the cover to the prologue, open its sources and begin the numbered timeline. Open an entry, step through its diagram, follow a source and close the dialog with Escape.
2. Test the 1943 neuron and the three stimuli from the 1959 frog retina study. Train the perceptron on six cards.
3. Move the filter across the digit. Open LeCun’s demo and close it. Check the player is removed. Open the **Predict a word** side story, change the sentence, then switch the context of “bank.”
4. Generate the sentence one token at a time. Compare both paths for the Dakar weather question.
5. Open **How LLMs work**, try all three countries and check the five steps, expanded explanations, probabilities, final answers and restart button. Follow the machine learning link back to the perceptron.
6. From a reset, predict wool, train ten steps, then predict barley. Change four barley examples to wool. Check that the prediction stays the same until training again. Verify both moving dots agree with the displayed scores after each update. Verify loss falls as training progresses on the same examples.
7. Check keyboard navigation, phone and desktop layouts, reduced motion and the browser console.
