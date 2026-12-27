'use strict';

/* The reading panel. entries.js holds the words. This file adds credits, drawings and navigation. */
(() => {
  // Author, license, license link and original page for every file in assets/archive.
  const credits = {
    ada: ["Antoine Claudet", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png"],
    algorizmi: ["Latin manuscript of al-Khwarizmi", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Dixit_algorizmi.png"],
    aristote: ["Ancient bust after Lysippos", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg"],
    babbage: ["Unknown photographer", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Charles_Babbage_-_1860.jpg"],
    bengio: ["Xuthoria", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:ICLR_2025_-_Yoshua_Bengio_04.jpg"],
    cajal: ["Santiago Ramón y Cajal", "Public domain", "", "https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg"],
    comet: ["Linguica", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Babylonian_tablet_recording_Halley%27s_comet.jpg"],
    dartmouth: ["Kane5187", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Dartmouth_College_campus_2007-10-20_09.JPG"],
    deepblue: ["James the photographer", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Deep_Blue.jpg"],
    eclipse: ["Maya scribes", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Dresden_Codex_-_eclypses_pages_51_-_58.jpg"],
    elephant: ["Plate from al-Jazari’s treatise", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Al-jazari_elephant_clock.png"],
    engine: ["Science Museum, London", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Babbages_Analytical_Engine,_1834-1871._(9660574685).jpg"],
    erdos: ["Billy or Grace Tao", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Paul_Erdos_with_Terence_Tao.jpg"],
    frog: ["SriMesh", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Northern_Leopard_Frog.jpg"],
    goban: ["Goban1", "Public domain", "", "https://commons.wikimedia.org/wiki/File:FloorGoban.JPG"],
    hinton: ["Cmichel67", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Geoffrey_Hinton_in_2026.jpg"],
    hopfield: ["Jay Dixit", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:John_J._Hopfield_delivering_his_lecture_at_the_2024_Nobel_Prize_Lectures_in_Stockholm.jpg"],
    ibm704: ["NASA", "Public domain", "", "https://commons.wikimedia.org/wiki/File:IBM_Electronic_Data_Processing_Machine_-_GPN-2000-001881.jpg"],
    iching: ["Wikimedia Commons", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Diagram_of_I_Ching_hexagrams_owned_by_Gottfried_Wilhelm_Leibniz,_1701.jpg"],
    ifa: ["Brooklyn Museum", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_75.147.1_Divination_Tray_Opon_Ifa.jpg"],
    ishango: ["Ben2", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Os_d%27Ishango_IRSNB.JPG"],
    jacquard: ["Stephencdickson", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:A_Jacquard_loom_showing_information_punchcards,_National_Museum_of_Scotland.jpg"],
    khipu: ["bobistraveling", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:52_Quipu_Inca_Larco_Museum_Lima_Peru_1840.jpg"],
    lecun: ["Jérémy Barande", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/", "https://commons.wikimedia.org/wiki/File:Laura_Chaubard_%26_Yann_Le_Cun_-_2024_(53814052697)_(cropped).jpg"],
    leibniz: ["Christoph Bernhard Francke", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Christoph_Bernhard_Francke_-_Bildnis_des_Philosophen_Leibniz_(ca._1695).jpg"],
    mark: ["John C. Hay and Albert E. Murray", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron%2C_Figure_2_of_operator's_manual.png"],
    maturana: ["Rodrigo Fernández", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Humberto_Maturana-FILSA2015.jpg"],
    mccarthy: ["null0", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/", "https://commons.wikimedia.org/wiki/File:John_McCarthy_Stanford.jpg"],
    mnist: ["Josef Steppan", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:MnistExamples.png"],
    noteg: ["Ada Lovelace", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Diagram_for_the_computation_of_Bernoulli_numbers.jpg"],
    pitts: ["Walter Pitts and Jerome Lettvin · Iapx86", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Lettvin_Pitts.jpg"],
    protein: ["Nabitology", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Human_CCDC148_AlphaFold_predicted_structure.png"],
    rhind: ["British Museum papyrus", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Rhind_Mathematical_Papyrus.jpg"],
    riemann: ["Unknown photographer", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Bernhard_Riemann_2.jpg"],
    robot: ["Jorge Jaramillo", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:AGIBOT-X2-_by_JxFile_MWC26.jpg"],
    rosenblatt: ["Unknown author", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Frank_Rosenblatt.jpg"],
    rumelhart: ["Rolf Kickuth", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:DavidRumelhart-IJCNNseattle1991-07-08.jpg"],
    sedol: ["LG Electronics", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Lee_Se-Dol.jpg"],
    square: ["Yale Peabody Museum · A. Urcia", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-REV.jpg"],
    tablet: ["The Metropolitan Museum of Art", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_administrative_account_of_barley_distribution_with_cylinder_seal_impression_of_a_male_figure,_hunting_dogs,_and_boars_MET_DP297594.jpg"],
    teletype: ["ArnoldReinhold", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:ASR-33_at_CHM.agr.jpg"],
    turing: ["Uncertain attribution · Turing at 16", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Alan_Turing_Aged_16.jpg"]
  };
  const alts = {pitts:'Walter Pitts and Jerome Lettvin with a frog', mark:'The Mark I, from its 1960 manual', elephant:'An elephant carrying a tall clock, from al-Jazari’s book',
    goban:'A wooden Go board with bowls of black and white stones', cajal:'Ink drawing of brain cells with many branches', mnist:'Rows of handwritten digits', ibm704:'People working at a room-sized IBM computer',
    robot:'A robot shaped like a person', teletype:'A teletype, a large typewriter connected to a computer', frog:'A green and brown leopard frog', dartmouth:'Dartmouth College', protein:'A colorful model of a folded protein'};
  // These pictures need the full width of the panel.
  const wide = new Set(['ishango','rhind','eclipse','mnist','protein','noteg','jacquard','ibm704','teletype','dartmouth','engine','tablet','@cat']);

  const atlas = document.getElementById('atlas');
  const entry = document.getElementById('entry');
  const references = {};
  document.querySelectorAll('main template').forEach(template => {
    const id = template.closest('[data-name]').id;
    template.content.querySelectorAll('a').forEach((a, i) => references[id + i] = a);
  });

  const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  function picture(img, title) {
    if (!img) return '';
    const painting = img.startsWith('@');
    let caption = painting ? 'Illustration made with AI' : 'Portrait illustrated with AI';
    if (credits[img]) {
      const [author, license, terms, page] = credits[img];
      caption = link(page, author + ' ↗') + ' · ' + (terms ? link(terms, license) : license);
    }
    const src = painting ? 'art/' + img.slice(1) : 'archive/' + img;
    return `<figure${painting ? ' class="painting"' : ''}><img alt="${alts[img] || title}" src="assets/${src}.webp"><figcaption>${caption}</figcaption></figure>`;
  }

  // Small drawings that illustrate one sentence at a time.
  const lit = '#ffd096', dim = '#3f6a72', night = '#132736';
  const svg = (body, box = '0 0 300 108') => `<svg class="drawing${box.endsWith('168') ? ' tall' : ''}" aria-hidden="true" viewBox="${box}">${body}</svg>`;
  const seven = '000000000011111110000000110000001100000011000000110000000110000000110000000000000';
  const raster = (bits, size) => Array.from(bits, (bit, i) =>
    `<rect x="${i % size * 100 / size}" y="${Math.floor(i / size) * 100 / size}" width="${89 / size}" height="${89 / size}" fill="${bit === '1' ? '#73e6e1' : '#244455'}"/>`).join('');
  const rings = (labels, on) => svg(labels.map((label, i) => {
    const rx = 146 - i * 38, ry = 80 - i * 23, y = 84 + i * 22, bright = on.includes(i);
    return `<ellipse cx="150" cy="${y}" rx="${rx}" ry="${ry}" fill="${bright ? '#2b6068' : '#17323c'}" stroke="${bright ? lit : dim}" stroke-width="2"/>
      <text x="150" y="${i === 2 ? y + 5 : y - ry + 20}" opacity="${bright ? 1 : .55}">${label}</text>`;
  }).join(''), '0 0 300 168');

  const drawings = {
    egypt: n => svg([1,2,4,8,16,32].map((x, i) => {
      const keep = [1,8,32].includes(x);
      return `<g transform="translate(${i * 50 + 25} 32)" opacity="${n && !keep ? .3 : 1}">
        <rect x="-22" y="-25" width="44" height="76" rx="5" fill="${n && keep ? '#82502b' : '#224456'}"/><text y="2">${x}</text><text y="34">${x * 59}</text></g>`;
    }).join('')),
    lines: n => svg([1,0,1,1,0,0].map((bit, i) => {
      const y = 10 + i * 17, on = n === 2 || bit === n, color = on ? lit : dim;
      return `<path d="M80 ${y}h${bit ? 90 : '38m14 0h38'}" stroke="${color}" stroke-width="8"/><text x="205" y="${y + 5}" opacity="${on ? 1 : .25}">${bit}</text>`;
    }).join('')),
    marks: n => svg([1,0,1,1,0,1,1,0].map((single, i) => {
      const x = 190 - Math.floor(i / 4) * 80, y = 14 + i % 4 * 26, on = n === 2 || (n === 1 ? i < 4 : i < 2);
      return (single ? [0] : [-9,9]).map(dx => `<path d="M${x + dx} ${y - 8}v16" stroke="${on ? lit : dim}" stroke-width="5" stroke-linecap="round"/>`).join('');
    }).join('')),
    shell: n => {
      const y = n ? 6 : 58;
      return svg([0,1,2].map(i => `<circle cx="${84 + i * 18}" cy="${y + 5}" r="5" fill="${lit}"/>`).join('') +
        `<rect x="70" y="${y + 16}" width="64" height="7" rx="3" fill="${lit}"/><rect x="70" y="${y + 28}" width="64" height="7" rx="3" fill="${lit}"/>` +
        (n === 2 ? '<ellipse cx="102" cy="82" rx="26" ry="12" fill="#f0ddb8"/><path d="M80 82h44M90 74v16M102 71v22M114 74v16" stroke="#8b5a34"/>' : '') +
        `<text x="215" y="60">${['13','13 × 20','260'][n]}</text>`);
    },
    knots: n => svg('<path d="M20 10H280" stroke="#c98f58" stroke-width="6"/><path d="M150 10V106" stroke="#ecd3a4" stroke-width="3"/>' + [5,8,6].map((count, g) =>
      Array.from({length:count}, (_, i) => `<ellipse cx="150" cy="${19 + g * 32 + i * (24 / count)}" rx="7" ry="2" fill="${g <= n ? '#ffb070' : '#54777b'}"/>`).join('') +
      `<text x="205" y="${34 + g * 32}" opacity="${g <= n ? 1 : .25}">${['500','80','6'][g]}</text>`).join('')),
    water: n => svg(`<path d="M18 10v87h98V10" fill="none" stroke="#c7d7b4" stroke-width="3"/>
      <rect x="20" y="${32 + n * 20}" width="94" height="${63 - n * 20}" fill="#459fbc"/>
      <path d="M68 ${26 + n * 20}V14H188V${62 - n * 18}" fill="none" stroke="${n ? '#ffd484' : dim}" stroke-width="2"/>
      <circle cx="188" cy="14" r="9" stroke="#ffd484" fill="#765737"/><rect x="42" y="${22 + n * 20}" width="50" height="12" rx="6" fill="#ffd484"/>
      <path d="M176 ${66 - n * 18}h62l24 26" fill="none" stroke="#c98f58" stroke-width="4"/><circle cx="${[196,208,270][n]}" cy="${[58,40,88][n]}" r="8" fill="#ff9a6b"/>`),
    logic: n => rings(['Animals','Birds','Nightingales'], [[1,2],[0,1],[0,2]][n]),
    field: n => rings(['Artificial intelligence','Machine learning','Neural networks'], [n]),
    field3: n => rings(['Beyond us','Almost any task','One task'], [2 - n]),
    weave: n => {
      const holes = [1,0,1,1,0,1,0,0,1,1,0,1];
      return svg('<rect x="18" y="4" width="264" height="24" rx="3" fill="#ecd3a4"/>' + holes.map((hole, i) => {
        const x = 34 + i * 21, up = n && hole;
        return (hole ? `<circle cx="${x}" cy="16" r="5" fill="${n ? '#c95b2e' : '#17323c'}"/>` : '') +
          `<path d="M${x} ${up ? 34 : 44}V${up ? 96 : 104}" stroke="${up || (!n && hole) ? lit : '#54777b'}" stroke-width="5" stroke-linecap="round"/>`;
      }).join('') + (n === 2 ? holes.map((hole, i) => `<path d="M${24 + i * 21} 70h${hole ? 7 : 21}${hole ? 'm7 0h7' : ''}" stroke="#ff8f5e" stroke-width="9"/>`).join('') : ''));
    },
    frog: n => svg(`<defs><clipPath id="scope"><rect x="4" y="4" width="292" height="90" rx="9"/></clipPath></defs>
      <g clip-path="url(#scope)"><rect width="300" height="100" fill="#d2e7ca"/>${[
        '<circle class="bug" cx="127" cy="50" r="7" fill="#16292c"/>',
        '<rect class="edge" x="0" y="0" width="125" height="100" fill="#16292c"/>',
        '<rect class="shade" width="300" height="100" fill="#16292c"/>'][n]}
      <circle cx="150" cy="50" r="34" fill="none" stroke="#d86a3c" stroke-dasharray="3 3"/></g>`),
    memory: n => svg(`<g transform="translate(100,4)">${raster(n === 1 ? Array.from(seven, (bit, i) => [12,14,17,33,41,49,59,30,56,74].includes(i) ? 1 - bit : bit).join('') : seven, 9)}</g>`),
    denoise: n => svg('<g transform="translate(100,4)">' + raster(Array.from(seven, (bit, i) =>
      n === 2 ? bit : String(Number((i * 37 % 11 < (n ? 2 : 5)) !== (n === 1 && bit === '1')))).join(''), 9) + '</g>'),
    unmask: n => svg(['The','sky','is','blue'].map((word, i) => {
      const seen = n === 2 || (n === 1 && (i === 0 || i === 3));
      return `<rect x="${11 + i * 72}" y="36" width="62" height="36" rx="6" fill="${seen ? lit : '#234c55'}"/><text x="${42 + i * 72}" y="59" style="fill:${seen ? night : '#f6eadb'}">${seen ? word : '?'}</text>`;
    }).join(''))
  };

  let current, step;
  function showStep() {
    const {how} = ENTRIES[current];
    entry.querySelector('.diagram').innerHTML = drawings[how](step);
    entry.querySelector('.caption').textContent = DRAWINGS[how][step];
    entry.querySelector('.pace span').textContent = (step + 1) + ' of 3';
    entry.querySelector('.back').disabled = step === 0;
    entry.querySelector('.next').textContent = step === 2 ? 'Start again ↺' : 'Next →';
  }
  function show(key) {
    current = key;
    step = 0;
    const {title, date, copy, img, how, sources, also} = ENTRIES[key];
    const drawn = typeof how === 'string';
    entry.innerHTML = `
      <div class="date-row"><div class="label">${date}</div></div>
      <h2 id="entry-title">${title}</h2>
      <div class="bio${wide.has(img) ? ' wide' : ''}">${picture(img, title)}<p>${copy}</p></div>` +
      (drawn ? `<div class="mini"><div class="diagram"></div><p class="caption" aria-live="polite"></p>
        <div class="pace"><button class="back">← Back</button><span></span><button class="next">Next →</button></div></div>` : '') +
      (how && !drawn ? `<ol class="plain">${how.map(text => `<li>${text}</li>`).join('')}</ol>` : '') +
      `<div class="see-more"><b>Keep exploring</b>${also.map(id => `<button data-entry="${id}">${ENTRIES[id].title}</button>`).join('')}</div>
      <div class="bibliography"><strong>Sources</strong></div>`;
    entry.querySelector('.bibliography').append(...sources.map(id => references[id].cloneNode(true)));
    if (drawn) showStep();
    if (!atlas.open) atlas.showModal();
    else atlas.querySelector('form button').focus({preventScroll:true});
    atlas.scrollTop = 0;
  }

  document.querySelectorAll('[data-topic]').forEach((button, index) => {
    button.style.setProperty('--wait', index % 4 * 1.1 + 's');
    button.addEventListener('click', () => show(button.dataset.topic));
  });
  entry.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.entry) return show(button.dataset.entry);
    step = button.classList.contains('back') ? step - 1 : (step + 1) % 3;
    showStep();
  });
})();
