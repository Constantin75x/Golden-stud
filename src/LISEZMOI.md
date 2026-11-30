# Casaque d'Or : sources

- `src/*.js`, `src/style.css`, `src/img`, `src/vid` : le code et les images du jeu.
- `chevaux.js` et `courses.js` (à la racine) : les vraies données, mises à jour par la tâche planifiée.
- Construire : `python3 src/build.py` (écrit `index.html` et monte la version du cache dans `sw.js`).
- Contrôler : `python3 src/check.py 40` (code 0 = aucun bug détecté).
- Règle d'or : rien d'inventé sur les vrais chevaux, courses, jockeys, entraîneurs et ventes. Les parties des joueurs ne doivent jamais être cassées (migrations dans `resume()`).
