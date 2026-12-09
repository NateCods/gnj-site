# Audit SEO — gnjmedia.ca (état avant le chantier, 2026-12-08)

Base auditée : `index.html` au commit `bcd76b9`. Une seule page, ~660 mots visibles.

## Ce qui était correct
- `lang="fr-CA"`, viewport mobile, HTML sémantique (`header`/`main`/`section`/`footer`), un H1 clair dans la vue Média.
- Meta description présente (159 car.), Open Graph de base (title, description, image, url, type) + Twitter card.
- Images de contenu avec `alt` descriptif (réalisations, captures de templates) ; images décoratives en `alt=""` + `aria-hidden` (ghosts, props, logos du marquee).
- `width`/`height` sur les images (pas de CLS), `loading="lazy"` sous la ligne de flottaison, vidéos des sections basses en `preload="none"`.
- Mobile : mise en page testée 390 px, aucun débordement horizontal.

## Ce qui manquait (bloquant pour le SEO local)
| Élément | État | Impact |
|---|---|---|
| `title` | 63 car. (tronqué dans Google), aucun mot-clé « agence web » / ville en tête | Moyen |
| `link rel=canonical` | absent | Moyen |
| `robots.txt` | absent (404) | Faible |
| `sitemap.xml` | absent | Moyen |
| JSON-LD (Organization / LocalBusiness) | absent — Google ne relie pas la marque à Québec, aux services, aux réseaux sociaux ni aux avis 5/5 | **Élevé** |
| `og:locale`, `og:site_name`, `og:image:alt` | absents | Faible |
| Pages par service | aucune — tout tient dans une page : impossible de se classer sur « création de site web Québec », « publicité Facebook Québec », « production vidéo Québec » | **Très élevé** |
| Vitrine templates | vue JS sous l'ancre `#web` : pas d'URL indexable, 2e H1 caché dans le DOM | Élevé |
| Liens internes / footer | footer sans liens vers les services | Moyen |
| Volume de texte | ~660 mots pour 4 services → contenu trop mince par intention de recherche | Élevé |

## Vitesse (à surveiller, hors périmètre de ce chantier)
- Les 3 vidéos du hero sont en `preload="auto"` : **~30 Mo** (jardin.mp4 seul = 16,9 Mo). Ça pèse sur le LCP et la data mobile.
  Recommandation : ré-encoder à ~2-3 Mo chacune (720p, CRF 28, sans audio) + `poster`. À valider avec Nate (touche au hero).
- Témoignages : `storemobile.mp4` 18 Mo / `rockfish.mp4` 8,8 Mo — OK car `preload="none"`, mais un ré-encodage aiderait au clic.
- Polices : 2 feuilles externes (Fontshare + Google Fonts) avec `preconnect` — correct.

## Ce que le chantier ajoute
1. Accueil : title ≤ 60 car. avec « Agence web Québec », canonical, OG complet, JSON-LD `Organization` + `ProfessionalService` (LocalBusiness) avec services, zone, contact, réseaux sociaux, note Google 5/5 (22 avis).
2. `robots.txt` + `sitemap.xml` (5 URL).
3. 4 pages de destination (600-900 mots, H1 mot-clé, schema `Service` + `BreadcrumbList`, liens croisés, CTA vers le formulaire) :
   `/sites-web-quebec`, `/publicite-meta-quebec`, `/video-contenu-quebec`, `/templates`.
4. Footer de l'accueil : liens vers les 4 pages.

## Après la mise en ligne (à faire par vous)
- Google Search Console : ajouter la propriété, soumettre `https://gnjmedia.ca/sitemap.xml`, demander l'indexation des 4 pages.
- Fiche Google Business Profile : ajouter le lien du site et les 3 services (mêmes noms que les pages).
- Note : Google n'affiche pas d'étoiles pour des avis « auto-déclarés » sur Organization/LocalBusiness — le balisage reste utile pour le Knowledge Graph, mais les étoiles dans les résultats viennent de la fiche Google Business.
