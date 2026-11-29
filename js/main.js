// Blag 3D nagib kartica "How it works" prema položaju miša.
// Radi samo na uređajima sa mišem, na širim ekranima i kad korisnik NIJE
// uključio "smanji pokrete" (prefers-reduced-motion). Sajt radi i bez ovog fajla.
(function () {
  var ok = window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 761px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!ok) return;

  var MAX = 8; // najveći nagib u stepenima
  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", (x * MAX).toFixed(2) + "deg");
      card.style.setProperty("--rx", (-y * MAX).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", function () {
      card.style.removeProperty("--ry");
      card.style.removeProperty("--rx");
    });
  });
})();
