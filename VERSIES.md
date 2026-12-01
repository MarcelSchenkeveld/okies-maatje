# Versies

## 1.1.13 (01-12-2026)

- In de prompt voor de uitlegger staat nu "Ik zit in het afstudeersemester Creative Marketing Concepts (CMC)" in plaats van "Creative Marketing (CMC)" (verzoek Marcel 01-12-2026).
- Versienummer achter de bestanden naar `?v=1.1.13`.

## 1.1.12 (30-11-2026)

- De naam van de opleiding is nu "Creative Marketing Concepts" in plaats van "Commerciële Economie" (verzoek Marcel 30-11-2026). Dat geldt voor de footer, de contextzin van de prompt in de leerroute ("Ik ben vierdejaarsstudent Creative Marketing Concepts (afstudeersemester, Fontys)") en de README. "Commerciële koers" in KB1 blijft staan, net als "commercial".
- Versienummer achter de bestanden naar `?v=1.1.12`.

## 1.1.11 (30-11-2026)

- De prompt-iconen (rol, context, instructie, voorbeeld) staan nu ook op twee nieuwe plekken (verzoek Marcel 30-11-2026):
  - Onder "Bekijk de hele beslisboom" bij Kiezen staat het blok "Instrueer scherp" uit beslisboom v2.4. Het toont de vier promptdelen in blauwe vakjes, elk met zijn icoon in een wit rondje vóór de titel.
  - Het bijschrift onder de prompt ("Vier promptdelen: …") heeft bij elk woord een klein icoon op teksthoogte.
- Versienummer achter de bestanden naar `?v=1.1.11`.

## 1.1.10 (30-11-2026)

- Overzicht en PDF, kolom Rol: icoon en rolnaam blijven op één regel (`.tabel .rolnaam{white-space:nowrap}`). Eerder brak bij 7 van de 9 rollen de naam onder het icoon (bevinding M van Iris, besluit Marcel 30-11-2026). De regel geldt alleen in de tabel, zodat de lange rolzin in een onderdeel gewoon blijft afbreken.
- Versienummer achter de bestanden naar `?v=1.1.10`.

## 1.1.9 (30-11-2026)

- Elke AI-rol heeft overal zijn icoon, dezelfde als in de oKIES-beslisboom v2.4. Dat geldt voor de rolknoppen en de rolzin in een onderdeel, de kop van Instrueren, de status in de lijst, de kolom Rol in het overzicht en de PDF, de regel met het standaardadvies, de beslisboom, en in de leerroute voor de rollenlijsten, de rolknoppen en de zin bij Instrueren (besluit Marcel 30-11-2026). De iconen staan in `rollen.js` en nemen de tekstkleur over. "Kopieer als tekst" en de prompts blijven zonder icoon.
- Versienummer achter de bestanden naar `?v=1.1.9`.

## 1.1.8 (30-11-2026)

- Startscherm: onder de knop StudentStart staat "Voor de StudentStart: je incheck-presentatie, wikipagina en reflectie. 7 onderdelen." in plaats van "Oefenen in de workshop: ...". Zo noemt alleen Startdocument de workshop (restpunt Iris, besluit Marcel 30-11-2026).
- Versienummer achter de bestanden naar `?v=1.1.8`.

## 1.1.7 (30-11-2026)

Vijf kleine UX-punten van Iris op de studentroute van 1-12-2026:

- A. Instrueren: zonder keuze staat er "Beantwoord eerst vraag 1 en 2 bij Kiezen. Dan zie je hier wat je doet."; bij samen of uitbesteden zonder rol "Kies bij Kiezen eerst een rol. Dan staat hier je prompt om te kopiëren." De zelf-doen-tekst staat er alleen nog bij zelf doen.
- B. Na het opknippen staan je stappen onder elkaar als tikbare rijen (minstens 44px hoog), bijvoorbeeld "03.1 trends ordenen ›", met erboven "Open een stap en kies per stap: vraag 1 en 2, een rol en waarom." Na toevoegen blijft de cursor in het veld.
- C. De knop in het onderdeel heet "+ Eigen stap toevoegen", zoals in draaiboek en slides; de knop onderaan de lijst heet "+ Losse stap toevoegen". De uitleg bij de lijst noemt beide.
- D. Een deelstap toont bij Ontleden bij welk onderdeel hij hoort, met wat de assessor daar wil zien en wat van jou moet zijn, en krijgt de leeruitkomst van dat onderdeel (chip, criterium en de waarschuwing bij leren min).
- K. Startscherm (Marcel): de kop boven de keuze is "Aan de slag met je eigen product"; Startdocument heeft als ondertitel "Hier vul je je eigen project in. Workshop: begin hier. 10 onderdelen."; de leerkaart begint met "Liever eerst de methode leren?"; de voorbeeldkaart met "Alleen bekijken: een voorbeeld." en de zin "Hierin kun je niets invullen." Op de telefoon staat het blok "Aan de slag met je eigen product" boven de leerkaart.
- F. Prompt van een deelstap: "Het criterium" krijgt de tekst van de leeruitkomst van het onderdeel (via D), in plaats van een leeg vakje. Bij een losse stap staat er "[plak het criterium uit je beoordelingsformulier]". Andere rollen hebben bij een deelstap geen lege invulplekken; wat open blijft, staat als [invulplek] voor de student.
- E. "Kopieer als tekst": "Leren ?, snelheid ?, kwaliteit ?." valt weg als de student bij de drie vragen niets aanklikte.

## 1.1.6 (30-11-2026)

Een onderdeel opknippen in eigen stappen (vraag Merel, besluit Marcel 30-11-2026):

- In elk onderdeel staat bij Ontleden een veld "Is dit onderdeel groot? Knip het op in je eigen stappen." met de knop "Knip dit onderdeel op: + stap". Daaronder staan de stappen die je al toevoegde, als links.
- Zo'n deelstap staat in de lijst direct onder zijn onderdeel, ingesprongen met een verbindingslijn, en krijgt een nummer als 03.1. Het onderdeel zelf staat dan over de hele breedte. De naam begint met de korte naam van het onderdeel, bijvoorbeeld "Externe analyse: trends ordenen".
- Een deelstap werkt als een eigen stap uit 1.1.5: geen standaardadvies, geen rol vooraf, alleen "Waarom deze keuze?". Vorige en Volgende lopen via de deelstappen; in het overzicht, de PDF en "Kopieer als tekst" staat hij ingesprongen onder zijn onderdeel.
- Het veld onderaan de lijst blijft voor losse stappen; die staan achteraan en tellen door (11, 12 ...). De uitleg bij de lijst verwijst naar het nieuwe veld.
- In het voorbeeld zie je alleen de onderdelen van de voorbeeldstudent, niet je eigen stappen.
- Bij een eigen stap of deelstap staat geen leeg uitklapblok "Criterium" meer.
- PDF: het knipveld wordt niet afgedrukt, en niet-gekozen kaarten in de lijst zijn op papier weer leesbaar (donkere tekst; die was wit op wit).
- Bekend, voor Iris: heeft een onderdeel in de rechterkolom deelstappen (bijvoorbeeld 02), dan staat het onderdeel ervoor op brede schermen alleen op zijn rij.
- Keuzes bij eigen stappen worden voortaan bewaard per stap in plaats van per plek in de lijst. Keuzes bij losse eigen stappen uit een ouder tabblad komen niet mee.
- Versienummer achter de bestanden naar `?v=1.1.6`.

## 1.1.5 (30-11-2026)

Vier kleine punten uit de oefening van Merel in 1.1.4 (besluit Marcel 30-11-2026):

- Een eigen stap heeft geen standaardadvies meer. Er staat dus geen regel "Standaardadvies" en geen veld "Waarom kies jij anders?"; alleen "Waarom deze keuze?" blijft. In de lijst staat bij een eigen stap zonder keuze geen pil.
- Bij een eigen stap staat geen rol vooraf aangeklikt bij samen met AI of uitbesteden: de student kiest zelf. Bij zelf doen blijft feedbackgever als mogelijke hulp staan.
- Overzicht: "Bij het startdocument kun je dit bij het onderdeel methode zetten: zo maak je je methode transparant." De zin over de LAB-coach is weg.
- Bij zelf doen: "vraag feedback aan een medestudent of je coach".
- Versienummer achter de bestanden naar `?v=1.1.5`.

## 1.1.4 (30-11-2026)

- Startdocument staat overal voor StudentStart: de keuze op het startscherm (Startdocument links), de knoppen met voorbeelden, de knoppen aan het eind van de leerroute en de beschrijvingen in `index.html` en de leerroute. Alleen de volgorde is veranderd (besluit Marcel 30-11-2026: de workshop van 1-12-2026 richt zich op het startdocument).
- Versienummer achter de bestanden naar `?v=1.1.4`.

## 1.1.3 (26-11-2026)

- Het versienummer staat achter de css- en js-bestanden in `index.html` (`?v=1.1.3`). Na een update toont de browser meteen de nieuwe versie, in plaats van tot tien minuten de oude uit zijn geheugen.

## 1.1.2 (26-11-2026)

Twee kleine punten uit de review van Iris (ernst laag):

- B1: bij het afdrukken van een onderdeel of de lijst is de chip met de leeruitkomst (KB1, PL) weer zichtbaar; hij werd wit op wit.
- B6: eindigt je invoer op een punt, vraagteken of uitroepteken, dan staat er in de prompt geen extra punt meer achter (geen ".." of "?.").

## 1.1.1 (26-11-2026)

- In een onderdeel staan de blokken in de volgorde o K I E S, net als in de leerroute: Spelregels ("Mag dit erin?") staat achteraan, na Evalueren. Het spoor bovenaan volgt dezelfde volgorde (besluit Marcel 26-11-2026).
- In het blok Instrueren een verwijzing naar Spelregels: "Voordat je iets in je chatbot plakt: check bij Spelregels of het erin mag." Niet zichtbaar in de PDF.

## 1.1.0 (26-11-2026)

Nieuwe vormgeving "Speelveld" (v0.3, ontwerp Iris, besluit Marcel 26-11-2026). Teksten, werking en opslag per tabblad zijn gelijk aan 1.0.0.

- `thema.css` toegevoegd, geladen na `stijl.css`: donker speelveld, lichte speelkaarten, de vijf letters o K I E S als speltegels.
- Startscherm met de tegels in plaats van het logo, en "Leer de methode" naast de keuze voor StudentStart of startdocument.
- Onderdelenlijst als levelkaarten met nummer, naam met leeruitkomst en status.
- Onderdeel met een spoor bovenaan (o K S I E, de volgorde van de blokken) en vijf blokken met elk hun tegel; de drie vragen staan in het blok Kiezen.
- Overzicht met drie tellers (zelf, samen met AI, uitbesteed).
- De PDF blijft wit en zakelijk; de kleur van aanpak, leeruitkomst en privacy komt nu ook mee als de printoptie voor achtergronden uit staat.
- Rustige animaties, uit bij Beweging beperken.

## 1.0.0 (26-11-2026)

Eerste publieke versie, voor de workshop AI van CMC jaar 4 op 1 december 2026. Gebaseerd op de klikbare schets v0.5 (26-11-2026), met dezelfde functies:

- StudentStart (7 onderdelen) en startdocument (10 onderdelen), met eigen stappen;
- per onderdeel de beslisboom, rol, waaromregel, afwijken van het advies met één regel waarom, de drie vragen, de privacycheck volgens oKIES en een vooraf ingevulde prompt;
- overzicht met patroon en werkwijze in vijf regels (regel 1 vooringevuld), opslaan als PDF en kopiëren als tekst;
- leerroute in acht stappen en een uitgewerkt voorbeeld per sjabloon;
- bewaren per tabblad (sessionStorage), met een waarschuwing bij sluiten.

Wijzigingen ten opzichte van de schets:

- opgesplitst in `index.html`, `stijl.css`, `inhoud.js`, `leerroute.js` en `app.js`;
- conceptbalk weg; versienummer in de voettekst;
- de open notitie over een AI-tool in de leerroute vervangen door de toolneutrale regel;
- regel 1 van de werkwijze loopt mee met de keuzes, tot de student hem zelf aanpast;
- in de PDF komen ingevulde tekstvakken volledig mee en staat de voorbeeldbalk niet meer;
- op de telefoon staan ja en nee naast elkaar en is het overzicht een lijst in plaats van een brede tabel;
- namen van eigen stappen worden veilig weergegeven; "Kopieer prompt" in de leerroute meldt het als kopiëren mislukt;
- afkortingen als CIMO en BIEB blijven hoofdletters in de prompts; de stap komt ook in de rolregel van de leerroute;
- onderdelen in de lijst zijn met het toetsenbord te openen.
