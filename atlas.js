'use strict';

(() => {
  const credits = {
    aristote: ["Ancient bust after Lysippos",null,"https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg"],
    leibniz: ["Christoph Bernhard Francke",null,"https://commons.wikimedia.org/wiki/File:Christoph_Bernhard_Francke_-_Bildnis_des_Philosophen_Leibniz_(ca._1695).jpg"],
    babbage: ["Unknown photographer",null,"https://commons.wikimedia.org/wiki/File:Charles_Babbage_-_1860.jpg"],
    ada: ["Antoine Claudet",null,"https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png"],
    turing: ["Uncertain attribution · Turing at 16",null,"https://commons.wikimedia.org/wiki/File:Alan_Turing_Aged_16.jpg"],
    elephant: ["Plate from al-Jazari’s treatise",null,"https://commons.wikimedia.org/wiki/File:Al-jazari_elephant_clock.png"],
    mark: ["John C. Hay and Albert E. Murray",null,"https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron%2C_Figure_2_of_operator's_manual.png"],
    mccarthy: ["null0","2.0","https://commons.wikimedia.org/wiki/File:John_McCarthy_Stanford.jpg"],
    pitts: ["Walter Pitts and Jerome Lettvin · Iapx86","3.0","https://commons.wikimedia.org/wiki/File:Lettvin_Pitts.jpg"],
    maturana: ["Rodrigo Fernández","4.0","https://commons.wikimedia.org/wiki/File:Humberto_Maturana-FILSA2015.jpg"],
    rosenblatt: ["Unknown author","4.0","https://commons.wikimedia.org/wiki/File:Frank_Rosenblatt.jpg"],
    hopfield: ["Jay Dixit","4.0","https://commons.wikimedia.org/wiki/File:John_J._Hopfield_delivering_his_lecture_at_the_2024_Nobel_Prize_Lectures_in_Stockholm.jpg"],
    rumelhart: ["Rolf Kickuth","4.0","https://commons.wikimedia.org/wiki/File:DavidRumelhart-IJCNNseattle1991-07-08.jpg"],
    hinton: ["Cmichel67","4.0","https://commons.wikimedia.org/wiki/File:Geoffrey_Hinton_in_2026.jpg"],
    bengio: ["Xuthoria","4.0","https://commons.wikimedia.org/wiki/File:ICLR_2025_-_Yoshua_Bengio_04.jpg"],
    lecun: ["Jérémy Barande","2.0","https://commons.wikimedia.org/wiki/File:Laura_Chaubard_%26_Yann_Le_Cun_-_2024_(53814052697)_(cropped).jpg"]
  };

  const sequences = {
    grain: ["Barley","3 baskets","Record","Imagine three baskets arriving at a storehouse.","A sign identifies the goods. A number records how much arrived.","Someone can read the record after the boat has left."],
    diagonal: ["Side 30","× 1.41421…","≈ 42.426","Each side of the square measures 30 units.","The ratio written in base 60 is about 1.41421 in decimal notation.","The diagonal measures about 42.426 units."],
    egypt: ["59 × 41","32 + 8 + 1","2,419","Double both numbers in each column to get the next column.","Keep the columns whose top numbers add up to 41.","Add the corresponding bottom numbers. 1,888 + 472 + 59 = 2,419."],
    water: ["Water","Float","Figures","The water gradually changes the position of the float.","Its descent pulls the cords and turns the pulleys.","A ball falls and the figures move. The cycle begins again."],
    logic: ["A → B","B → C","A → C","All nightingales are birds.","All birds have feathers.","So all nightingales have feathers."],
    weave: ["Card","Threads","Pattern","Each row of holes selects a set of threads.","The mechanism lifts the selected threads.","A pattern takes shape as one card follows another."],
    calculate: ["Store","Mill","Store","The numbers 3 and 4 are available in memory.","An instruction tells the mill to multiply them.","The result, 12, returns to the store for a later calculation."],
    frog: ["Small object","Moving edge","Shadow","A small dark disk crosses the field of view. Some fibers respond to its convex outline.","A straight boundary moves across the field. Another group of fibers signals moving edges.","The whole field darkens. Other fibers respond to the decrease in light."],
    gate: ["1 input","2 inputs","Inhibition","One input is active. The threshold of two has not been reached.","Two excitatory inputs are active. The output switches to 1.","The inhibitory input blocks the output even with two active excitatory inputs."],
    game: ["Question","Answer A","Answer B","A judge asks, “What does rain remind you of?”","“Streetlights reflected on the road.”","“The sound against the windows.” One exchange is hardly enough to decide. These replies are fictional."],
    field: ["AI","Learning","Networks","A system based on handwritten rules can count as AI.","A program can also learn a rule from examples.","One way to do that is to train a neural network."],
    retina: ["Image","Sensor","Decision","A silhouette appears in front of the lens.","The 400 cells convert light levels into signals.","Intermediate units pass their activations to weighted outputs. This diagram is simplified."],
    correct: ["Left mark","Error","Correction","Here the mark is on the left. The left weight is +1.","The score is positive. The model guesses right and gets it wrong.","The left weight drops by 1. The new score is zero, so our rule predicts left."],
    memory: ["Pattern","Noise","Recall","The network stores a pattern of pixels.","Some pixels change. Part of the pattern remains recognizable.","In this successful example, the network recovers the 7."],
    reverse: ["Forward","Error","Gradient","The model predicts 0.7 when the target is 1.","The squared error is (0.7 − 1)² = 0.09.","Work backward to calculate the effect of each weight on the loss."],
    conv: ["Pixels","Filter","Response","Look at a three-by-three patch of pixels.","Our example filter adds up the three pixels in the middle row.","A score of three indicates a horizontal stroke in the window. A real network learns its filters."],
    words: ["The cat","drinks","milk","The model represents previous words as lists of numbers.","The network combines these representations to estimate the probabilities of possible next words.","“Milk” is just one possible continuation."],
    vision: ["Edges","Shapes","Categories","Early filters can detect edges at different angles.","Several edges can combine into more complex patterns.","The final layers produce a score for each category."],
    parallel: ["Image","Operations","Results","A convolution applies a filter at many positions.","Many local calculations are independent, so they can run in parallel.","The results form a map that feeds the next layer."],
    top: ["Photo","Ranking","Top 5","In this example, the correct label is “tabby cat.”","The model ranks “Egyptian cat” first and “tabby cat” second.","The top guess is wrong, but the top five include the right answer. This ranking is illustrative."],
    translation: ["Le chat","Encoder","The cat","The French input “Le chat” is split into pieces.","The encoder combines information from the source sentence.","The decoder generates the English translation using the source and what it has produced so far."],
    focus: ["Query","Keys","Values","For “bank,” the query represents what this position is looking for.","Keys help determine the weights. The word “fishing” may be useful here.","A weighted combination of values helps the network represent this use of “bank.”"],
    predict: ["The sky","is","blue","The model estimates a probability distribution for the next piece of text.","We select “is” and add it to the context.","The next prediction gives us “blue.” The real sky might be cloudy."],
    split: ["Hello!","Hel · lo · !","Token IDs","The text starts out as a string of characters.","In this invented example, the tokenizer produces three units.","The vocabulary maps each unit to a number. The model processes those IDs."],
    examples: ["cat → chat","dog → chien","moon → lune","The first example pairs an English word with a French one.","The second example confirms the pattern.","The model continues the pattern by translating the new word."],
    dialogue: ["Proposals","Ranking","Update","The system generates several replies to a prompt.","People compare them and indicate which they prefer.","Training uses these preferences to encourage more helpful replies."],
    tools: ["Request","Observation","Answer","The model proposes asking a weather service about Dakar.","The program makes the call and receives a simulated reading of 26 °C.","The model writes an answer based on the result."]
  };

  const cards = {
    clay: {"title":"The records of Uruk","date":"c. 3300 BCE","copy":"One sign identifies a product. Other marks record how much of it arrived. A person can read that information long after the delivery. The connection to computing is the idea of representing information. These tablets do no calculations on their own.","asset":"@scribe","motion":"grain","sources":["scribe0"],"also":["square","papyrus"]},
    square: {"title":"A Babylonian diagonal","date":"c. 1900–1700 BCE","copy":"Tablet YBC 7289 shows a square with both diagonals drawn in. Its author recorded a remarkably close approximation of the ratio between the diagonal and a side. The tablet gives the value but leaves us guessing how the author found it.","asset":"-","motion":"diagonal","sources":["scribe1"],"also":["clay","papyrus"]},
    papyrus: {"title":"The Rhind papyrus","date":"c. 1550 BCE","copy":"In Egypt, a scribe collects problems and methods for solving them. To multiply 59 by 41, keep doubling 59. Then pick the rows that add up to 41 in the first column. Try the reconstruction below, written with modern numerals.","asset":"-","motion":"egypt","sources":["scribe2","scribe3"],"also":["square","clock"]},
    jazari: {"title":"Al-Jazari","date":"Treatise completed around 1206","copy":"An engineer at the Artuqid court, al-Jazari explains how to build devices that move figures at regular intervals. The manuscript illustration shows his elephant clock. We have no verified portrait of the engineer.","asset":"elephant","motion":"water","sources":["clock0","clock1"],"also":["clock"]},
    clock: {"title":"The elephant clock","date":"1206","copy":"Why does the bird whistle every half hour? A mechanism turns a slow change in water level into a sequence of events. When one cycle ends, the device returns to its starting position.","asset":"elephant","motion":"water","sources":["clock0","clock1"],"also":["jazari","jacquard"]},
    aristote: {"title":"Aristotle","date":"384–322 BCE","copy":"The Greek philosopher studied deductions that remain valid when you replace the words with letters. If all A are B, and all B are C, then all A are C. That gives us a pattern of reasoning we can reuse.","asset":"aristote","motion":"logic","sources":["logic0"],"also":["leibniz","threshold"]},
    leibniz: {"title":"Gottfried Wilhelm Leibniz","date":"1646–1716","copy":"Leibniz imagined a symbolic language that could turn some disagreements into calculations. In his proposed system, people could manipulate the relationships between ideas as precisely as they manipulated numbers.","asset":"leibniz","motion":"logic","sources":["logic1"],"also":["aristote","engine"]},
    jacquard: {"title":"The Jacquard loom","date":"1801","copy":"Each card selects which threads to lift for one row of a pattern. Weavers change the sequence of cards to change the design. Separating a machine from its instructions inspired the design of the Analytical Engine.","asset":"-","motion":"weave","sources":["engine2","engine1"],"also":["babbage","engine"]},
    babbage: {"title":"Charles Babbage","date":"1791–1871","copy":"In 1834, Babbage designed a machine that could reuse the results of earlier calculations. The “store” would hold numbers and the “mill” would operate on them. The full Analytical Engine was never built in his lifetime.","asset":"babbage","motion":"calculate","sources":["engine0","engine1"],"also":["engine","ada"]},
    engine: {"title":"The Analytical Engine","date":"From 1834","copy":"Cards would control operations. The design even allowed the machine to repeat a sequence or choose a different instruction depending on a result. Follow a simple calculation through the engine.","asset":"@engine","motion":"calculate","sources":["engine1"],"also":["ada","babbage","jacquard"]},
    ada: {"title":"Ada Lovelace","date":"1815–1852","copy":"In her 1843 notes, Lovelace described how the Analytical Engine could calculate Bernoulli numbers. She also imagined using numbers to encode musical notes so that the machine could apply rules of composition.","asset":"ada","motion":"calculate","sources":["engine0"],"also":["engine","babbage"]},
    warren: {"title":"Warren McCulloch","date":"1898–1969","copy":"This neurophysiologist wanted to connect the behavior of nerve cells to logic. In 1943, he and Walter Pitts showed how simple units could compute. Sixteen years later, their work on vision asked what information reaches the brain from the eye.","asset":"mcculloch","motion":"frog","sources":["neuron0","neuron1","neuron2"],"also":["pitts","threshold","frog"]},
    pitts: {"title":"Walter Pitts","date":"1923–1969","copy":"A logician, Pitts worked with McCulloch on networks of mathematical neurons. In 1959, they joined Lettvin and Maturana in publishing a study of vision. The photograph shows Walter Pitts and Jerome Lettvin with a frog.","asset":"pitts","motion":"frog","sources":["neuron0","neuron1"],"also":["warren","frog","threshold"]},
    threshold: {"title":"The artificial neuron","date":"1943","copy":"In this simplified model, two excitatory inputs are enough to trigger an output. An active inhibitory input can block it. The researchers choose the wiring and the threshold. The perceptron will introduce a rule for adjusting weights.","asset":"-","motion":"gate","sources":["neuron0"],"also":["warren","pitts","perceptron"]},
    frog: {"title":"What does the retina send?","date":"1959","copy":"The team identified several kinds of signals in the frog’s optic nerve. Some fibers responded especially strongly to a small, dark, rounded object passing by. Others signaled a general drop in light. The eye was already processing the scene.","asset":"pitts","motion":"frog","sources":["neuron1"],"also":["pitts","warren","lettvin","maturana"]},
    lettvin: {"title":"Jerome Lettvin","date":"1959 · Frog vision","copy":"As first author of the 1959 paper, Lettvin investigated which features of a scene reach the brain. The archival photograph shows him with Walter Pitts and a frog.","asset":"pitts","motion":"frog","sources":["neuron1"],"also":["frog","maturana"]},
    maturana: {"title":"Humberto Maturana","date":"1959 · Frog vision","copy":"The Chilean biologist coauthored the study with Lettvin, McCulloch and Pitts. Among other findings, the team distinguished responses to a moving edge from responses to a drop in light.","asset":"maturana","motion":"frog","sources":["neuron1"],"also":["frog","lettvin"]},
    turing: {"title":"Alan Turing","date":"1912–1954","copy":"In a 1950 paper, Turing proposed a game played through written messages to explore whether machines can think. He also asked whether it might be easier to teach a young machine than to program the knowledge of an adult directly.","asset":"turing","motion":"game","sources":["lab0"],"also":["game","mccarthy"]},
    game: {"title":"The imitation game","date":"1950","copy":"The judge communicates in writing, out of sight of the participants. In the version involving a machine, can the judge tell it apart from a human by its replies? Success alone proves neither consciousness nor the accuracy of the answers.","asset":"-","motion":"game","sources":["lab0"],"also":["turing","chat"]},
    mccarthy: {"title":"John McCarthy","date":"1927–2011","copy":"In a proposal he wrote with three colleagues in 1955, McCarthy gave a shared research project a name, artificial intelligence. It posed concrete questions about machines using language and improving their own performance.","asset":"mccarthy","motion":"field","sources":["lab1"],"also":["ai","turing"]},
    ai: {"title":"Artificial intelligence","date":"1955–1956","copy":"The Dartmouth workshop brought together different approaches. Some researchers wrote explicit rules for reasoning. Others wanted machines to learn from examples. Machine learning is one branch of AI, and neural networks are one family of models within it.","asset":"@lab","motion":"field","sources":["lab1"],"also":["mccarthy","training","deep"]},
    rosenblatt: {"title":"Frank Rosenblatt","date":"1928–1971","copy":"At Cornell, Rosenblatt studied how machines could learn to tell shapes apart. His 1958 demonstration ran as a simulation on an IBM 704. The Mark I was a dedicated machine with its own artificial retina.","asset":"rosenblatt","motion":"retina","sources":["cards0","cards1","cards2"],"also":["mark","perceptron"]},
    perceptron: {"title":"The perceptron","date":"1957–1958","copy":"Each input contributes to the decision. In our two-input example, the mark activates just one cell. When the model makes a mistake, we change the weight attached to that cell. The historical Mark I had many more connections.","asset":"mark","motion":"correct","sources":["cards0","cards1"],"also":["rosenblatt","mark","training"]},
    mark: {"title":"The Mark I Perceptron","date":"1960 manual","copy":"Behind the lens, 400 light-sensitive cells form a 20-by-20 grid. Connections lead to intermediate units. Motorized controls adjust the electrical resistance that represents each weight. The manual shows the machine from the operator’s point of view.","asset":"mark","motion":"retina","sources":["cards2","cards3"],"also":["perceptron","rosenblatt"]},
    training: {"title":"Machine learning","date":"A 1958 example","copy":"A learning rule tells a model how to change in response to data. In supervised learning, each training example comes with an expected answer. To check whether the model has learned to generalize, we test it on examples it has never seen.","asset":"-","motion":"correct","sources":["cards0","cards1"],"also":["perceptron","deep"]},
    hopfield: {"title":"John Hopfield","date":"1982 · Associative memory","copy":"A Hopfield network can recall a stored pattern from a damaged version. Imagine a digit with some pixels missing. The network updates its units until they settle into a stable state. Sometimes it settles on the wrong memory.","asset":"hopfield","motion":"memory","sources":["terminal2"],"also":["hinton","backprop"]},
    rumelhart: {"title":"David Rumelhart","date":"1942–2011","copy":"In 1986, the psychologist and his colleagues showed how to train intermediate layers to learn useful representations. The final error tells us something about the layers that contributed to it.","asset":"rumelhart","motion":"reverse","sources":["terminal1"],"also":["backprop","hinton","williams"]},
    hinton: {"title":"Geoffrey Hinton","date":"1983–1986 · Neural networks","copy":"With his colleagues, Hinton developed the Boltzmann machine, a network that uses randomness to learn patterns. He coauthored the 1986 paper on backpropagation and later worked on AlexNet in 2012.","asset":"hinton","motion":"reverse","sources":["terminal1","terminal2","cat0"],"also":["hopfield","alex","lecun","bengio"]},
    williams: {"title":"Ronald J. Williams","date":"1986 · Backpropagation","copy":"A coauthor of the 1986 paper, Williams also worked on reinforcement learning. How can a system learn to make better choices when it receives a reward without being told which action was right?","asset":"williams","motion":"reverse","sources":["terminal1","terminal4"],"also":["backprop","rumelhart"]},
    backprop: {"title":"Backpropagation","date":"1986 · Landmark paper","copy":"How much would a tiny change to each weight affect the error? Backpropagation works backward through the network to calculate these sensitivities, called gradients. A separate step uses the gradients to update the weights.","asset":"-","motion":"reverse","sources":["terminal1"],"also":["rumelhart","hinton","williams"]},
    lecun: {"title":"Yann LeCun","date":"1989–1998 · Reading handwriting","copy":"At Bell Labs, LeCun’s team trained a network to read handwritten digits. The same weights worked at many locations in an image. He shared the 2018 Turing Award with Hinton and Bengio for their contributions to deep learning.","asset":"lecun","motion":"conv","sources":["digits0","digits1","terminal3"],"also":["lenet","hinton","bengio"]},
    filter: {"title":"A convolution filter","date":"A 1989 example","copy":"A small grid of numbers slides over the image. Multiply each pixel by the corresponding number in the grid, then add the results. Reusing the grid lets us search for the same pattern in different places.","asset":"-","motion":"conv","sources":["digits0","digits1"],"also":["cnn","lecun"]},
    cnn: {"title":"Convolutional networks","date":"1980–1998","copy":"In 1980, the neocognitron explored how to recognize shapes even when they moved. Later convolutional networks trained with backpropagation learned the numbers in their filters. Stacking layers lets them combine strokes into complex shapes.","asset":"-","motion":"conv","sources":["digits2","digits0","digits1"],"also":["lecun","lenet","alex"]},
    lenet: {"title":"LeNet-5","date":"1998","copy":"The network takes a 32-by-32 image, alternates convolutions with steps that reduce its size, then compares the resulting features with those of the ten digits. The paper also looks at reading complete bank documents.","asset":"-","motion":"conv","sources":["digits1","digits3"],"also":["lecun","filter","alex"]},
    language: {"title":"A neural language model","date":"2003","copy":"The network uses previous words to assign a probability to each word in its vocabulary. It can give a reasonable probability to a sentence it has never seen by using what it learned from similar sentences.","asset":"-","motion":"words","sources":["words0"],"also":["bengio","llm"]},
    bengio: {"title":"Yoshua Bengio","date":"1998–2003 · Vision and language","copy":"After working on the 1998 paper about reading documents, Bengio coauthored a 2003 study of a model that learned both how to represent words and how to combine them to predict the next word. He shared the 2018 Turing Award with LeCun and Hinton.","asset":"bengio","motion":"words","sources":["words0","digits1","terminal3"],"also":["language","lecun","hinton"]},
    alex: {"title":"AlexNet","date":"2012","copy":"Eight layers with learned parameters, including five convolutional layers, turn an image into scores for a thousand categories. Two graphics processors share the computation. The team sharply reduced the error rate in the 2012 competition.","asset":"@cat","motion":"vision","sources":["cat0","cat1"],"also":["imagenet","gpu","hinton"]},
    gpu: {"title":"The graphics processing unit","date":"2012 · AlexNet","copy":"A GPU can carry out many similar calculations in parallel. Applying the same filter to thousands of patches of an image is a good example. AlexNet’s two GPUs exchanged information at selected layers.","asset":"-","motion":"parallel","sources":["cat0"],"also":["alex","filter"]},
    imagenet: {"title":"ImageNet","date":"2012 · Classification challenge","copy":"Teams train models on a large collection of labeled images. One way to test a model is to check whether the correct category appears among its five highest-ranked guesses. This is called top-5 evaluation.","asset":"@cat","motion":"top","sources":["cat1","cat0"],"also":["alex","deep"]},
    deep: {"title":"Deep learning","date":"2012 · Computer vision","copy":"Depth refers to a sequence of learned transformations. The first layers work directly with pixels. Later layers use combinations of patterns detected earlier. Training adjusts the layers together.","asset":"@cat","motion":"vision","sources":["cat0","terminal3"],"also":["cnn","backprop","alex"]},
    transformer: {"title":"The Transformer","date":"2017","copy":"In the original design for translation, an encoder represents the source sentence. A decoder generates the translation one piece at a time. Attention lets the encoder connect positions without first processing the sentence one word at a time.","asset":"-","motion":"translation","sources":["attention0"],"also":["attention","gpt"]},
    attention: {"title":"Self-attention","date":"2017 · Transformer","copy":"Each position produces a query to compare with keys from other allowed positions. The scores turn into weights. The network uses those weights to combine information called values. Different attention heads can pick up different relationships.","asset":"-","motion":"focus","sources":["attention0"],"also":["transformer","token"]},
    gpt: {"title":"GPT","date":"2018","copy":"A decoder-style Transformer learns to predict the next piece of text without seeing future pieces. In 2018, the researchers then adjusted the trained model’s parameters for specific tasks such as classification.","asset":"-","motion":"predict","sources":["llm0"],"also":["gpt3","transformer"]},
    token: {"title":"A token","date":"An example from GPT models","copy":"A tokenizer breaks text into pieces and assigns an ID to each. Depending on the vocabulary, a token might be punctuation, a word with a leading space or part of a word. The split below is illustrative.","asset":"-","motion":"split","sources":["llm3"],"also":["llm","gpt"]},
    gpt3: {"title":"GPT-3","date":"2020","copy":"The largest model in the paper had 175 billion parameters. It could perform many tasks using a few examples in the prompt. Its weights stayed fixed while it worked through those examples.","asset":"-","motion":"examples","sources":["llm1"],"also":["gpt","llm","chat"]},
    llm: {"title":"Large language models","date":"2020 · GPT-3","copy":"LLM stands for large language model. Many adjustable parameters allow the model to represent patterns learned from large collections of text. A sentence can sound plausible even when it contains a factual error.","asset":"-","motion":"predict","sources":["llm1","llm3"],"also":["token","language","agent"]},
    chat: {"title":"ChatGPT","date":"November 30, 2022","copy":"The first public release took the form of a conversation. During training, people compared and ranked possible replies. Those preferences helped shape how the model responded.","asset":"-","motion":"dialogue","sources":["llm2"],"also":["llm","agent"]},
    agent: {"title":"An agent with tools","date":"Since 2022 · LLM agents","copy":"The model receives a goal and a set of permitted tools. A program carries out the requested calls and returns the results. The model can then propose the next step. The application also needs rules for stopping or asking for approval.","asset":"-","motion":"tools","sources":["final1","final0"],"also":["react","llm"]},
    react: {"title":"ReAct","date":"2022 · First published","copy":"In tasks such as information retrieval, this approach alternates reasoning, actions and observations. An incomplete result can prompt another search. The process does not guarantee a correct conclusion.","asset":"-","motion":"tools","sources":["final0"],"also":["agent","chat"]}
  };

  const atlas = document.getElementById('atlas');
  const entry = document.getElementById('entry');
  const references = {};
  document.querySelectorAll('main section template').forEach(template => {
    const id = template.closest('section').id;
    template.content.querySelectorAll('a').forEach((a, i) => references[id + i] = a);
  });

  // One shared nine-by-nine drawing for the 1989 experiment and figure details.
  const seven = [
    '000000000','011111110','000000110','000001100','000011000',
    '000110000','000110000','000110000','000000000'
  ].join('');
  const raster = (source, size, dark = '#73e6e1') => {
    const step = 100 / size;
    return Array.from(source, (bit, i) =>
      `<rect x="${i%size*step}" y="${Math.floor(i/size)*step}" width="${step*.89}" height="${step*.89}" fill="${bit==='1'?dark:'#244455'}"/>`
    ).join('');
  };
  const scanner = document.querySelector('.scanimage');
  scanner.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 100 100">'+raster(seven,9)+'</svg>');
  const range = document.getElementById('scan');
  const weights = [0,0,0,1,1,1,0,0,0];
  const kernel = document.querySelector('.kernel');
  function scan() {
    const x = range.value % 7;
    const y = Math.floor(range.value / 7);
    const lens = scanner.querySelector('.lens');
    lens.style.transform = 'translate(' + 100*x/3 + '%, ' + 100*y/3 + '%)';
    let score = 0;
    kernel.innerHTML = weights.map((weight,i) => {
      const match = weight * seven[9*(y+Math.floor(i/3)) + x + i%3];
      score += match;
      return '<b class="' + (match ? 'match' : '') + '">' + weight + '</b>';
    }).join('');
    document.querySelector('.scanner output').textContent =
      'Row ' + (y+1) + ' · Column ' + (x+1) + ' · Score ' + score + '/3';
  }
  range.addEventListener('input', scan);
  scan();

  const art = (src, title) => {
    if (src === '-') return '';
    const drawing = src.startsWith('@');
    let caption = 'Original illustration · ImageGen';
    if (credits[src]) {
      const [author, version, url] = credits[src];
      const license = version
        ? `<a href="https://creativecommons.org/licenses/by-sa/${version}/" target="_blank" rel="noopener">CC BY-SA ${version}</a>`
        : 'Public domain';
      caption = `<a href="${url}" target="_blank" rel="noopener">${author} ↗</a> · ${license} · WebP`;
    } else if (!drawing) caption = 'Illustrated portrait · ImageGen';
    const alt = src === 'pitts' ? 'Pitts and Lettvin with a frog' :
                src === 'mark' ? 'The Mark I, 1960 manual' :
                src === 'elephant' ? 'Illustration of the elephant clock' : title;
    return `<figure class="${drawing?'painting':''}"><img alt="${alt}" src="assets/${drawing?'art/'+src.slice(1):'archive/'+src}.webp"><figcaption>${caption}</figcaption></figure>`;
  };

  function diagram(kind, n) {
    const svg = (body, box = '0 0 300 108') => '<svg class="drawing" aria-hidden="true" viewBox="' + box + '">' + body + '</svg>';
    const node = (x,y,text,on=false,w=78) =>
      `<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="6" fill="${on?'#fec68d':'#234c55'}"/>
        <text x="${x}" y="${y+5}" style="fill:${on?'#132736':'#f6eadb'}">${text}</text>`;
    if (kind === 'correct') {
      return svg(`<rect x="4" y="12" width="115" height="84" rx="5" fill="#eddbb6"/>
        <path stroke="#937345" stroke-dasharray="3 5" d="M61 12v84"/>
        <circle cx="32" cy="50" r="13" fill="#b13d25"/>
        <path stroke="#ffcb82" class="ink" d="M46 50H148M141 44l7 6-7 6"/>
        ${node(226,31,n===2?'Weight L = 0':'Weight L = +1',true,130)}
        ${node(226,77,n===2?'← left':'right →',false,130)}`);
    }
    if (kind === 'logic') return svg([0,1,2].map((i) =>
      `<circle cx="${149+i*22}" cy="54" r="${52-i*20}" stroke="${i===2-n?'#ffce98':'#7abbb4'}" stroke-width="2" fill="#112e39"/>
       <text x="${112+i*40}" y="59">${'CBA'[i]}</text>`).join(''));
    if (kind === 'tools') {
      return svg(`<path class="ink" stroke="#febc82" fill="none" stroke-width="2" d="M50 54Q150 -40 250 54Q150 146 50 54"/>
        <path d="M154 3l8 5-9 5M144 95l-8 5 9 5" stroke="#febc82" fill="none"/>
        ${node(50,54,'LLM',n!==1)}${node(250,54,'Weather',n===1)}<text x="150" y="60">${['Dakar?','26 °C','Reading'][n]}</text>`);
    }
    if (['focus','translation','predict','words','examples','split'].includes(kind)) {
      const row = {
        focus:['bank','for','fishing'], translation:['Le chat','→','The cat'],
        predict:['The sky','is','blue'],words:['The cat','drinks','milk'],examples:['cat','dog','moon'],
        split:['Hel','lo','!']
      }[kind];
      let lines = '';
      for(let i=0;i<3;i++){
        const x = 48 + 102*i;
        const emphasis = kind==='focus' ? [2,0,2][n] === i : n === i;
        lines += `<path d="M150 31 Q${x} 34 ${x} 72" stroke="${emphasis?'#ffc68c':'#51878b'}" stroke-width="${emphasis?4:1.5}" fill="none" class="ink"/>` + node(x,85,row[i],n===i,90);
      }
      const labels = {focus:['bank','fishing','river'],translation:['source','context','target'],predict:['The sky','is','blue'],words:['cat','drinks','milk'],examples:['chat','chien','lune'],split:['text','pieces','IDs']};
      return svg(lines+node(150,19,labels[kind][n],true,106));
    }
    if (kind==='dialogue'||kind==='game') {
      return svg((kind==='game'?['Rain?','Reflections','The sound']:['Reply A','Reply B','Prefer B']).slice(0,n+1)
        .map((label,i)=>node(i?216:84,i*35+19,label,i===n,142)).join(''));
    }
    if (kind==='water') {
      return svg(`<path d="M18 10v87h98V10" fill="none" stroke="#c7d7b4" stroke-width="3"/>
        <rect x="20" y="${32+n*20}" width="94" height="${63-n*20}" fill="#459fbc"/>
        <path d="M68 ${26+n*20}V14H188V${80-n*18}" fill="none" stroke="#ffd484" stroke-width="2"/>
        <circle cx="188" cy="14" r="9" stroke="#ffd484" fill="#765737"/><rect x="42" y="${22+n*20}" width="50" height="12" rx="6" fill="#ffd484"/>
        ${node(212,84-n*18,'Lever',n===2)}`);
    }
    if (['calculate','grain','vision','top'].includes(kind)) {
      const row = {calculate:['3 and 4','3 × 4','12'],grain:['Barley','× 3','Record'],vision:['Pixel','Shape','Cat'],top:['Tabby','Rank 2','Top 5 ✓']}[kind];
      return svg('<path class="ink" stroke="#ffc68c" stroke-width="2" d="M48 54H252"/>'+
        row.map((label,i)=>node(48+i*102,54,label,i===n,88)).join(''));
    }
    if (kind === 'frog') {
      const stimuli = ['<circle class="bug" cx="127" cy="50" r="7" fill="#16292c"/>',
        '<rect class="edge" x="0" y="0" width="125" height="100" fill="#16292c"/>',
        '<rect class="shade" width="300" height="100" fill="#16292c"/>'];
      return svg(`<defs><clipPath id="scope"><rect x="4" y="4" width="292" height="90" rx="9"/></clipPath></defs>
        <g clip-path="url(#scope)"><rect width="300" height="100" fill="#d2e7ca"/>${stimuli[n]}
        <circle cx="150" cy="50" r="34" fill="none" stroke="#d86a3c" stroke-dasharray="3 3"/>
        <path stroke="#d86a3c" d="M145 50h10m-5 -5v10"/></g>`);
    }
    if (kind === 'diagonal') {
      return svg(`<path fill="#f3c477" d="M51 6h96v96H51z"/><path d="M51 6L147 102" class="ink" stroke="#be5023" stroke-width="3" opacity="${n?1:.15}"/>
      <text x="29" y="57">30</text><text x="222" y="57">${['d = ?','d = 30 × √2','d ≈ 42.426'][n]}</text>`);
    }
    if (kind === 'egypt') {
      return svg([1,2,4,8,16,32].map((x,i) => {
        const keep = [1,8,32].includes(x);
        return `<g transform="translate(${i*50+25} 32)" opacity="${n && !keep ? .32 : 1}">
        <rect x="-22" y="-25" width="44" height="76" rx="5" fill="${n && keep?'#82502b':'#224456'}"/>
        <text y="2">${x}</text><text y="34">${x*59}</text></g>`;
      }).join(''));
    }
    if (kind === 'weave') {
      return svg(Array.from({length:48},(_,i) => {
        const x=i%12, y=Math.floor(i/12), on=(x+y)%3!==0;
        return '<rect x="'+(x*21+25)+'" y="'+(y*23+10)+'" width="16" height="18" rx="'+(n?1:6)+'" fill="'+(on?(n===2?'#e08456':'#ecc68c'):'#386169')+'"/>';
      }).join(''));
    }
    if (kind === 'retina') {
      const grid = Array.from({length:400},(_,i) => Math.hypot(i%20-10,Math.floor(i/20)-10)<6?'1':'0').join('');
      return svg(n === 0 ? '<circle cx="150" cy="54" r="32" fill="#fff1d2"/>' :
        `<g transform="translate(${n===1?100:24},4)">${raster(grid,20)}</g>`+
        (n===2 ? '<path stroke="#ecad63" class="ink" d="M124 54h80"/><circle cx="225" cy="54" r="20" fill="#ecad63"/>' : ''));
    }
    if (kind === 'memory' || kind === 'conv' || kind === 'parallel') {
      const bits = kind==='memory' && n===1 ? seven.replace('1111111','1101010').replaceAll('01100','00100') : seven;
      return svg(`<g transform="translate(100,4)">${raster(bits,9)}
      ${kind!=='memory' && n ? '<rect class="windowbox" x="22" y="0" width="33" height="33" fill="#ffc35240" stroke="#ffc352" stroke-width="2"/>' : ''}</g>`+
      (kind!=='memory' && n===2 ? '<text x="240" y="30">3 / 3</text>' : ''));
    }
    if (['correct','gate','reverse','focus','field'].includes(kind)) {
      const line = (x,y,a,b,on) => `<path d="M${x} ${y}L${a} ${b}" stroke="${on?'#fbba79':'#36535c'}" stroke-width="${on?2:1}" class="${on?'ink':''}"/>`;
      let edges='', nodes='';
      const highlight = kind==='reverse' ? 2-n : n;
      const layers = [[20,54,88],[30,78],[54]];
      layers.forEach((ys,i)=>ys.forEach((y,j)=>{
        const x = 40 + 110*i;
        const lit = i===highlight;
        nodes += `<circle cx="${x}" cy="${y}" r="11" fill="${lit?'#ffc68c':'#76b2b7'}"/>`;
        if(i) layers[i-1].forEach((prev,k)=>edges += line(x-110,prev,x,y,lit||i-1===highlight));
      }));
      return svg(edges+nodes);
    }
    return '';
  }

  let sequence = 0;
  let current;
  function showStep() {
    const {motion} = cards[current];
    const s = sequences[motion];
    const graphic = diagram(motion, sequence);
    entry.querySelector('.diagram').innerHTML = graphic;
    entry.querySelectorAll('.steps button').forEach((button,i) =>
      button.setAttribute('aria-pressed', i === sequence));
    entry.querySelector('output').textContent = s[3+sequence];
    entry.querySelector('.advance').textContent = sequence===2 ? 'Replay ↺' : 'Next →';
  }
  function show(key) {
    current = key;
    sequence = 0;
    const {title,date,copy,asset,motion,sources,also} = cards[key];
    const steps = sequences[motion];
    entry.innerHTML = `
      <div class="date-row"><div class="label">${date}</div><button class="jump">Sources ↓</button></div>
      <h2 id="entry-title">${title}</h2>
      <div class="bio">${art(asset,title)}<p>${copy}</p></div>
      <div class="mini">
        <small>${motion==='frog'?'Visual stimulus · Simulation':'Simplified diagram'}</small>
        <div class="diagram"></div>
        <div class="steps">${steps.slice(0,3).map((text,i) => '<button data-step="'+i+'">'+text+'</button>').join('')}</div>
        <div class="explain"><output></output><button class="advance">Next →</button></div>
      </div>
      <div class="see-more">${also.map(id=>'<button data-entry="'+id+'">'+cards[id].title+' ↗</button>').join('')}</div>
      <div class="bibliography"><strong>Sources</strong></div>`;
    const bibliography = entry.querySelector('.bibliography');
    sources.forEach(id => bibliography.append(references[id].cloneNode(true)));
    showStep();
    if (!atlas.open) atlas.showModal();
    else atlas.querySelector('form button').focus({preventScroll:true});
    atlas.scrollTop = 0;
  }

  document.querySelectorAll('[data-topic]').forEach((button,index)=>{
    button.style.setProperty('--wait', (index%4)*1.1 + 's');
    button.addEventListener('click',()=>show(button.dataset.topic));
  });
  entry.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.classList.contains('jump')) {
      entry.querySelector('.bibliography a').focus({preventScroll:true});
      atlas.scrollTo({top:atlas.scrollHeight,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      return;
    }
    if (button.dataset.entry) return show(button.dataset.entry);
    sequence = button.hasAttribute('data-step') ? Number(button.dataset.step) : (sequence+1)%3;
    showStep();
  });
})();
