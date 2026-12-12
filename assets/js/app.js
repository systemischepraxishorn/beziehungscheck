/*
 * BEDIENOBERFLÄCHE – Systemischer Beziehungscheck
 * Antworten liegen nur im Arbeitsspeicher dieser Seite (Variable "state").
 * Kein localStorage, keine Cookies, keine Netzwerkanfragen, keine URL-Parameter.
 */
(function () {
  "use strict";

  var C = window.BC_CONTENT, A = C.approved, UI = C.ui, L = window.BC_LOGIC; // Texte der Auswertung: BC_FEEDBACK, Zusammenstellung: BC_COMPOSE
  var TOTAL = 14;
  var app = document.getElementById("app");
  var live = document.getElementById("live");
  var restartTop = document.getElementById("restart-top");
  var state;

  function freshState() {
    return { screen: "start", qIndex: 0, context: null, answers: {}, body: [], returnTo: null };
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function img(name, cls) {
    return '<img class="' + cls + '" src="assets/img/' + name + '.svg" alt="" aria-hidden="true">';
  }

  /* ---------- Screens ---------- */

  function viewStart() {
    return '<section class="screen">' +
      img("Illustration_zweiPersonen_salbei", "hero-img") +
      '<h1 tabindex="-1">' + esc(A.start.title) + "</h1>" +
      '<p class="lead">' + esc(A.start.subtitle) + "</p>" +
      "<p>" + esc(A.start.intro) + "</p>" +
      '<p class="meta">' + esc(A.start.meta) + "</p>" +
      '<button type="button" class="btn btn--block" data-act="begin">' + esc(A.start.button) + "</button>" +
      '<p class="note">' + esc(A.transparency) + "</p>" + scienceHtml(false) +
      "</section>";
  }

  function viewContext() {
    var opts = A.context.options.map(function (o, i) {
      return '<label class="opt"><input type="radio" name="ctx" value="' + i + '"' +
        (state.context === i ? " checked" : "") + "><span>" + esc(o) + "</span></label>";
    }).join("");
    return '<section class="screen">' +
      '<p class="progress-label">' + esc(UI.contextStepLabel) + "</p>" +
      '<form data-form="context" novalidate><fieldset>' +
      '<legend><h2 class="statement" tabindex="-1">' + esc(A.context.question) + "</h2></legend>" +
      '<div class="options">' + opts + "</div></fieldset>" +
      '<p class="hint">' + esc(A.context.hint) + "</p>" +
      '<p class="error" role="alert" id="err"></p>' +
      navHtml(UI.next) + "</form></section>";
  }

  function navHtml(nextLabel) {
    return '<div class="nav"><button type="button" class="btn btn--ghost" data-act="back">' + esc(UI.back) + "</button>" +
      '<button type="submit" class="btn">' + esc(nextLabel) + "</button></div>";
  }

  function progressHtml(n) {
    var pct = Math.round((n / TOTAL) * 100);
    return '<div class="progress"><p class="progress-label" id="prog">' + esc(UI.progress(n, TOTAL)) + "</p>" +
      '<div class="bar" role="progressbar" aria-labelledby="prog" aria-valuemin="1" aria-valuemax="' + TOTAL +
      '" aria-valuenow="' + n + '"><i style="width:' + pct + '%"></i></div></div>';
  }

  function viewQuestion() {
    var i = state.qIndex, n = i + 1, inner;
    if (i < 12) {
      var q = A.coreQuestions[i], cur = state.answers[q.id];
      var opts = A.scale.map(function (s) {
        var na = s.value === "nicht_einschaetzbar";
        return (na ? '<div class="sep" aria-hidden="true"></div>' : "") +
          '<label class="opt' + (na ? " opt--na" : "") + '"><input type="radio" name="a" value="' + s.value + '"' +
          (cur === s.value ? " checked" : "") + "><span>" + esc(s.label) + "</span></label>";
      }).join("");
      inner = '<fieldset><legend><h2 class="statement" tabindex="-1">' + esc(q.text) + "</h2></legend>" +
        '<div class="options">' + opts + "</div></fieldset>" +
        '<p class="error" role="alert" id="err"></p>';
    } else if (i === 12) {
      var b = A.bodyQuestion;
      var bopts = b.options.map(function (o, k) {
        return '<label class="opt opt--multi"><input type="checkbox" name="b" value="' + k + '"' +
          (state.body.indexOf(k) > -1 ? " checked" : "") + "><span>" + esc(o) + "</span></label>";
      }).join("");
      inner = '<fieldset><legend><span class="eyebrow">' + esc(b.label) + "</span>" +
        '<h2 class="statement" tabindex="-1">' + esc(b.text) + "</h2>" +
        '<span class="eyebrow">' + esc(b.multiLabel) + "</span></legend>" +
        '<div class="options">' + bopts + "</div></fieldset>";
    } else {
      var r = A.resourceQuestion;
      inner = img("Illustration_Sprechblasen_salbei", "side-img") +
        '<span class="eyebrow">' + esc(r.label) + "</span>" +
        '<h2 class="statement" tabindex="-1">' + esc(r.text) + "</h2>" +
        '<p class="hint">' + esc(r.hint) + "</p>";
    }
    return '<section class="screen">' + progressHtml(n) +
      '<form data-form="q" novalidate>' + inner + navHtml(i === 13 ? UI.toResult : UI.next) + "</form></section>";
  }

  function paras(list, cls) {
    return list.map(function (t) { return "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(t) + "</p>"; }).join("");
  }
  function section(n, title, inner) {
    return '<section class="result-section" data-section="' + n + '" aria-labelledby="sec-' + n + '">' +
      '<h2 class="sec-title" id="sec-' + n + '">' + esc(title) + "</h2>" + inner + "</section>";
  }
  function safeUrl(u) { return typeof u === "string" && /^https:\/\//.test(u) ? u : null; }
  function extLink(url, label, cls) {
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>";
  }

  /* Wissenschaftliche Grundlagen (aufklappbar) */
  function scienceHtml(open) {
    var Sc = A.science;
    var emp = Sc.empirical.map(function (g, i) {
      return '<div class="sci-topic"><h4>' + esc(g.topic) + "</h4>" + paras([UI.scienceExplain[i]], "muted") +
        '<ul class="refs">' + g.items.map(function (r) {
          var url = "https://doi.org/" + r.doi;
          return "<li>" + esc(r.text) + "<br>" + extLink(url, url, "doi") + "</li>";
        }).join("") + "</ul></div>";
    }).join("");
    return '<details class="science"' + (open ? " open" : "") + ' data-science><summary>' + esc(UI.scienceSummary) + "</summary>" +
      '<div class="sci-body">' +
      "<h3>" + esc(Sc.classificationHeading) + "</h3>" + paras(Sc.classification) +
      "<h3>" + esc(Sc.theoryHeading) + "</h3>" + paras([Sc.theoryNote], "muted") +
      '<ul class="refs">' + Sc.theory.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + esc(Sc.empiricalHeading) + "</h3>" + emp +
      paras([UI.scienceNote], "small-note") + "</div></details>";
  }

  function feedback() {
    var an = L.analyze({ answers: state.answers, context: state.context, body: state.body }, A.areas);
    return window.BC_COMPOSE.compose(an, A, window.BC_FEEDBACK);
  }

  function viewResult() {
    var fb = feedback(), P = fb.patterns, h = "";
    h += section(1, fb.sections[0], '<div class="summary">' + paras(fb.summary) + "</div>");

    var s2 = "";
    P.cards.forEach(function (c) {
      s2 += '<article class="card' + (c.level === "noticeable" ? " card--light" : "") + '" data-area="' + c.key + '" data-level="' + c.level + '">' +
        '<p class="tag">' + esc(c.tag) + "</p><h3>" + esc(c.headline) + "</h3>" + paras(c.paragraphs) +
        '<p class="reflection">' + esc(c.reflection) + "</p></article>";
    });
    if (P.medium) {
      s2 += '<div class="medium" data-medium><h3 class="sub-title">' + esc(P.medium.heading) + '</h3><ul class="plain-list">' +
        P.medium.items.map(function (m) {
          return '<li data-area="' + m.key + '" data-level="medium"><span class="tag">' + esc(m.title) + "</span><br>" + esc(m.text) + "</li>";
        }).join("") + "</ul></div>";
    }
    if (P.empty) s2 += '<p class="neutral" data-empty>' + esc(P.empty) + "</p>";
    h += section(2, fb.sections[1], s2);

    var Y = fb.systemic, s3 = Y.intro ? paras([Y.intro], "muted") : "";
    Y.items.forEach(function (it) {
      s3 += '<article class="loop" data-systemic="' + it.key + '"><p class="tag">' + esc(it.tag) + "</p><h3>" + esc(it.title) + "</h3>" + paras([it.text]) + "</article>";
    });
    if (Y.fallback) s3 += '<p class="neutral">' + esc(Y.fallback) + "</p>";
    h += section(3, fb.sections[2], s3);

    h += section(4, fb.sections[3], img("Illustration_Yoga_salbei", "side-img") + '<div class="body-text">' + paras(fb.body) + "</div>" +
      '<div class="closing"><p class="label">' + esc(fb.bodyClosing.label) + '</p><p class="impulse">' + esc(fb.bodyClosing.text) + "</p></div>");

    var R = fb.resources, s5 = paras([R.intro]);
    R.groups.forEach(function (g) {
      s5 += '<div class="res-group" data-res="' + g.kind + '"><h3 class="sub-title">' + esc(g.heading) + "</h3>" +
        (g.intro ? paras([g.intro], "muted") : "") + '<ul class="reflect-list">' +
        g.items.map(function (it) { return "<li>" + esc(it.text) + (it.note ? '<span class="res-note">' + esc(it.note) + "</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    });
    s5 += '<p class="reflection general">' + esc(R.general) + "</p>";
    h += section(5, fb.sections[4], s5);

    h += section(6, fb.sections[5], '<div class="transfer">' + paras(fb.transfer) + "</div>");

    var PC = A.personalClosing, url = safeUrl(C.bookingUrl);
    var booking = url ? extLink(url, PC.button, "btn btn--block") :
      '<span class="btn btn--block" role="link" aria-disabled="true" data-booking-pending>' + esc(PC.button) + "</span>";
    var personal = '<section class="personal" data-personal>' + img("Logo-Icon_tannengruen", "personal-icon") + paras(PC.paragraphs) +
      '<p class="signature">' + PC.signature.map(function (l, i) { return i === 0 ? "<strong>" + esc(l) + "</strong>" : esc(l); }).join("<br>") + "</p>" +
      booking + "</section>";

    return '<section class="screen">' +
      '<h1 tabindex="-1">' + esc(UI.resultTitle) + "</h1>" + h + personal +
      '<div class="actions"><button type="button" class="btn btn--ghost btn--block" data-act="pdf">' + esc(UI.pdfButton) + "</button>" +
      '<p class="small-note" id="pdf-status" role="status" aria-live="polite">' + esc(UI.pdfNote) + "</p></div>" +
      '<p class="note">' + esc(A.transparency) + "</p>" + scienceHtml(false) +
      '<p class="hint">' + esc(UI.privacyNote) + "</p>" +
      '<div class="actions"><button type="button" class="btn btn--ghost btn--block" data-act="restart">' +
      esc(UI.restart) + "</button></div></section>";
  }

  function viewScience() {
    return '<section class="screen"><h1 tabindex="-1">' + esc(UI.scienceTitle) + "</h1>" + scienceHtml(true) +
      '<div class="actions"><button type="button" class="btn btn--ghost btn--block" data-act="science-back">' +
      esc(UI.scienceBack) + "</button></div></section>";
  }

  /* ---------- PDF (lokal erzeugt, keine Übermittlung) ---------- */
  var downloadsPromise = null;
  function getDownloads() {
    if (!downloadsPromise) {
      downloadsPromise = (window.claude && typeof window.claude.use === "function")
        ? Promise.resolve(window.claude.use("downloads")).catch(function () { return null; })
        : Promise.resolve(null);
    }
    return downloadsPromise;
  }
  function anchorDownload(blob) {
    var a = document.createElement("a"), u = URL.createObjectURL(blob);
    a.href = u; a.download = UI.pdfFilename; a.rel = "noopener";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 60000);
    return { status: "saved" };
  }
  var pdfBusy = false;
  function savePdf() {
    if (pdfBusy) return;
    var st = document.getElementById("pdf-status");
    var say = function (t) { if (st) st.textContent = t; };
    pdfBusy = true; say(UI.pdfBusy);
    window.BC_PDF.build(feedback(), { approved: A, ui: UI, bookingUrl: safeUrl(C.bookingUrl), legalUrl: safeUrl(C.legalUrl), context: state.context })
      .then(function (blob) {
        return getDownloads().then(function (dl) {
          if (dl) return dl.save({ filename: UI.pdfFilename, data: blob });
          // Smartphones (v. a. iOS und In-App-Browser): Teilen-Menü mit "In Dateien sichern", falls verfügbar
          var touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
          if (touch && typeof File === "function" && navigator.canShare) {
            var file = new File([blob], UI.pdfFilename, { type: "application/pdf" });
            if (navigator.canShare({ files: [file] })) {
              return navigator.share({ files: [file], title: UI.pdfFilename }).then(function () { return { status: "saved" }; }, function (e) {
                if (e && e.name === "AbortError") throw { code: "declined" };
                return anchorDownload(blob);
              });
            }
          }
          return anchorDownload(blob);
        });
      })
      .then(function () { say(UI.pdfDone); }, function (err) {
        say(err && err.code === "declined" ? UI.pdfDeclined : UI.pdfError);
        if (window.console) console.warn("PDF", err && (err.code || err.message || err));
      })
      .then(function () { pdfBusy = false; });
  }

  /* ---------- Rendering ---------- */

  function render(announce) {
    var v = { start: viewStart, context: viewContext, q: viewQuestion, result: viewResult, science: viewScience }[state.screen];
    app.innerHTML = v();
    restartTop.hidden = state.screen === "start" || (state.screen === "science" && state.returnTo === "start");
    window.scrollTo(0, 0);
    var h = app.querySelector("h1, h2");
    if (h && announce !== false) h.focus({ preventScroll: true });
    if (state.screen === "q") live.textContent = UI.progress(state.qIndex + 1, TOTAL);
    if (state.screen === "result" && window.BC_PDF) window.BC_PDF.preload();
  }

  function go(screen) { state.screen = screen; render(); }

  function restart() {
    state = freshState(); // verwirft alle Antworten vollständig
    live.textContent = "";
    go("start");
  }

  function showError() {
    var e = document.getElementById("err");
    if (e) e.textContent = UI.pickOne;
  }

  /* ---------- Events ---------- */

  app.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-act]");
    if (!t) return;
    var act = t.getAttribute("data-act");
    if (act === "begin") go("context");
    else if (act === "restart") restart();
    else if (act === "pdf") savePdf();
    else if (act === "science-back") go(state.returnTo || "start");
    else if (act === "back") {
      if (state.screen === "context") go("start");
      else if (state.screen === "q") {
        if (state.qIndex === 0) go("context");
        else { state.qIndex--; render(); }
      }
    }
  });

  app.addEventListener("change", function (ev) {
    var t = ev.target;
    if (t.name === "ctx") state.context = Number(t.value);
    else if (t.name === "a") state.answers[A.coreQuestions[state.qIndex].id] = t.value;
    else if (t.name === "b") {
      var k = Number(t.value), pos = state.body.indexOf(k);
      if (t.checked && pos === -1) state.body.push(k);
      if (!t.checked && pos > -1) state.body.splice(pos, 1);
    }
    var e = document.getElementById("err");
    if (e) e.textContent = "";
  });

  app.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target.getAttribute("data-form");
    if (f === "context") {
      if (state.context === null) return showError();
      state.qIndex = 0; go("q");
    } else if (f === "q") {
      var i = state.qIndex;
      if (i < 12 && !state.answers[A.coreQuestions[i].id]) return showError();
      if (i === 13) go("result");
      else { state.qIndex++; render(); }
    }
  });

  restartTop.addEventListener("click", restart);
  document.getElementById("science-link").addEventListener("click", function () {
    if (state.screen !== "science") state.returnTo = state.screen;
    go("science");
  });

  document.getElementById("brand-line").textContent = A.brandLine;
  (function legal() {
    var el = document.getElementById("legal"), url = safeUrl(C.legalUrl);
    if (!el) return;
    if (url) el.innerHTML = extLink(url, UI.legal);
    else el.textContent = UI.legalPending;
  })();
  getDownloads();
  document.getElementById("science-link").textContent = UI.scienceLink;
  restartTop.textContent = UI.restart;

  state = freshState();
  render(false);
})();
