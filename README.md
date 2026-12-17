# Tech Club — site vitrine

Un projet statique HTML / CSS / JavaScript prêt à tester et à déployer.

## Fichiers
- `index.html` : structure et contenu
- `style.css` : design responsive
- `script.js` : menu mobile, filtre des projets et formulaire de démonstration

## Tester en local
Ouvre simplement `index.html` dans un navigateur. Pour une meilleure expérience, tu peux aussi ouvrir le dossier dans VS Code et utiliser l'extension Live Server.

## Déploiement
### GitHub Pages
1. Pousse le contenu du projet dans un repository GitHub.
2. Ouvre **Settings → Pages**.
3. Dans **Build and deployment**, choisis **Deploy from a branch**.
4. Choisis `main` et `/ (root)`, puis enregistre.

### Vercel
1. Connecte-toi à Vercel avec GitHub.
2. Choisis **Add New → Project** et importe le repository.
3. Pour ce projet HTML/CSS/JS : Framework Preset **Other**, Build Command vide, Output Directory `.` (ou racine du projet).
4. Clique sur **Deploy**.

## Important
Le formulaire est uniquement une démonstration côté navigateur. Il ne transmet pas réellement de message. Les images décoratives sont créées en CSS, et la police Google Fonts nécessite une connexion Internet.
