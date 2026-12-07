KIRCHENSAMMLER – Version 1.1.1
================================
Persönliche, installierbare Web-App (PWA), ohne Konto oder Synchronisierung.

1. UPDATE VON VERSION 1.0 / 1.1 – BITTE ZUERST SICHERN
------------------------------------------------
1) Bestehende App über das iPhone-App-Symbol öffnen.
2) Zahnrad > Sicherung exportieren > in Dateien/iCloud Drive speichern.
   Sicherstellen, dass die JSON-Datei wirklich vorhanden ist. NICHT auf GitHub hochladen.
3) Diese ZIP-Datei auf dem Windows-PC entpacken.
4) Im BISHERIGEN GitHub-Repository alle enthaltenen Programmdateien hochladen
   (index.html, app.js, catalog.js, calendar.js, photos.js, extras.js, style.css,
   sw.js, manifest.webmanifest, icon-192.png, icon-512.png). Die alten Dateien
   überschreiben und neue Dateien hinzufügen. Alle müssen im selben Ordner
   wie bisher liegen. README.txt darf ebenfalls hochgeladen werden.
5) Commit changes. In GitHub unter Actions / Pages warten, bis der neue
   Deploy erfolgreich abgeschlossen ist. Die Webadresse NICHT verändern.
6) Auf dem iPhone die bereits installierte App mit Internetverbindung öffnen.
   Anschließend vollständig schließen und erneut öffnen. Der Service Worker
   übernimmt die neue Version. Falls noch die alte Version erscheint, die App
   nochmals bei bestehender Internetverbindung schließen und öffnen.
7) Zahnrad > Über die App: Version 1.1.1. Prüfe Besuche und eigene Fotos.
   Die bisherige Datenbank und alle Kirchen-IDs werden weiterverwendet.
   Die App nicht löschen, Website-Daten nicht löschen, nicht neu installieren.
8) Falls persönliche Daten fehlen: zunächst sicherstellen, dass du dieselbe
   Home-Bildschirm-App geöffnet hast. Dann die zuvor erstellte JSON-Sicherung
   über Einstellungen importieren. Wähle Zusammenführen, falls neue Einträge
   erhalten bleiben sollen, oder vollständiges Wiederherstellen.

Korrektur 1.1.1: Beide Wikimedia-Bildserver werden akzeptiert und offline
zwischengespeichert. Bildbreite 500 px; bei fehlendem Wikipedia-Hauptbild
wird nach dem Wikidata-Bild gesucht. Bei fehlenden Fotos kann in der
Kirchendetailansicht „Erneut laden“ gewählt werden. Keine Änderung der
persönlichen Datenbank.

2. NEUINSTALLATION (FALLS NOCH NICHT INSTALLIERT)
--------------------------------------------------
GitHub Pages: Programmdateien in ein öffentliches Repository hochladen,
Settings > Pages > Deploy from a branch > main / (root). Die HTTPS-Adresse
in Safari öffnen, Teilen > Zum Home-Bildschirm > Als Web-App öffnen.
Nach erstmaliger Online-Nutzung sind Kernfunktionen offline verfügbar.
Nur Programmdateien hochladen, niemals persönliche Sicherungsdateien.

3. NEUE FUNKTIONEN
-------------------
- Sammlung: Kachelansicht standardmäßig, Listenansicht optional. Suche und
  ausklappbare Filter nach Kategorie, Bundesland, Bistum und Besuchsstatus.
- Unbesuchte Kirchen: lizenzgeprüft abrufbares Verzeichnisfoto in Schwarz-Weiß.
  Nach dem ersten Besuch wird das Bild farbig. Sind eigene Fotos vorhanden,
  erscheint automatisch das erste eigene Foto; in der Galerie kann jedes
  eigene Foto als Titelbild gesetzt werden. Löschen des Titelbilds führt zum
  nächsten eigenen Bild bzw. zum Verzeichnisfoto.
- Eigene Fotos: mehrere gleichzeitig auswählen, Standard oder hohe Qualität
  (1600/2400 Pixel längste Seite), Bildunterschrift, Vollbild und Wischgeste.
- Übersicht, Sammlung, Karte, Chronik als vier Hauptbereiche. Statistik über
  die Übersicht; zusätzlich nach Bistum und Kalenderjahr.
- Liturgisches Erscheinungsbild: Regionalkalender, tagesbezogene Farbe,
  optional Rosa und Schwarz. Daten aus eucharistiefeier.de werden bei Öffnen
  für den aktuellen Monat geladen und zwischengespeichert. Offline, sofern
  kein Kalendereintrag vorhanden, wird eine ausdrücklich gekennzeichnete
  Näherung aus Ostertermin, Kirchenjahreszeiten und wichtigen Festen verwendet.
- Karte: schematische Offline-Karte bleibt vorhanden. Auf Wunsch OSM-Karte
  mit lokalen Kirchenmarkierungen, Zoom, Verschieben und Kategorienfilter.
  Standort nur bei „In meiner Nähe“ und nach eigener Freigabe ermitteln;
  Entfernung als Luftlinie. Apple Karten zur Navigation.
- Sicherung: JSON oder ZIP. ZIP enthält Sicherung.json und eigene JPEGs.
  Import aus selbst erzeugter ZIP direkt möglich; bei anders gepackten ZIPs
  bitte Sicherung.json entpacken. Beim Zusammenführen bleiben bestehende
  Besuche mit gleicher ID unverändert, fehlende Besuche werden hinzugefügt.
  Vollständiges Wiederherstellen ersetzt den Datenbestand nach Bestätigung.
- Speicherstatus, automatische Anfrage dauerhaften Speichers, einstellbare
  Sicherungserinnerung in der App. Der letzte Exportzeitpunkt bedeutet nur,
  dass die Datei an das Teilen-/Download-System übergeben wurde; erfolgreiche
  Ablage in iCloud Drive bitte selbst prüfen.

4. QUELLEN UND GRENZEN
----------------------
108 unterschiedliche Kirchen, 29 Kathedralen, 5 Konkathedralen und 79
Basilicae minores. Mehrfachzuordnungen sind zusammengeführt. Basisverzeichnis:
https://gcatholic.org/churches/data/cathDE
https://gcatholic.org/churches/data/basDE
Die Katalog-IDs und grundlegenden Informationen sind gegenüber 1.0 unverändert.
Die 108 zugeordneten Wikipedia-Artikeltitel werden beim Anzeigen der Kirchen
online abgefragt; die Bilddatei wird nur angezeigt, wenn Commons eine geeignete
freie Lizenz ausweist (CC BY, CC BY-SA, CC0 oder Public Domain). Urheber,
Lizenz, Originaldatei werden in der Kirchendetailansicht angegeben.
Bereits geladene Bilder werden nach Möglichkeit im öffentlichen Bildcache
gehalten. Bei fehlender Verbindung, fehlendem Bild, unpassendem Artikel oder
fehlender Lizenz erscheint das Kirchensymbol. Die Artikelzuordnungen und
Fotos konnten nicht vollständig einzeln online verifiziert werden. Es sind
keine 108 fertigen Bilddateien in der ZIP enthalten. Teilweise fehlen exakte
Straßenadressen. Kartenpositionen sind bis zur Übernahme von Wikipedia-
Koordinaten ungefähre Werte. Selbst bearbeitete Koordinaten haben Vorrang.
Kalender: https://www.eucharistiefeier.de/lk/api-hilfe.php
Die Kalenderschnittstelle läuft in einem isolierten Sandbox-Frame, ohne
Zugriff auf persönliche App-Daten. Diözesane Eigenkalender sind nicht enthalten.
OpenStreetMap: https://www.openstreetmap.org/copyright
Wikipedia-Texte: CC BY-SA, Artikel- und Versionsgeschichte als Quellenlink.
Keine persönlichen Fotos oder Besuchsdaten werden an diese Dienste gesendet;
Abrufe öffentlicher Bilder, Karten und Kalender erfolgen online. Der Host
und diese Dienste sehen die normalen HTTP-Verbindungsdaten.
EXIF-Datumserkennung, vollständig redaktionell recherchierte Adressen, Baustile,
Baujahre, eigene Kategorien, Favoriten und PDF-Fotobuch noch nicht enthalten.

5. DATENSICHERHEIT UND TESTS
----------------------------
Die bestehende IndexedDB-Datenbank 'kirchensammler', Version 1, Object Store
'state', Datensatz 'album' bleibt unverändert. Erweiterungen sind optionale
Felder. Vorhandene Fotos werden nicht erneut komprimiert. Die Sicherung
bleibt mit dem bisherigen Format kompatibel, einschließlich neuer Felder.
Nicht darauf verlassen, dass Safari und die Home-Bildschirm-App denselben
Speicher verwenden. App immer über das vorhandene Symbol starten.
Auch dauerhafter Web-Speicher ist kein Ersatz für externe Sicherungen.
JSON-/ZIP-Sicherung enthält persönliche, unverschlüsselte Daten.
Alle JavaScript-Dateien wurden auf Syntaxfehler geprüft. Isolierte Tests:
108 unveränderte IDs, Kategorien, Kalenderberechnung, Verarbeitung älterer
Sicherungen, eigenes Titelbild, Rückfall bei Löschung, Schwarz-Weiß-Logik,
Zusammenführen und ZIP-Erstellung/Import erfolgreich. Ein echter Browser- und
iPhone-Test sowie die Live-Abfrage der externen Dienste waren in der
Entwicklungsumgebung nicht möglich. Vor umfangreicher Nutzung bitte prüfen.
