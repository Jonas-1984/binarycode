/* DashDesk-Seite: Uhr, Einblenden, Sprache, Zustimmung vor dem Download */
(function () {
  "use strict";
  var en = false;
  try { en = localStorage.getItem("bc_lang") === "en"; } catch (e) {}

  /* Sprache: gleiche data-en-Konvention und gleicher Speicher-Schlüssel wie die Hauptseite */
  var nodes = document.querySelectorAll("[data-en]");
  var langBtn = document.getElementById("lang");
  function apply() {
    document.documentElement.lang = en ? "en" : "de";
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.deHtml === undefined) el.deHtml = el.innerHTML;
      el.innerHTML = en ? el.getAttribute("data-en") : el.deHtml;
    });
    langBtn.setAttribute("aria-checked", en ? "true" : "false");
    langBtn.setAttribute("aria-label", en ? "Switch language" : "Sprache umschalten");
    langBtn.querySelector(".langtog__knob").textContent = en ? "EN" : "DE";
  }
  langBtn.addEventListener("click", function () {
    en = !en;
    try { localStorage.setItem("bc_lang", en ? "en" : "de"); } catch (e) {}
    apply();
  });
  apply();

  var clock = document.getElementById("clock");
  function tick() { clock.textContent = new Date().toLocaleTimeString("de-DE"); }
  tick();
  setInterval(tick, 1000);

  /* Download erst nach Bestätigung */
  var box = document.getElementById("agree");
  var link = document.getElementById("dl");
  var url = link.getAttribute("data-href");
  function gate() {
    if (box.checked) { link.setAttribute("href", url); link.removeAttribute("aria-disabled"); }
    else { link.removeAttribute("href"); link.setAttribute("aria-disabled", "true"); }
  }
  box.addEventListener("change", gate);
  gate();

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
      });
    }, { threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }
})();
