/*
 * AUSWERTUNGSTEXTE – Version 3  ·  STATUS: ZUR PRÜFUNG (noch nicht freigegeben)
 *
 * Alle Texte in dieser Datei sind neu formuliert und müssen von Juliane Horn
 * geprüft und freigegeben werden. Die freigegebenen Texte (Fragen, Bereichstexte,
 * Reflexionsfragen, Abschluss) stehen unverändert in content.js.
 *
 * Platzhalter:  {in}   = Beziehungskontext im Dativ, z. B. "in deiner Partnerschaft"
 *               {acc}  = Beziehungskontext im Akkusativ, z. B. "deine Partnerschaft"
 *               {list} = Aufzählung (automatisch)
 *               {behaviour} = Verhaltensbeschreibung eines Bereichs, Nebensatz nach "wenn du …"
 *               {sense} = Körperempfindung
 */
(function (global) {
  "use strict";

  var T = {};

  /* ---------- Überschriften der Ergebnisseite ---------- */
  T.sections = [
    "Das zeigt sich in deinen Antworten",
    "Muster, die dir vertraut sein könnten",
    "Wie ihr euch gegenseitig beeinflussen könnt",
    "Was dein Körper dir zeigen könnte",
    "Was dich stärken kann",
    "Für die kommenden Tage"
  ];

  /* ---------- Beziehungskontext (Reihenfolge wie in content.js) ---------- */
  T.contexts = [
    { in: "in deiner Partnerschaft", acc: "deine Partnerschaft",
      nuance: "In Partnerschaften zeigen sich Muster oft in ganz alltäglichen Momenten." },
    { in: "in der Beziehung zu deinem Elternteil", acc: "die Beziehung zu deinem Elternteil",
      nuance: "Beziehungen zu Eltern haben eine lange Geschichte. Manche Reaktionen sind über Jahre gewachsen und fühlen sich deshalb selbstverständlich an." },
    { in: "in der Beziehung zu diesem Familienmitglied", acc: "die Beziehung zu diesem Familienmitglied",
      nuance: "In Familien werden Rollen oft früh verteilt und wirken manchmal bis heute nach." },
    { in: "in dieser Freundschaft", acc: "diese Freundschaft",
      nuance: "Gerade in Freundschaften kann es heikel wirken, Unterschiede oder eigene Wünsche anzusprechen." },
    { in: "in dieser Beziehung", acc: "diese Beziehung",
      nuance: "Jede bedeutsame Beziehung hat ihre eigenen ungeschriebenen Regeln." }
  ];

  /* ---------- 1. Zusammenfassung ---------- */
  T.summary = {
    opening: "Du hast an {acc} gedacht.",
    relevantTwo: "Besonders deutlich werden die Themen {list}.",
    relevantOne: "Besonders deutlich wird das Thema {list}.",
    relevantMore: "Auch {list} spielt eine Rolle.",
    relevantMorePlural: "Auch {list} spielen eine Rolle.",
    mediumOnly: "Deine Antworten liegen meist bei „manchmal“. Die beschriebenen Verhaltensweisen kennst du, sie bestimmen {acc} aber nicht durchgängig. Viel scheint von der Situation abzuhängen.",
    mediumLow: "Deine Antworten bewegen sich zwischen „selten“ und „manchmal“. Manches kennst du, anderes kaum. Viel scheint von der Situation abzuhängen.",
    lowOnly: "Die beschriebenen Verhaltensweisen kommen {in} nach deinen Antworten eher selten vor. Vielleicht erlebst du schwierige Momente auf andere Weise, als hier beschrieben. Die offenen Fragen weiter unten können dir helfen, genauer hinzuschauen.",
    allUnclear: "Viele der beschriebenen Situationen konntest du {in} nicht einschätzen, oder sie sind nicht vorgekommen. Statt einer Auswertung findest du weiter unten Impulse zum Hinschauen.",
    someNa: "Einige Aussagen konntest du nicht einschätzen. Dazu findest du weiter unten Beobachtungsimpulse.",
    closing: "Das sind mögliche Muster, keine festen Eigenschaften. Nimm dir davon, was für dich stimmig ist."
  };

  /* ---------- Bereichstexte ---------- */
  T.areas = {
    verantwortung: {
      headline: "Du kümmerst dich, oft bevor jemand fragt",
      recognize: "Vielleicht kennst du das: Du bist gedanklich schon bei der Lösung, während dein Gegenüber noch vom Problem erzählt.",
      singleHeadline: { 1: "Du bist schnell bei der Lösung", 2: "Du übernimmst, was eigentlich nicht deins ist" },
      single: {
        1: "Steht dein Gegenüber vor einem Problem, bist du gedanklich oft schon bei der Lösung, auch ungefragt. Das zeugt von Engagement, kann deinem Gegenüber aber die Gelegenheit nehmen, eigene Wege zu finden.",
        2: "Du übernimmst Aufgaben, die du eigentlich gern bei deinem Gegenüber sehen würdest. Das geht oft schneller, kann auf Dauer aber ein stilles Ungleichgewicht schaffen, das sich als Ärger oder Erschöpfung zeigt."
      },
      medium: "Hin und wieder übernimmst du Verantwortung, die nicht unbedingt deine wäre.",
      mediumQ: "In welchen Situationen übernimmst du {in} Verantwortung für dein Gegenüber, und wann lässt du sie bei ihm? Was ist in diesen Momenten anders?",
      lowQ: "Was geschieht in dir, wenn dein Gegenüber ein Problem selbst löst oder eine Aufgabe auf eigene Weise erledigt?",
      lowRes: "Vertrauen in die Fähigkeiten deines Gegenübers, klare Absprachen, die Erlaubnis, nicht alles lösen zu müssen.",
      observe: "Was passiert in dir, wenn dein Gegenüber ein Problem hat oder eine Aufgabe liegen bleibt?",
      loop: "Je schneller du Lösungen anbietest, desto weniger muss dein Gegenüber selbst aktiv werden. Das bestätigt wiederum den Eindruck, dass ohne dich wenig passiert.",
      behaviour: "für dein Gegenüber eine Lösung suchst oder eine Aufgabe übernimmst",
      daily: "Wenn dein Gegenüber in den nächsten Tagen ein Problem schildert, frag einmal nach, bevor du eine Lösung anbietest: „Möchtest du einen Rat, oder soll ich einfach zuhören?“ Beobachte, was dann bei dir und bei deinem Gegenüber passiert."
    },
    anpassen: {
      headline: "Du stellst deine Sicht zurück, um die Verbindung zu halten",
      recognize: "Vielleicht kennst du das: Ein kritischer Einwand deines Gegenübers genügt, und du fragst dich, ob du richtig liegst.",
      singleHeadline: { 3: "Ein Einwand, und du zweifelst", 4: "Du behältst deine Meinung lieber für dich" },
      single: {
        3: "Stellt dein Gegenüber eine deiner Entscheidungen infrage, gerät deine eigene Sicherheit ins Wanken. Seine Sicht scheint für dich großes Gewicht zu haben.",
        4: "Wenn du einen Konflikt befürchtest, behältst du deine Meinung lieber für dich. Das sorgt kurzfristig für Ruhe, doch dein Gegenüber erfährt nicht, wie du die Dinge siehst."
      },
      medium: "Manchmal passt du dich an oder beginnst zu zweifeln, in anderen Situationen vertrittst du deine Sicht.",
      mediumQ: "Wann bleibst du {in} bei deiner Meinung, auch wenn dein Gegenüber anders denkt, und wann fällt es dir schwerer? Was unterscheidet diese Situationen?",
      lowQ: "Wie gehst du damit um, wenn dein Gegenüber eine andere Meinung hat als du?",
      lowRes: "Klarheit darüber, was dir wichtig ist, das Vertrauen, dass eure Verbindung Unterschiede aushält, Menschen, die deine Sicht ernst nehmen.",
      observe: "Wenn ihr unterschiedlicher Meinung seid: Was denkst du, was spürst du, was tust du?",
      loop: "Hältst du deine Sicht zurück, geht dein Gegenüber womöglich davon aus, dass du einverstanden bist. Du fühlst dich weniger gesehen, und das Zurückhalten verfestigt sich.",
      behaviour: "deine Meinung zurückhältst oder an deiner Entscheidung zu zweifeln beginnst",
      daily: "Achte in den nächsten Tagen auf einen Moment, in dem du deine Meinung zurückhältst. Du musst nichts ändern. Nimm nur wahr, was du gern gesagt hättest und was dich davon abgehalten hat."
    },
    beduerfnisse: {
      headline: "Deine Bedürfnisse kommen oft zuletzt",
      recognize: "Vielleicht kennst du das: Du merkst, dass du eine Pause bräuchtest, und machst trotzdem weiter, ohne etwas zu sagen.",
      singleHeadline: { 5: "Um etwas zu bitten, fällt dir schwer", 6: "Bei gemeinsamen Entscheidungen gibst du nach" },
      single: {
        5: "Wenn du Zeit für dich oder Unterstützung brauchst, fällt es dir schwer, das anzusprechen. Vielleicht hoffst du, dass dein Gegenüber es von selbst bemerkt.",
        6: "Bei gemeinsamen Entscheidungen stellst du deine Wünsche zurück, sobald dein Gegenüber andere Vorstellungen hat. Das macht vieles leichter, doch deine Wünsche kommen in euren Entscheidungen dann kaum vor."
      },
      medium: "Mal sprichst du deine Bedürfnisse an, mal stellst du sie zurück.",
      mediumQ: "Wann fällt es dir {in} leichter, um Unterstützung oder Zeit für dich zu bitten, und wann behältst du es lieber für dich?",
      lowQ: "Wie zeigst du deinem Gegenüber, was du brauchst, und wie reagiert es darauf?",
      lowRes: "ein Gespür für eigene Grenzen, gute Erfahrungen mit Bitten, feste Zeiten nur für dich.",
      observe: "Woran merkst du, dass du etwas brauchst, und was machst du dann damit?",
      loop: "Sprichst du deine Bedürfnisse selten aus, kann dein Gegenüber sie kaum berücksichtigen. Es rechnet weniger damit, dass du etwas brauchst, und das macht es dir noch schwerer, dich zu melden.",
      behaviour: "deine eigenen Wünsche zurückstellst oder nicht ansprichst, was du brauchst",
      daily: "Sprich in den nächsten Tagen einen kleinen Wunsch aus, etwa nach einer Pause oder nach Unterstützung bei einer Kleinigkeit. Beobachte, wie es dir damit geht und wie dein Gegenüber reagiert."
    },
    kontrolle: {
      headline: "Du behältst lieber die Fäden in der Hand",
      recognize: "Vielleicht kennst du das: Ein Plan gerät ins Wanken, und du beginnst sofort, alles neu zu ordnen.",
      singleHeadline: { 7: "Du schaust lieber noch einmal nach", 8: "Wenn Pläne kippen, ordnest du neu" },
      single: {
        7: "Übernimmt dein Gegenüber eine Aufgabe, schaust du genau hin, wie sie erledigt wird. Für dein Gegenüber kann sich das wie fehlendes Vertrauen anfühlen, auch wenn du es anders meinst.",
        8: "Laufen Pläne anders als erwartet, legst du den weiteren Ablauf möglichst genau fest. Das gibt dir Halt, lässt aber wenig Raum für Spontaneität oder die Ideen deines Gegenübers."
      },
      medium: "Manchmal behältst du gemeinsame Abläufe genau im Blick, manchmal kannst du Dinge laufen lassen.",
      mediumQ: "In welchen Situationen kannst du {in} Dinge laufen lassen, und wann wird dir der Überblick wichtig?",
      lowQ: "Was hilft dir, wenn sich Pläne ändern oder dein Gegenüber Dinge anders angeht als du?",
      lowRes: "Gelassenheit, Humor, das Vertrauen, dass es auch anders gut werden kann.",
      observe: "Was geschieht in dir, wenn Pläne sich ändern oder dein Gegenüber etwas anders macht als du?",
      loop: "Je mehr du Abläufe im Blick behältst, desto eher lehnt sich dein Gegenüber zurück oder fühlt sich bevormundet. Beides kann dein Bedürfnis nach Überblick weiter verstärken.",
      behaviour: "einen Ablauf festlegen oder überprüfen möchtest",
      daily: "Überlass in den nächsten Tagen eine kleine Aufgabe ganz deinem Gegenüber, ohne nachzusehen. Beobachte, was in dir passiert und wie es ausgeht."
    },
    rueckversicherung: {
      headline: "Du suchst Gewissheit, wenn es still wird",
      recognize: "Vielleicht kennst du das: Eine Antwort bleibt aus, und deine Gedanken kreisen darum, was das bedeuten könnte.",
      singleHeadline: { 9: "Wenn es still wird, suchst du nach Zeichen", 10: "Du möchtest Dinge lieber gleich klären" },
      single: {
        9: "Zieht sich dein Gegenüber zurück, suchst du nach Zeichen, ob zwischen euch noch alles in Ordnung ist, etwa in einer kurzen Nachricht oder einem Tonfall. Das zeigt, wie wichtig dir die Verbindung ist.",
        10: "Bleibt ein Konflikt ungeklärt, suchst du erneut das Gespräch, auch wenn dein Gegenüber zunächst Abstand braucht. Dir bringt Klärung Ruhe, deinem Gegenüber vielleicht gerade der Abstand."
      },
      medium: "Manchmal suchst du Rückversicherung, wenn etwas ungeklärt ist, manchmal kannst du die Ungewissheit stehen lassen.",
      mediumQ: "Wann kannst du {in} eine ungeklärte Situation eine Weile stehen lassen, und wann wird das Bedürfnis nach Klärung drängend?",
      lowQ: "Was hilft dir, wenn zwischen euch etwas offen bleibt oder dein Gegenüber Abstand braucht?",
      lowRes: "Vertrauen in eure gemeinsame Geschichte, Dinge, die dich beruhigen, Menschen, mit denen du sprechen kannst.",
      observe: "Was geschieht in dir, wenn dein Gegenüber sich zurückzieht oder etwas zwischen euch offen bleibt?",
      loop: "Je mehr du Klärung suchst, desto mehr Abstand braucht dein Gegenüber vielleicht, und je mehr es sich zurückzieht, desto größer wird deine Unsicherheit. Dabei sucht ihr beide eigentlich Ruhe.",
      behaviour: "nach Zeichen suchst, ob zwischen euch alles in Ordnung ist, oder erneut das Gespräch suchst",
      daily: "Wenn dein Gegenüber in den nächsten Tagen stiller ist als sonst, warte einen Moment, bevor du nachfragst. Beobachte, welche Gedanken auftauchen und was dir hilft, sie stehen zu lassen."
    },
    rueckzug: {
      headline: "Du brauchst Abstand, wenn es emotional wird",
      recognize: "Vielleicht kennst du das: Ein Gespräch wird hitzig, und du merkst, dass du nur noch raus willst.",
      singleHeadline: { 11: "Wenn es emotional wird, gehst du raus", 12: "Du machst es lieber mit dir selbst aus" },
      single: {
        11: "Wird ein Gespräch emotional, beendest du es, ohne zu vereinbaren, wann ihr weitersprecht. Das verschafft dir Luft, lässt dein Gegenüber aber im Ungewissen.",
        12: "Beschäftigt dich etwas in eurer Beziehung, machst du es lieber mit dir selbst aus. Das hilft dir beim Sortieren, doch dein Gegenüber erfährt wenig davon, was in dir vorgeht."
      },
      medium: "Manchmal brauchst du Abstand, wenn es emotional wird, manchmal bleibst du im Gespräch.",
      mediumQ: "Wann bleibst du {in} auch in emotionalen Momenten im Kontakt, und wann brauchst du Abstand?",
      lowQ: "Was brauchst du, um in emotionalen Momenten im Gespräch zu bleiben oder wieder hineinzufinden?",
      lowRes: "kurze Pausen mit klarer Rückkehr, das Wissen um eigene Grenzen, ein Gegenüber, das zuhört.",
      observe: "Was tust du, wenn ein Gespräch intensiv wird oder dich etwas zwischen euch beschäftigt?",
      loop: "Ziehst du dich zurück, um dich zu sortieren, erlebt dein Gegenüber das vielleicht als Distanz und fragt umso mehr nach oder zieht sich selbst zurück. So wird es schwerer, wieder ins Gespräch zu finden.",
      behaviour: "dich aus einem Gespräch zurückziehst oder etwas mit dir selbst ausmachst",
      daily: "Wenn du in den nächsten Tagen Abstand brauchst, probiere einen Satz wie: „Ich brauche kurz Zeit, lass uns heute Abend weiterreden.“ Beobachte, wie dein Gegenüber darauf reagiert und wie es dir damit geht."
    }
  };

  /* ---------- 2. Beziehungsmuster ---------- */
  T.patterns = {
    veryStrong: "Beide Aussagen hast du mit „sehr häufig“ beantwortet. Dieses Muster scheint dir {in} sehr vertraut.",
    contrastLow: "Die zweite Aussage dieses Bereichs trifft eher selten zu. Das Thema zeigt sich also vor allem in bestimmten Situationen.",
    mediumHeading: "Mal so, mal anders",
    emptyLow: "Keines der beschriebenen Muster zeigt sich in deinen Antworten als wiederkehrend. Die offenen Fragen weiter unten laden dich ein, deine eigenen Wege genauer anzuschauen.",
    emptyUnclear: "Für eine Beschreibung von Mustern liegen zu wenige Einschätzungen vor. Die Beobachtungsimpulse weiter unten helfen dir, genauer hinzuschauen."
  };

  /* ---------- 3. Wechselwirkungen ---------- */
  T.systemic = {
    intro: "Muster entstehen im Zusammenspiel. So könnten deine Antworten zusammenhängen:",
    loopTitle: "Ein Kreislauf, der sich einspielen kann",
    pairs: {
      "verantwortung+anpassen": { title: "Viel tragen, wenig mitbestimmen", text: "Du übernimmst Verantwortung und passt dich zugleich an, wenn dein Gegenüber anderer Meinung ist. Du trägst viel, oft aber nach den Vorstellungen des anderen. Das kann anstrengend sein, ohne dass es jemand sieht." },
      "verantwortung+beduerfnisse": { title: "Viel geben, wenig erbitten", text: "Du kümmerst dich viel und stellst eigene Wünsche zurück. Dein Gegenüber gewöhnt sich womöglich an diese Verteilung, ohne zu ahnen, was sie dich kostet." },
      "verantwortung+kontrolle": { title: "Alles im Blick, alles bei dir", text: "Du übernimmst Verantwortung und schaust zugleich, wie Dinge erledigt werden. So wird es für dein Gegenüber schwer, selbst Zuständigkeit zu übernehmen, und je weniger es übernimmt, desto mehr scheint es auf dich anzukommen." },
      "verantwortung+rueckversicherung": { title: "Kümmern, um verbunden zu bleiben", text: "Du bist für dein Gegenüber da und suchst Klärung, wenn es sich zurückzieht. Kümmern und Klären können Wege sein, die Verbindung zu sichern. Manchmal ist das mehr Zuwendung, als dein Gegenüber gerade annehmen kann." },
      "verantwortung+rueckzug": { title: "Verlässlich im Alltag, schwer erreichbar im Gefühl", text: "Im Alltag übernimmst du viel, in emotionalen Momenten ziehst du dich eher zurück. Vielleicht fühlst du dich beim Handeln sicherer als beim Sprechen über Gefühle. Dein Gegenüber erlebt dich dann als verlässlich und zugleich schwer erreichbar." },
      "anpassen+beduerfnisse": { title: "Harmonie, die dich etwas kostet", text: "Du hältst Meinung und Wünsche eher zurück. Das schafft Harmonie, doch dein Gegenüber bekommt ein unvollständiges Bild von dir und kann deine Vorstellungen kaum berücksichtigen." },
      "anpassen+kontrolle": { title: "Nachgeben im Gespräch, Halt in der Organisation", text: "Bei Meinungsverschiedenheiten gibst du eher nach, bei Abläufen behältst du die Dinge lieber im Griff. Vielleicht holst du dir über die Organisation die Sicherheit zurück, die dir im direkten Austausch fehlt." },
      "anpassen+rueckversicherung": { title: "Die Verbindung nicht gefährden", text: "Du passt dich an und suchst Rückversicherung, wenn etwas unklar ist. Beides kann dem Wunsch dienen, die Verbindung nicht zu gefährden. Dabei rückt deine eigene Position leicht in den Hintergrund." },
      "anpassen+rueckzug": { title: "Konflikten aus dem Weg gehen", text: "Du hältst deine Meinung zurück und ziehst dich zurück, wenn es emotional wird. So kommen Unterschiede zwischen euch selten auf den Tisch und können sich still ansammeln." },
      "beduerfnisse+kontrolle": { title: "Für dich sorgen, ohne zu bitten", text: "Eigene Wünsche stellst du eher zurück, Abläufe behältst du dagegen gern im Blick. Vielleicht ist die Organisation ein Bereich, in dem du für dich sorgen kannst, ohne um etwas bitten zu müssen." },
      "beduerfnisse+rueckversicherung": { title: "Wünsche zurückhalten aus Sorge um die Nähe", text: "Du stellst Bedürfnisse zurück und suchst Rückversicherung, wenn die Verbindung unsicher wirkt. Vielleicht steckt die Sorge dahinter, dass eigene Wünsche die Beziehung belasten. Gerade diese Zurückhaltung kann aber Distanz schaffen." },
      "beduerfnisse+rueckzug": { title: "Vieles bleibt unsichtbar", text: "Du machst Belastendes eher mit dir selbst aus und sprichst auch Bedürfnisse selten an. Für dein Gegenüber bleibt so vieles unsichtbar, auch das, was es vielleicht gern für dich tun würde." },
      "kontrolle+rueckversicherung": { title: "Sicherheit herstellen", text: "Du suchst Orientierung, indem du Abläufe festlegst und dich der Verbindung vergewisserst. Für dein Gegenüber kann das nach wenig Spielraum klingen und Rückzug auslösen, der deine Unsicherheit wiederum verstärkt." },
      "kontrolle+rueckzug": { title: "Steuern oder ausweichen", text: "Bei Abläufen hältst du gern die Fäden in der Hand, in emotionalen Gesprächen gehst du eher auf Abstand. Vielleicht sind das zwei Wege, mit Unsicherheit umzugehen: das Planbare steuern, dem schwer Steuerbaren ausweichen." },
      "rueckversicherung+rueckzug": { title: "Nähe suchen, Abstand brauchen", text: "Mal suchst du Klärung, mal ziehst du dich zurück. Vielleicht kennst du beides: den Wunsch nach Gewissheit und das Bedürfnis, dich zu schützen, wenn es zu viel wird. Für dein Gegenüber ist dann schwer zu erkennen, was du gerade brauchst, manchmal auch für dich selbst." }
    },
    medium: "Deine Antworten deuten eher auf wechselnde Reaktionen hin als auf feste Abläufe. Spannend ist, was in den Situationen anders ist: Wer tut was, und wie reagiert der andere darauf?",
    low: "Wiederkehrende Abläufe der beschriebenen Art zeigen sich in deinen Antworten kaum. Trotzdem kann es aufschlussreich sein, darauf zu achten, wie ihr euch gegenseitig beeinflusst: Was tust du, wenn dein Gegenüber angespannt ist, und was tut es, wenn du es bist?",
    unclear: "Da du viele Situationen nicht einschätzen konntest, lassen sich hier keine Wechselwirkungen beschreiben. Manche Muster werden erst sichtbar, wenn man bewusst auf sie achtet."
  };

  /* ---------- 4. Körperwahrnehmung (Reihenfolge wie Frage 13) ---------- */
  T.body = {
    phrases: ["Anspannung im Körper", "eine Veränderung deiner Atmung", "Unruhe", "Druck oder Enge", "Müdigkeit oder Schwere", null, "etwas anderes, das du selbst am besten beschreiben kannst"],
    noticed: "Wenn dich {in} etwas emotional beschäftigt, bemerkst du {list}.",
    /* Welche Muster zu welcher Empfindung besonders passen könnten (für die Zuordnung der Hypothesen) */
    affinity: [
      ["kontrolle", "verantwortung", "anpassen", "rueckversicherung", "beduerfnisse", "rueckzug"],
      ["rueckversicherung", "anpassen", "rueckzug", "kontrolle", "verantwortung", "beduerfnisse"],
      ["rueckversicherung", "kontrolle", "verantwortung", "anpassen", "rueckzug", "beduerfnisse"],
      ["beduerfnisse", "anpassen", "verantwortung", "rueckzug", "kontrolle", "rueckversicherung"],
      ["verantwortung", "beduerfnisse", "rueckzug", "anpassen", "kontrolle", "rueckversicherung"],
      null,
      ["rueckzug", "beduerfnisse", "anpassen", "verantwortung", "kontrolle", "rueckversicherung"]
    ],
    hypothesis: [
      "Möglicherweise spannt sich dein Körper besonders dann an, wenn du {behaviour}.",
      "Vielleicht verändert sich deine Atmung gerade in Momenten, in denen du {behaviour}.",
      "Die Unruhe könnte mit Situationen zusammenhängen, in denen du {behaviour}.",
      "Druck oder Enge könnten sich zeigen, wenn du {behaviour}.",
      "Müdigkeit oder Schwere könnten ein Hinweis darauf sein, wie viel Kraft es dich kostet, wenn du {behaviour}.",
      null,
      "Was du sonst bemerkst, zeigt sich vielleicht besonders, wenn du {behaviour}."
    ],
    generic: [
      "Achte darauf, in welchen Situationen sich dein Körper anspannt.",
      "Achte darauf, in welchen Momenten sich deine Atmung verändert.",
      "Achte darauf, wann genau die Unruhe einsetzt.",
      "Achte darauf, wann Druck oder Enge entstehen.",
      "Achte darauf, nach welchen Begegnungen du Müdigkeit oder Schwere spürst.",
      null,
      "Achte darauf, wann sich das bemerkbar macht, was du wahrnimmst."
    ],
    hypoNote: "Das sind Vermutungen. Ob sie für dich stimmen, kannst nur du spüren.",
    littleOnly: "Du nimmst kaum körperliche Veränderungen wahr, wenn dich {in} etwas beschäftigt. Körperliche Signale sind manchmal leise oder zeigen sich erst mit Abstand. Vielleicht magst du nach der nächsten emotionalen Situation kurz nachspüren, auch noch etwas später.",
    littleAlso: "Gleichzeitig nimmst du oft kaum körperliche Veränderungen wahr. Vielleicht sind die Signale leise oder zeigen sich nur in bestimmten Situationen.",
    none: "Bei dieser Frage hast du nichts ausgewählt. Auch das ist eine Information. Vielleicht magst du in den nächsten Tagen darauf achten, wie dein Körper reagiert, wenn dich {in} etwas emotional beschäftigt."
  };

  /* ---------- 5. Ressourcen ---------- */
  T.resources = {
    q14: "Bei der letzten Frage hast du an Momente gedacht, in denen du {in} anders reagierst als gewohnt. Solche Momente zeigen: Muster sind veränderbar.",
    lowHeading: "Offene Fragen",
    lowResLabel: "Mögliche Ressourcen:",
    mediumHeading: "Wenn es mal so, mal anders ist",
    observeHeading: "Beobachtungsimpulse",
    observeIntro: "Einige Situationen konntest du nicht einschätzen, oder sie sind nicht vorgekommen. Das sagt nichts darüber aus, wie du mit ihnen umgehst. Diese Fragen laden zum Beobachten ein, ohne zu bewerten:",
    general: "Wer oder was unterstützt dich dabei, in schwierigen Momenten {in} gut für dich zu sorgen?"
  };

  /* ---------- 6. Für die kommenden Tage ---------- */
  T.transfer = {
    low: "Achte in den nächsten Tagen auf einen Moment mit deinem Gegenüber, der sich gut angefühlt hat. Was hast du da getan, und was hat dein Gegenüber getan?",
    unclear: "Nimm dir für die nächsten Tage eine der Situationen aus dem Fragebogen vor, die du nicht einschätzen konntest. Achte darauf, ob sie vorkommt und was dann in dir passiert.",
    bodyAdd: "Achte dabei auch auf deinen Körper, zum Beispiel auf {sense}.",
    bodyAddLittle: "Achte dabei auch darauf, ob sich in deinem Körper etwas regt, vielleicht erst später.",
    senses: ["Anspannung", "deine Atmung", "Unruhe", "Druck oder Enge", "Müdigkeit oder Schwere", null, "das, was du sonst bemerkst"]
  };

  global.BC_FEEDBACK = T;
})(typeof window !== "undefined" ? window : globalThis);
