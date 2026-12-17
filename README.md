# Le Dernier Herbier

Une aventure contemplative en 3D, jouable dans le navigateur, inspirée par les légendes de la Forêt-Noire et les anciennes distilleries. On y explore, on observe et on résout de petites énigmes botaniques — **aucun combat** et aucune véritable recette de fabrication. Le récit comprend six chapitres, trois fins possibles et une progression sauvegardée automatiquement dans le navigateur.

> **Projet indépendant de fan.** Ni produit, ni sponsorisé, ni approuvé par Jägermeister. Aucun logo, visuel officiel ou artwork de marque n’est utilisé. Les noms de marques appartiennent à leurs propriétaires. Réservé aux adultes de 18 ans et plus. L’abus d’alcool est dangereux pour la santé ; à consommer avec modération. Le jeu ne fait pas la promotion de la consommation d’alcool.

## Jouer en local

Three.js est chargé depuis jsDelivr (version 0.170.0). Une connexion est nécessaire au premier chargement ; le jeu ne nécessite ni installation, ni compilation, ni serveur applicatif. Pour l’ouvrir correctement, servez le dossier avec un serveur statique, par exemple :

```sh
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`. Le double-clic sur `index.html` peut bloquer les modules ES selon le navigateur.

## Publier sur GitHub Pages — étape par étape

1. Téléchargez `jagermeister-quete-3d.zip` et décompressez-le sur votre ordinateur.
2. Sur GitHub, créez un dépôt **Public** et ouvrez son onglet **Code**.
3. Cliquez **Add file → Upload files** et déposez à la racine tous les fichiers du projet : `index.html`, `main.js`, `world.js`, `story.js`, `audio.js`, `style.css`, `README.md`, `LICENSE`, `.nojekyll` et `pages.yml`. Les fichiers doivent apparaître ensemble à la racine.
4. Validez l’envoi avec **Commit changes**.
5. Pour activer le déploiement automatisé, dans le dépôt, ouvrez `pages.yml`, cliquez le crayon **Edit**, puis modifiez son chemin en haut : saisissez `.github/workflows/pages.yml`. GitHub crée les dossiers manquants lors de l’enregistrement. Validez avec **Commit changes**. (Le ZIP inclut également déjà une copie du workflow à cet emplacement.)
6. Ouvrez **Settings → Pages**, sélectionnez **GitHub Actions** comme source. Après la fin du workflow dans **Actions**, l’URL du site apparaît dans **Settings → Pages**.

Si l’interface de dépôt permet l’envoi du dossier `.github/workflows/` depuis le ZIP, cette copie du workflow peut aussi être déposée directement à sa place. Ne remplacez pas le fichier `index.html` par une page README.

## Commandes de vérification

Aucune dépendance npm n’est nécessaire. Avec Node.js récent, depuis la racine :

```sh
node --check main.js
node --check world.js
node --check story.js
node --check audio.js
node --test story.test.js
```

`story.test.js` est fourni pour les tests locaux ; il peut être téléversé avec les autres fichiers, mais n’est pas nécessaire au site. Le fichier `package.json` est informatif ; aucun build ni `npm install` ne sont requis.

## Commandes de jeu

- **W A S D** : marcher ; souris : regarder ; **E** : examiner ; **J** : carnet ; **Échap** : pause.
- Sur écran tactile, le joystick déplace, glisser sur l’écran oriente la vue et le bouton ✳ interagit.
- Le son d’ambiance et les effets sont synthétisés localement par Web Audio. Le premier geste de jeu active l’audio, suivant les règles des navigateurs.
- La progression et les préférences restent dans le `localStorage` du navigateur utilisé. Le carnet permet d’exporter une sauvegarde JSON.
- Réglez la qualité graphique dans le menu Pause. La page affiche un message explicite si WebGL ou le CDN Three.js ne fonctionne pas.

## Contenu du projet

Tout le code du site est à plat à la racine : `index.html`, `main.js`, `world.js`, `story.js`, `audio.js`, `style.css`. Seul le chemin spécial GitHub Actions `.github/workflows/pages.yml` utilise des sous-dossiers. `pages.yml` est également fourni à la racine pour simplifier l’envoi via l’interface Web de GitHub. Les modèles, plantes, forêts, brouillard et effets lumineux sont créés par code ; aucune ressource graphique externe n’est requise.

## Licence

MIT — voir `LICENSE`. Three.js est chargé depuis le CDN jsDelivr conformément à sa licence MIT ; le projet n’embarque ni ne modifie sa bibliothèque.
