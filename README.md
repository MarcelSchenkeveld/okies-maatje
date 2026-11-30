# oKIES-maatje

Een invulhulp bij de oKIES-methode voor studenten van CMC jaar 4 (Creative Marketing Concepts, Fontys). De student loopt de onderdelen van de StudentStart of het startdocument langs en kiest per onderdeel: zelf doen, samen met AI of uitbesteden aan AI. Per onderdeel krijgt de student een advies, de beslisboom, drie vragen (leren, snelheid, kwaliteit), een privacycheck en een kant-en-klare prompt voor de eigen chatbot. Aan het eind staat een overzicht met de werkwijze in vijf regels, op te slaan als PDF of te kopiëren als tekst.

Daarnaast is er een leerroute van acht korte stappen voor wie de methode nog niet kent, en een uitgewerkt voorbeeld van een verzonnen student.

## Privacy

- Geen server, geen account, geen AI in de app, geen analytics en geen verzoeken naar andere sites.
- Wat de student invult, staat alleen in de opslag van het eigen tabblad (sessionStorage). Verversen overleeft het; sluit de student het tabblad, dan is alles weg.
- De app werkt met elke chatbot. De student kiest zelf welke en plakt de prompt daar zelf in.
- De repository bevat geen gegevens van studenten of opdrachtgevers. Het voorbeeld is verzonnen.

## Bestanden

- `index.html`: de pagina.
- `stijl.css`: de basisopmaak, ook voor afdrukken (PDF).
- `thema.css`: de vormgeving "Speelveld" (donker speelveld, lichte kaarten, de letters o K I E S als speltegels), geladen na `stijl.css`. Zonder dit bestand en de tegels in `app.js` is het weer de vormgeving van 1.0.0.
- `inhoud.js`: alle teksten van de sjablonen, onderdelen, prompts en het voorbeeld. Een tekst aanpassen of een onderdeel toevoegen kan hier, zonder de code te raken.
- `rollen.js`: de iconen bij de acht AI-rollen (uit de oKIES-beslisboom v2.4).
- `leerroute.js`: de leerroute en de beslisboom.
- `app.js`: de schermen, de keuzes, het bewaren per tabblad, kopiëren en afdrukken.
- `iconen/`: logo en iconen van oKIES.

Geen framework en geen bouwstap: gewone HTML, CSS en JavaScript.

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000`. Dubbelklikken op `index.html` werkt ook.

## Publicatie

GitHub Pages vanaf de tak `main`, map `/`. Versies staan in `VERSIES.md`. Bij een nieuwe versie pas je het nummer op twee plekken aan: `VERSIE` in `app.js` (voor de voettekst) en `?v=` achter de vijf bestanden in `index.html`. Door dat laatste haalt elke browser na een update meteen de nieuwe bestanden op, in plaats van tot tien minuten de oude te tonen.
