/*
 * INHALTE – Systemischer Beziehungscheck | Juliane Horn
 *
 * Diese Datei enthält ausschließlich Texte. Kein Design, keine Logik.
 *
 * Abschnitt A: FREIGEGEBENE TEXTE (von Juliane Horn freigegeben).
 *   Wörtlich übernehmen. Nicht umformulieren, nicht kürzen, keine Zeichen ändern.
 *   Änderungen nur nach ausdrücklicher Anweisung von Juliane Horn.
 *
 * Abschnitt B: HILFSTEXTE DER BEDIENOBERFLÄCHE (noch NICHT freigegeben).
 *   Kurze Bedien- und Platzhaltertexte, die in der Spezifikation fehlten.
 *   Vor Veröffentlichung von Juliane Horn prüfen und freigeben lassen.
 */
(function (global) {
  "use strict";

  /* ================= A: FREIGEGEBENE TEXTE ================= */

  /* Bezeichnung „14 Fragen für dich“, Beschreibung und Button: Vorgabe von Juliane Horn, 29.12.2026
     (ersetzt „Beziehungscheck“ und „Selbstcheck“ in allen sichtbaren Texten und im PDF) */
  var approved = {
    brandLine: "Systemische Praxis Horn", /* geändert auf Wunsch von Juliane Horn, 07.12.2026 */

    start: {
      title: "Wie nah bist du dir selbst, wenn du anderen nah bist?",
      subtitle: "Interaktive Selbstreflexion zu deinen Beziehungsmustern",
      intro:
        "Welche Muster begegnen dir in deinen Beziehungen? Wie erlebst du dich selbst innerhalb dieser Beziehungen? Und wo wünschst du dir mehr Handlungsspielraum?",
      meta: "Kostenlos · ca. 5 Minuten · Ohne Registrierung",
      button: "Jetzt reflektieren"
    },

    context: {
      question: "An welche Beziehung denkst du bei der Beantwortung der folgenden Fragen?",
      options: [
        "Meine Partnerschaft",
        "Meine Beziehung zu einem Elternteil",
        "Meine Beziehung zu einem anderen erwachsenen Familienmitglied",
        "Eine Freundschaft",
        "Eine andere bedeutsame Beziehung"
      ],
      hint: "Hinweis: Denke bei deinen Antworten möglichst an konkrete Situationen aus den vergangenen vier Wochen."
    },

    /* Antwortmöglichkeiten für die zwölf Kernfragen. Die "value"-Schlüssel sind intern. */
    scale: [
      { value: "nie", label: "Nie" },
      { value: "selten", label: "Selten" },
      { value: "manchmal", label: "Manchmal" },
      { value: "haeufig", label: "Häufig" },
      { value: "sehr_haeufig", label: "Sehr häufig" },
      { value: "nicht_einschaetzbar", label: "Nicht einschätzbar oder nicht vorgekommen" }
    ],

    coreQuestions: [
      { id: 1, text: "Wenn mein Gegenüber ein Problem hat, suche ich nach einer Lösung, auch wenn ich nicht darum gebeten wurde." },
      { id: 2, text: "Ich übernehme Aufgaben, obwohl ich mir eigentlich wünschen würde, dass mein Gegenüber sie übernimmt." },
      { id: 3, text: "Wenn mein Gegenüber meine Entscheidung infrage stellt, beginne ich, selbst daran zu zweifeln." },
      { id: 4, text: "Ich halte meine Meinung zurück, wenn ich befürchte, dass dadurch ein Konflikt entstehen könnte." },
      { id: 5, text: "Wenn ich Zeit für mich oder Unterstützung brauche, fällt es mir schwer, das anzusprechen." },
      { id: 6, text: "Bei gemeinsamen Entscheidungen stelle ich meine eigenen Wünsche zurück, wenn mein Gegenüber andere Vorstellungen hat." },
      { id: 7, text: "Wenn mein Gegenüber eine Aufgabe übernimmt, überprüfe ich, wie sie erledigt wird." },
      { id: 8, text: "Wenn gemeinsame Pläne anders verlaufen als erwartet, versuche ich, den weiteren Ablauf möglichst genau festzulegen." },
      { id: 9, text: "Wenn mein Gegenüber sich zurückzieht, suche ich nach Anzeichen dafür, ob zwischen uns noch alles in Ordnung ist." },
      { id: 10, text: "Wenn ein Konflikt ungeklärt bleibt, suche ich erneut das Gespräch, auch wenn mein Gegenüber zunächst Abstand braucht." },
      { id: 11, text: "Wenn ein Gespräch emotional wird, beende ich es, ohne zu vereinbaren, wann wir weiter darüber sprechen." },
      { id: 12, text: "Wenn mich etwas innerhalb unserer Beziehung beschäftigt, ziehe ich mich zurück und mache es mit mir selbst aus." }
    ],

    bodyQuestion: {
      id: 13,
      label: "Körperwahrnehmung",
      text: "Was bemerkst du in deinem Körper, wenn dich eine Situation innerhalb dieser Beziehung emotional beschäftigt?",
      multiLabel: "Mehrfachauswahl",
      options: [
        "Mein Körper spannt sich an.",
        "Meine Atmung verändert sich.",
        "Ich verspüre Unruhe.",
        "Ich nehme Druck oder Enge wahr.",
        "Ich empfinde Müdigkeit oder Schwere.",
        "Ich nehme kaum körperliche Veränderungen wahr.",
        "Etwas anderes."
      ]
    },

    resourceQuestion: {
      id: 14,
      label: "Ressourcen",
      text: "Wann gelingt es dir bereits, innerhalb dieser Beziehung anders zu reagieren, als du es von dir gewohnt bist?",
      hint: "Diese Frage dient der persönlichen Reflexion. Es ist keine Texteingabe erforderlich."
    },

    /* Auswertungstexte je Reflexionsbereich. "paragraphs" + "reflection" wortgetreu. */
    areas: [
      {
        key: "verantwortung",
        title: "Verantwortung übernehmen",
        questions: [1, 2],
        paragraphs: [
          "Möglicherweise bist du innerhalb dieser Beziehung daran gewöhnt, Verantwortung zu übernehmen und nach Lösungen zu suchen.",
          "Das kann Verlässlichkeit schaffen. Gleichzeitig können sich dadurch Rollen etablieren, in denen Verantwortung dauerhaft bei dir bleibt."
        ],
        reflection: "Reflexionsfrage: Was könnte sich zwischen euch verändern, wenn du einen Teil dieser Verantwortung bei deinem Gegenüber lässt?"
      },
      {
        key: "anpassen",
        title: "Sich anpassen",
        questions: [3, 4],
        paragraphs: [
          "Die Reaktionen deines Gegenübers scheinen eine wichtige Rolle dabei zu spielen, wie du deine eigene Position wahrnimmst und vertrittst.",
          "Anpassung kann eine Möglichkeit sein, Verbundenheit herzustellen. Gleichzeitig könnte es für dein Gegenüber schwieriger werden, deine tatsächlichen Vorstellungen kennenzulernen."
        ],
        reflection: "Reflexionsfrage: Was würde es für eure Beziehung bedeuten, wenn ihr unterschiedliche Meinungen haben könntet, ohne eure Verbundenheit infrage zu stellen?"
      },
      {
        key: "beduerfnisse",
        title: "Eigene Bedürfnisse zurückstellen",
        questions: [5, 6],
        paragraphs: [
          "Deine Antworten geben Anlass, genauer darauf zu schauen, welchen Raum deine eigenen Bedürfnisse innerhalb dieser Beziehung einnehmen.",
          "Rücksichtnahme kann Ausdruck von Fürsorge sein. Werden eigene Bedürfnisse allerdings selten ausgesprochen, bleiben sie für das Gegenüber möglicherweise unsichtbar."
        ],
        reflection: "Reflexionsfrage: Unter welchen Bedingungen fällt es dir leichter, deine eigenen Bedürfnisse wahrzunehmen und auszudrücken?"
      },
      {
        key: "kontrolle",
        title: "Kontrolle und Einflussnahme",
        questions: [7, 8],
        paragraphs: [
          "Möglicherweise versuchst du, durch Einflussnahme auf gemeinsame Abläufe Orientierung und Sicherheit herzustellen.",
          "Das kann dir helfen, mit Unsicherheit umzugehen. Gleichzeitig kann es beeinflussen, wie viel Gestaltungsspielraum dein Gegenüber erlebt."
        ],
        reflection: "Reflexionsfrage: Was verändert sich in deinem körperlichen Erleben, wenn du dir vorstellst, dass etwas anders verläuft als von dir geplant?"
      },
      {
        key: "rueckversicherung",
        title: "Rückversicherung suchen",
        questions: [9, 10],
        paragraphs: [
          "Wenn du Unsicherheit innerhalb deiner Beziehung erlebst, versuchst du möglicherweise, durch Kontakt und Klärung wieder Orientierung zu finden.",
          "Während du dir mehr Austausch wünschst, könnte dein Gegenüber gerade Abstand benötigen. Daraus kann sich eine Dynamik entwickeln, in der beide unterschiedlich aufeinander reagieren."
        ],
        reflection: "Reflexionsfrage: Was hilft dir, mit vorübergehender Ungewissheit innerhalb deiner Beziehung umzugehen?"
      },
      {
        key: "rueckzug",
        title: "Sich zurückziehen",
        questions: [11, 12],
        paragraphs: [
          "Möglicherweise hilft dir Abstand dabei, mit emotional intensiven Situationen umzugehen und dich selbst wieder zu spüren.",
          "Dein Rückzug kann entlastend sein. Dein Gegenüber könnte ihn allerdings anders erleben, als du ihn für dich verstehst."
        ],
        reflection: "Reflexionsfrage: Wie könntest du dein Bedürfnis nach Abstand ausdrücken und deinem Gegenüber gleichzeitig vermitteln, was dieser Abstand für dich bedeutet?"
      }
    ],

    closing: {
      label: "Körperorientierter Reflexionsimpuls:",
      text: "Wenn du deine Auswertung liest, was bemerkst du dabei in deinem Körper?",
      button: "Kostenloses Kennenlerngespräch"
    },

    /* Persönlicher Abschluss – wörtlich von Juliane Horn (07.12.2026) */
    personalClosing: {
      paragraphs: [
        "Vielleicht hast du beim Lesen deiner Auswertung etwas wiedererkannt, das dich schon länger beschäftigt.",
        "In meiner systemischen und körperorientierten Arbeit machen wir solche Muster gemeinsam sichtbar und erlebbar. So können sich neue Handlungsmöglichkeiten entwickeln."
      ],
      signature: [
        "Juliane Horn",
        "Systemische Einzel-, Paar- und Familientherapie",
        "In Trier und online."
      ],
      button: "Kostenloses Kennenlerngespräch"
    },

    /* Wissenschaftliche Grundlagen – Quellenauswahl, Gliederung und Texte von Juliane Horn (07.12.2026, ersetzt die vorige Liste) */
    science: {
      theoryHeading: "Systemisch-theoretische Grundlagen",
      theory: [
        "von Schlippe, A. & Schweitzer, J. (2016). Lehrbuch der systemischen Therapie und Beratung I: Das Grundlagenwissen. Vandenhoeck & Ruprecht.",
        "Stierlin, H. (1978). Delegation und Familie. Beiträge zum Heidelberger familiendynamischen Konzept. Suhrkamp.",
        "Retzer, A. (2017). Systemische Paartherapie. Konzepte, Methode, Praxis. Klett-Cotta.",
        "Willi, J. (2008). Therapie der Zweierbeziehung. Klett-Cotta."
      ],
      theoryNote: "Diese Fachliteratur dient der theoretischen Einordnung von Beziehungsmustern, familiären Rollen, Verantwortungsübernahme, Autonomie und Verbundenheit sowie systemischen Wechselwirkungen.",
      empiricalHeading: "Empirische Forschungsgrundlagen",
      empirical: [
        { topic: "Selbstdifferenzierung", items: [
          { text: "Skowron, E. A. & Friedlander, M. L. (1998). The Differentiation of Self Inventory: Development and initial validation. Journal of Counseling Psychology, 45(3), 235–246.", doi: "10.1037/0022-0167.45.3.235" }] },
        { topic: "Bindungsforschung", items: [
          { text: "Ehrenthal, J. C., Dinger, U., Lamla, A., Funken, B. & Schauenburg, H. (2009). Evaluation der deutschsprachigen Version des Bindungsfragebogens „Experiences in Close Relationships-Revised“ (ECR-RD). Psychotherapie, Psychosomatik, Medizinische Psychologie, 59(6), 215–223.", doi: "10.1055/s-2008-1067425" }] },
        { topic: "Wechselseitige Beziehungsmuster", items: [
          { text: "Christensen, A. & Heavey, C. L. (1990). Gender and social structure in the demand/withdraw pattern of marital conflict. Journal of Personality and Social Psychology, 59(1), 73–81.", doi: "10.1037/0022-3514.59.1.73" }] },
        { topic: "Körperwahrnehmung und Interozeption", items: [
          { text: "Mehling, W. E. et al. (2012). The Multidimensional Assessment of Interoceptive Awareness (MAIA). PLOS ONE, 7(11), e48230.", doi: "10.1371/journal.pone.0048230" },
          { text: "Brand, S. et al. (2023). A multi-site German validation of the Interoceptive Accuracy Scale and its relation to psychopathological symptom burden. Communications Psychology, 1, 14.", doi: "10.1038/s44271-023-00016-x" }] }
      ],
      classificationHeading: "Fachliche Einordnung",
      classification: [
        "„14 Fragen für dich“ ist ein eigenständig entwickeltes Instrument zur Selbstreflexion. Seine Konzeption orientiert sich an etablierten systemischen Fachkonzepten sowie wissenschaftlichen Erkenntnissen zur Selbstdifferenzierung, Bindung, Beziehungsgestaltung und Körperwahrnehmung.",
        "Es ist kein wissenschaftlich validiertes Testverfahren und ersetzt keine individuelle professionelle Beratung."
      ]
    },

    transparency:
      "„14 Fragen für dich“ dient der persönlichen Reflexion. Das Angebot orientiert sich an wissenschaftlich untersuchten Konzepten der Selbstdifferenzierung, der Bindungsforschung, der interpersonalen Beziehungsgestaltung und der Körperwahrnehmung. Der Fragebogen selbst ist kein wissenschaftlich validiertes Testverfahren und ersetzt keine individuelle professionelle Beratung."
  };

  /* ================= B: HILFSTEXTE (Freigabe ausstehend) ================= */

  var ui = {
    back: "Zurück",
    next: "Weiter",
    toResult: "Zur Auswertung",
    restart: "Neu starten",
    progress: function (n, total) { return "Frage " + n + " von " + total; },
    contextStepLabel: "Beziehungskontext",
    pickOne: "Bitte wähle eine Antwort aus, um fortzufahren.",
    resultTitle: "Deine Auswertung",
    /* Abschnittsüberschriften der Ergebnisseite: siehe feedback-texts.js (T.sections) */
    bookingPending: "Buchungslink folgt",
    privacyNote: "Deine Antworten werden nur in diesem Browserfenster ausgewertet und weder gespeichert noch übermittelt.",
    scienceLink: "Wissenschaftliche Grundlagen",
    scienceTitle: "Wissenschaftliche Grundlagen",
    /* --- ab hier neu in Version 3, zur Prüfung --- */
    scienceSummary: "Wissenschaftliche Grundlagen",
    scienceExplain: [
      "Selbstdifferenzierung beschreibt, wie gut es gelingt, in engen Beziehungen verbunden zu bleiben und zugleich bei den eigenen Gefühlen und der eigenen Meinung zu bleiben. Darauf beziehen sich vor allem die Fragen zum Anpassen, zu eigenen Bedürfnissen und zum Rückzug.",
      "Die Bindungsforschung untersucht, wie Menschen in engen Beziehungen mit Nähe, Abstand und Unsicherheit umgehen. Manche suchen bei Unsicherheit eher Kontakt und Bestätigung, andere eher Abstand. Daran knüpfen die Fragen zu Rückversicherung und Rückzug an.",
      "Ein gut untersuchtes Beispiel für Wechselwirkungen ist das Muster, in dem eine Person das Gespräch sucht und die andere sich zurückzieht. Je mehr die eine drängt, desto mehr zieht sich die andere zurück, und umgekehrt. Darauf beruht der Abschnitt zu den Wechselwirkungen.",
      "Interozeption ist die Wahrnehmung von Signalen aus dem eigenen Körper, etwa Atmung, Anspannung oder Unruhe. Wer solche Signale bemerkt, kann eigene Reaktionen in Beziehungen oft früher erkennen. Darauf beziehen sich die Frage zur Körperwahrnehmung und die körperorientierten Impulse."
    ],
    scienceNote: "Die 14 Fragen stammen nicht aus den genannten Fragebögen. Die Arbeiten beschreiben Konzepte, an denen sich „14 Fragen für dich“ orientiert.",
    pdfScienceHint: "Erläuterungen dazu, wie die einzelnen Konzepte mit den 14 Fragen zusammenhängen, findest du in „14 Fragen für dich“ unter „Wissenschaftliche Grundlagen“.",
    legal: "Impressum & Datenschutz", /* von Juliane Horn vorgegeben, 09.12.2026 */
    legalPending: "Impressum & Datenschutz: Link fehlt",
    scienceBack: "Zurück",
    pdfButton: "Auswertung als PDF speichern",
    pdfBusy: "PDF wird erstellt …",
    pdfDone: "Das PDF wurde gespeichert.",
    pdfDeclined: "Das Speichern wurde abgebrochen.",
    pdfError: "Das PDF konnte nicht erstellt werden. Bitte versuche es noch einmal.",
    pdfNote: "Das PDF entsteht nur auf deinem Gerät. Deine Antworten werden dabei nicht übermittelt.",
    pdfFilename: "14-Fragen-fuer-dich-Auswertung.pdf",
    pdfFooter: "14 Fragen für dich · Systemische Praxis Horn"
  };

  global.BC_CONTENT = { approved: approved, ui: ui, bookingUrl: "https://calendly.com/julianehorn/30min", /* bestätigt von Juliane Horn, 07.12.2026 */
    legalUrl: "https://systemischepraxishorn.de/impressum/" /* Impressum, neue Adresse von Juliane Horn, 23.12.2026 */ };
})(typeof window !== "undefined" ? window : globalThis);
