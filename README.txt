KIRCHENSAMMLER – Version 1.0.0
================================
Persönliche, installierbare Web-App (PWA), ohne Konto oder Synchronisierung.

1. INSTALLATION AUF DEM IPHONE (WINDOWS GENÜGT)
-----------------------------------------------
Die ZIP-Datei vollständig entpacken. Die App besteht aus statischen Dateien.
Für die Installation ist einmalig eine HTTPS-Webadresse nötig. Eine kostenlose
Möglichkeit ist GitHub Pages (https://github.com).

1) Ein kostenloses GitHub-Konto anlegen, sofern nicht vorhanden.
2) Ein neues öffentliches Repository namens kirchensammler erstellen.
3) Im Repository über Add file > Upload files die Dateien aus dem entpackten
   Ordner hochladen (index.html muss direkt im Hauptverzeichnis liegen, nicht
   in einem weiteren Unterordner). Commit changes wählen.
4) Settings > Pages öffnen. Unter Build and deployment "Deploy from a branch"
   wählen, Branch main und / (root) auswählen, Save anklicken.
5) Sobald GitHub Pages die URL anzeigt, diese auf dem iPhone in Safari öffnen.
   Normalerweise lautet sie https://BENUTZERNAME.github.io/kirchensammler/.
6) In Safari das Teilen-Menü öffnen und "Zum Home-Bildschirm" wählen.
   Falls angeboten, "Als Web-App öffnen" eingeschaltet lassen. Hinzufügen.
7) Über das neue App-Symbol starten. Bei bestehender Internetverbindung die
   App einmal vollständig laden, damit der Offline-Cache eingerichtet wird.
8) Test: Flugmodus einschalten und die App erneut öffnen. Die Sammlung und
   persönlichen Einträge sollten weiterhin verfügbar sein. Apple Karten und
   externe Links benötigen eine Internetverbindung.

Nur die PROGRAMMDATEIEN werden auf GitHub hochgeladen. Die Besuchsdaten,
Fotos und eigenen Kirchen speichert die App ausschließlich lokal im Browser
(IndexedDB). Sicherungsdateien niemals ins öffentliche Repository hochladen.
Die App ist technisch auch über andere statische HTTPS-Hosts nutzbar.

2. VERWENDUNG
---------------
Übersicht: Fortschritt, letzte Einträge, Zugriff auf Kategorien.
Sammlung: suchen und nach Kategorie, Bundesland, Bistum und Status filtern.
Kirche öffnen > Besuch eintragen: Datum (optional), Notiz und Fotos auswählen,
Speichern. Auch ein Eintrag ohne Datum markiert die Kirche als besucht.
Weitere Besuche über denselben Knopf. Bestehende Besuche bearbeiten/löschen.
Eigene Kirche über + Kirche hinzufügen, bei Bedarf auch außerhalb Deutschlands.
Bearbeiten: Namen, Adressen, Region, Bistum und Koordinaten korrigieren.
Karte: schematische Deutschlandkarte; Markierungen sind näherungsweise und
können mehrere Kirchen enthalten. Apple Karten sucht nach Name und Ort.
Statistik: Kategorien werden separat gezählt, Gesamtsumme ohne Duplikate.

3. SICHERUNG – WICHTIG
-----------------------
Zahnrad > Sicherung exportieren. Über das Teilen-Menü z. B. "In Dateien
sichern" wählen und die JSON-Datei in iCloud Drive oder extern sichern.
Import: Zahnrad > Sicherung wiederherstellen > JSON-Datei auswählen.
Ein Import ersetzt den derzeitigen persönlichen Datenbestand vollständig.
Vor einem Import unbedingt den aktuellen Stand sichern.
Die Sicherung enthält Fotos, Notizen, Besuche, eigene Kirchen und Änderungen.
Die Datei ist unverschlüsselt; nicht öffentlich teilen.
Web-App-Daten können durch iOS, Löschen von Website-Daten oder Entfernen der
App verloren gehen. Der Speicher ist an Webadresse und Browser/App-Kontext
gebunden. Daher regelmäßig sichern, insbesondere vor Änderungen des Hosts.
Nicht darauf verlassen, dass Safari und die Home-Bildschirm-App ihre lokalen
Daten teilen. Möglichst immer über das App-Symbol arbeiten.

4. DATEN UND EINSCHRÄNKUNGEN DIESER VERSION
-------------------------------------------
108 unterschiedliche Kirchen: 29 Kathedralen (27 Diözesen plus deutsches
Militärordinariat und ukrainisch-katholische Exarchie), 5 Konkathedralen,
79 Basilicae minores. 5 Überschneidungen sind zusammengeführt.
St. Godehard Hildesheim ist als Basilika enthalten, nicht als Konkathedrale
(ehemalige/zeitweilige Prokathedrale). Andere ehemalige Kathedralen sind nur
als Basiliken enthalten, wenn sie den entsprechenden Titel tragen.
Quellen: https://gcatholic.org/churches/data/cathDE
https://gcatholic.org/churches/data/basDE (Stand 31.12.2025)
https://de.wikipedia.org/wiki/Liste_der_Basiliken_der_römisch-katholischen_Kirche
Die Namen sind teilweise gebräuchliche Kurzbezeichnungen. Ortskoordinaten
sind näherungsweise; exakte Straßenadressen und lizenzgeprüfte Stockfotos
sind in dieser Version nicht enthalten. Adressen können ergänzt werden.
Eigene Fotos werden auf 1600 Pixel längste Seite als JPEG komprimiert.
Nicht jedes HEIC-Format ist in jedem Browser lesbar; ggf. JPEG auswählen.
Die Offline-Karte ist schematisch und keine Navigationskarte.
Syntaxprüfung und isolierte Tests für Katalog, Suche, Mehrfachzuordnung und
Sicherungsvalidierung erfolgreich. Ein End-to-End-Browsertest war durch die
Ausführungsumgebung blockiert; auf einem echten iPhone noch nicht geprüft.

5. AKTUALISIERUNGEN
--------------------
Die Kirchen-IDs in catalog.js müssen stabil bleiben. Eine neue Version der
App kann über dieselbe HTTPS-Adresse bereitgestellt werden. Beim Update den
Cache-Namen in sw.js erhöhen. Vor Updates immer die persönlichen Daten
exportieren. Der Katalog selbst wird nicht aus dem Internet nachgeladen.
