/*
 * ZUSAMMENSTELLUNG DER RÜCKMELDUNG (Version 3)
 * Verbindet Analyse (logic.js) mit Texten (content.js = freigegeben,
 * feedback-texts.js = zur Prüfung). Kein DOM. Ergebnis: Klartext-Struktur
 * mit sechs Abschnitten + persönlichem Abschluss, und eine flache Gliederung
 * (outline) für Bildschirm-Tests und PDF.
 */
(function (global) {
  "use strict";

  function joinList(items) {
    if (items.length <= 1) return items.join("");
    return items.slice(0, -1).join(", ") + " und " + items[items.length - 1];
  }
  function fill(tpl, vars) {
    return tpl.replace(/\{(\w+)\}/g, function (m, k) {
      if (!Object.prototype.hasOwnProperty.call(vars, k)) throw new Error("Platzhalter fehlt: " + k);
      return vars[k];
    });
  }
  function quoteTitle(t) { return "„" + t + "“"; }

  /* Ordnet jeder gewählten Körperempfindung ein Muster zu: zuerst ein passendes,
     noch nicht verwendetes; sonst ein beliebiges unverwendetes; sonst das stärkste. */
  function assignBody(named, candidates, affinity) {
    var used = {}, out = {};
    var keys = candidates.map(function (a) { return a.key; });
    named.forEach(function (k) {
      var pick = null, aff = affinity[k] || [];
      for (var i = 0; i < aff.length && !pick; i++) if (keys.indexOf(aff[i]) > -1 && !used[aff[i]]) pick = aff[i];
      for (var j = 0; j < keys.length && !pick; j++) if (!used[keys[j]]) pick = keys[j];
      if (!pick) pick = keys[0];
      used[pick] = true; out[k] = pick;
    });
    return out;
  }

  function compose(analysis, approved, T) {
    var ctx = T.contexts[analysis.context];
    var v = { in: ctx.in, acc: ctx.acc };
    var areaDef = {};
    approved.areas.forEach(function (a) { areaDef[a.key] = a; });
    var S = T.summary;
    var rel = analysis.relevant;
    var hasMedium = analysis.medium.length > 0, hasLow = analysis.low.length > 0;

    /* 1. Das zeigt sich in deinen Antworten */
    var summary = [fill(S.opening, v) + " " + ctx.nuance];
    if (rel.length) {
      var top = rel.slice(0, 2), rest = rel.slice(2);
      var tq = function (a) { return quoteTitle(areaDef[a.key].title); };
      var p = fill(top.length === 2 ? S.relevantTwo : S.relevantOne, { list: joinList(top.map(tq)) });
      if (rest.length) p += " " + fill(rest.length > 1 ? S.relevantMorePlural : S.relevantMore, { list: joinList(rest.map(tq)) });
      summary.push(p);
      summary.push(T.areas[rel[0].key].recognize);
    } else if (analysis.allUnclear) summary.push(fill(S.allUnclear, v));
    else if (hasMedium) summary.push(fill(hasLow ? S.mediumLow : S.mediumOnly, v));
    else summary.push(fill(S.lowOnly, v));
    if (analysis.withNa.length && !analysis.allUnclear) summary.push(S.someNa);
    summary.push(S.closing);

    /* 2. Muster, die dir vertraut sein könnten */
    var P = T.patterns, patterns = { cards: [], medium: null, empty: null };
    analysis.strong.forEach(function (a) {
      var d = areaDef[a.key];
      patterns.cards.push({ key: a.key, level: "strong", tag: d.title, headline: T.areas[a.key].headline,
        paragraphs: d.paragraphs.slice().concat(a.veryStrong ? [fill(P.veryStrong, v)] : []), reflection: d.reflection });
    });
    analysis.noticeable.forEach(function (a) {
      var d = areaDef[a.key], t = T.areas[a.key];
      patterns.cards.push({ key: a.key, level: "noticeable", tag: d.title, headline: t.singleHeadline[a.highQuestion],
        paragraphs: [t.single[a.highQuestion]].concat(a.otherLow ? [P.contrastLow] : []), reflection: d.reflection });
    });
    if (hasMedium) patterns.medium = { heading: P.mediumHeading, items: analysis.medium.map(function (a) {
      return { key: a.key, title: areaDef[a.key].title, text: T.areas[a.key].medium }; }) };
    if (!rel.length && !hasMedium) patterns.empty = hasLow ? P.emptyLow : P.emptyUnclear;

    /* 3. Wie ihr euch gegenseitig beeinflussen könnt */
    var Y = T.systemic, systemic = { intro: null, items: [], fallback: null };
    if (rel.length) {
      systemic.intro = Y.intro;
      analysis.pairs.forEach(function (pr) {
        var ks = pr.key.split("+");
        systemic.items.push({ key: pr.key, tag: areaDef[ks[0]].title + " · " + areaDef[ks[1]].title, title: Y.pairs[pr.key].title, text: Y.pairs[pr.key].text });
      });
      for (var i = 0; i < rel.length && systemic.items.length < 2; i++) {
        systemic.items.push({ key: rel[i].key, tag: areaDef[rel[i].key].title, title: Y.loopTitle, text: T.areas[rel[i].key].loop });
      }
    } else systemic.fallback = hasMedium ? Y.medium : hasLow ? Y.low : Y.unclear;

    /* 4. Was dein Körper dir zeigen könnte */
    var B = T.body, body = [], sel = analysis.body;
    var named = sel.filter(function (k) { return k !== 5; }), little = sel.indexOf(5) > -1;
    var candidates = rel.length ? rel : analysis.medium;
    if (!sel.length) body.push(fill(B.none, v));
    else if (!named.length) body.push(fill(B.littleOnly, v));
    else {
      body.push(fill(B.noticed, { in: v.in, list: joinList(named.map(function (k) { return B.phrases[k]; })) }));
      if (candidates.length) {
        var map = assignBody(named, candidates, B.affinity);
        named.forEach(function (k) { body.push(fill(B.hypothesis[k], { behaviour: T.areas[map[k]].behaviour })); });
        body.push(B.hypoNote);
      } else named.forEach(function (k) { body.push(B.generic[k]); });
      if (little) body.push(B.littleAlso);
    }
    var bodyClosing = { label: approved.closing.label, text: approved.closing.text };

    /* 5. Was dich stärken kann */
    var R = T.resources, groups = [];
    if (hasLow) groups.push({ kind: "low", heading: R.lowHeading, items: analysis.low.map(function (a) {
      return { text: T.areas[a.key].lowQ, note: R.lowResLabel + " " + T.areas[a.key].lowRes }; }) });
    if (hasMedium) groups.push({ kind: "medium", heading: R.mediumHeading, items: analysis.medium.map(function (a) {
      return { text: fill(T.areas[a.key].mediumQ, v) }; }) });
    if (analysis.withNa.length) groups.push({ kind: "observe", heading: R.observeHeading, intro: R.observeIntro, items: analysis.withNa.map(function (a) {
      return { text: T.areas[a.key].observe }; }) });
    var resources = { intro: fill(R.q14, v), groups: groups, general: fill(R.general, v) };

    /* 6. Für die kommenden Tage */
    var X = T.transfer, transfer = [];
    var focus = rel[0] || analysis.medium[0] || null;
    if (focus) transfer.push(T.areas[focus.key].daily);
    else if (hasLow) transfer.push(X.low);
    else transfer.push(X.unclear);
    if (named.length) transfer.push(fill(X.bodyAdd, { sense: X.senses[named[0]] }));
    else if (little) transfer.push(X.bodyAddLittle);

    return { sections: T.sections.slice(), summary: summary, patterns: patterns, systemic: systemic,
      body: body, bodyClosing: bodyClosing, resources: resources, transfer: transfer, focusKey: focus ? focus.key : null };
  }

  /* Flache Gliederung: [{t: "h2"|"h3"|"tag"|"p"|"q"|"small"|"li", s: text}] */
  function outline(fb) {
    var o = [], add = function (t, s) { o.push({ t: t, s: s }); };
    add("h2", fb.sections[0]); fb.summary.forEach(function (s) { add("p", s); });
    add("h2", fb.sections[1]);
    fb.patterns.cards.forEach(function (c) { add("tag", c.tag); add("h3", c.headline); c.paragraphs.forEach(function (s) { add("p", s); }); add("q", c.reflection); });
    if (fb.patterns.medium) { add("h3", fb.patterns.medium.heading); fb.patterns.medium.items.forEach(function (m) { add("tag", m.title); add("p", m.text); }); }
    if (fb.patterns.empty) add("p", fb.patterns.empty);
    add("h2", fb.sections[2]);
    if (fb.systemic.intro) add("p", fb.systemic.intro);
    fb.systemic.items.forEach(function (it) { add("tag", it.tag); add("h3", it.title); add("p", it.text); });
    if (fb.systemic.fallback) add("p", fb.systemic.fallback);
    add("h2", fb.sections[3]); fb.body.forEach(function (s) { add("p", s); });
    add("tag", fb.bodyClosing.label); add("q", fb.bodyClosing.text);
    add("h2", fb.sections[4]); add("p", fb.resources.intro);
    fb.resources.groups.forEach(function (g) {
      add("h3", g.heading); if (g.intro) add("p", g.intro);
      g.items.forEach(function (it) { add("li", it.text); if (it.note) add("small", it.note); });
    });
    add("q", fb.resources.general);
    add("h2", fb.sections[5]); fb.transfer.forEach(function (s) { add("p", s); });
    return o;
  }

  function allTexts(fb) { return outline(fb).map(function (x) { return x.s; }); }

  global.BC_COMPOSE = { compose: compose, outline: outline, allTexts: allTexts, joinList: joinList };
})(typeof window !== "undefined" ? window : globalThis);
