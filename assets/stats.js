/* Mesure d'audience Matomo — hébergée sur reflektweb.com, sans cookie (exemption CNIL)
   Suit les pages vues, les actions de contact (diagnostic, offres, formulaire, téléphone, être rappelé, e-mail)
   et la profondeur de lecture de chaque page (25, 50, 75, 100 %). */
var _paq = window._paq = window._paq || [];
_paq.push(['disableCookies']);
_paq.push(['trackPageView']);
_paq.push(['enableHeartBeatTimer']); // mesure le vrai temps passé, même sur une seule page vue
_paq.push(['enableLinkTracking']);
(function() {
  var u = 'https://reflektweb.com/matomo/';
  _paq.push(['setTrackerUrl', u + 'matomo.php']);
  _paq.push(['setSiteId', '1']);
  var d = document, g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
  g.async = true; g.src = u + 'matomo.js'; s.parentNode.insertBefore(g, s);
})();

/* Clics sur les boutons de contact */
document.addEventListener('click', function(e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var page = (document.body && document.body.getAttribute('data-page')) || 'inconnu';
  var where = a.getAttribute('data-where') ? ' · ' + a.getAttribute('data-where') : '';
  if (href.indexOf('demande=rappel') !== -1) {
    _paq.push(['trackEvent', 'Contact', 'Clic être rappelé', page + where]);
  } else if (href.indexOf('offre=diagnostic') !== -1) {
    var m = href.match(/depuis=([a-z-]+)/);
    _paq.push(['trackEvent', 'Contact', 'Clic diagnostic gratuit', m ? m[1] : 'inconnu']);
  } else if (/offre=([a-z]+)/.test(href)) {
    var off = href.match(/offre=([a-z]+)/)[1], dep = href.match(/depuis=([a-z-]+)/);
    _paq.push(['trackEvent', 'Offres', 'Clic offre ' + off, dep ? dep[1] : page]);
  } else if (href.indexOf('tel:') === 0) {
    _paq.push(['trackEvent', 'Contact', 'Clic téléphone', page + where]);
  } else if (href.indexOf('mailto:') === 0) {
    _paq.push(['trackEvent', 'Contact', 'Clic e-mail']);
  }
}, true);

/* Profondeur de lecture : jusqu'où le visiteur descend dans la page (une fois par palier) */
(function() {
  var paliers = [25, 50, 75, 100], vus = {}, attente = null;
  function mesurer() {
    attente = null;
    var doc = document.documentElement, haut = doc.scrollHeight, vue = window.innerHeight;
    if (haut <= vue * 1.3) return; // page trop courte : rien à mesurer
    var pct = Math.min(100, Math.round((window.scrollY + vue) / haut * 100));
    paliers.forEach(function(p) {
      // 100 % = bas de page atteint (à 3 % près, pour le pied de page et la barre mobile)
      if (!vus[p] && (pct >= p || (p === 100 && pct >= 97))) {
        vus[p] = true;
        _paq.push(['trackEvent', 'Lecture', location.pathname, p + ' %']);
      }
    });
  }
  window.addEventListener('scroll', function() { if (!attente) attente = setTimeout(mesurer, 400); }, {passive: true});
})();
