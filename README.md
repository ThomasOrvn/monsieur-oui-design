# Monsieur Oui · design (site statique)

Site statique des versions du design de la PWA **Monsieur Oui**, prêt pour GitHub Pages.

> **Toutes les données sont fictives** : le restaurant « Le Comptoir des Archives », Clara, les clients et tous les chiffres sont des exemples.

## Contenu

| Chemin | Rôle |
|---|---|
| `index.html` | Page d'intro : logo, une carte par version (date, corrections, ajouts, bouton Ouvrir) |
| `versions.json` | Liste des versions, pour en ajouter facilement |
| `v1/` | **V1 (8 décembre 2026), version de référence** : prototype jouable (React précompilé dans `app.js`, sans Babel) |
| `v0/` | V0 (7 décembre 2026) : aperçu statique des 12 écrans (PNG) et planche V0 → V1 |
| `manifest.webmanifest` | Manifest PWA ; `start_url` pointe vers `./v1/` |
| `sw.js` | Service worker : mise en cache pour l'usage hors ligne |
| `icons/`, `splash/`, `fonts/`, `logo/` | Icônes PWA, écrans de lancement iOS, polices DM Sans et Newsreader, logos |

La v1.1 n'est pas une version publiée : Thomas ne la valide pas. Elle n'apparaît que comme « Exploration non retenue », avec un lien Figma.

## Ajouter une version

1. Ajouter une entrée dans `versions.json` (champs `id`, `nom`, `date`, `statut`, `etiquette`, `resume`, `corrections`, `ajouts`, `liens`).
2. Reporter la carte dans `index.html` (la page d'intro est statique).
3. Si c'est une version jouable, mettre à jour `start_url` dans `manifest.webmanifest`.

## Tester en local

```bash
mkdir -p /tmp/srv/monsieur-oui-design && cp -r . /tmp/srv/monsieur-oui-design/
cd /tmp/srv && python3 -m http.server 8080
# ouvrir http://localhost:8080/monsieur-oui-design/
```

Tous les chemins sont relatifs : le site fonctionne sous un sous-chemin comme `/monsieur-oui-design/`.

## Publier

Le workflow `.github/workflows/pages.yml` publie la racine du dépôt sur GitHub Pages à chaque push sur `main`. Dans les réglages du dépôt : *Settings → Pages → Source : GitHub Actions*.
Adresse prévue : https://thomasorvn.github.io/monsieur-oui-design/
