/* ============================================================
   KIKWETE HEALTH CARE - Language engine (Kiswahili / English)
   Kiswahili is the default. The choice is saved in the browser
   (localStorage) so it is remembered when moving between pages.

   How it works:
   - Static text elements carry two attributes:
       data-sw="Kiswahili text"  data-en="English text"
     The script writes the text of the active language into them.
   - Input placeholders carry data-sw-ph / data-en-ph.
   - Dynamic content (products, education library, articles) is
     re-rendered by main.js whenever the "langchange" event fires.
   ============================================================ */

var KHC_LANG_KEY = "khc-lang";

function khcGetLang() {
  try {
    var saved = localStorage.getItem(KHC_LANG_KEY);
    if (saved === "sw" || saved === "en") return saved;
  } catch (e) { /* storage unavailable - fall back to Kiswahili */ }
  return "sw";
}

function khcSetLang(lang) {
  if (lang !== "sw" && lang !== "en") lang = "sw";
  try { localStorage.setItem(KHC_LANG_KEY, lang); } catch (e) {}
  khcApplyLang(lang);
  // Let dynamic sections re-render in the new language.
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
}

function khcApplyLang(lang) {
  document.documentElement.setAttribute("lang", lang);

  // Text of every labelled element
  var els = document.querySelectorAll("[data-sw]");
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    var text = lang === "sw" ? el.getAttribute("data-sw") : el.getAttribute("data-en");
    if (text !== null && text !== undefined) el.textContent = text;
  }

  // Placeholders of search / form inputs
  var inputs = document.querySelectorAll("[data-sw-ph]");
  for (var j = 0; j < inputs.length; j++) {
    var ph = lang === "sw"
      ? inputs[j].getAttribute("data-sw-ph")
      : inputs[j].getAttribute("data-en-ph");
    inputs[j].setAttribute("placeholder", ph || "");
  }

  // Highlight the active button in the switcher (both are in the top bar)
  var btns = document.querySelectorAll(".lang-btn");
  for (var k = 0; k < btns.length; k++) {
    btns[k].classList.toggle("active", btns[k].getAttribute("data-lang") === lang);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  khcApplyLang(khcGetLang());

  var btns = document.querySelectorAll(".lang-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      khcSetLang(this.getAttribute("data-lang"));
    });
  }
});
