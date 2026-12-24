// Felder des Datenblatts und Aufbau des PDFs, nach der Word-Vorlage der Schule.
(() => {
  const JN = ['Ja', 'Nein'];
  // Zusätze: kurz = Name des Schritts, mehr = Feld erscheint erst nach Antippen dieses Textes,
  // weg = Text zum Wegnehmen (das Feld muss dann ausgefüllt oder weggenommen werden), jn = Ja/Nein in einer Zeile.
  const jahr = (y) => {
    const k = 'kg' + y.slice(2, 4), wenn = [k, 'Ja'];
    return [
      { id: k, label: 'Besuchsjahr ' + y, typ: 'radio', opt: JN, jn: 1, trenn: y !== '2024/25' },
      { id: k + 'mon', label: 'Wie viele Monate?', typ: 'zahl', max: 12, halb: 1, wenn },
      { id: k + 'std', label: 'Stunden pro Woche, ca.', typ: 'zahl', max: 60, halb: 1, wenn },
      { id: k + 'spr', label: 'Sprachförderung pro Woche, ca. wie oft?', typ: 'zahl', max: 20, wenn },
    ];
  };
  const elternteil = (p, titel, von) => ({ titel, felder: [
    { id: p + 'name', label: 'Name', typ: 'text' },
    { id: p + 'geb', label: 'Geburtsdatum', typ: 'datum' },
    { id: p + 'tel', label: 'Telefonnummer', typ: 'tel' },
    { id: p + 'mail', label: 'E-Mail', typ: 'email' },
    { id: p + 'beruf', label: 'Beruf', typ: 'text' },
    { id: p + 'adr', label: 'Adresse ' + von, typ: 'text', mehr: 'Andere Adresse als das Kind', weg: 'Doch dieselbe Adresse wie das Kind' },
  ] });

  const SCHRITTE = [
    { kurz: 'Kind', titel: 'Angaben zum Kind', gruppen: [
      { titel: 'Name und Geburt', felder: [
        { id: 'vorname', label: 'Vorname(n)', typ: 'text', pflicht: 1 },
        { id: 'nachname', label: 'Nachname', typ: 'text', pflicht: 1 },
        { id: 'geschlecht', label: 'Geschlecht', typ: 'radio', opt: ['männlich', 'weiblich'] },
        { id: 'geb', label: 'Geburtsdatum', typ: 'datum', pflicht: 1 },
        { id: 'gebort', label: 'Geburtsort', typ: 'text', halb: 1 },
        { id: 'gebstaat', label: 'Geburtsstaat', typ: 'text', halb: 1 },
      ] },
      { titel: 'Staatsbürgerschaft, Sprache, Religion', felder: [
        { id: 'staat1', label: 'Staatsbürgerschaft', typ: 'text' },
        { id: 'staat2', label: 'Zweite Staatsbürgerschaft', typ: 'text', mehr: 'Zweite Staatsbürgerschaft hinzufügen' },
        { id: 'sprache1', label: 'Erstsprache', typ: 'text' },
        { id: 'sprache2', label: 'Zweitsprache', typ: 'text', mehr: 'Zweitsprache hinzufügen' },
        { id: 'religion', label: 'Religionsbekenntnis', typ: 'text' },
      ] },
      { titel: 'Wohnadresse', felder: [
        { id: 'adresse', label: 'Straße und Hausnummer', typ: 'text' },
        { id: 'ort', label: 'PLZ und Ort', typ: 'text', hilfe: 'Auch die Gemeinde, wenn sie abweicht' },
      ] },
      { titel: 'Versicherung', felder: [
        { id: 'svnr', label: 'Sozialversicherungsnummer', typ: 'svnr', hilfe: '10 Ziffern, auf der e-card des Kindes' },
      ] },
    ] },
    { kurz: 'Eltern', titel: 'Eltern und Erziehungsberechtigte', text: 'Bitte so angeben, dass wir Sie im Notfall erreichen.', gruppen: [
      { titel: 'Wer ist erziehungsberechtigt?', felder: [
        { id: 'erz', label: 'Erziehungsberechtigt', typ: 'radio', opt: ['beide Elternteile', 'Mutter', 'Vater', 'andere Person'], breite: '130px', still: 1 },
        { id: 'erzwer', label: 'Name der Person', typ: 'text', wenn: ['erz', 'andere Person'] },
      ] },
      elternteil('m', 'Mutter', 'der Mutter'), elternteil('v', 'Vater', 'des Vaters'),
    ] },
    { kurz: 'Gesundheit, Familie', titel: 'Weitere Angaben zum Kind', text: 'Nur ausfüllen, was zutrifft.', gruppen: [
      { titel: 'Gesundheit und Förderung', felder: [
        { id: 'krank', label: 'Schulrelevante Krankheiten', typ: 'lang', hilfe: 'Allergien, Operationen, Unverträglichkeiten …' },
        { id: 'besonder', label: 'Besonderheiten', typ: 'mehrfach', opt: ['Sehschwäche', 'Sprachfehler', 'Hörschwäche', 'Sonstiges'], breite: '130px' },
        { id: 'sonst', label: 'Sonstige Besonderheit', typ: 'text', wenn: ['besonder', 'Sonstiges'] },
        { id: 'foerder', label: 'Außerschulische Fördermaßnahmen', typ: 'lang', hilfe: 'Heilpädagogische Familie, Ergotherapie, Logopädie …' },
      ] },
      { titel: 'Familie und Schulbeginn', felder: [
        { id: 'geschw', label: 'Geschwister (Name, Alter)', typ: 'lang' },
        { id: 'pflicht', label: 'Errechnetes Geburtsdatum laut Mutter-Kind-Pass', typ: 'datum', mehr: 'Wunsch nach geändertem Schulpflichtbeginn' },
        { id: 'vorschule', label: 'Überlegungen zu Vorschule oder häuslichem Unterricht', typ: 'lang', mehr: 'Vorschule oder häuslicher Unterricht' },
      ] },
    ] },
    { kurz: 'Kindergarten', titel: 'Kindergarten', gruppen: [
      { titel: 'Welcher Kindergarten?', felder: [{ id: 'kgname', label: 'Name des Kindergartens', typ: 'text' }] },
      { titel: 'Wann besucht?', felder: [...jahr('2024/25'), ...jahr('2025/26'), ...jahr('2026/27')] },
    ] },
    { kurz: 'Zustimmungen', titel: 'Anmeldungen und Zustimmungen', gruppen: [
      { titel: 'Bitte auswählen', felder: [
        { id: 'reli', label: 'Religion als Freigegenstand', typ: 'radio', opt: JN, jn: 1, hilfe: 'Für Kinder ohne religiöses Bekenntnis' },
        { id: 'jod', label: 'Kaliumjodid-Tabletten im Notfall', typ: 'radio', opt: JN, jn: 1 },
        { id: 'weiter', label: 'Weitergabe von Informationen zur Schulreife bzw. „Übergabeblatt Sprachentwicklung“ aus dem Kindergarten', typ: 'radio', opt: JN, jn: 1 },
      ] },
      { titel: 'Schulische Tagesbetreuung', felder: [
        { id: 'betr', label: 'Anmeldung', typ: 'radio', opt: JN, jn: 1, hilfe: 'Nur zur Orientierung' },
        { id: 'tage', label: 'Anzahl Betreuungstage', typ: 'radio', opt: ['1', '2', '3', '4', '5'], breite: '44px', wenn: ['betr', 'Ja'] },
      ] },
    ] },
  ];

  const TESTDATEN = {
    vorname: 'Testkind Mia', nachname: 'Muster', geschlecht: 'weiblich', geb: '2021-03-14', gebort: 'Musterstadt', gebstaat: 'Österreich',
    staat1: 'Österreich', religion: 'ohne Bekenntnis', sprache1: 'Deutsch', sprache2: 'Türkisch', svnr: '0000 140321',
    adresse: 'Beispielweg 1', ort: '0000 Musterdorf', erz: 'beide Elternteile',
    mname: 'Ayşe Muster', mgeb: '1990-05-02', mtel: '0000 111111', mmail: 'mutter@example.com', mberuf: 'Tischlerin',
    vname: 'Jörg Muster', vgeb: '1988-11-23', vtel: '0000 222222', vmail: 'vater@example.com', vberuf: 'Koch',
    krank: 'Erdnussallergie (erfunden)', besonder: ['Sehschwäche'], foerder: 'Logopädie seit Herbst (erfunden)', geschw: 'Emil Muster, 9 Jahre',
    kgname: 'Kindergarten Musterdorf',
    kg24: 'Ja', kg24mon: '10', kg24std: '20', kg24spr: '0', kg25: 'Ja', kg25mon: '10', kg25std: '25', kg25spr: '1',
    kg26: 'Ja', kg26mon: '4', kg26std: '25', kg26spr: '1', ortunter: 'Musterdorf', reli: 'Ja', jod: 'Ja', weiter: 'Ja', betr: 'Ja', tage: '3',
  };

  const datum = (s) => /^\d{4}-\d\d-\d\d$/.test(s || '') ? s.split('-').reverse().join('.') : (s || '');

  // Flächen für die Antworten auf dem Originalformular, in Punkt: [Seite, x, oben, Breite, Höhe].
  const L1 = 72.8, L2 = 303.1, W1 = 222, W2 = 222;
  const FLAECHEN = {
    vorname: [0, L1, 121, W1, 43], nachname: [0, L2, 121, 113, 43],
    geb: [0, L1, 178, W1, 43], gebort: [0, L2, 178, W2, 43],
    staat1: [0, L1, 236, W1, 40], gebstaat: [0, L2, 236, W2, 40], staat2: [0, L1, 291, W1, 40],
    religion: [0, L1, 346, W1, 40], sprache1: [0, L2, 346, 113, 40], sprache2: [0, 424.2, 346, 101, 40],
    svnr: [0, L1, 400, W1, 40], adresse: [0, L1, 454.5, W1, 41], ort: [0, L2, 454.5, W2, 41],
    erzwer: [0, 440, 528, 86, 13.5],
    mname: [0, L1, 556, W1, 34], mgeb: [0, 142, 591.5, 150, 15], madr: [0, L2, 556, W2, 49], mkontakt: [0, L1, 623, W1, 35], mberuf: [0, L2, 623, W2, 35],
    vname: [0, L1, 672, W1, 26], vgeb: [0, 142, 699.4, 150, 15], vadr: [0, L2, 672, W2, 41], vkontakt: [0, L1, 727, W1, 40], vberuf: [0, L2, 727, W2, 40],
    krank: [1, L1, 81, W1, 54], sonst: [1, 366, 121.5, 160, 14], foerder: [1, L1, 163, W1, 49], pflicht: [1, L2, 163, W2, 49],
    geschw: [1, L1, 226, W1, 67], vorschule: [1, L2, 226, W2, 67], kgname: [1, L1, 314, W1, 67],
    ortunter: [1, 106, 717, 150, 13], datum: [1, 332, 717, 150, 13],
  };
  // Zahlen stehen auf den Unterstrichen: [Text davor, x, Grundlinie].
  const ZAHLEN = {};
  for (const [j, x, y] of [['25', L2, 337.8], ['24', L1, 422], ['26', L2, 422]]) {
    ZAHLEN[`kg${j}mon`] = ['Wie viel Monate? ', x, y];
    ZAHLEN[`kg${j}std`] = ['Wie viel Stunden pro Woche? Ca ', x, y + 13.45];
    ZAHLEN[`kg${j}spr`] = ['ca. ', x, y + 40.35];
  }
  // Kästchen in der Reihenfolge der Vorlage: [Feld, Antwort].
  const jn = (id) => JN.map((o) => [id, o]);
  const KAESTCHEN = [
    [['geschlecht', 'männlich'], ['geschlecht', 'weiblich'], ['erz', 'beide Elternteile'], ['erz', 'Mutter'], ['erz', 'Vater'], ['erz', 'andere Person']],
    [...['Sehschwäche', 'Sprachfehler', 'Hörschwäche', 'Sonstiges'].map((o) => ['besonder', o]), ...jn('kg25'), ...jn('kg24'), ...jn('kg26'),
      ...jn('reli'), ...jn('jod'), ...jn('weiter'), ...jn('betr'), ...['1', '2', '3', '4', '5'].map((o) => ['tage', o])],
  ];

  // d: Antworten nach Feld-id. unterschrift: {b, h, striche: [[[x, y], …], …]} vom Zeichenfeld.
  // Zeichnet das Formular der Schule nach und setzt die Antworten ein. Zu lange Texte kommen vollständig auf eine Zusatzseite.
  function pdf(d, { jsPDF, fonts, vorlage, unterschrift, heute = new Date() }) {
    const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
    for (const [stil, b64] of Object.entries(fonts)) {
      doc.addFileToVFS(`C-${stil}.ttf`, b64);
      doc.addFont(`C-${stil}.ttf`, 'C', stil);
    }
    const tag = [heute.getDate(), heute.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('.') + '.' + heute.getFullYear();
    const w = { ...d, datum: tag };
    for (const f of ['geb', 'mgeb', 'vgeb', 'pflicht']) w[f] = datum(d[f]);
    for (const p of ['m', 'v']) w[p + 'kontakt'] = [d[p + 'tel'], d[p + 'mail']].filter(Boolean).join('\n');
    const stil = (g, art = 'normal') => doc.setFont('C', art).setFontSize(g);
    const zusatz = [];

    vorlage.forEach((s, seite) => {
      if (seite) doc.addPage();
      for (const [x1, y1, x2, y2, b] of s.l) doc.setLineWidth(b).line(x1, y1, x2, y2);
      for (const [x, y, g, fett, text, breite] of s.t) {
        if (w.erzwer && /^….*\.\.$/.test(text) && seite === 0) continue;
        stil(g, fett ? 'bold' : 'normal');
        doc.text(text, x, y, { charSpace: (breite - doc.getTextWidth(text)) / text.length });
      }
      s.b.forEach(([x, y, schatten], i) => {
        if (schatten) {
          doc.setLineWidth(0.6).rect(x + 0.8, y - 7.7, 6.9, 6.9);
          doc.setFillColor(0).rect(x + 7.7, y - 7, 1.1, 7, 'F').rect(x + 1.8, y - 0.9, 7, 1.1, 'F');
        } else doc.setLineWidth(0.6).rect(x + 1.3, y - 7.8, 7.3, 7.4);
        const [id, antwort] = KAESTCHEN[seite][i];
        if ([].concat(w[id] ?? '').includes(antwort)) {
          const a = schatten ? x + 1.2 : x + 1.7, b = schatten ? y - 7.3 : y - 7.3, k = schatten ? 6.1 : 6.4;
          doc.setLineWidth(1.3).line(a + 0.6, b + 0.6, a + k - 0.6, b + k - 0.6).line(a + k - 0.6, b + 0.6, a + 0.6, b + k - 0.6);
        }
      });
      for (const [id, [auf, x, oben, breite, hoehe]] of Object.entries(FLAECHEN)) {
        const text = String(w[id] ?? '').trim();
        if (auf !== seite || !text) continue;
        let g = 12, z;
        for (; ; g -= 0.5) { z = stil(g).splitTextToSize(text, breite); if (z.length * g * 1.15 <= hoehe || g <= 8) break; }
        const passt = Math.max(1, Math.floor(hoehe / (g * 1.15)));
        if (z.length > passt) {
          zusatz.push([id, text]);
          z = z.slice(0, passt - 1).concat('… vollständiger Text auf Seite 3');
        }
        const mitte = id === 'ortunter' || id === 'datum';
        const y0 = oben + (hoehe - z.length * g * 1.15) / 2 + g * 0.88;
        doc.text(z, mitte ? x + breite / 2 : x, y0, { lineHeightFactor: 1.15, align: mitte ? 'center' : 'left' });
      }
      if (seite === 1) {
        for (const [id, [davor, x, y]] of Object.entries(ZAHLEN)) {
          if (!w[id]) continue;
          const links = x + stil(11).getTextWidth(davor);
          doc.text(String(w[id]), links + 8, y - 0.6, { align: 'center' });
        }
        if (unterschrift?.striche.length) {
          const p = unterschrift.striche.flat(), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
          const x0 = Math.min(...xs), y0 = Math.min(...ys), b = Math.max(...xs) - x0 || 1, h = Math.max(...ys) - y0 || 1;
          const f = Math.min(170 / b, 34 / h, 0.8), ox = 297.6 - (b * f) / 2, oy = 779 - h * f;
          doc.setLineWidth(1.1).setLineCap('round').setLineJoin('round');
          for (const s of unterschrift.striche) {
            const q = s.map(([x, y]) => [ox + (x - x0) * f, oy + (y - y0) * f]);
            if (q.length === 1) q.push([q[0][0] + 0.1, q[0][1]]);
            doc.lines(q.slice(1).map((r, i) => [r[0] - q[i][0], r[1] - q[i][1]]), q[0][0], q[0][1]);
          }
          doc.setLineCap('butt').setLineJoin('miter');
        }
      }
    });

    if (zusatz.length) {
      doc.addPage(); let y = 60;
      const zeile = (t, g, art) => { stil(g, art); for (const z of doc.splitTextToSize(t, 460)) { if (y > 790) { doc.addPage(); y = 60; } doc.text(z, 68, y); y += g * 1.25; } };
      zeile(`Ergänzung zum Datenblatt: ${w.vorname} ${w.nachname}`, 14, 'bold');
      const namen = { mkontakt: 'Mutter: Telefonnummer/E-Mail', vkontakt: 'Vater: Telefonnummer/E-Mail', ortunter: 'Ort' };
      for (const s of SCHRITTE) for (const g of s.gruppen) for (const f of g.felder) namen[f.id] = (/^(Mutter|Vater)$/.test(g.titel || '') ? g.titel + ': ' : '') + f.label;
      for (const [id, text] of zusatz) { y += 12; zeile(namen[id], 11, 'bold'); zeile(text, 11); }
    }
    return doc;
  }
  const dateiname = (d) => 'Datenblatt_' + [d.nachname, d.vorname].map((s) => String(s || '').trim().replace(/[^\p{L}\p{N}-]+/gu, '-')).join('_') + '.pdf';

  const api = { SCHRITTE, TESTDATEN, pdf, dateiname, datum };
  if (typeof module !== 'undefined') module.exports = api; else window.Datenblatt = api;
})();
