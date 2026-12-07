// Factual directory; sources: https://gcatholic.org/churches/data/basDE and /cathDE.
// IDs are stable; coordinates are approximate locality centres, not surveyed entrances.
const rawB=`vierzehnheiligen|Basilika Vierzehnheiligen|Bad Staffelstein|BY|Bamberg|50.11|11.05|1897
berlin-johannes|St.-Johannes-Basilika|Berlin|BE|Deutsches Militärordinariat|52.49|13.40|1906|K
altoetting-anna|Basilika St. Anna|Altötting|BY|Passau|48.23|12.68|1913
ettal|Basilika Mariä Himmelfahrt|Ettal|BY|München und Freising|47.57|11.09|1920
trier-matthias|Basilika St. Matthias|Trier|RP|Trier|49.74|6.64|1920
koeln-gereon|St. Gereon|Köln|NW|Köln|50.94|6.95|1920
koeln-ursula|St. Ursula|Köln|NW|Köln|50.95|6.96|1920
kevelaer|Marienbasilika|Kevelaer|NW|Münster|51.58|6.25|1923
worms|Wormser Dom St. Peter|Worms|RP|Mainz|49.63|8.36|1923
bamberg-dom|Bamberger Dom|Bamberg|BY|Bamberg|49.89|10.88|1923|K
speyer-dom|Speyerer Dom|Speyer|RP|Speyer|49.32|8.44|1925|K
seligenstadt|Basilika St. Marcellinus und Petrus|Seligenstadt|HE|Mainz|50.04|8.98|1925
ottobeuren|Basilika St. Alexander und Theodor|Ottobeuren|BY|Augsburg|47.94|10.30|1925
maria-laach|Abteikirche Maria Laach|Maria Laach|RP|Trier|50.40|7.25|1926
marienstatt|Abteikirche Marienstatt|Streithausen-Marienstatt|RP|Limburg|50.68|7.82|1927
berlin-hedwig|St.-Hedwigs-Kathedrale|Berlin|BE|Berlin|52.52|13.39|1927|K
ilbenstadt|Basilika St. Peter und Paul|Niddatal-Ilbenstadt|HE|Mainz|50.29|8.76|1928
bingen|Basilika St. Martin|Bingen am Rhein|RP|Mainz|49.97|7.89|1930
niederaltaich|Basilika St. Mauritius|Niederaltaich|BY|Passau|48.77|13.02|1931
xanten|Xantener Dom St. Viktor|Xanten|NW|Münster|51.66|6.45|1936
tuntenhausen|Wallfahrtsbasilika Mariä Himmelfahrt|Tuntenhausen|BY|München und Freising|47.94|12.01|1942
goessweinstein|Basilika zur Heiligsten Dreifaltigkeit|Gößweinstein|BY|Bamberg|49.77|11.34|1948
pruem|Salvatorbasilika|Prüm|RP|Trier|50.21|6.42|1950
berlin-rosenkranz|Rosenkranz-Basilika|Berlin-Steglitz|BE|Berlin|52.46|13.32|1950
trier-liebfrauen|Liebfrauenkirche|Trier|RP|Trier|49.76|6.64|1951
koeln-severin|St. Severin|Köln|NW|Köln|50.92|6.96|1953
werl|Wallfahrtsbasilika Mariä Heimsuchung|Werl|NW|Paderborn|51.55|7.91|1953
konstanz|Konstanzer Münster|Konstanz|BW|Freiburg|47.66|9.18|1955
bonn|Bonner Münster|Bonn|NW|Köln|50.73|7.10|1956
weingarten|Basilika St. Martin und Oswald|Weingarten|BW|Rottenburg-Stuttgart|47.81|9.65|1956
aschaffenburg|Stiftsbasilika St. Peter und Alexander|Aschaffenburg|BY|Würzburg|49.98|9.15|1958
trier-paulin|St. Paulin|Trier|RP|Trier|49.76|6.65|1958
sankt-wendel|Wendalinusbasilika|St. Wendel|SL|Trier|49.47|7.17|1960
steinfeld|Basilika Steinfeld|Kall-Steinfeld|NW|Aachen|50.50|6.56|1960
wallduern|Wallfahrtsbasilika St. Georg|Walldürn|BW|Freiburg|49.58|9.37|1962
hildesheim-godehard|Basilika St. Godehard|Hildesheim|NI|Hildesheim|52.14|9.95|1963
ellwangen|Basilika St. Vitus|Ellwangen|BW|Rottenburg-Stuttgart|48.96|10.13|1964
regensburg-emmeram|St. Emmeram|Regensburg|BY|Regensburg|49.02|12.09|1964
regensburg-alte-kapelle|Basilika Unserer Lieben Frau zur Alten Kapelle|Regensburg|BY|Regensburg|49.02|12.10|1964
ingolstadt|Liebfrauenmünster|Ingolstadt|BY|Eichstätt|48.76|11.42|1964
koeln-kapitol|St. Maria im Kapitol|Köln|NW|Köln|50.93|6.96|1965
koeln-aposteln|St. Aposteln|Köln|NW|Köln|50.94|6.95|1965
altenstadt|Basilika St. Michael|Altenstadt bei Schongau|BY|Augsburg|47.82|10.88|1965
duesseldorf-suitbertus|St. Suitbertus|Düsseldorf-Kaiserswerth|NW|Köln|51.30|6.74|1967
waldsassen|Stiftsbasilika Waldsassen|Waldsassen|BY|Regensburg|50.00|12.31|1969
kempten|Basilika St. Lorenz|Kempten|BY|Augsburg|47.73|10.31|1969
birnau|Wallfahrtskirche Birnau|Uhldingen-Mühlhofen|BW|Freiburg|47.75|9.22|1971
benediktbeuern|Basilika St. Benedikt|Benediktbeuern|BY|Augsburg|47.71|11.40|1972
moenchengladbach|Münster St. Vitus|Mönchengladbach|NW|Aachen|51.19|6.43|1973
augsburg-ulrich|St. Ulrich und Afra|Augsburg|BY|Augsburg|48.36|10.90|1973
knechtsteden|Basilika Knechtsteden|Dormagen-Knechtsteden|NW|Köln|51.08|6.76|1974
duesseldorf-lambertus|St. Lambertus|Düsseldorf|NW|Köln|51.23|6.77|1974
saarbruecken|Basilika St. Johann|Saarbrücken|SL|Trier|49.23|7.00|1975
bethen|Wallfahrtsbasilika St. Marien|Cloppenburg-Bethen|NI|Münster|52.87|8.06|1977
scheyern|Basilika Mariä Himmelfahrt und Heilig Kreuz|Scheyern|BY|München und Freising|48.50|11.46|1979
dillingen|Basilika St. Peter|Dillingen an der Donau|BY|Augsburg|48.58|10.50|1979|C
amberg|Basilika St. Martin|Amberg|BY|Regensburg|49.44|11.86|1980
gerresheim|Basilika St. Margareta|Düsseldorf-Gerresheim|NW|Köln|51.24|6.86|1982
osterhofen|Basilika St. Margareta|Osterhofen-Altenmarkt|BY|Passau|48.69|13.02|1982
straubing|Basilika St. Jakob|Straubing|BY|Regensburg|48.88|12.57|1989
koblenz|Basilika St. Kastor|Koblenz|RP|Trier|50.36|7.60|1991
wiblingen|Basilika St. Martin|Ulm-Wiblingen|BW|Rottenburg-Stuttgart|48.36|9.99|1993
marienweiher|Wallfahrtsbasilika Mariä Heimsuchung|Marktleugast-Marienweiher|BY|Bamberg|50.17|11.63|1993
werden|Basilika St. Ludgerus|Essen-Werden|NW|Essen|51.39|7.00|1993
koeln-kunibert|St. Kunibert|Köln|NW|Köln|50.95|6.96|1998
hannover|Basilika St. Clemens|Hannover|NI|Hildesheim|52.37|9.73|1998
wemding|Wallfahrtsbasilika Maria Brünnlein|Wemding|BY|Eichstätt|48.88|10.72|1998
landshut|Basilika St. Martin|Landshut|BY|München und Freising|48.54|12.15|2001
fritzlar|Dom St. Peter|Fritzlar|HE|Fulda|51.13|9.27|2004
neuss|Quirinus-Münster|Neuss|NW|Köln|51.20|6.69|2009
kiedrich|Basilika St. Valentinus und Dionysius|Kiedrich|HE|Limburg|50.04|8.08|2010
herrieden|Stiftsbasilika St. Vitus und Deocar|Herrieden|BY|Eichstätt|49.23|10.50|2010
herzfeld|Basilika St. Ida|Lippetal-Herzfeld|NW|Münster|51.66|8.16|2011
wuppertal|Basilika St. Laurentius|Wuppertal|NW|Köln|51.26|7.14|2013
boppard|Basilika St. Severus|Boppard|RP|Trier|50.23|7.59|2014
duderstadt|Basilika St. Cyriakus|Duderstadt|NI|Hildesheim|51.51|10.26|2015
wechselburg|Basilika Heilig Kreuz|Wechselburg|SN|Dresden-Meißen|51.00|12.77|2018
ochsenhausen|Basilika St. Georg|Ochsenhausen|BW|Rottenburg-Stuttgart|48.07|9.95|2019
reichenau|Münster St. Maria und Markus|Reichenau-Mittelzell|BW|Freiburg|47.70|9.06|2023`;
const rawK=`aachen-dom|Aachener Dom|Aachen|NW|Aachen|50.78|6.08|K
augsburg-dom|Augsburger Dom|Augsburg|BY|Augsburg|48.37|10.90|K
muenchen-ukrainisch|Kathedrale Maria Schutz und St. Andreas|München|BY|Apostolische Exarchie Deutschland und Skandinavien|48.12|11.58|K
dresden-dom|Kathedrale Ss. Trinitatis (Hofkirche)|Dresden|SN|Dresden-Meißen|51.05|13.74|K
bautzen|Dom St. Petri|Bautzen|SN|Dresden-Meißen|51.18|14.42|C
eichstaett-dom|Dom St. Salvator|Eichstätt|BY|Eichstätt|48.89|11.18|K
erfurt-dom|Erfurter Dom|Erfurt|TH|Erfurt|50.98|11.03|K
essen-dom|Essener Münster|Essen|NW|Essen|51.46|7.01|K
freiburg-dom|Freiburger Münster|Freiburg im Breisgau|BW|Freiburg|48.00|7.85|K
fulda-dom|Fuldaer Dom St. Salvator|Fulda|HE|Fulda|50.55|9.68|K
goerlitz-dom|Kathedrale St. Jakobus|Görlitz|SN|Görlitz|51.14|14.98|K
hamburg-dom|St. Marien-Dom|Hamburg|HH|Hamburg|53.56|10.01|K
schwerin|Propsteikirche St. Anna|Schwerin|MV|Hamburg|53.63|11.41|C
hildesheim-dom|Hildesheimer Mariendom|Hildesheim|NI|Hildesheim|52.15|9.95|K
koeln-dom|Kölner Dom|Köln|NW|Köln|50.94|6.96|K
limburg-dom|Limburger Dom|Limburg an der Lahn|HE|Limburg|50.39|8.07|K
magdeburg-dom|Kathedrale St. Sebastian|Magdeburg|ST|Magdeburg|52.13|11.63|K
mainz-dom|Mainzer Dom St. Martin|Mainz|RP|Mainz|50.00|8.27|K
muenchen-dom|Frauenkirche|München|BY|München und Freising|48.14|11.57|K
freising|Freisinger Mariendom|Freising|BY|München und Freising|48.40|11.75|C
muenster-dom|St.-Paulus-Dom|Münster|NW|Münster|51.96|7.63|K
osnabrueck-dom|Dom St. Peter|Osnabrück|NI|Osnabrück|52.28|8.04|K
paderborn-dom|Paderborner Dom|Paderborn|NW|Paderborn|51.72|8.76|K
passau-dom|Dom St. Stephan|Passau|BY|Passau|48.57|13.47|K
regensburg-dom|Regensburger Dom St. Peter|Regensburg|BY|Regensburg|49.02|12.10|K
rottenburg-dom|Dom St. Martin|Rottenburg am Neckar|BW|Rottenburg-Stuttgart|48.48|8.94|K
stuttgart|Domkirche St. Eberhard|Stuttgart|BW|Rottenburg-Stuttgart|48.78|9.18|C
trier-dom|Trierer Dom St. Peter|Trier|RP|Trier|49.76|6.64|K
wuerzburg-dom|Würzburger Dom St. Kilian|Würzburg|BY|Würzburg|49.79|9.93|K`;
const STATES={BW:'Baden-Württemberg',BY:'Bayern',BE:'Berlin',BB:'Brandenburg',HB:'Bremen',HH:'Hamburg',HE:'Hessen',MV:'Mecklenburg-Vorpommern',NI:'Niedersachsen',NW:'Nordrhein-Westfalen',RP:'Rheinland-Pfalz',SL:'Saarland',SN:'Sachsen',ST:'Sachsen-Anhalt',SH:'Schleswig-Holstein',TH:'Thüringen'};
const CATEGORIES={K:'Kathedrale',C:'Konkathedrale',B:'Basilica minor',E:'Weitere Kirche'};
const CATALOG=[...rawB.split('\n').map(l=>{let [id,name,city,state,diocese,lat,lon,year,extra]=l.split('|');return {id,name,city,state:STATES[state],diocese,lat:+lat,lon:+lon,year:+year,types:extra?['B',extra]:['B']}}),...rawK.split('\n').map(l=>{let [id,name,city,state,diocese,lat,lon,type]=l.split('|');return {id,name,city,state:STATES[state],diocese,lat:+lat,lon:+lon,types:[type]}})];
