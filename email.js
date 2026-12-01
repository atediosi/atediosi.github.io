// L'indirizzo email si compone qui, quando una persona apre la pagina:
// nel codice HTML ci sono solo i pezzi, così i programmi che raccolgono email per lo spam non lo trovano.
document.querySelectorAll('a.email').forEach(function (a) {
  var indirizzo = a.dataset.u + '@' + a.dataset.d;
  a.textContent = indirizzo;
  a.href = 'mailto:' + indirizzo;
});
