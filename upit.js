/* Forma za online upit.
   Sajt je statican, pa nema servera koji prima podatke. Skripta proveri unos
   i otvori mejl program sa vec popunjenom porukom.

   Ako zelis da upiti stizu direktno u inbox, bez otvaranja mejl programa:
   1. Otvori nalog na formspree.io (ili slicnom servisu) i uzmi adresu forme.
   2. U upis.html dodaj action="https://formspree.io/f/TVOJ-KOD" i method="post".
   3. U ovoj skripti obrisi red koji sprecava slanje (e.preventDefault na kraju). */
(function () {
  var PRIMALAC = 'autoskoladule@gmail.com';

  var forma = document.getElementById('forma-upit');
  if (!forma) return;

  var poruka = document.getElementById('poruka-forme');
  var tekstPoruke = document.getElementById('tekst-poruke');
  var greskaSaglasnost = document.getElementById('greska-saglasnost');

  function polje(id) { return document.getElementById(id); }
  function roditelj(el) { return el.closest('.polje'); }

  function ocisti() {
    forma.querySelectorAll('.ima-gresku').forEach(function (el) {
      el.classList.remove('ima-gresku');
    });
    greskaSaglasnost.style.display = 'none';
  }

  function obelezi(el) {
    var p = roditelj(el);
    if (p) p.classList.add('ima-gresku');
  }

  forma.addEventListener('submit', function (e) {
    e.preventDefault();
    ocisti();

    var ime = polje('ime');
    var telefon = polje('telefon');
    var email = polje('email');
    var saglasnost = polje('saglasnost');
    var kategorija = forma.querySelector('input[name="kategorija"]:checked');

    var prvaGreska = null;

    if (!ime.value.trim()) { obelezi(ime); prvaGreska = prvaGreska || ime; }

    var cifre = telefon.value.replace(/\D/g, '');
    if (cifre.length < 8) { obelezi(telefon); prvaGreska = prvaGreska || telefon; }

    if (email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value.trim())) {
      obelezi(email);
      prvaGreska = prvaGreska || email;
    }

    if (!kategorija) {
      var grupa = forma.querySelector('.izbor-grupa').closest('.polje');
      if (grupa) grupa.classList.add('ima-gresku');
      prvaGreska = prvaGreska || forma.querySelector('input[name="kategorija"]');
    }

    if (!saglasnost.checked) {
      greskaSaglasnost.style.display = 'block';
      prvaGreska = prvaGreska || saglasnost;
    }

    if (prvaGreska) {
      prvaGreska.focus();
      poruka.classList.remove('vidi');
      return;
    }

    var podaci = [
      ['Ime i prezime', ime.value.trim()],
      ['Telefon', telefon.value.trim()],
      ['Email', email.value.trim() || '-'],
      ['Godina rodjenja', polje('godiste').value.trim() || '-'],
      ['Kategorija', kategorija.value],
      ['Lokacija', polje('lokacija').value],
      ['Vec ima dozvolu za', polje('dozvola').value],
      ['Termini', polje('termini').value],
      ['Predavanja', polje('predavanja').value],
      ['Pitanje', polje('poruka').value.trim() || '-']
    ];

    var telo = podaci.map(function (red) {
      return red[0] + ': ' + red[1];
    }).join('\n');

    var naslov = 'Upit za upis - ' + kategorija.value + ' - ' + ime.value.trim();
    var link = 'mailto:' + PRIMALAC +
               '?subject=' + encodeURIComponent(naslov) +
               '&body=' + encodeURIComponent(telo);

    tekstPoruke.textContent =
      'Otvorili smo tvoj mejl program sa popunjenom porukom. Pošalji je i javljamo ti se ' +
      'isti radni dan. Ako se ništa nije otvorilo, pozovi 060 6 037 037.';
    poruka.classList.add('vidi');
    poruka.scrollIntoView({ behavior: 'smooth', block: 'center' });

    window.location.href = link;
  });

  /* uklanjanje oznake greske cim korisnik pocne da ispravlja */
  forma.addEventListener('input', function (e) {
    var p = e.target.closest('.polje');
    if (p) p.classList.remove('ima-gresku');
    if (e.target.id === 'saglasnost') greskaSaglasnost.style.display = 'none';
  });
})();
