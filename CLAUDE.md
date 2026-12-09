# GNJ Média — Site corpo (gnjmedia.ca)

## Stack
- Vanilla HTML/CSS/JS. ZÉRO framework, zéro build.
- **Règle : une page = un fichier .html autonome à la racine, tout inline (CSS + JS dans le fichier).**
  Seule exception : `assets/js/templates.js` (liste des modèles GNJ Web), partagé entre l'accueil (vue `#web`) et `/templates`.
- Déployé sur Cloudflare Pages (racine = output, pas de build command). URLs propres : `/sites-web-quebec` sert `sites-web-quebec.html`.
- Mobile-first, accessible, léger. Lighthouse visé : SEO 100, accessibilité 100, perf mobile ≥ 90.

## Pages (5)
| URL | Fichier | Rôle |
|---|---|---|
| `/` | `index.html` | Accueil, page principale. Contient le formulaire de demande (modal) et la vue `#web`. |
| `/sites-web-quebec` | `sites-web-quebec.html` | Page SEO « création de site web Québec ». |
| `/publicite-meta-quebec` | `publicite-meta-quebec.html` | Page SEO « publicité Facebook & Instagram / gestion Meta ». |
| `/video-contenu-quebec` | `video-contenu-quebec.html` | Page SEO « production vidéo / Reels ». |
| `/templates` | `templates.html` | Vitrine des modèles (cartes rendues par `templates.js`). |

- Les pages SEO partagent le même gabarit (tokens, nav, footer copiés de l'accueil). Un changement de nav/footer = le faire dans les 5 fichiers.
- Formulaire : il vit seulement sur l'accueil. Les CTA des autres pages pointent vers `/?form=<site-web|pubs-meta|visibilite|template|general>&source=<lp-…>#rdv` → l'accueil l'ouvre au chargement (sans l'intro).
- Nouvelle page : fichier `.html` à la racine + `<link rel="canonical">` + JSON-LD + entrée dans `sitemap.xml` + liens nav/footer des autres pages.
- Audit SEO : `qa/seo-audit.md`.

## Médias
- Vidéos hero : `assets/video/{rockfish,shineup,jardin}.{webm,mp4}` + `-poster.jpg` (360×640, muets, sans audio, ~6 Mo au total par format).
  Sources en `data-src`, branchées après l'événement `load` (poster affiché d'abord) — garder ce chargement différé.
  Ré-encoder : ffmpeg 2 passes, 360×640, H.264 ~440 kb/s (`-movflags +faststart`) + VP9 ~380 kb/s.
- Images : WebP pour les captures/photos ; logos clients ≤ 270 px.
- Masters .MOV : HORS du repo (trop lourds pour git + Cloudflare).

## Identité de marque
- Base near-black #0A0A0B, texte blanc. Section équipe sur crème #F4F3EF, texte noir.
- Accents : bleu Meta #1877F2 (mark glow section Process), or #FFB200 (avis Google).
- Typo : Clash Display (titres), Inter (corps), JetBrains Mono (micro-labels, dont verticaux).
- Texture : grille blueprint subtile (84px). PAS de film grain.
- Logomark : SVG 5 barres, réutilisé nav + ghosté géant en background.
- Ton : premium, direct, confiant. Français québécois partout.

## Positionnement
Studio vidéo & publicité Meta au Québec. « On transforme les vues en clients. »
Contenu organique (Reels) → créatives pub Meta → leads. Cible : PME + B2B Québec.

## Sections (ordre)
Hero → Process → Résultats → Avis (Google 5/5) → Équipe → Booking → Footer.

## Règles
- Tu touches JAMAIS au design system sans me demander.
- Une section à la fois, tu montres avant de continuer.
- Sémantique HTML propre, pas de div soup. Commits atomiques.
- Pas de .DS_Store ni de .MOV dans git.
- Équipe : Nate, Georges, Jérémie (PAS Will).
