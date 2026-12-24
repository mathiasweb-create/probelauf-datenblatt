# Probelauf Datenblatt

Online-Formular, das im Browser ein PDF im Aufbau der Papiervorlage erzeugt und per E-Mail verschickt. Nur für erfundene Daten.

- `index.html`: Formular, Unterschriftsfeld und Versand
- `datenblatt.js`: Felder und Position der Antworten im PDF
- `vorlage.js`: Texte, Linien und Kästchen der Papiervorlage
- `fonts.js`: Schrift Carlito (SIL Open Font License)
- `andika-*.woff2`: Schrift Andika für die Seite (SIL Open Font License)
- `jspdf.umd.min.js`: jsPDF 4.2.1 (MIT)

Versand: Die Eltern senden das PDF aus ihrer eigenen E-Mail-App, ohne Versanddienst. Am Handy geben sie es über das Teilen-Menü an die App weiter und setzen die kopierte Adresse ein. Am Computer speichern sie es und hängen es an die vorausgefüllte E-Mail an. Die Empfängeradresse steht im QR-Code als `#mail=<Adresse als base64url>`.
