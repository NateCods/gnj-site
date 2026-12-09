/* ============================================================
   GNJ WEB — modèles de sites (source unique)
   Utilisé par index.html (vue #web) ET templates.html (/templates).
   Ajouter un modèle = ajouter un objet ici. Mode d'emploi : README.md → « Ajouter un template ».

   TEMPLATES : un objet par modèle. Seuls les modèles visible:true sont affichés.
     nom      → nom affiché
     niche    → secteur (chip)
     url      → URL de la démo live (ouverte dans un nouvel onglet)
     image    → { desktop, mobile, w, h, mw, mh } : vraies captures WebP de la démo (sinon mockup abstrait)
     features → puces affichées sous le nom
     visible  → false = prêt mais caché
     slug     → source template-{slug} + champ template du formulaire · color → couleur de la niche
     1 carte visible = carte vedette centrée; la grille se réadapte seule avec 2+ cartes.
   ============================================================ */
(function(){
  "use strict";

  var TEMPLATES = [
    { slug:"construction", nom:"Construction", niche:"Construction · Paysagement", color:"#FFB200",
      url:"https://templates.gnjmedia.ca/construction/",
      image:{ desktop:"assets/img/templates/construction-desktop.webp", w:1200, h:2250,
              mobile:"assets/img/templates/construction-mobile.webp", mw:780, mh:2600 },
      features:["Soumission en ligne","Avant / Après","Zones desservies"], visible:true },
    { slug:"cellulaires", nom:"Rachat & réparation de cellulaires", niche:"Cellulaires · Réparation", color:"#7CC4E8",
      url:"https://showcase-demo.odd-sunset-5aa0.workers.dev", domaine:"votrecommerce.ca",
      image:{ desktop:"assets/img/templates/cellulaires-desktop.webp?v=2", w:1200, h:2250,
              mobile:"assets/img/templates/cellulaires-mobile.webp?v=2", mw:780, mh:2600 },
      features:["Soumission avec photos","Estimation instantanée","Vendre ou réparer"], visible:true },
    { slug:"lavage-auto", nom:"Lavage d'auto", niche:"Esthétique auto", color:"#22D3EE",
      url:"https://templates.gnjmedia.ca/detailing-auto/",
      image:null,
      features:["Réservation en ligne","Forfaits","Avant / Après"], visible:false }
  ];

  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function bare(u){ return String(u).replace(/^https?:\/\//, "").replace(/\/$/, ""); }

  /* Lien vers le formulaire :
     - sur index.html (formulaire présent) : href="#rdv" + data-form → le modal s'ouvre sur place
     - ailleurs (opts.standalone) : /?form=…#rdv → l'accueil ouvre le formulaire au chargement */
  function formAttrs(standalone, p){
    if (standalone){
      var q = "form=" + encodeURIComponent(p.form) + "&source=" + encodeURIComponent(p.source) +
        (p.template ? "&template=" + encodeURIComponent(p.template) + "&template_nom=" + encodeURIComponent(p.nom) : "");
      return 'href="/?' + esc(q) + '#rdv"';
    }
    return 'href="#rdv" data-form="' + esc(p.form) + '" data-source="' + esc(p.source) + '"' +
      (p.template ? ' data-template="' + esc(p.template) + '" data-template-nom="' + esc(p.nom) + '"' : "");
  }

  function render(grid, opts){
    if (!grid) return;
    var standalone = !!(opts && opts.standalone);
    var ghostSource = (opts && opts.ghostSource) || "gnj-web";
    var shown = TEMPLATES.filter(function(t){ return t.visible; });
    grid.classList.toggle("tgrid--solo", shown.length === 1);
    grid.innerHTML = shown.map(function(t){
      var im = t.image;
      var preview = im
        ? '<picture class="tcard__shot">' +
            (im.mobile ? '<source media="(max-width:600px)" srcset="' + esc(im.mobile) + '" width="' + im.mw + '" height="' + im.mh + '">' : '') +
            '<img src="' + esc(im.desktop) + '" width="' + im.w + '" height="' + im.h + '" alt="Capture de la démo live du modèle ' + esc(t.nom) + '" loading="lazy" decoding="async">' +
          '</picture>'
        : '<span class="tprev" aria-hidden="true">' +
            '<span class="tprev__nav"><i></i><i></i><i></i><i></i></span>' +
            '<span class="tprev__hero"><span class="tprev__niche">' + esc(t.niche) + '</span><i></i><i></i><i></i></span>' +
            '<span class="tprev__cards"><i></i><i></i><i></i></span></span>';
      var demo = esc(t.url);
      return '<li><article class="tcard" style="--tc:' + esc(t.color) + '">' +
        '<a class="tcard__frame" href="' + demo + '" target="_blank" rel="noopener" aria-label="Voir la démo live du modèle ' + esc(t.nom) + ' (nouvel onglet)">' +
          '<span class="bframe__bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="bframe__url">' + esc(t.domaine || bare(t.url)) + '</span><span class="bframe__sp"></span></span>' +
          '<span class="bframe__screen">' + preview + '<span class="tcard__badge">Disponible</span></span>' +
        '</a>' +
        '<div class="tcard__body">' +
          '<div class="tcard__top"><h2 class="tcard__name">' + esc(t.nom) + '</h2><span class="tcard__chip">' + esc(t.niche) + '</span></div>' +
          '<ul class="tcard__feats">' + t.features.map(function(f){ return "<li>" + esc(f) + "</li>"; }).join("") + '</ul>' +
          '<div class="tcard__actions">' +
            '<a class="btn btn--solid tcard__cta" href="' + demo + '" target="_blank" rel="noopener" aria-label="Voir la démo live du modèle ' + esc(t.nom) + ' (nouvel onglet)">Voir la démo live →</a>' +
            '<a class="btn btn--outline tcard__cta" ' + formAttrs(standalone, {form:"template", source:"template-" + t.slug, template:t.slug, nom:t.nom}) + ' aria-label="Je veux le modèle ' + esc(t.nom) + '">Je le veux →</a>' +
          '</div>' +
        '</div></article></li>';
    }).join("") +
      /* Carte fantôme : toujours en dernier, aucun nom de modèle, aucune URL, aucun badge */
      '<li><article class="tcard tcard--ghost" aria-labelledby="tghost-title">' +
        '<div class="tghost">' +
          '<span class="tghost__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>' +
          '<div class="tghost__text"><h2 class="tcard__name" id="tghost-title">Plus de sites web à venir</h2>' +
          '<p class="tghost__sub">De nouvelles industries s\'ajoutent bientôt. La vôtre est pas là? On la cooke sur mesure.</p></div>' +
          '<div class="tcard__actions"><a class="btn btn--outline tcard__cta" ' + formAttrs(standalone, {form:"site-web", source:ghostSource}) + '>Parlez-nous de votre projet&nbsp;→</a></div>' +
        '</div></article></li>';
  }

  window.GNJ_TEMPLATES = { list: TEMPLATES, render: render };
})();
