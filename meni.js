/* Mobilni meni (hamburger). Bez skripte meni ostaje običan spisak linkova. */
(function () {
  function start() {
    var dugme = document.querySelector('.meni-dugme');
    var meni = document.querySelector('.nav-links');
    if (!dugme || !meni) return;

    function zatvori() {
      meni.classList.remove('otvoren');
      dugme.setAttribute('aria-expanded', 'false');
      dugme.setAttribute('aria-label', 'Otvori meni');
    }

    function otvori() {
      meni.classList.add('otvoren');
      dugme.setAttribute('aria-expanded', 'true');
      dugme.setAttribute('aria-label', 'Zatvori meni');
    }

    dugme.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (meni.classList.contains('otvoren')) zatvori();
      else otvori();
    });

    /* klik na link zatvara meni */
    meni.addEventListener('click', function (e) {
      if (e.target.closest('a')) zatvori();
    });

    /* klik van menija zatvara meni */
    document.addEventListener('click', function (e) {
      if (!meni.classList.contains('otvoren')) return;
      if (meni.contains(e.target) || dugme.contains(e.target)) return;
      zatvori();
    });

    /* Escape zatvara meni */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') zatvori();
    });

    /* prelaz na širi ekran vraca obican meni */
    var siri = window.matchMedia('(min-width: 1081px)');
    var naPromenu = function (e) { if (e.matches) zatvori(); };
    if (siri.addEventListener) siri.addEventListener('change', naPromenu);
    else if (siri.addListener) siri.addListener(naPromenu);

    zatvori();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
