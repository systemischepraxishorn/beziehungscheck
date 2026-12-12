/*
 * AUSWERTUNGSLOGIK – Systemischer Beziehungscheck (Version 2, antwortbasiert)
 *
 * Reine Funktionen ohne DOM, ohne Speicherung, ohne Netzwerk. Keine Texte.
 * Dokumentation: docs/AUSWERTUNGSLOGIK.md
 *
 * Antwortstufen intern: nie=0, selten=1, manchmal=2, häufig=3, sehr häufig=4.
 * "nicht einschätzbar" und fehlende Antworten = null (weder hoch noch niedrig).
 *
 * Ausprägung je Bereich (zwei Aussagen):
 *   strong      beide Aussagen häufig/sehr häufig
 *   noticeable  genau eine Aussage häufig/sehr häufig (einzelne auffällige Antwort)
 *   medium      keine hoch, mindestens eine "manchmal"
 *   low         alle beantworteten Aussagen nie/selten
 *   unclear     keine Aussage einschätzbar
 * Die interne Reihenfolge (intensity) dient nur der Sortierung und wird nie angezeigt.
 */
(function (global) {
  "use strict";

  var LEVELS = { nie: 0, selten: 1, manchmal: 2, haeufig: 3, sehr_haeufig: 4 };
  var RANK = { strong: 4, noticeable: 3, medium: 2, low: 1, unclear: 0 };

  function num(v) {
    return Object.prototype.hasOwnProperty.call(LEVELS, v) ? LEVELS[v] : null;
  }

  function analyzeArea(area, answers, order) {
    var vals = area.questions.map(function (q) { return num(answers[q]); });
    var answered = vals.filter(function (v) { return v !== null; });
    var highs = vals.filter(function (v) { return v !== null && v >= 3; }).length;
    var level;
    if (highs === 2) level = "strong";
    else if (highs === 1) level = "noticeable";
    else if (answered.length === 0) level = "unclear";
    else if (Math.max.apply(null, answered) === 2) level = "medium";
    else level = "low";

    var res = {
      key: area.key,
      order: order,
      level: level,
      values: vals,
      naCount: 2 - answered.length,
      intensity: answered.reduce(function (s, v) { return s + v; }, 0),
      veryStrong: vals[0] === 4 && vals[1] === 4
    };
    if (level === "noticeable") {
      var hi = vals[0] !== null && vals[0] >= 3 ? 0 : 1;
      var other = vals[1 - hi];
      res.highQuestion = area.questions[hi];
      res.otherLow = other !== null && other <= 1;
    }
    return res;
  }

  function byRelevance(a, b) {
    return (RANK[b.level] - RANK[a.level]) || (b.intensity - a.intensity) || (a.order - b.order);
  }

  /**
   * @param {{answers:Object, context:number|null, body:number[]}} input
   * @param {Array} areas  Bereichsdefinitionen (key, questions)
   */
  function analyze(input, areas) {
    input = input || {};
    var answers = input.answers || {};
    var list = areas.map(function (a, i) { return analyzeArea(a, answers, i); });
    var pick = function (lvl) { return list.filter(function (a) { return a.level === lvl; }); };

    var relevant = list.filter(function (a) { return a.level === "strong" || a.level === "noticeable"; }).sort(byRelevance);

    var pairs = [];
    for (var i = 0; i < relevant.length; i++) {
      for (var j = i + 1; j < relevant.length; j++) {
        var x = relevant[i], y = relevant[j];
        var first = x.order < y.order ? x : y, second = first === x ? y : x;
        pairs.push({ key: first.key + "+" + second.key, score: RANK[x.level] + RANK[y.level], intensity: x.intensity + y.intensity, order: first.order * 10 + second.order });
      }
    }
    pairs.sort(function (a, b) { return (b.score - a.score) || (b.intensity - a.intensity) || (a.order - b.order); });

    var body = (input.body || []).filter(function (b, k, arr) {
      return typeof b === "number" && b >= 0 && b <= 6 && arr.indexOf(b) === k;
    }).sort();

    return {
      areas: list,
      relevant: relevant,
      strong: pick("strong").sort(byRelevance),
      noticeable: pick("noticeable").sort(byRelevance),
      medium: pick("medium"),
      low: pick("low"),
      unclear: pick("unclear"),
      withNa: list.filter(function (a) { return a.naCount > 0; }),
      pairs: pairs.slice(0, 3),
      allUnclear: list.every(function (a) { return a.level === "unclear"; }),
      context: typeof input.context === "number" && input.context >= 0 && input.context <= 4 ? input.context : 4,
      body: body
    };
  }

  global.BC_LOGIC = { analyze: analyze, num: num, LEVELS: LEVELS };
})(typeof window !== "undefined" ? window : globalThis);
