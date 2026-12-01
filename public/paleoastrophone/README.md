# Paléo-Astro-Phone

Le ciel à l'œil nu au-dessus d'une grotte, à une date donnée, vu depuis le sol, avec ses lectures selon les cultures ; chaque constellation joue sa mélodie.

Première publication du code : 1er décembre 2026 (version 3.3), sur le dépôt de paleophone.fr. Instrument à paraître sur la page Instruments.

Ouvrir `index.html` dans un navigateur. Aucune ressource en ligne.

- ciel comparatif : étoiles HYG v4.1 à l'œil nu, aujourd'hui et à plusieurs dates jusqu'à 36 000 ans (mouvements propres 3D, précession Vondrák 2011)
- depuis le sol : Lascaux, Chauvet, Altamira, Sulawesi, Kakinoshima, Babylone, Paris ou « Mon lieu » ; horizon, crépuscules, défilement du temps jusqu'à un mois par seconde, suivi d'une figure en pose longue
- lectures : noms usuels (UAI), MUL.APIN ; figures éditoriales et tracés personnels exportables en `.paleo`
- orchestre : chaque figure a une mélodie calculée à partir de son dessin par le séquenceur d'Archéophone (lectures tracé, tracé continu, crayon, crayon tournant ; 106 gammes) ; les figures affichées jouent ensemble, le ciel module le son (muet sous l'horizon, plein volume quand on regarde la figure)

Associer des notes aux étoiles est une convention de Paléophone, attestée dans aucune des traditions citées.

## Code

- `src/` : sources (ES modules) ; `src/archeo/` : moteur d'Archéophone 3.1, copie conforme
- `dist/viewer.js` : construit par `scripts/build.sh` (esbuild via npx, Node ≥ 18, Python 3)
- `assets/data.v2a.js` et `data.v2b.js` : catalogue d'étoiles et fond de ciel, en deux fichiers de moins de 2 Mo ; `scripts/bundle_data.py` les reconstruit, depuis `assets/stars.v2.json` s'il existe (produit par `scripts/prepare_v2.py` à partir de `hygdata_v41.csv`), sinon depuis eux-mêmes
- `tests/` : `node tests/ui.smoke.mjs <html> <dossier>`, `tests/sound.smoke.mjs`, `tests/astro.test.mjs`, `tests/lore.test.mjs` (Playwright)

## Historique

Version 2 05/11/2026 · Version 2.5 (depuis le sol) 06/11/2026 · Version 2.9 (pose longue) 06/11/2026 · Version 3.0 (orchestre) 11/11/2026 · Version 3.2 (vue droite) 12/11/2026 · Version 3.3 (mélodies des constellations) 01/12/2026

## Licences et crédits

Three.js (MIT, `assets/LICENSE-Three.txt`), Astronomy Engine 2.1.19 (MIT), catalogue HYG v4.1 (CC BY-SA 4.0, David Nash / astronexus), fond de ciel NASA SVS (crédit NASA/GSFC Scientific Visualization Studio, Ernie Wright ; ESA/Gaia/DPAC).

---

Un instrument [Paléophone](https://paleophone.fr), hors suite, conçu et dirigé par Benjamin Efrati, programmé avec l'aide d'assistants de code. Licence GPL-3.0-or-later.
