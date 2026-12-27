# Vert & Léger 🌿

Application web statique de **200 recettes végétariennes équilibrées pour la perte de poids**, prête à être hébergée gratuitement sur **GitHub Pages**.

## Fonctionnalités

- **Système de swipe façon Tinder** : glissez à droite pour valider un plat dans votre carnet, à gauche pour le passer, ou cliquez sur la carte pour consulter la fiche complète. Raccourcis clavier inclus (`←`, `→`, `↑`, `Z`).
- **Enregistrement automatique des préférences** : vos recettes validées, votre profil de goûts, vos filtres alimentaires (Vegan, Sans gluten, objectif kcal max) et votre liste de courses sont enregistrés dans `localStorage`, avec export / import JSON.
- **Fiches recettes classées par catégorie** : 6 catégories (*Petits-déjeuners*, *Salades & Bowls*, *Plats chauds*, *Soupes & Veloutés*, *Wraps & Tartines*, *Collations & Douceurs*). Cliquez sur une fiche pour voir les ingrédients (ajustables par nombre de personnes), les macros détaillées, la préparation étape par étape et une astuce équilibre.
- **Onglet Courses automatique** : sélectionnez vos recettes du moment, ajustez le nombre de portions et obtenez automatiquement votre liste de courses fusionnée et classée par rayon de supermarché, avec cases à cocher, ajouts personnels, copie presse-papiers et impression.

## Mise en ligne sur GitHub Pages

1. Créez un nouveau dépôt public sur [GitHub](https://github.com/new) (ex. `vert-et-leger`).
2. Depuis ce dossier, liez le dépôt et poussez le code :
   ```bash
   git remote add origin https://github.com/<votre-pseudo>/vert-et-leger.git
   git push -u origin main
   ```
3. Sur GitHub, ouvrez **Settings → Pages**, puis sous **Build and deployment → Source**, sélectionnez **GitHub Actions**.
4. Le workflow `.github/workflows/pages.yml` publiera automatiquement le site à l’adresse `https://<votre-pseudo>.github.io/vert-et-leger/`.
