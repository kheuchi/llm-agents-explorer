# LLM & Agents

## Working agreement

- Work in English for the conversation, site, documentation, accessible labels and examples. Preserve proper names, original titles, source links and explicit language examples.
- Recommend a reasoning effort level for each task. Explain tradeoffs, challenge weak assumptions and suggest concrete improvements.
- Make one coherent, testable iteration at a time. Keep the larger roadmap in view. Only add a navigation tab when readers have something useful to explore there.
- The audience is curious and may have no technical background. Start with an ordinary question. Let the reader change something and observe the result. Introduce terminology as it becomes useful.

## Learning path

1. **History** is an illustrated scroll through eight dated chapters, with six optional side stories. The separate, undated prologue reflects on names in the Quran (2:31) and Genesis (2:19–20). Keep the wording “God Almighty” and the credited Webb deep field behind that passage. Do not depict Adam or other human figures in the prologue. Preserve both the English readings and the supplied French source links. Keep the history free of mythological origin stories. Sumer, Babylonia and Egypt introduce records and methods of calculation. Avoid attributing AI to these societies.
2. **How LLMs work** begins with one text question and a clickable path through the prompt, tokens, attention, prediction and reply. Use a single shared diagram with short questions, visible controls and optional deeper explanations. The country walkthrough uses example token IDs, embeddings, causal attention rows and distributions. Its sample button draws from the displayed probabilities. Keep the chosen city throughout generation, even on a wrong draw. The separate training experiment fits a real one-parameter model in the browser to fictional cargo records. Changing a label or requesting inference must leave the learned bias untouched. Let each step open a deeper explanation while keeping the original question visible or easy to recover. Show where machine learning, neural networks and deep learning fit. Separate training from inference. Build toward token IDs, embeddings, attention, probabilities, sampling, generation and eventually multimodal inputs and outputs.
3. **Infrastructure** will follow a request through servers, data centers, GPUs, memory and networking. Connect these to latency, capacity, energy and cost.
4. **Agents** will build on model inference with tools, observations, planning, permissions, verification and stopping conditions. Show the difference between generating text and taking an external action.
5. **Ecosystem** will map the roles of researchers, hardware makers, model developers, hosting providers, application teams and open communities. Date and source changing claims.
6. **Possible futures** will distinguish demonstrated capabilities, ongoing research and speculative scenarios. State assumptions and uncertainties.

Sections 3–6 are plans. Develop the current lesson before expanding the site. Weave reliability, privacy, evaluation and practical limits into relevant examples.

## Editorial and visual direction

- Keep the History narrative connected by a continuous line. Let materials evolve with the era, from ink and parchment to mechanical drawings, electrical circuits, terminals and digital diagrams.
- Highlight people and inventions with accessible controls and restrained ripples. Keep their dates, portraits or invention images, short interactive explanations and sources nearby. Use video sparingly. Load the restored LeNet-1 demonstration only on request, and remove the YouTube player on close.
- Prefer primary papers, museums, archives and authoritative teaching materials. Check attribution, chronology and the difference between a proposal, a demonstration and a working machine. Carry credit and license details into [ILLUSTRATIONS.md](ILLUSTRATIONS.md).
- Clearly mark artistic interpretations and teaching simulations. Explain when scores, token splits or observations are illustrative. Never imply that a scripted example queried a live model or service.
- Preserve normal scrolling, keyboard controls, visible focus, readable narrow layouts, reduced motion and opt-in sound.

## Repository

- Public repository [kheuchi/llm-agents-explorer](https://github.com/kheuchi/llm-agents-explorer). [GitHub Pages](https://kheuchi.github.io/llm-agents-explorer/) serves the root of `main`. Pushing there publishes the site.
- Use relative links for the Pages project path. Static HTML, CSS and JavaScript run without a build step. Fonts, images, diagrams and exercises are local. Keep secrets and personal environment details out of the public tree.
- History uses `index.html`, `book.css`, `book.js`, `atlas.css` and `atlas.js`. Keep existing fragment IDs stable. The cover and prologue precede chapter 01. The cover uses `overview.css` and eight numbered links that jump to their matching chapter IDs. The separate start link leads to the prologue. People and invention details stay inside the chapters. Keep the dated map readable in chronological order by keyboard. The old clock, logic, lab, terminal, cat and words fragments open side stories next to their parent chapters. Check numbering, progress, the line and chapter sources after editing the order.
- The walkthrough uses `llms.html`, `llms.css` and `llms.js`. The training experiment uses `training.js`. Its probability and loss markers must follow the actual bias updates. `signals.js` and `cinema.css` animate the five stages using the same example scores as the walkthrough. Preserve manual playback, scrubbing and reduced motion. It shares typography and navigation with History via `book.css`. Keep page links and `aria-current` consistent.
- The 3D experiment opens from the LLM walkthrough in `network.html`. The two-meaning classifier in `network-model.js` uses hand-set weights. Keep the inspector, scores, animation and table tied to the same forward pass. Preserve the Canvas fallback, reduced motion and keyboard controls. The walkthrough and neuron experiment share the local Three.js modules and GPU renderer. Keep History independent of WebGL. Retain the MIT license when updating the modules.
- Run the local checks in [README.md](README.md) before publishing. Check the live pages after deployment.
