'use strict';

(() => {
  const credits = {
    aristote: ["D’après Lysippe · Buste antique",null,"https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg"],
    leibniz: ["Christoph Bernhard Francke",null,"https://commons.wikimedia.org/wiki/File:Christoph_Bernhard_Francke_-_Bildnis_des_Philosophen_Leibniz_(ca._1695).jpg"],
    babbage: ["Photographe inconnu",null,"https://commons.wikimedia.org/wiki/File:Charles_Babbage_-_1860.jpg"],
    ada: ["Antoine Claudet",null,"https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png"],
    turing: ["Auteur incertain · Turing à 16 ans",null,"https://commons.wikimedia.org/wiki/File:Alan_Turing_Aged_16.jpg"],
    elephant: ["Planche du traité d’al-Jazari",null,"https://commons.wikimedia.org/wiki/File:Al-jazari_elephant_clock.png"],
    mark: ["John C. Hay et Albert E. Murray",null,"https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron%2C_Figure_2_of_operator's_manual.png"],
    mccarthy: ["null0","2.0","https://commons.wikimedia.org/wiki/File:John_McCarthy_Stanford.jpg"],
    pitts: ["Walter Pitts et Jerome Lettvin · Iapx86","3.0","https://commons.wikimedia.org/wiki/File:Lettvin_Pitts.jpg"],
    maturana: ["Rodrigo Fernández","4.0","https://commons.wikimedia.org/wiki/File:Humberto_Maturana-FILSA2015.jpg"],
    rosenblatt: ["Auteur inconnu","4.0","https://commons.wikimedia.org/wiki/File:Frank_Rosenblatt.jpg"],
    hopfield: ["Jay Dixit","4.0","https://commons.wikimedia.org/wiki/File:John_J._Hopfield_delivering_his_lecture_at_the_2024_Nobel_Prize_Lectures_in_Stockholm.jpg"],
    rumelhart: ["Rolf Kickuth","4.0","https://commons.wikimedia.org/wiki/File:DavidRumelhart-IJCNNseattle1991-07-08.jpg"],
    hinton: ["Cmichel67","4.0","https://commons.wikimedia.org/wiki/File:Geoffrey_Hinton_in_2026.jpg"],
    bengio: ["Xuthoria","4.0","https://commons.wikimedia.org/wiki/File:ICLR_2025_-_Yoshua_Bengio_04.jpg"],
    lecun: ["Jérémy Barande","2.0","https://commons.wikimedia.org/wiki/File:Laura_Chaubard_%26_Yann_Le_Cun_-_2024_(53814052697)_(cropped).jpg"]
  };

  const sequences = {
    grain: ["Orge","3 paniers","Trace écrite","Imaginez trois paniers livrés à un entrepôt.","Un signe identifie la marchandise. Un nombre en note la quantité.","Le registre peut être relu après le départ du bateau."],
    diagonal: ["Côté 30","× 1,41421…","≈ 42,426","Chaque côté du carré mesure 30 unités.","Le rapport inscrit en base 60 vaut environ 1,41421 en notation décimale.","La longueur de la diagonale est proche de 42,426 unités."],
    egypt: ["59 × 41","32 + 8 + 1","2 419","À chaque ligne, doublez les deux nombres de la ligne précédente.","Gardez les lignes de gauche dont la somme vaut 41.","Additionnez les valeurs correspondantes à droite. 1 888 + 472 + 59 = 2 419."],
    water: ["Eau","Flotteur","Automates","L’eau modifie progressivement la position du flotteur.","Sa descente entraîne les cordes et les poulies.","Une bille tombe et les figurines s’animent. Le cycle recommence."],
    logic: ["A → B","B → C","A → C","Tout rossignol est un oiseau.","Tout oiseau a des plumes.","Donc tout rossignol a des plumes."],
    weave: ["Carte","Fils levés","Motif","Chaque rangée de trous code une sélection de fils.","Le mécanisme lève les fils désignés.","En passant d’une carte à la suivante, un motif se forme."],
    calculate: ["Magasin","Moulin","Magasin","Les nombres 3 et 4 sont disponibles en mémoire.","Une instruction demande au moulin de les multiplier.","Le résultat 12 retourne au magasin pour servir au calcul suivant."],
    frog: ["Petit objet","Bord mobile","Ombre","Un petit disque sombre traverse le champ visuel. Certaines fibres sont sensibles à son contour convexe.","Une frontière rectiligne se déplace. Un autre groupe de fibres signale les bords en mouvement.","Tout le champ s’assombrit. D’autres fibres répondent à la diminution de lumière."],
    gate: ["1 entrée","2 entrées","Inhibition","Une seule entrée active. Le seuil de deux n’est pas atteint.","Deux entrées excitatrices actives. La sortie passe à 1.","L’entrée inhibitrice bloque la sortie, même avec deux signaux excitateurs."],
    game: ["Question","Réponse A","Réponse B","Une personne demande « Que vous rappelle la pluie ? »","« Les reflets des lampadaires sur la route. »","« Le bruit sur les vitres. » Difficile de trancher avec une seule réponse. Ces échanges sont fictifs."],
    field: ["IA","Apprentissage","Réseaux","Un système à règles écrites à la main peut relever de l’IA.","Un programme peut aussi apprendre une règle à partir d’exemples.","L’un des moyens d’y parvenir consiste à entraîner un réseau de neurones."],
    retina: ["Image","Capteur","Décision","Une silhouette arrive devant la lentille.","Les 400 cellules transforment l’éclairement en signaux.","Les unités intermédiaires transmettent leurs activations aux sorties pondérées. Illustration simplifiée."],
    correct: ["Marque à G","Erreur","Correction","Dans notre exemple, la marque est à gauche. Le poids gauche vaut +1.","Le score est positif. Le modèle répond « droite » et se trompe.","Le poids gauche diminue de 1. Le nouveau score vaut zéro et notre règle donne « gauche »."],
    memory: ["Motif","Bruit","Rappel","Le réseau mémorise une configuration de pixels.","Certains pixels sont altérés. Le motif reste partiellement reconnaissable.","Dans cet exemple de rappel réussi, le réseau retrouve le 7."],
    reverse: ["Calcul","Écart","Gradient","Le modèle annonce 0,7 pour une cible de 1.","Avec une erreur quadratique, la perte vaut (0,7 − 1)² = 0,09.","On remonte le réseau pour calculer l’influence de chaque poids sur cette perte."],
    conv: ["Pixels","Filtre","Réponse","On lit une fenêtre de trois pixels sur trois.","Le filtre de démonstration additionne les trois pixels de la rangée centrale.","Un score de trois signale un trait horizontal dans la fenêtre. Un vrai réseau apprend ses filtres."],
    words: ["Le chat","boit du","lait","Les mots précédents sont représentés par des listes de nombres.","Le réseau combine ces représentations pour estimer les probabilités des mots suivants.","« Lait » est une possibilité parmi d’autres. Le réseau pourrait proposer une autre suite."],
    vision: ["Contours","Formes","Catégories","Les premiers filtres peuvent repérer des contours orientés.","Plusieurs contours peuvent former des motifs plus complexes.","Les couches finales produisent un score pour chaque catégorie."],
    parallel: ["Image","Calculs","Résultats","Une convolution applique un filtre à de multiples positions.","Beaucoup de calculs locaux sont indépendants. On peut les effectuer en parallèle.","Les résultats regroupés forment une carte qui alimentera la couche suivante."],
    top: ["Photo","Classement","Top 5","Dans cet exemple, l’étiquette correcte est « chat tigré ».","Le modèle classe « chat égyptien » premier et « chat tigré » deuxième.","Le top 1 est faux, mais le top 5 est correct. Ce classement est fictif."],
    translation: ["Le chat","Encodeur","The cat","La phrase française est découpée en fragments.","L’encodeur combine les informations de la phrase source.","Le décodeur produit une traduction anglaise en utilisant les fragments déjà générés."],
    focus: ["Requête","Clés","Valeurs","Pour le mot « avocat », la requête décrit ce que la position cherche.","Les clés contribuent au calcul des poids. « Cuisine » peut être particulièrement utile ici.","La somme pondérée des valeurs enrichit la représentation du mot."],
    predict: ["Le ciel","est","bleu","Le modèle estime une distribution de probabilité pour le prochain fragment.","On choisit « est » et on l’ajoute au contexte.","Une nouvelle prédiction donne « bleu ». Le temps réel peut pourtant être nuageux."],
    split: ["Bonjour !","Bon · jour · !","Identifiants","Le texte arrive sous la forme d’une chaîne de caractères.","Dans cet exemple fictif, le découpage produit trois unités.","Le vocabulaire attribue un numéro à chaque unité. Le modèle traite ensuite ces numéros."],
    examples: ["chat → cat","chien → dog","lune → moon","Un premier exemple associe un mot français à un mot anglais.","Un second exemple confirme le format attendu.","Le modèle poursuit la série en traduisant le nouveau mot."],
    dialogue: ["Propositions","Classement","Ajustement","Le système génère plusieurs réponses à une consigne.","Des personnes les comparent et indiquent leurs préférences.","L’entraînement exploite ces préférences pour favoriser les réponses jugées meilleures."],
    tools: ["Demande","Observation","Réponse","Pour répondre, le modèle propose d’interroger un service météo à Dakar.","Le programme exécute l’appel et récupère un relevé fictif de 26 °C.","Le modèle formule une réponse fondée sur le résultat renvoyé."]
  };

  const cards = {
    clay: {"title":"Les comptes d’Uruk","date":"Vers 3300 av. J.-C.","copy":"Un signe désigne le produit, d’autres en indiquent la quantité. L’argile garde une information qu’une autre personne peut relire. Le lien avec l’informatique est la représentation de l’information. Ces tablettes ne calculent pas seules.","asset":"@scribe","motion":"grain","sources":["scribe0"],"also":["square","papyrus"]},
    square: {"title":"La diagonale de Babylone","date":"Vers 1900 à 1700 av. J.-C.","copy":"Sur la tablette YBC 7289, un carré porte ses deux diagonales. Le rapport entre la diagonale et le côté y est approché avec une précision remarquable. La tablette donne une valeur, sans expliquer comment son auteur l’a trouvée.","asset":"-","motion":"diagonal","sources":["scribe1"],"also":["clay","papyrus"]},
    papyrus: {"title":"Le papyrus Rhind","date":"Vers 1550 av. J.-C.","copy":"En Égypte, un scribe rassemble des problèmes et des méthodes de calcul. Pour multiplier 59 par 41, on double plusieurs fois 59. Puis on retient les lignes qui, ensemble, correspondent à 41. Essayez la reconstitution en chiffres modernes.","asset":"-","motion":"egypt","sources":["scribe2","scribe3"],"also":["square","clock"]},
    jazari: {"title":"Al-Jazari","date":"Traité achevé vers 1206","copy":"Ingénieur à la cour des Artuqides, il explique comment construire des mécanismes qui déplacent des personnages à intervalles réguliers. Faute de portrait attesté, la planche présentée ici montre son invention.","asset":"elephant","motion":"water","sources":["clock0","clock1"],"also":["clock"]},
    clock: {"title":"L’horloge à éléphant","date":"1206","copy":"Pourquoi l’oiseau siffle-t-il toutes les demi-heures ? Le mécanisme transforme une lente variation du niveau de l’eau en une suite d’événements. Un cycle se termine, puis le système revient à sa position de départ.","asset":"elephant","motion":"water","sources":["clock0","clock1"],"also":["jazari","jacquard"]},
    aristote: {"title":"Aristote","date":"384 – 322 av. J.-C.","copy":"Le philosophe grec étudie les déductions qui restent valides quand on remplace les mots par des lettres. Si tous les A sont B et si tous les B sont C, alors tous les A sont C. Le raisonnement a une forme que l’on peut réutiliser.","asset":"aristote","motion":"logic","sources":["logic0"],"also":["leibniz","threshold"]},
    leibniz: {"title":"Gottfried Wilhelm Leibniz","date":"1646 – 1716","copy":"Leibniz imagine un langage de symboles qui permettrait de ramener certains désaccords à un calcul. Son projet de calcul logique dépasse le simple fait d’additionner des nombres. Les relations entre les idées elles-mêmes deviendraient manipulables.","asset":"leibniz","motion":"logic","sources":["logic1"],"also":["aristote","engine"]},
    jacquard: {"title":"Le métier Jacquard","date":"1801","copy":"Chaque carte indique quels fils lever pour former un rang du motif. Le tisserand change la suite des cartes pour changer le dessin. Cette séparation entre la machine et la suite des instructions inspire la machine analytique.","asset":"-","motion":"weave","sources":["engine2","engine1"],"also":["babbage","engine"]},
    babbage: {"title":"Charles Babbage","date":"1791 – 1871","copy":"En 1834, Babbage conçoit une machine capable de réutiliser des résultats intermédiaires. Le « magasin » conserve les nombres. Le « moulin » les transforme. L’ensemble de la machine analytique ne sera pas construit de son vivant.","asset":"babbage","motion":"calculate","sources":["engine0","engine1"],"also":["engine","ada"]},
    engine: {"title":"La machine analytique","date":"À partir de 1834","copy":"Des cartes commandent les opérations. Le projet prévoit même de répéter une séquence ou de choisir une autre instruction selon un résultat. Voici le trajet simplifié d’un calcul dans la machine.","asset":"@engine","motion":"calculate","sources":["engine1"],"also":["ada","babbage","jacquard"]},
    ada: {"title":"Ada Lovelace","date":"1815 – 1852","copy":"Dans ses notes de 1843, elle décrit comment la machine analytique pourrait calculer des nombres de Bernoulli. Elle envisage aussi de coder des sons par des nombres pour appliquer des règles de composition musicale.","asset":"ada","motion":"calculate","sources":["engine0"],"also":["engine","babbage"]},
    warren: {"title":"Warren McCulloch","date":"1898 – 1969","copy":"Ce neurophysiologiste cherche à relier le fonctionnement des cellules nerveuses à la logique. Avec Walter Pitts, il montre en 1943 comment des unités très simples peuvent calculer. Leur étude de la vision, menée seize ans plus tard, pose une autre question.","asset":"mcculloch","motion":"frog","sources":["neuron0","neuron1","neuron2"],"also":["pitts","threshold","frog"]},
    pitts: {"title":"Walter Pitts","date":"1923 – 1969","copy":"Ce logicien travaille avec McCulloch sur les réseaux de neurones formels. En 1959, ils cosignent avec Lettvin et Maturana une étude de la vision. La photographie réunit Walter Pitts et Jerome Lettvin avec une grenouille.","asset":"pitts","motion":"frog","sources":["neuron0","neuron1"],"also":["warren","frog","threshold"]},
    threshold: {"title":"Le neurone formel","date":"1943","copy":"Dans cette version simplifiée, deux entrées excitatrices suffisent pour déclencher une sortie. Une entrée inhibitrice active peut l’empêcher. Les chercheurs fixent le câblage et le seuil. Le perceptron introduira une règle pour ajuster ses poids.","asset":"-","motion":"gate","sources":["neuron0"],"also":["warren","pitts","perceptron"]},
    frog: {"title":"Que transmet la rétine ?","date":"1959","copy":"L’équipe distingue plusieurs types de signaux dans le nerf optique de la grenouille. Certaines fibres répondent particulièrement au passage d’un petit objet sombre et arrondi. D’autres signalent par exemple une baisse générale de lumière. L’œil effectue donc déjà une partie du traitement.","asset":"pitts","motion":"frog","sources":["neuron1"],"also":["pitts","warren","lettvin","maturana"]},
    lettvin: {"title":"Jerome Lettvin","date":"1959 · Vision de la grenouille","copy":"Premier auteur de l’étude de 1959, Lettvin cherche à savoir quelles propriétés d’une scène atteignent le cerveau. Le cliché d’archive le montre avec Walter Pitts et une grenouille.","asset":"pitts","motion":"frog","sources":["neuron1"],"also":["frog","maturana"]},
    maturana: {"title":"Humberto Maturana","date":"1959 · Vision de la grenouille","copy":"Biologiste chilien, il cosigne avec Lettvin, McCulloch et Pitts l’étude qui distingue notamment les réponses à un bord en mouvement et celles à une diminution de la lumière.","asset":"maturana","motion":"frog","sources":["neuron1"],"also":["frog","lettvin"]},
    turing: {"title":"Alan Turing","date":"1912 – 1954","copy":"Dans un article de 1950, Turing remplace une interrogation abstraite sur la pensée par un jeu d’échanges écrits. Il se demande aussi s’il serait plus fécond d’éduquer une machine encore novice que de programmer directement toutes les connaissances d’un adulte.","asset":"turing","motion":"game","sources":["lab0"],"also":["game","mccarthy"]},
    game: {"title":"Le jeu de l’imitation","date":"1950","copy":"L’évaluateur communique par écrit sans voir ses interlocuteurs. Dans la variante avec une machine, la question est de savoir si les réponses permettent de la distinguer d’un humain. Réussir cet exercice ne prouve ni la conscience ni la vérité de chaque réponse.","asset":"-","motion":"game","sources":["lab0"],"also":["turing","chat"]},
    mccarthy: {"title":"John McCarthy","date":"1927 – 2011","copy":"Dans la proposition de 1955 qu’il rédige avec trois collègues, il donne un nom à un projet collectif, l’intelligence artificielle. Le texte pose des problèmes précis, comme la capacité des machines à utiliser un langage ou à s’améliorer.","asset":"mccarthy","motion":"field","sources":["lab1"],"also":["ai","turing"]},
    ai: {"title":"L’intelligence artificielle","date":"1955 – 1956","copy":"L’atelier de Dartmouth rassemble plusieurs pistes. Certaines consistent à programmer des règles de raisonnement, d’autres à apprendre à partir d’exemples. L’apprentissage automatique est donc une branche de l’IA, et les réseaux de neurones une famille de modèles parmi d’autres.","asset":"@lab","motion":"field","sources":["lab1"],"also":["mccarthy","training","deep"]},
    rosenblatt: {"title":"Frank Rosenblatt","date":"1928 – 1971","copy":"À Cornell, Rosenblatt étudie comment apprendre à distinguer des formes. La démonstration de 1958 utilise une simulation sur un IBM 704. Le Mark I est ensuite construit comme une machine spécialisée avec sa propre rétine artificielle.","asset":"rosenblatt","motion":"retina","sources":["cards0","cards1","cards2"],"also":["mark","perceptron"]},
    perceptron: {"title":"Le perceptron","date":"1957 – 1958","copy":"Chaque entrée apporte une contribution à la décision. Dans la version à deux entrées du livre, une seule cellule est activée par la marque. Si le modèle se trompe, on modifie le poids lié à cette cellule. Le Mark I historique possède beaucoup plus de connexions.","asset":"mark","motion":"correct","sources":["cards0","cards1"],"also":["rosenblatt","mark","training"]},
    mark: {"title":"Le Mark I Perceptron","date":"Manuel de 1960","copy":"Derrière la lentille, 400 cellules photosensibles forment une grille de 20 par 20. Les connexions conduisent à des unités intermédiaires. Des potentiomètres motorisés permettent de régler les poids. Le manuel montre l’appareil vu par son opérateur.","asset":"mark","motion":"retina","sources":["cards2","cards3"],"also":["perceptron","rosenblatt"]},
    training: {"title":"L’apprentissage automatique","date":"Exemple de 1958","copy":"Une règle d’apprentissage décrit comment modifier le modèle à partir des données. Dans un apprentissage supervisé, chaque exemple porte une réponse attendue. On évalue ensuite le modèle sur des exemples qu’il n’a pas déjà vus.","asset":"-","motion":"correct","sources":["cards0","cards1"],"also":["perceptron","deep"]},
    hopfield: {"title":"John Hopfield","date":"1982 · Mémoire associative","copy":"Un réseau de Hopfield peut retrouver une configuration mémorisée à partir d’une version partiellement dégradée. Imaginez un chiffre dont des pixels ont disparu. Le réseau ajuste ses unités jusqu’à atteindre un état stable. Il peut aussi converger vers un autre souvenir.","asset":"hopfield","motion":"memory","sources":["terminal2"],"also":["hinton","backprop"]},
    rumelhart: {"title":"David Rumelhart","date":"1942 – 2011","copy":"En 1986, ce psychologue et ses collègues montrent comment entraîner des couches intermédiaires à apprendre des représentations utiles. Une sortie incorrecte renseigne ainsi les couches qui ont participé à son calcul.","asset":"rumelhart","motion":"reverse","sources":["terminal1"],"also":["backprop","hinton","williams"]},
    hinton: {"title":"Geoffrey Hinton","date":"1983 – 1986 · Réseaux neuronaux","copy":"Avec ses collègues, il développe la machine de Boltzmann, un réseau qui utilise le hasard pour apprendre des régularités. Il cosigne en 1986 l’article sur la rétropropagation. En 2012, il participe aussi à AlexNet.","asset":"hinton","motion":"reverse","sources":["terminal1","terminal2","cat0"],"also":["hopfield","alex","lecun","bengio"]},
    williams: {"title":"Ronald J. Williams","date":"1986 · Rétropropagation","copy":"Coauteur de l’article de 1986, Williams travaille aussi sur l’apprentissage par renforcement. Une question le préoccupe : comment apprendre à mieux agir quand on reçoit une récompense sans connaître directement la bonne action ?","asset":"williams","motion":"reverse","sources":["terminal1","terminal4"],"also":["backprop","rumelhart"]},
    backprop: {"title":"La rétropropagation","date":"1986 · Article de référence","copy":"Pour chaque poids, on cherche à savoir dans quelle direction une petite variation ferait évoluer l’erreur. La rétropropagation calcule ces sensibilités, appelées gradients. Une étape distincte utilise ensuite ces valeurs pour mettre à jour les poids.","asset":"-","motion":"reverse","sources":["terminal1"],"also":["rumelhart","hinton","williams"]},
    lecun: {"title":"Yann LeCun","date":"1989 – 1998 · Lecture automatique","copy":"Aux laboratoires Bell, son équipe entraîne un réseau à lire des chiffres manuscrits. L’idée est de partager les mêmes poids entre plusieurs endroits de l’image. Avec Hinton et Bengio, il reçoit le prix Turing 2018 pour ses contributions à l’apprentissage profond.","asset":"lecun","motion":"conv","sources":["digits0","digits1","terminal3"],"also":["lenet","hinton","bengio"]},
    filter: {"title":"Le filtre de convolution","date":"Exemple de 1989","copy":"Un petit tableau de nombres glisse sur l’image. On multiplie chaque pixel par le coefficient correspondant et on additionne le tout. Réutiliser ce tableau partout permet de chercher le même motif à différents endroits.","asset":"-","motion":"conv","sources":["digits0","digits1"],"also":["cnn","lecun"]},
    cnn: {"title":"Les réseaux convolutifs","date":"1980 – 1998","copy":"En 1980, le néocognitron explore la reconnaissance de formes malgré leur déplacement. Les réseaux convolutifs entraînés par rétropropagation apprennent ensuite eux-mêmes les coefficients des filtres. En les superposant, ils peuvent combiner des traits en formes complexes.","asset":"-","motion":"conv","sources":["digits2","digits0","digits1"],"also":["lecun","lenet","alex"]},
    lenet: {"title":"LeNet-5","date":"1998","copy":"Le réseau traite une image de 32 par 32 pixels, alterne convolutions et réductions de taille, puis compare les caractéristiques obtenues à celles des dix chiffres. L’article étudie aussi la lecture de documents bancaires complets.","asset":"-","motion":"conv","sources":["digits1","digits3"],"also":["lecun","filter","alex"]},
    language: {"title":"Le modèle de langue neuronal","date":"2003","copy":"À partir des mots précédents, le réseau produit une probabilité pour chaque mot du vocabulaire. Il peut ainsi attribuer une probabilité raisonnable à une phrase jamais rencontrée, grâce à ce qu’il a appris de phrases voisines.","asset":"-","motion":"words","sources":["words0"],"also":["bengio","llm"]},
    bengio: {"title":"Yoshua Bengio","date":"1998 – 2003 · Vision et langage","copy":"Après sa participation à l’article sur la lecture de documents en 1998, il cosigne en 2003 un modèle de langue qui apprend à la fois les représentations des mots et la manière de les combiner pour prédire la suite. Il partage le prix Turing 2018 avec LeCun et Hinton.","asset":"bengio","motion":"words","sources":["words0","digits1","terminal3"],"also":["language","lecun","hinton"]},
    alex: {"title":"AlexNet","date":"2012","copy":"Huit couches à paramètres appris, dont cinq convolutives, transforment une image en scores pour mille catégories. Deux processeurs graphiques se partagent les calculs. L’équipe réduit fortement le taux d’erreur au concours de 2012.","asset":"@cat","motion":"vision","sources":["cat0","cat1"],"also":["imagenet","gpu","hinton"]},
    gpu: {"title":"Le processeur graphique","date":"2012 · Usage dans AlexNet","copy":"Les GPU exécutent de très nombreux calculs semblables en parallèle. Appliquer le même filtre à des milliers de zones d’image s’y prête particulièrement bien. Les deux GPU d’AlexNet communiquaient à certaines couches du réseau.","asset":"-","motion":"parallel","sources":["cat0"],"also":["alex","filter"]},
    imagenet: {"title":"ImageNet","date":"2012 · Concours de classification","copy":"Les équipes entraînent leurs modèles sur une vaste collection d’images étiquetées. Au test, on peut par exemple vérifier si la catégorie attendue figure dans les cinq propositions les mieux classées. C’est l’évaluation dite « top 5 ».","asset":"@cat","motion":"top","sources":["cat1","cat0"],"also":["alex","deep"]},
    deep: {"title":"L’apprentissage profond","date":"2012 · Exemple en vision","copy":"La profondeur désigne la succession de transformations apprises. Les premières travaillent directement sur les pixels. Les suivantes exploitent des combinaisons de motifs déjà repérés. Le réseau ajuste ses couches ensemble pendant l’entraînement.","asset":"@cat","motion":"vision","sources":["cat0","terminal3"],"also":["cnn","backprop","alex"]},
    transformer: {"title":"Le Transformer","date":"2017","copy":"Dans sa version initiale destinée à la traduction, l’encodeur représente la phrase source. Le décodeur produit la traduction fragment par fragment. L’attention relie les positions sans devoir parcourir la séquence mot par mot pour construire toutes les représentations de l’encodeur.","asset":"-","motion":"translation","sources":["attention0"],"also":["attention","gpt"]},
    attention: {"title":"L’auto-attention","date":"2017 · Transformer","copy":"Une position produit une requête qui est comparée aux clés d’autres positions autorisées. Les scores deviennent des poids. Le réseau les utilise pour combiner des informations appelées valeurs. Plusieurs têtes peuvent établir des relations différentes.","asset":"-","motion":"focus","sources":["attention0"],"also":["transformer","token"]},
    gpt: {"title":"GPT","date":"2018","copy":"Un Transformer de type décodeur apprend à prédire la suite d’un texte sans voir les fragments futurs. En 2018, les chercheurs reprennent ensuite le modèle entraîné et ajustent ses paramètres pour des tâches particulières comme la classification.","asset":"-","motion":"predict","sources":["llm0"],"also":["gpt3","transformer"]},
    token: {"title":"Le token","date":"Exemple · Modèles GPT","copy":"Le programme de découpage convertit le texte en fragments, chacun associé à un identifiant. Selon le vocabulaire choisi, une ponctuation, un espace suivi d’un mot ou une partie de mot peuvent constituer un token. Le découpage ci-dessous est illustratif.","asset":"-","motion":"split","sources":["llm3"],"also":["llm","gpt"]},
    gpt3: {"title":"GPT-3","date":"2020","copy":"Avec 175 milliards de paramètres, le plus grand modèle de l’article peut accomplir de nombreuses tâches à partir de quelques exemples fournis dans le texte de la demande. Les poids restent fixes pendant cet exercice.","asset":"-","motion":"examples","sources":["llm1"],"also":["gpt","llm","chat"]},
    llm: {"title":"Les grands modèles de langage","date":"2020 · Exemple de GPT-3","copy":"LLM signifie Large Language Model. Un grand nombre de paramètres réglables permet de représenter des régularités apprises sur de vastes corpus. Produire une phrase plausible ne suffit pas à vérifier un fait.","asset":"-","motion":"predict","sources":["llm1","llm3"],"also":["token","language","agent"]},
    chat: {"title":"ChatGPT","date":"30 novembre 2022","copy":"La première version publique prend la forme d’un dialogue. Pendant l’entraînement, des personnes ont notamment comparé et classé des réponses possibles. Ces préférences ont servi à guider le comportement du modèle.","asset":"-","motion":"dialogue","sources":["llm2"],"also":["llm","agent"]},
    agent: {"title":"L’agent outillé","date":"Depuis 2022 · Agents à base de LLM","copy":"Le modèle reçoit un objectif et des outils autorisés. Un programme réalise les appels demandés et renvoie leurs résultats. Le modèle peut alors proposer la prochaine étape. L’application doit aussi prévoir quand s’arrêter ou demander une validation.","asset":"-","motion":"tools","sources":["final1","final0"],"also":["react","llm"]},
    react: {"title":"ReAct","date":"2022 · Publication initiale","copy":"Sur des tâches comme la recherche d’informations, cette méthode alterne des étapes de raisonnement, des actions et des observations. Un résultat incomplet peut provoquer une recherche supplémentaire. Ce schéma ne garantit pas que la conclusion sera correcte.","asset":"-","motion":"tools","sources":["final0"],"also":["agent","chat"]}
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
      'Ligne ' + (y+1) + ' · Colonne ' + (x+1) + ' · Score ' + score + '/3';
  }
  range.addEventListener('input', scan);
  scan();

  const art = (src, title) => {
    if (src === '-') return '';
    const drawing = src.startsWith('@');
    let caption = 'Illustration originale · ImageGen';
    if (credits[src]) {
      const [author, version, url] = credits[src];
      const license = version
        ? `<a href="https://creativecommons.org/licenses/by-sa/${version}/" target="_blank" rel="noopener">CC BY-SA ${version}</a>`
        : 'Domaine public';
      caption = `<a href="${url}" target="_blank" rel="noopener">${author} ↗</a> · ${license} · WebP`;
    } else if (!drawing) caption = 'Portrait illustré · ImageGen';
    const alt = src === 'pitts' ? 'Pitts et Lettvin avec une grenouille' :
                src === 'mark' ? 'Le Mark I, manuel de 1960' :
                src === 'elephant' ? 'Planche de l’horloge à éléphant' : title;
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
        ${node(226,31,n===2?'Poids G = 0':'Poids G = +1',true,130)}
        ${node(226,77,n===2?'← gauche':'droite →',false,130)}`);
    }
    if (kind === 'logic') return svg([0,1,2].map((i) =>
      `<circle cx="${149+i*22}" cy="54" r="${52-i*20}" stroke="${i===2-n?'#ffce98':'#7abbb4'}" stroke-width="2" fill="#112e39"/>
       <text x="${112+i*40}" y="59">${'CBA'[i]}</text>`).join(''));
    if (kind === 'tools') {
      return svg(`<path class="ink" stroke="#febc82" fill="none" stroke-width="2" d="M50 54Q150 -40 250 54Q150 146 50 54"/>
        <path d="M154 3l8 5-9 5M144 95l-8 5 9 5" stroke="#febc82" fill="none"/>
        ${node(50,54,'LLM',n!==1)}${node(250,54,'Météo',n===1)}<text x="150" y="60">${['Dakar ?','26 °C','Relevé'][n]}</text>`);
    }
    if (['focus','translation','predict','words','examples','split'].includes(kind)) {
      const row = {
        focus:['avocat','en','cuisine'], translation:['Le chat','→','The cat'],
        predict:['Le ciel','est','bleu'],words:['Le chat','boit du','lait'],examples:['chat','chien','lune'],
        split:['Bon','jour','!']
      }[kind];
      let lines = '';
      for(let i=0;i<3;i++){
        const x = 48 + 102*i;
        const emphasis = kind==='focus' ? [2,0,2][n] === i : n === i;
        lines += `<path d="M150 31 Q${x} 34 ${x} 72" stroke="${emphasis?'#ffc68c':'#51878b'}" stroke-width="${emphasis?4:1.5}" fill="none" class="ink"/>` + node(x,85,row[i],n===i,90);
      }
      const labels = {focus:['avocat','cuisine','fruit'],translation:['source','contexte','cible'],predict:['Le ciel','est','bleu'],words:['chat','boit','lait'],examples:['cat','dog','moon'],split:['texte','fragments','codes']};
      return svg(lines+node(150,19,labels[kind][n],true,106));
    }
    if (kind==='dialogue'||kind==='game') {
      return svg((kind==='game'?['La pluie ?','Les reflets','Le bruit']:['Réponse A','Réponse B','Préférence B']).slice(0,n+1)
        .map((label,i)=>node(i?216:84,i*35+19,label,i===n,142)).join(''));
    }
    if (kind==='water') {
      return svg(`<path d="M18 10v87h98V10" fill="none" stroke="#c7d7b4" stroke-width="3"/>
        <rect x="20" y="${32+n*20}" width="94" height="${63-n*20}" fill="#459fbc"/>
        <path d="M68 ${26+n*20}V14H188V${80-n*18}" fill="none" stroke="#ffd484" stroke-width="2"/>
        <circle cx="188" cy="14" r="9" stroke="#ffd484" fill="#765737"/><rect x="42" y="${22+n*20}" width="50" height="12" rx="6" fill="#ffd484"/>
        ${node(212,84-n*18,'Levier',n===2)}`);
    }
    if (['calculate','grain','vision','top'].includes(kind)) {
      const row = {calculate:['3 et 4','3 × 4','12'],grain:['Orge','× 3','Registre'],vision:['Pixel','Forme','Chat'],top:['Tigré','Rang 2','Top 5 ✓']}[kind];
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
      <text x="29" y="57">30</text><text x="222" y="57">${['d = ?','d = 30 × √2','d ≈ 42,426'][n]}</text>`);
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
    entry.querySelector('.advance').textContent = sequence===2 ? 'Rejouer ↺' : 'Suite →';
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
        <small>${motion==='frog'?'Stimulus visuel · simulation':'Schéma simplifié'}</small>
        <div class="diagram"></div>
        <div class="steps">${steps.slice(0,3).map((text,i) => '<button data-step="'+i+'">'+text+'</button>').join('')}</div>
        <div class="explain"><output></output><button class="advance">Suite →</button></div>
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