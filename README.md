# Probelauf Datenblatt

Online-Formular, das im Browser ein PDF im Aufbau der Papiervorlage erzeugt und per E-Mail verschickt. Nur für erfundene Daten.

- `index.html`: Formular, Unterschriftsfeld und Versand
- `datenblatt.js`: Felder und Position der Antworten im PDF
- `vorlage.js`: Texte, Linien und Kästchen der Papiervorlage
- `fonts.js`: Schrift Carlito (SIL Open Font License)
- `jspdf.umd.min.js`: jsPDF 4.2.1 (MIT)

Der Versand läuft über FormSubmit und ist nur für den Probelauf gedacht. Vor dem Echtbetrieb ist er durch den Server der Schule zu ersetzen.

Variante über die eigene E-Mail: Mit `#mail=<Adresse als base64url>` in der Webadresse erzeugt die Seite nur das PDF. Am Handy geben die Eltern es über das Teilen-Menü an ihre E-Mail-App weiter und setzen die kopierte Adresse ein. Am Computer speichern sie es und hängen es an die vorausgefüllte E-Mail an. Ohne diesen Zusatz gilt der Versand über FormSubmit.
