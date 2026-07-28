/* Prebacivanje tamne i svetle teme.
   Tamna je podrazumevana. Izbor se pamti u pregledaču. */
(function () {
  var koren = document.documentElement;

  function postavi(tema) {
    if (tema === 'svetla') {
      koren.setAttribute('data-tema', 'svetla');
    } else {
      koren.removeAttribute('data-tema');
    }
    try {
      localStorage.setItem('tema', tema);
    } catch (e) {}
    document.querySelectorAll('.tema-dugme').forEach(function (dugme) {
      dugme.setAttribute('aria-pressed', tema === 'svetla' ? 'true' : 'false');
      dugme.setAttribute(
        'aria-label',
        tema === 'svetla' ? 'Uključi tamnu temu' : 'Uključi svetlu temu'
      );
    });
  }

  document.querySelectorAll('.tema-dugme').forEach(function (dugme) {
    dugme.addEventListener('click', function () {
      postavi(koren.getAttribute('data-tema') === 'svetla' ? 'tamna' : 'svetla');
    });
  });

  postavi(koren.getAttribute('data-tema') === 'svetla' ? 'svetla' : 'tamna');
})();
