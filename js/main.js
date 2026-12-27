/* ============================================================
   KIKWETE HEALTH CARE - Shared scripts
   1. Mobile navigation toggle
   2. "Reveal on scroll" animation
   3. Product catalogue with search (products page)
   4. Health education library with search (education page)
   5. Article list with category filter and search (articles page)
   6. Single article viewer (article page)
   7. Contact form -> WhatsApp message (contact page)
   All dynamic text is chosen from the Kiswahili/English data in
   js/data.js according to the language saved by js/lang.js.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- helpers ---------- */
  function lang() { return khcGetLang(); }
  function t(pair) { return pair ? pair[lang()] : ""; }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function waLink(message) {
    return "https://wa.me/" + KHC.wa + "?text=" + encodeURIComponent(message);
  }

  function productInquiry(product) {
    var msg = lang() === "sw"
      ? "Habari Kikwete Health Care! Nataka kujifunza zaidi kuhusu bidhaa ya OQATA: " + product.name + ". Tafadhali nitumie taarifa kamili."
      : "Hello Kikwete Health Care! I would like to learn more about the OQATA product: " + product.name + ". Please send me full details.";
    return waLink(msg);
  }

  function catName(id) {
    for (var i = 0; i < KHC.eduCats.length; i++) {
      if (KHC.eduCats[i].id === id) return t(KHC.eduCats[i].name);
    }
    return "";
  }

  function findArticle(id) {
    for (var i = 0; i < KHC.articles.length; i++) {
      if (KHC.articles[i].id === id) return KHC.articles[i];
    }
    return null;
  }

  /* ---------- 1. Mobile navigation toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () { links.classList.toggle("open"); });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  /* ---------- 2. Reveal on scroll ---------- */
  function bindReveal() {
    var els = document.querySelectorAll(".reveal:not(.visible)");
    if ("IntersectionObserver" in window && els.length) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      els.forEach(function (el) { obs.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add("visible"); });
    }
  }

  /* ============================================================
     3. PRODUCTS PAGE
     ============================================================ */
  var productQuery = "";

  function renderProducts() {
    var box = document.getElementById("product-grid");
    if (!box) return;
    var q = productQuery.trim().toLowerCase();
    var list = KHC.products.filter(function (p) {
      if (!q) return true;
      var hay = (p.name + " " + p.desc.sw + " " + p.desc.en).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!list.length) {
      box.innerHTML = '<p class="empty-note">' +
        (lang() === "sw" ? "Hakuna bidhaa inayolingana na utafutaji wako." : "No products match your search.") +
        "</p>";
      return;
    }

    var html = "";
    list.forEach(function (p) {
      /* Build the thumbnail area.
         - If the product has an img path, show it as a photo.
         - If it also has img2, show that as a smaller secondary image below.
         - Fall back to the emoji icon for any product without a photo. */
      var thumbContent;
      if (p.img) {
        var imgAlt = esc(p.name);
        thumbContent = '<img src="' + esc(p.img) + '" alt="' + imgAlt + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">';
        if (p.img2) {
          thumbContent +=
            '<img src="' + esc(p.img2) + '" alt="' + imgAlt + ' (variant)" loading="lazy" ' +
            'style="width:56%;margin:8px auto 0;border-radius:8px;display:block;box-shadow:0 2px 8px rgba(0,0,0,0.12);">';
        }
      } else {
        thumbContent = p.icon;
      }

      html += '<article class="product reveal">' +
        '<div class="thumb' + (p.img ? ' thumb-photo' : '') + '"><span class="brandtag">OQATA</span>' + thumbContent + "</div>" +
        '<div class="body">' +
        "<h3>" + esc(p.name) + "</h3>" +
        "<p>" + esc(t(p.desc)) + "</p>" +
        '<div class="actions">' +
        '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLinkSafe(productInquiry(p)) + '">' +
        (lang() === "sw" ? "Ulizia kwa WhatsApp" : "Ask on WhatsApp") + "</a>" +
        '<a class="btn btn-outline-dark btn-sm" href="contact.html">' +
        (lang() === "sw" ? "Wasiliana Nasi" : "Contact Us") + "</a>" +
        "</div>" +
        "<details><summary>" + (lang() === "sw" ? "Taarifa zinazopatikana" : "Available information") + "</summary>" +
        "<ul>" + KHC.productBullets.map(function (b) { return "<li>" + esc(t(b)) + "</li>"; }).join("") + "</ul>" +
        "<p>" + esc(t(p.more)) + "</p>" +
        "</details>" +
        "</div></article>";
    });
    box.innerHTML = html;
    bindReveal();
  }

  function waLinkSafe(url) { return url; } // messages are built from our own data

  /* ============================================================
     4. HEALTH EDUCATION PAGE
     ============================================================ */
  var eduQuery = "";

  function renderEducation() {
    var box = document.getElementById("edu-library");
    if (!box) return;
    var q = eduQuery.trim().toLowerCase();
    var langIsSw = lang() === "sw";
    var html = "";

    KHC.eduCats.forEach(function (cat) {
      var matchConds = q
        ? cat.conds.filter(function (c) {
            var hay = (c.sw + " " + c.en + " " + cat.name.sw + " " + cat.name.en).toLowerCase();
            return hay.indexOf(q) !== -1;
          })
        : cat.conds;

      var catHay = (cat.name.sw + " " + cat.name.en + " " + cat.blurb.sw + " " + cat.blurb.en).toLowerCase();
      if (q && !matchConds.length && catHay.indexOf(q) === -1) return;

      html += '<section class="edu-cat reveal"><div class="edu-cat-head">' +
        '<span class="icon">' + cat.icon + "</span>" +
        "<div><h3>" + esc(t(cat.name)) + "</h3></div></div>" +
        '<p class="cat-blurb">' + esc(t(cat.blurb)) + "</p>" +
        '<div class="cond-list">';

      matchConds.forEach(function (c) {
        if (c.art && findArticle(c.art)) {
          html += '<a class="cond link" href="article.html?id=' + c.art + '">' + esc(t(c)) +
            '<span class="art">' + (langIsSw ? "Makala" : "Article") + "</span></a>";
        } else {
          html += '<span class="cond">' + esc(t(c)) + "</span>";
        }
      });

      html += "</div></section>";
    });

    if (!html) {
      html = '<p class="empty-note">' +
        (langIsSw ? "Hakuna mada inayolingana na utafutaji wako." : "No topics match your search.") + "</p>";
    }

    html += '<p class="product-note">' + esc(t(KHC.disclaimer)) + "</p>";
    box.innerHTML = html;
    bindReveal();
  }

  /* ============================================================
     5. ARTICLES PAGE
     ============================================================ */
  var artCat = "all";
  var artQuery = "";

  function renderArticleChips() {
    var chipBox = document.getElementById("article-chips");
    if (!chipBox) return;
    var langIsSw = lang() === "sw";
    var cats = [];
    KHC.articles.forEach(function (a) {
      if (cats.indexOf(a.cat) === -1) cats.push(a.cat);
    });
    var html = '<button type="button" class="chip-btn' + (artCat === "all" ? " active" : "") + '" data-cat="all">' +
      (langIsSw ? "Zote" : "All") + "</button>";
    cats.forEach(function (c) {
      html += '<button type="button" class="chip-btn' + (artCat === c ? " active" : "") + '" data-cat="' + c + '">' + esc(catName(c)) + "</button>";
    });
    chipBox.innerHTML = html;
    chipBox.querySelectorAll(".chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        artCat = this.getAttribute("data-cat");
        renderArticleChips();
        renderArticles();
      });
    });
  }

  function renderArticles() {
    var box = document.getElementById("article-grid");
    if (!box) return;
    var q = artQuery.trim().toLowerCase();
    var langIsSw = lang() === "sw";

    var list = KHC.articles.filter(function (a) {
      if (artCat !== "all" && a.cat !== artCat) return false;
      if (!q) return true;
      var hay = (a.title.sw + " " + a.title.en + " " + a.summary.sw + " " + a.summary.en).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!list.length) {
      box.innerHTML = '<p class="empty-note">' +
        (langIsSw ? "Hakuna makala inayolingana na utafutaji wako." : "No articles match your search.") + "</p>";
      return;
    }

    var html = "";
    list.forEach(function (a) {
      html += '<article class="article-card reveal">' +
        '<div class="strip"></div><div class="body">' +
        '<span class="tag">' + esc(catName(a.cat)) + "</span>" +
        "<h3>" + esc(t(a.title)) + "</h3>" +
        "<p>" + esc(t(a.summary)) + "</p>" +
        '<a class="more" href="article.html?id=' + a.id + '">' +
        (langIsSw ? "Soma makala kamili &rarr;" : "Read full article &rarr;") + "</a>" +
        "</div></article>";
    });
    box.innerHTML = html;
    bindReveal();
  }

  /* ============================================================
     6. ARTICLE PAGE
     ============================================================ */
  function renderArticlePage() {
    var box = document.getElementById("article-content");
    if (!box) return;
    var langIsSw = lang() === "sw";
    var id = "";
    try {
      var params = new URLSearchParams(window.location.search);
      id = params.get("id") || "";
    } catch (e) {
      id = (window.location.search.match(/id=([^&]+)/) || [])[1] || "";
    }
    var a = findArticle(id);

    if (!a) {
      box.innerHTML = '<p class="empty-note">' +
        (langIsSw ? "Makala haipatikani." : "Article not found.") +
        ' <a href="articles.html">' + (langIsSw ? "Rudi kwenye makala" : "Back to articles") + "</a></p>";
      return;
    }

    document.title = (langIsSw ? a.title.sw : a.title.en) + " | Kikwete Health Care";

    var html = '<div class="article-body">' +
      '<p class="meta"><span class="tag">' + esc(catName(a.cat)) + "</span></p>" +
      "<h1>" + esc(t(a.title)) + "</h1>" +
      '<p class="summary">' + esc(t(a.summary)) + "</p>";

    KHC.artHeadings.forEach(function (h, i) {
      html += "<section><h2><span class=\"num\">" + (i + 1) + "</span>" + esc(t(h)) + "</h2>" +
        "<p>" + esc(t(a.paras[i])) + "</p></section>";
    });

    html += '<div class="disclaimer">' + esc(t(KHC.disclaimer)) + "</div>";

    html += '<div class="article-nav">' +
      '<a class="btn btn-outline-dark btn-sm" href="articles.html">' +
      (langIsSw ? "&larr; Makala zote" : "&larr; All articles") + "</a>" +
      '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' +
      waLink(langIsSw
        ? "Habari Kikwete Health Care! Nina swali kuhusu makala ya: " + a.title.sw
        : "Hello Kikwete Health Care! I have a question about the article: " + a.title.en) + '">' +
      (langIsSw ? "Uliza kwa WhatsApp" : "Ask on WhatsApp") + "</a></div>";

    var related = KHC.articles.filter(function (r) { return r.cat === a.cat && r.id !== a.id; }).slice(0, 3);
    if (related.length) {
      html += '<div class="related"><h2>' + (langIsSw ? "Makala zinazohusiana" : "Related articles") + "</h2>" +
        '<div class=\"grid cols-3\">';
      related.forEach(function (r) {
        html += '<a class="article-card reveal" href="article.html?id=' + r.id + '">' +
          '<div class="strip"></div><div class="body">' +
          "<h3>" + esc(t(r.title)) + "</h3>" +
          "<p>" + esc(t(r.summary)) + "</p></div></a>";
      });
      html += "</div></div>";
    }

    html += "</div>";
    box.innerHTML = html;
    bindReveal();
  }

  /* ---------- featured blocks (homepage) ---------- */
  function renderFeatured() {
    var box = document.getElementById("featured-products");
    if (box) {
      var picks = ["super-omega-3", "joint-flex", "immuni-kids"].map(findProduct).filter(Boolean);
      var langIsSw = lang() === "sw";
      var html = "";
      picks.forEach(function (p) {
        var thumbHtml = p.img
          ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">'
          : p.icon;
        html += '<article class="product reveal">' +
          '<div class="thumb' + (p.img ? ' thumb-photo' : '') + '"><span class="brandtag">OQATA</span>' + thumbHtml + "</div>" +
          '<div class="body"><h3>' + esc(p.name) + "</h3><p>" + esc(t(p.desc)) + "</p>" +
          '<div class="actions"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' +
          productInquiry(p) + '">' + (langIsSw ? "Ulizia" : "Ask") + "</a></div></div></article>";
      });
      box.innerHTML = html;
    }

    var eduBox = document.getElementById("featured-articles");
    if (eduBox) {
      var langIsSw2 = lang() === "sw";
      var h2 = "";
      ["hypertension", "diabetes", "malaria", "nutrition", "uti", "depression"].forEach(function (id) {
        var a = findArticle(id);
        if (!a) return;
        h2 += '<a class="article-card reveal" href="article.html?id=' + a.id + '">' +
          '<div class="strip"></div><div class="body">' +
          '<span class="tag">' + esc(catName(a.cat)) + "</span>" +
          "<h3>" + esc(t(a.title)) + "</h3>" +
          "<p>" + esc(t(a.summary)) + "</p></div></a>";
      });
      eduBox.innerHTML = h2;
    }

    function findProduct(id) {
      for (var i = 0; i < KHC.products.length; i++) {
        if (KHC.products[i].id === id) return KHC.products[i];
      }
      return null;
    }
  }

  /* ============================================================
     7. CONTACT FORM -> WhatsApp
     ============================================================ */
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = (form.querySelector("#name") || {}).value || "";
      var email = (form.querySelector("#email") || {}).value || "";
      var subject = (form.querySelector("#subject") || {}).value || "";
      var message = (form.querySelector("#message") || {}).value || "";
      var msg =
        "Habari Kikwete Health Care!\n\n" +
        "Jina / Name: " + name + "\n" +
        "Barua pepe / Email: " + email + "\n" +
        "Mada / Subject: " + subject + "\n\n" +
        message;
      window.open(waLink(msg), "_blank");
    });
  }

  /* ---------- search inputs (re-render on typing) ---------- */
  var productSearch = document.getElementById("product-search");
  if (productSearch) {
    productSearch.addEventListener("input", function () {
      productQuery = this.value;
      renderProducts();
    });
  }
  var eduSearch = document.getElementById("edu-search");
  if (eduSearch) {
    eduSearch.addEventListener("input", function () {
      eduQuery = this.value;
      renderEducation();
    });
  }
  var artSearch = document.getElementById("article-search");
  if (artSearch) {
    artSearch.addEventListener("input", function () {
      artQuery = this.value;
      renderArticles();
    });
  }

  /* ---------- initial render + re-render on language change ---------- */
  renderFeatured();
  renderProducts();
  renderEducation();
  renderArticleChips();
  renderArticles();
  renderArticlePage();
  bindReveal();

  document.addEventListener("langchange", function () {
    renderFeatured();
    renderProducts();
    renderEducation();
    renderArticleChips();
    renderArticles();
    renderArticlePage();
  });

  /* ---------- current year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
