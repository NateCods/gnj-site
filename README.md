# GNJ Média

Site corpo de GNJ Média — studio vidéo & publicité Meta au Québec. On transforme les vues en clients.

## Stack
Vanilla HTML/CSS/JS, tout inline. Zéro framework, zéro build. Déployé sur Cloudflare Pages.

- `index.html` — l'accueil (page principale, formulaire de demande).
- Pages SEO, un fichier autonome chacune (Cloudflare sert `/sites-web-quebec` depuis `sites-web-quebec.html`) :
  `sites-web-quebec.html`, `publicite-meta-quebec.html`, `video-contenu-quebec.html`, `templates.html`.
  Leurs CTA pointent vers `/?form=<service>&source=<source>#rdv` : l'accueil ouvre le formulaire au chargement.
- `assets/js/templates.js` — seule exception au « tout inline » : la liste des modèles, partagée entre la vue `#web` de l'accueil et `/templates`.
- `sitemap.xml` + `robots.txt` — nouvelle page = l'ajouter au sitemap.

## Site
[gnjmedia.ca](https://gnjmedia.ca)

## Ajouter un template (section Web, `#web`)

Les cartes sont générées depuis le tableau `TEMPLATES` dans `assets/js/templates.js` — une seule source pour la vue `#web` de l'accueil ET la page `/templates`.
Simple `<script src>`, sans `fetch` : zéro build, ça marche aussi en ouvrant le fichier en local.
La carte « Plus de sites web à venir » est ajoutée automatiquement en dernier — rien à faire.

### 1. Ajouter une entrée

Copie un objet existant et colle-le à la fin du tableau :

```js
{ slug:"cellulaires", nom:"Rachat & réparation de cellulaires", niche:"Cellulaires · Réparation", color:"#7CC4E8",
  url:"https://showcase-demo.odd-sunset-5aa0.workers.dev", domaine:"votrecommerce.ca",
  image:{ desktop:"assets/img/templates/cellulaires-desktop.webp?v=2", w:1200, h:2250,
          mobile:"assets/img/templates/cellulaires-mobile.webp?v=2", mw:780, mh:2600 },
  features:["Soumission avec photos","Estimation instantanée","Vendre ou réparer"], visible:true },
```

| Clé | Rôle |
|---|---|
| `slug` | identifiant court, sans espace — source `template-{slug}` envoyée avec le formulaire « Je le veux » + nom des captures |
| `nom` | titre de la carte |
| `niche` | badge (affiché en majuscules automatiquement) |
| `color` | couleur du point du badge (hex) |
| `url` | démo live (ouverte dans un nouvel onglet) |
| `domaine` | optionnel — texte de la barre d'URL du mockup (sinon `url` sans `https://`) |
| `image` | captures WebP (voir plus bas). `null` = mockup abstrait en attendant |
| `features` | 3 puces (affichées en majuscules) |
| `visible` | `false` = prêt mais caché |

Le statut « Disponible » est affiché sur toutes les cartes visibles.

### 2. Déposer les captures

Dans `assets/img/templates/`, deux fichiers par template :

- `{slug}-desktop.webp` — **1200 × 2250** (fenêtre 1440 px de large, haut de page sur 2700 px, réduit à 1200)
- `{slug}-mobile.webp` — **780 × 2600** (fenêtre 390 px @2x, haut de page sur 1300 px)

Le cadre navigateur (barre + URL) est fait en CSS : la capture est la page seule, sans mockup.
Captures remplacées? Incrémente `?v=N` sur les deux chemins, sinon les navigateurs gardent l'ancienne en cache (4 h).
Pour les générer (Playwright + `cwebp`) :

```js
// capture.js — node capture.js <url> <slug>
const { chromium } = require('playwright');
const [url, slug] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const [name, vw, dpr, h] of [['desktop', 1440, 1, 2700], ['mobile', 390, 2, 1300]]) {
    const p = await b.newPage({ viewport: { width: vw, height: 900 }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
    await p.goto(url, { waitUntil: 'networkidle' });
    for (let y = 0; y < h + 900; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
    await p.screenshot({ path: `${slug}-${name}.png`, fullPage: true, clip: { x: 0, y: 0, width: vw, height: h } });
  }
  await b.close();
})();
```

```sh
cwebp -q 80 -resize 1200 2250 {slug}-desktop.png -o assets/img/templates/{slug}-desktop.webp
cwebp -q 80 -resize 780 2600  {slug}-mobile.png  -o assets/img/templates/{slug}-mobile.webp
```
