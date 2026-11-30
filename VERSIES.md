# Versies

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
