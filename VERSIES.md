# Versies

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
