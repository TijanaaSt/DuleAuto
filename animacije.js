/* Animacije pri skrolovanju i brojači.
   Klase se dodaju iz skripte, pa bez JavaScripta sadržaj ostaje vidljiv. */
(function () {
  var smanjiPokret = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (smanjiPokret || !('IntersectionObserver' in window)) return;

  /* ---------- 1. Pojavljivanje pri skrolovanju ---------- */
  var izbor = [
    '.section-head',
    '.split > *',
    '.grid-3 > *',
    '.grid-2 > *',
    '.card',
    '.recenzija',
    '.galerija .photo',
    '.cat',
    '.cat-list li',
    '.team > div',
    '.cta-box',
    '.ps',
    '.table-scroll',
    '.legend > div',
    '.ocena',
    '.footer-grid > div'
  ].join(',');

  var elementi = Array.prototype.slice.call(document.querySelectorAll(izbor));

  /* preskoči ugnježdene elemente da se ne pojavljuju dva puta */
  elementi = elementi.filter(function (el) {
    return !elementi.some(function (drugi) {
      return drugi !== el && drugi.contains(el);
    });
  });

  elementi.forEach(function (el) {
    el.classList.add('otkrij');
  });

  var posmatrac = new IntersectionObserver(function (unosi) {
    unosi.forEach(function (unos) {
      if (!unos.isIntersecting) return;
      var el = unos.target;
      var roditelj = el.parentElement;
      var braca = roditelj ? Array.prototype.filter.call(roditelj.children, function (d) {
        return d.classList.contains('otkrij');
      }) : [el];
      var redni = braca.indexOf(el);
      el.style.transitionDelay = Math.min(redni, 5) * 80 + 'ms';
      el.classList.add('vidljivo');
      posmatrac.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elementi.forEach(function (el) {
    posmatrac.observe(el);
  });

  /* ---------- 2. Brojači ---------- */
  var brojaci = document.querySelectorAll('.float-note .n, .hero-bar .broj, .kolaz-plocica .n, .ocena .broj');

  var posmatracBrojeva = new IntersectionObserver(function (unosi) {
    unosi.forEach(function (unos) {
      if (!unos.isIntersecting) return;
      var el = unos.target;
      posmatracBrojeva.unobserve(el);

      var tekst = el.textContent.trim();
      var poklapanje = tekst.match(/^([\d.,]+)(.*)$/);
      if (!poklapanje) return;

      var sirov = poklapanje[1];
      var ostatak = poklapanje[2] || '';
      var decimale = sirov.indexOf('.') > -1 && sirov.length - sirov.indexOf('.') === 2 ? 1 : 0;
      var hiljade = sirov.indexOf('.') > -1 && decimale === 0;
      var cilj = parseFloat(sirov.replace(decimale ? /,/g : /\./g, ''));
      if (isNaN(cilj)) return;

      var trajanje = 900;
      var pocetak = null;

      function ispisi(vrednost) {
        var v = decimale ? vrednost.toFixed(1) : Math.round(vrednost).toString();
        if (hiljade) v = Math.round(vrednost).toLocaleString('sr-RS').replace(/ /g, '.');
        el.textContent = v + ostatak;
      }

      function korak(vreme) {
        if (!pocetak) pocetak = vreme;
        var p = Math.min((vreme - pocetak) / trajanje, 1);
        var lak = 1 - Math.pow(1 - p, 3);
        ispisi(cilj * lak);
        if (p < 1) requestAnimationFrame(korak);
        else ispisi(cilj);
      }

      requestAnimationFrame(korak);
    });
  }, { threshold: 0.6 });

  brojaci.forEach(function (el) {
    posmatracBrojeva.observe(el);
  });
})();
