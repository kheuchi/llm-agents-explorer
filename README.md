# LLM & Agents

[Lire le Livre I · L’histoire de l’intelligence artificielle](https://kheuchi.github.io/llm-agents-explorer/)

Ce livre interactif en français compte quatorze étapes, 49 fiches et 39 références. Il s’ouvre sur la représentation des quantités et la transmission de méthodes de calcul à Sumer, en Babylonie et en Égypte. Ces épisodes introduisent des concepts utiles pour la suite, sans attribuer aux anciens l’invention de l’IA.

Les termes soulignés ouvrent une fiche datée avec un schéma en trois temps et des sources. Le sommaire réunit les références du livre. Les contenus et expériences sont locaux et illustratifs, sans appel à un modèle de langage, à un service météo ou à une plateforme vidéo.

## Lecture locale

À la racine du dépôt, exécuter `python -m http.server 8000 --bind 127.0.0.1`, puis ouvrir [localhost:8000](http://localhost:8000/). Le site est statique et GitHub Pages sert la racine de la branche `main`.

## Structure

- `index.html` contient le récit, les liens vers les fiches et les références historiques par chapitre.
- `book.css` et `book.js` pilotent le fil du temps, le sommaire, l’ambiance sonore facultative et les expériences.
- `atlas.css` et `atlas.js` gèrent les fiches et le filtre de convolution. Les identifiants de sources associent l’identifiant du chapitre et l’index du lien dans son gabarit, à partir de zéro.
- [Illustrations, crédits, licences et prompts](ILLUSTRATIONS.md) documente les images du livre. Les polices et leurs licences se trouvent dans `assets/fonts/`.

## Vérification rapide

1. Choisir un chapitre, ouvrir une fiche, faire défiler ses trois étapes, consulter les sources et revenir au récit avec Échap.
2. Essayer le neurone de 1943 et les trois stimuli de l’étude de la rétine de 1959. Corriger le perceptron sur six cartes.
3. Déplacer le filtre sur le chiffre manuscrit. Changer la phrase de 2003 puis le contexte du mot « avocat ».
4. Générer la phrase token par token et comparer les parcours météo à Dakar.
5. Contrôler la navigation au clavier, sur écran étroit et avec la réduction des animations activée.