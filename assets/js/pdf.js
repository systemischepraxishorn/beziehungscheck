/*
 * PDF-AUSWERTUNG – wird vollständig im Browser erzeugt (jsPDF, lokal eingebunden).
 * Keine Übermittlung, keine Speicherung: das PDF entsteht nur auf Knopfdruck
 * und wird direkt an die Person übergeben.
 */
(function (global) {
  "use strict";

  var C = { tanne: [39, 51, 49], efeu: [75, 82, 71], salbei: [167, 174, 158], flieder: [210, 180, 208], fliederHell: [241, 230, 239], sand: [250, 243, 241] };
  var JSPDF_SRC = "assets/vendor/jspdf-4.2.1.umd.min.js";
  var FONTS = [
    { file: "assets/fonts/pdf/Gotu-Regular-latin.ttf", name: "Gotu", style: "normal" },
    { file: "assets/fonts/pdf/WorkSans-Regular-latin.ttf", name: "WorkSans", style: "normal" },
    { file: "assets/fonts/pdf/WorkSans-Medium-latin.ttf", name: "WorkSans", style: "bold" }
  ];

  var libPromise = null, fontCache = null, logoCache = null;

  function loadLib() {
    if (global.jspdf && global.jspdf.jsPDF) return Promise.resolve(global.jspdf.jsPDF);
    if (!libPromise) libPromise = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = JSPDF_SRC; s.onload = function () { global.jspdf ? res(global.jspdf.jsPDF) : rej(new Error("jsPDF fehlt")); };
      s.onerror = function () { libPromise = null; rej(new Error("jsPDF nicht geladen")); };
      document.head.appendChild(s);
    });
    return libPromise;
  }
  function b64(buf) {
    var bytes = new Uint8Array(buf), out = "", chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    return btoa(out);
  }
  function loadFonts() {
    if (fontCache) return Promise.resolve(fontCache);
    return Promise.all(FONTS.map(function (f) {
      return fetch(f.file).then(function (r) { if (!r.ok) throw new Error(f.file); return r.arrayBuffer(); })
        .then(function (buf) { return { f: f, data: b64(buf) }; });
    })).then(function (list) { fontCache = list; return list; });
  }
  function loadLogo() {
    if (logoCache !== null) return Promise.resolve(logoCache);
    return new Promise(function (res) {
      var img = new Image();
      img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = 240; c.height = Math.round(240 * img.height / img.width) || 205;
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          logoCache = { data: c.toDataURL("image/png"), ratio: c.height / c.width };
        } catch (e) { logoCache = false; }
        res(logoCache);
      };
      img.onerror = function () { logoCache = false; res(false); };
      img.src = "assets/img/Logo-Icon_tannengruen.svg";
    });
  }
  function today() {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(d.getDate()) + "." + p(d.getMonth() + 1) + "." + d.getFullYear();
  }

  function build(fb, opt) {
    var A = opt.approved, UI = opt.ui;
    return Promise.all([loadLib(), loadFonts(), loadLogo()]).then(function (r) {
      var jsPDF = r[0], fonts = r[1], logo = r[2];
      var doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
      fonts.forEach(function (x) {
        var fname = x.f.file.split("/").pop();
        doc.addFileToVFS(fname, x.data); doc.addFont(fname, x.f.name, x.f.style);
      });
      doc.setProperties({ title: "Beziehungscheck – Deine Auswertung", creator: A.brandLine });

      var W = 210, H = 297, M = 20, CW = W - 2 * M, BOTTOM = H - 22, y = M;
      var PT = 0.3528; // mm pro pt

      function font(name, style, size, color) { doc.setFont(name, style); doc.setFontSize(size); doc.setTextColor.apply(doc, color || C.tanne); }
      function newPage() { doc.addPage(); y = M; }
      var dry = false;
      function ensure(h) { if (!dry && y + h > BOTTOM) newPage(); }
      function block(text, o) {
        o = o || {};
        font(o.font || "WorkSans", o.style || "normal", o.size || 10.5, o.color);
        var indent = o.indent || 0, lh = (o.size || 10.5) * PT * (o.lh || 1.45);
        var lines = doc.splitTextToSize(text, CW - indent);
        if (o.keep) ensure(Math.min(lines.length, 3) * lh + (o.keep || 0));
        lines.forEach(function (ln, i) {
          ensure(lh);
          if (!dry && o.bullet && i === 0) { doc.setFillColor.apply(doc, C.salbei); doc.circle(M + 1.2, y + lh * 0.55, 0.8, "F"); }
          if (!dry) doc.text(ln, M + indent, y + lh * 0.75);
          y += lh;
        });
        y += o.after === undefined ? 2.2 : o.after;
      }
      function rule() { ensure(6); doc.setDrawColor.apply(doc, C.salbei); doc.setLineWidth(0.25); doc.line(M, y, W - M, y); y += 5; }

      // Kopf
      if (logo) doc.addImage(logo.data, "PNG", M, y, 9, 9 * logo.ratio);
      font("WorkSans", "normal", 10, C.efeu); doc.text(A.brandLine, M + (logo ? 12 : 0), y + 5.5);
      y += 15;
      block(UI.resultTitle, { font: "Gotu", size: 24, lh: 1.15, after: 1 });
      block("Systemischer Beziehungscheck · " + today(), { size: 9, color: C.efeu, after: 4 });

      // Inhalt aus der gemeinsamen Gliederung
      window.BC_COMPOSE.outline(fb).forEach(function (it) {
        switch (it.t) {
          case "h2": y += 3; rule(); block(it.s, { font: "Gotu", size: 15, lh: 1.2, keep: 18, after: 2.5 }); break;
          case "h3": y += 1; block(it.s, { style: "bold", size: 11.5, lh: 1.3, keep: 12, after: 1.5 }); break;
          case "tag": block(it.s, { size: 8.5, color: C.efeu, keep: 14, after: 0.8 }); break;
          case "q": block(it.s, { style: "bold", size: 10.5, after: 3 }); break;
          case "li": block(it.s, { indent: 5, bullet: true, after: 1.2 }); break;
          case "small": block(it.s, { indent: 5, size: 9, color: C.efeu, after: 2.5 }); break;
          default: block(it.s);
        }
      });

      // Persönlicher Abschluss (Fläche in Flieder hell)
      var PC = A.personalClosing;
      var inner = function () {
        y += 6;
        PC.paragraphs.forEach(function (p) { block(p, { indent: 6, after: 2.5 }); });
        y += 1;
        block(PC.signature[0], { indent: 6, style: "bold", after: 0.5 });
        block(PC.signature[1], { indent: 6, size: 9.5, color: C.efeu, after: 0.2 });
        block(PC.signature[2], { indent: 6, size: 9.5, color: C.efeu, after: 3 });
        if (opt.bookingUrl) {
          font("WorkSans", "bold", 10.5, C.tanne);
          if (!dry) doc.textWithLink(PC.button + ": " + opt.bookingUrl, M + 6, y + 4, { url: opt.bookingUrl });
          y += 8;
        }
        y += 3;
      };
      y += 4;
      var y0 = y; dry = true; inner(); var boxH = y - y0; y = y0; dry = false;
      ensure(boxH);
      doc.setFillColor.apply(doc, C.fliederHell);
      doc.roundedRect(M, y, CW, boxH, 3, 3, "F");
      inner();

      // Hinweise und wissenschaftliche Grundlagen
      y += 4; rule();
      block(A.transparency, { size: 9, color: C.efeu });
      block(UI.privacyNote, { size: 9, color: C.efeu });
      if (opt.legalUrl) {
        ensure(5); font("WorkSans", "normal", 9, C.tanne);
        doc.textWithLink(UI.legal + ": " + opt.legalUrl, M, y + 3, { url: opt.legalUrl }); y += 7;
      }
      var Sc = A.science;
      y += 2;
      block(UI.scienceSummary, { font: "Gotu", size: 13, lh: 1.2, keep: 20, after: 2 });
      block(UI.pdfScienceHint, { size: 9, color: C.efeu });
      Sc.classification.forEach(function (p) { block(p, { size: 9 }); });
      block(Sc.theoryHeading, { style: "bold", size: 9.5, keep: 12, after: 1 });
      Sc.theory.forEach(function (t) { block(t, { size: 8.5, indent: 4, bullet: true, after: 0.8, color: C.efeu }); });
      y += 1.5;
      block(Sc.empiricalHeading, { style: "bold", size: 9.5, keep: 12, after: 1 });
      Sc.empirical.forEach(function (g) {
        g.items.forEach(function (it) {
          block(it.text, { size: 8.5, indent: 4, bullet: true, after: 0.2, color: C.efeu });
          var url = "https://doi.org/" + it.doi;
          ensure(4); font("WorkSans", "normal", 8.5, C.tanne);
          doc.textWithLink(url, M + 4, y + 2.8, { url: url }); y += 5;
        });
      });
      // Fußzeile
      var n = doc.getNumberOfPages();
      for (var i = 1; i <= n; i++) {
        doc.setPage(i);
        font("WorkSans", "normal", 8, C.efeu);
        doc.text(UI.pdfFooter, M, H - 10);
        doc.text("Seite " + i + " von " + n, W - M, H - 10, { align: "right" });
      }
      return doc.output("blob");
    });
  }

  /* Lädt Bibliothek, Schriften und Logo vorab (nur eigene Dateien), damit das PDF beim Tippen
     schnell entsteht und das Teilen-Menü auf Smartphones nicht blockiert wird. */
  function preload() { return Promise.all([loadLib(), loadFonts(), loadLogo()]).catch(function () {}); }

  global.BC_PDF = { build: build, preload: preload };
})(typeof window !== "undefined" ? window : globalThis);
