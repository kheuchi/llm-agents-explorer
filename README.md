# LLM & Agents

[Lire le Livre I · L’odyssée de l’intelligence artificielle](https://kheuchi.github.io/llm-agents-explorer/)

Ce récit interactif en français suit treize étapes, de l’Antiquité aux agents qui utilisent des outils. Le lien **Sources** de chaque étape ouvre ses références. Le sommaire réunit les 25 références du livre.

## Lecture locale

À la racine du dépôt, exécuter `python -m http.server 8000 --bind 127.0.0.1`, puis ouvrir [localhost:8000](http://localhost:8000/). Le site est statique et GitHub Pages sert la racine de la branche `main`.

## Structure

- `index.html` contient le récit, les références et les schémas.
- `book.css` définit les ambiances par époque, le format mobile et le mode de mouvement réduit.
- `book.js` dessine le trait au défilement, anime les transitions, pilote les expériences et synthétise l’ambiance sonore, désactivée par défaut.
- [Illustrations et prompts](ILLUSTRATIONS.md) documente les neuf tableaux originaux. Les polices et leurs licences se trouvent dans `assets/fonts/`.

Les expériences sont locales et illustratives. Aucun modèle distant, appel météo ou service d’analyse d’audience n’est utilisé. En particulier, les exemples de probabilités et de découpage en tokens sont construits pour la démonstration.

## Vérification rapide

1. Ouvrir le sommaire, choisir une époque, consulter ses sources et fermer la fenêtre avec Échap.
2. Allumer puis éteindre le feu dans le temple d’Héron. Au chapitre de 1943, activer deux entrées du neurone.
3. Corriger le perceptron sur six cartes, changer la phrase de 2003, puis modifier le contexte du mot « avocat ».
4. Générer la phrase token par token, rejouer et comparer les deux parcours météo à Dakar.
5. Vérifier la navigation au clavier, sur écran étroit et avec la réduction des animations activée.