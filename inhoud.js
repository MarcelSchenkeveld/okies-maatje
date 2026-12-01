// oKIES-maatje: inhoud. Alle teksten van sjablonen, onderdelen, prompts en het uitgewerkte voorbeeld.
// Een tekst aanpassen of een onderdeel toevoegen kan hier, zonder app.js te raken.
const LU={
 KB:'Koers bepalen (trends identificeren en analyseren).',
 KB1:'KB1 Analyse en onderbouwing: op basis van grondige interne en externe analyse een beredeneerde keuze voor een duurzame commerciële koers, en de gekozen methoden verantwoorden.',
 WC:'Waarde creëren (trends en kansen signaleren).',
 WC1:'WC1 Creativiteit en innovatie: relevante innovatiekansen herkennen, originele ideeën genereren en de gekozen oplossingsrichting(en) voor duurzame meervoudige waardecreatie onderbouwen.',
 PL:'Skillset Persoonlijk leiderschap: kritisch denken, nieuwsgierigheid, reflectie, initiatief en verantwoordelijkheid.'};
const ROL={zelf:[],samen:['uitlegger','brainstormer','feedbackgever','oefenmaatje'],uit:['schrijver','vertaler','verbeteraar','samenvatter']};
const NAAM={zelf:'Zelf doen',samen:'Samen met AI',uit:'Uitbesteden aan AI'};
// [naam, LU, standaardaanpak, standaardrol, assessor, van jou, risico, privacy-uitgangsstand]
const S={
studentstart:{naam:'StudentStart',product:'mijn StudentStart (incheck-presentatie en wikipagina)',kern:'De koppeling van concreet naar theorie maak je zelf. AI is sparringpartner op de theorie en oefenmaatje voor de discussie.',ond:[
 ['Uiting of trend kiezen',['KB','PL'],'zelf','brainstormer','Waarom deze uiting jou opviel, en waarom hij relevant is voor medeafstudeerders.','De keuze en je eigen nieuwsgierigheid.','AI kiest het voorbeeld dat iedereen kiest; jouw nieuwsgierigheid is het punt.','G'],
 ['Deskresearch over de uiting',['KB1'],'uit','samenvatter','Deskresearch met bronnen die je zelf hebt geopend.','Welke bronnen je gebruikt en wat ze zeggen.','Verzonnen bronnen en cijfers; een samenvatting is geen bron.','G'],
 ['Koppeling met de theorie',['KB','WC'],'zelf','uitlegger','Een zichtbare koppeling tussen de uiting en een (marketing)theorie.','De koppeling zelf: dit is kijken op afstudeerniveau.','AI legt de koppeling, en jij kunt hem in de discussie niet verdedigen.','G'],
 ['Presentatie opbouwen',['PL'],'zelf','feedbackgever','Een presentatie van een kwartier met jouw verhaal.','Het verhaal en de volgorde.','Gladde slides zonder eigen stem.','G'],
 ['Discussievraag en discussie leiden',['PL'],'zelf','oefenmaatje','Een eigen discussievraag en een discussie die jij leidt.','De vraag, en het leiden in de zaal.','Een AI-vraag is vaak gesloten of te algemeen; oefen juist met tegenspraak.','G'],
 ['Wikipagina en bronnenlijst',['KB1'],'uit','verbeteraar','Een wikipagina met deskresearch en een bronnenlijst.','APA en de keuze van bronnen.','AI maakt APA-verwijzingen bij bronnen die je niet hebt geopend.','G'],
 ['Verslag en reflectie',['PL'],'zelf','feedbackgever','Eigen inzichten, opgehaalde feedback en wat je ermee doet.','De reflectie: wat jij merkte en wat je ermee doet.','Reflectie wordt een algemeen verhaal ("ik heb veel geleerd"). Geen namen van medestudenten in een chatbot.','G']]},
startdocument:{naam:'Startdocument',product:'het startdocument van mijn afstudeerproject',kern:'Het startdocument is de basis van je afstudeerproject. Analyses en keuzes zijn van jou; AI helpt je begrijpen, verbreden en aanscherpen.',ond:[
 ['Voorwoord',['PL'],'zelf','feedbackgever','Een goed en volledig beeld van jou en je keuzes voor het afstudeersemester.','De tekst en de keuzes.','Generieke tekst; de assessor wil jou zien.','G'],
 ['Interne analyse (introductie opdrachtgever)',['KB1'],'samen','uitlegger','Heldere beschrijving van de opdrachtgever en de historie, met gangbare modellen.','De gegevens en wat je eruit concludeert.','Interne gegevens in een chatbot; een model generiek ingevuld.','O'],
 ['Externe analyse (branche en macro)',['KB1'],'samen','brainstormer','Uitgebreide, ook cijfermatige analyse van branche, trends en macro-omgeving.','De cijfers, uit de bron zelf.','Verzonnen cijfers en bronnen (denk aan de opener); trends zonder bron.','G'],
 ['System map',['KB1'],'zelf','feedbackgever','Het systeem rond opdrachtgever en vraagstuk, gevisualiseerd en onderbouwd.','De map en de toelichting.','Een generiek systeem dat op elk bedrijf past. Noem stakeholders als rol, niet als naam.','O'],
 ['Aanleiding van het vraagstuk',['KB1'],'zelf','verbeteraar','Duidelijk omschreven en gekoppeld aan je analyses.','De redenering.','Een aanleiding die los staat van je analyses.','O'],
 ['Probleemanalyse en centrale vraag (CIMO)',['KB1','WC1'],'zelf','oefenmaatje','Kritische analyse, de vraag achter de vraag, centrale vraag via CIMO, meervoudige waardecreatie.','De analyse, de hoofdvraag en de oplossingsrichting.','Een nette maar generieke hoofdvraag.','O'],
 ['Uitwerking methode',['KB1'],'samen','feedbackgever','Onderzoeksmethode, informatiebehoeften, onderzoeksmodel en processchema, onderbouwd. Hier hoort ook je werkwijze in vijf regels.','De keuze van de methode en de verantwoording.','Een methode die niet past bij je vraag; AI-gebruik niet verantwoord.','G'],
 ['Theorie en BIEB-fase',['KB1'],'uit','samenvatter','Afgeronde BIEB-fase met literatuurstudie en expertinterviews.','Lezen, wegen en de interviews.','Verzonnen literatuur. Transcripten van expertinterviews nooit in een chatbot.','R'],
 ['Opbouw adviesrapport',['KB1'],'samen','brainstormer','De kapstok van je adviesrapport, bijvoorbeeld als inhoudsopgave.','Je eerste opzet en de keuze.','Een standaardinhoudsopgave die niet past bij jouw vraag.','G'],
 ['Tijdsplanning',['PL'],'zelf','feedbackgever','Een heldere, haalbare planning met resultaatgerichte activiteiten.','De planning en je afspraken.','Een planning zonder jouw agenda en afhankelijkheden.','G']]}};
const PROMPT={
 uitlegger:'Rol: Je bent mijn uitlegger. Ik zit in het afstudeersemester Creative Marketing Concepts (CMC) en werk aan [onderwerp].\nContext: Ik wil [theorie of model] begrijpen, zodat ik het zelf kan toepassen. Dit weet ik er nu van: [twee zinnen].\nInstructies: Leg het uit in hooguit tien zinnen, met één voorbeeld uit een andere branche dan de mijne. Pas het niet toe op mijn situatie; dat doe ik zelf. Sluit af met één controlevraag en wacht op mijn antwoord. Noem je een auteur of bron, zeg dan hoe zeker je bent dat die bestaat.\nVoorbeeld van wat ik verwacht: "Het model gaat over ... Bijvoorbeeld bij ... Controlevraag: ..."',
 brainstormer:'Rol: Je bent mijn brainstormer bij [stap].\nContext: Mijn afstudeerproject in één zin: [projectzin]. Dit heb ik zelf al bedacht: [je eigen lijst].\nInstructies: Vul mijn lijst aan met tien nieuwe ideeën, kort en doorgenummerd. Herhaal niets van mij. Geef geen bronnen, cijfers of feiten. Zet [aanname] achter elk idee dat een aanname bevat. Zeg tot slot welke twee ideeën uit mijn lijst het sterkst zijn en waarom.\nVoorbeeld van wat ik verwacht: "6. ... 7. ... [aanname]"',
 feedbackgever:'Rol: Je bent mijn feedbackgever bij [product] (CMC, Fontys).\nContext: Dit is mijn [onderdeel]: [plak je tekst; geen interne gegevens van je opdrachtgever]. Het criterium: [criteriumtekst].\nInstructies: Herschrijf niets. (1) Waar sta ik ten opzichte van het criterium, in drie zinnen. (2) De twee zwakste plekken, elk met de vraag die een assessor zou stellen. (3) Eén volgende stap. Beaam niets wat je niet uit mijn tekst kunt onderbouwen.\nVoorbeeld van wat ik verwacht: "Zwakste plek 1: ... Vraag van de assessor: ..."',
 oefenmaatje:'Rol: Speel [wie: mijn opdrachtgever / drie medeafstudeerders die het oneens zijn].\nContext: Mijn [hoofdvraag / discussievraag] in één zin: [zin]. Wat erachter zit, in mijn woorden: [beschrijving; geen vertrouwelijke cijfers of namen].\nInstructies: Stel één vraag of reactie tegelijk, kritisch maar realistisch, en wacht op mijn antwoord. Vraag door naar de vraag achter de vraag. Geef zelf geen hoofdvraag of antwoord. Na vijf rondes: wat overtuigde, wat niet, en wat ik nog moet uitzoeken.\nVoorbeeld van wat ik verwacht: "Vraag 1: u zegt dat ... Waar baseert u dat op?"',
 samenvatter:'Rol: Je bent mijn samenvatter van de tekst hieronder (een openbare bron).\nContext: Ik lees dit voor [onderdeel] van [onderwerp]. Ik ga de bron zelf ook lezen.\nInstructies: Hoogstens 200 woorden: hoofdvraag; methode (wie, hoeveel, wanneer); drie bevindingen met paginanummer; beperkingen. Voeg niets toe; staat iets er niet, schrijf "staat er niet". Sluit af met de passage die ik zelf moet lezen.\nTekst: [plak de tekst]',
 verbeteraar:'Rol: Je bent mijn verbeteraar.\nContext: Dit is mijn tekst voor [onderdeel]: [plak je tekst].\nInstructies: Verbeter alleen taal, zinsbouw en opbouw. Verander geen inhoud, cijfers, bronnen of verwijzingen en voeg geen argumenten toe. Zet elke wijziging tussen [ ] zodat ik hem kan nalopen.\nVoorbeeld van wat ik verwacht: "... [was: welke, nu: die] ..."',
 schrijver:'Rol: Je bent mijn schrijver van een eerste versie van [tekstsoort].\nContext: De inhoud, in mijn punten: [punten].\nInstructies: Gebruik alleen mijn punten; voeg geen feiten, cijfers of bronnen toe. Hooguit [aantal] woorden. Markeer zinnen waarover je twijfelt met [?].',
 vertaler:'Rol: Je bent mijn vertaler.\nContext: [tekst, openbaar].\nInstructies: Vertaal naar [taal]. Verander geen inhoud. Markeer begrippen waarvoor meerdere vertalingen bestaan met [?].'};
const CHECK={uitlegger:'Beantwoord de controlevraag zonder terug te scrollen. Zoek het model op in je studieboek; wijkt de uitleg af, dan geldt het boek.',brainstormer:'Kies zelf hoogstens drie ideeën en schrijf in één regel waarom. Elk [aanname] is een vraag voor je onderzoek, geen antwoord.',feedbackgever:'Vink af wat je overneemt en wat niet, en waarom. Dat gaat in regel 3 van je werkwijze.',oefenmaatje:'Noteer de vragen die je niet kon beantwoorden. Zoek die uit bij de bron of bij je opdrachtgever, niet bij de chatbot.',samenvatter:'Open de genoemde pagina\'s en lees ze. Pas daarna in je bronnenlijst, met APA naar het origineel.',verbeteraar:'Loop elke [ ] na. Klopt de inhoud nog precies?',schrijver:'Kun je elke zin onderschrijven en uitleggen? Feiten en cijfers komen van jou.',vertaler:'Check de [?]-begrippen in een vakbron.'};

// ===== Uitgewerkt voorbeeld (verzonnen student, verzonnen opdrachtgever) =====
// per onderdeel: k aanpak, r rol (of ''), w waarom, a waarom anders (bij afwijking), l/s/q leren/snelheid/kwaliteit, p privacy [opdrachtgever, respondenten, afspraak], f invulling prompt
const VB={
studentstart:{velden:['Een supermarktcommercial rond de feestdagen over eenzaamheid, die veel werd gedeeld','Emotionele merkbinding (brand love)'],
 onderwerp:'een supermarktcommercial over eenzaamheid rond de feestdagen',
 ond:[
 {k:'zelf',r:'',w:'De commercial raakte mij; die persoonlijke reden is ook de opening van mijn presentatie.',l:'+',s:'=',q:'+',p:['nee','nee','nee']},
 {k:'uit',r:'samenvatter',w:'Twee lange artikelen over de campagne eerst laten samenvatten om te kiezen; daarna zelf gelezen.',l:'=',s:'+',q:'=',p:['nee','nee','nee']},
 {k:'zelf',r:'uitlegger',w:'De koppeling is wat ik moet laten zien. Ik liet alleen brand love uitleggen, niet toepassen.',l:'+',s:'−',q:'+',p:['nee','nee','nee'],f:{'theorie of model':'emotionele merkbinding (brand love)','twee zinnen':'Ik weet dat het gaat om een emotionele band tussen klant en merk. Ik weet niet hoe je die meet of wanneer hij ontstaat.'}},
 {k:'zelf',r:'feedbackgever',w:'Opbouw en verhaal zelf; daarna feedback op de volgorde.',l:'=',s:'=',q:'+',p:['nee','nee','nee']},
 {k:'samen',r:'oefenmaatje',w:'Discussievraag zelf bedacht, daarna geoefend met drie tegenstemmen.',a:'Ik heb nog nooit een discussie geleid en wil vooraf oefenen met tegenspraak.',l:'+',s:'−',q:'+',p:['nee','nee','nee'],f:{'wie: mijn opdrachtgever / drie medeafstudeerders die het oneens zijn':'drie medeafstudeerders die het oneens zijn','hoofdvraag / discussievraag':'discussievraag','zin':'Mag een supermarkt een maatschappelijk thema als eenzaamheid gebruiken om meer te verkopen?','beschrijving; geen vertrouwelijke cijfers of namen':'De commercial raakt veel mensen, maar het blijft reclame. Ik koppel het aan brand love: emotie bindt, maar wanneer wordt het misbruik?'}},
 {k:'uit',r:'verbeteraar',w:'Alleen taal en opbouw van de wikipagina; bronnen en APA zelf.',l:'=',s:'+',q:'+',p:['nee','nee','nee']},
 {k:'zelf',r:'',w:'Mijn eigen inzichten; namen van medestudenten horen niet in een chatbot.',l:'+',s:'=',q:'=',p:['nee','nee','nee']}],
 regels:['AI als samenvatter van twee artikelen, als uitlegger van brand love, als oefenmaatje voor de discussie en als verbeteraar van de wikipagina; onderwerp, koppeling en reflectie zelf.',
 'Beide samengevatte artikelen zelf gelezen; de uitleg van brand love vergeleken met het hoofdstuk in mijn marketingboek.',
 'De koppeling met brand love is van mij. Van de tegenargumenten van het oefenmaatje heb ik er één als stelling in de discussie gebruikt.',
 'Eén samenvatting noemde een kijkcijfer dat niet in het artikel stond; weggelaten.',
 'Emotie werkt het sterkst als het merk geloofwaardig is in het thema; en ik oefen voortaan vooraf, want de discussie liep daardoor beter.']},
startdocument:{velden:['Hoe kan een middelgroot outdoormerk jonge klanten (18 tot 25 jaar) binden met tweedehands en reparatie, zonder te concurreren op prijs?','Middelgroot outdoormerk'],
 onderwerp:'klantbinding van jongeren met tweedehands en reparatie bij een outdoormerk',
 ond:[
 {k:'zelf',r:'feedbackgever',w:'Het voorwoord gaat over mij; AI stelt achteraf alleen vragen over wat ontbreekt.',l:'+',s:'=',q:'+',p:['nee','nee','nee']},
 {k:'samen',r:'uitlegger',w:'Het 7-S-model kende ik niet goed; gegevens en conclusies zelf, buiten de chatbot.',l:'+',s:'+',q:'+',p:['ja','nee','ja'],f:{'theorie of model':'het 7-S-model van McKinsey','twee zinnen':'Ik weet dat het om zeven elementen gaat. Ik weet niet hoe ze met elkaar samenhangen en welke ik moet onderzoeken.'}},
 {k:'samen',r:'brainstormer',w:'Zoektermen en DESTEP-factoren breder; alle cijfers zelf uit CBS en brancherapporten.',l:'=',s:'+',q:'+',p:['nee','nee','nee'],f:{'stap':'DESTEP-factoren en zoektermen voor de externe analyse','je eigen lijst':'tweedehandsmarkt kleding, reparatiediensten, jongeren en duurzaamheid, EU-regels voor textiel, koopkracht jongeren'}},
 {k:'zelf',r:'feedbackgever',w:'De map zelf; AI vraagt alleen welke actoren ik mis, met stakeholders als rol.',l:'+',s:'−',q:'+',p:['ja','nee','ja']},
 {k:'zelf',r:'verbeteraar',w:'De redenering zelf; alleen de taal laten verbeteren.',l:'=',s:'=',q:'+',p:['ja','nee','ja']},
 {k:'zelf',r:'oefenmaatje',w:'Hier zit KB1 en WC1. Hoofdvraag en oplossingsrichting zelf; AI speelt de opdrachtgever die doorvraagt.',l:'+',s:'−',q:'+',p:['ja','nee','ja'],f:{'wie: mijn opdrachtgever / drie medeafstudeerders die het oneens zijn':'mijn opdrachtgever, de marketingmanager van een middelgroot outdoormerk','hoofdvraag / discussievraag':'voorlopige hoofdvraag','zin':'Hoe kan een middelgroot outdoormerk jonge klanten (18 tot 25 jaar) binden met tweedehands en reparatie, zonder te concurreren op prijs?','beschrijving; geen vertrouwelijke cijfers of namen':'Het merk bereikt jongeren steeds minder; zij kopen vaker tweedehands. Mijn idee is reparatie als dienst die ook iets oplevert voor milieu en lokale ateliers.'}},
 {k:'samen',r:'feedbackgever',w:'Mijn onderzoeksmodel laten aanvallen; de keuze van de methode is van mij.',l:'=',s:'+',q:'+',p:['nee','nee','nee']},
 {k:'uit',r:'samenvatter',w:'Artikelen eerst samengevat om te kiezen, daarna zelf gelezen. Transcripten van de expertinterviews zelf geanalyseerd, niet in een chatbot.',l:'−',s:'+',q:'=',p:['nee','ja','ja'],f:{'onderwerp':'circulaire businessmodellen in de kledingbranche'}},
 {k:'samen',r:'brainstormer',w:'Eerst mijn eigen opzet, daarna drie alternatieven bekeken.',l:'=',s:'+',q:'+',p:['nee','nee','nee'],f:{'stap':'de opbouw van mijn adviesrapport','je eigen lijst':'inleiding, analyse, onderzoek, conclusie, advies, implementatie'}},
 {k:'zelf',r:'',w:'Mijn agenda en de afspraken met de opdrachtgever ken ik zelf het best.',l:'+',s:'=',q:'=',p:['nee','nee','nee']}],
 regels:['AI als uitlegger (7-S), brainstormer (zoektermen externe analyse, opbouw adviesrapport), feedbackgever (system map, methode, voorwoord), oefenmaatje (hoofdvraag) en samenvatter (literatuur); analyses, hoofdvraag, oplossingsrichting en planning zelf.',
 'Alle cijfers in de externe analyse komen uit de bron zelf (CBS, brancherapport via de bibliotheek). Van drie samengevatte artikelen bleek er één bij nalezen over de Verenigde Staten te gaan.',
 'Hoofdvraag en oplossingsrichting zelf. Van de vijf actoren die de feedbackgever noemde, staan er twee in mijn system map; de rest speelt geen rol bij deze vraag.',
 'De samenvatter noemde een percentage tweedehandskopers dat niet in het artikel stond; weggelaten en een CBS-cijfer gezocht.',
 'Jongeren kiezen tweedehands vooral om de prijs, minder om duurzaamheid; en ik open voortaan elke bron voordat ik hem citeer.']}};

// ===== Leerroute: de methode leren, aan de hand van je eigen opdracht (acht stappen) =====
const ROLUIT={
 uitlegger:'legt een begrip, theorie of model uit, zodat jij het daarna zelf kunt toepassen.',
 brainstormer:'vult jouw eigen ideeën of lijst aan met nieuwe invalshoeken; jij kiest wat je gebruikt.',
 feedbackgever:'geeft commentaar op jouw tekst, gemeten aan het criterium, zonder hem te herschrijven.',
 oefenmaatje:'speelt iemand (je opdrachtgever, een assessor, kritische medestudenten) en stelt vragen, zodat jij oefent.',
 schrijver:'maakt een eerste versie op basis van jouw punten; jij controleert en herschrijft.',
 vertaler:'zet een tekst om naar een andere taal.',
 verbeteraar:'verbetert taal en opbouw van jouw tekst, niet de inhoud.',
 samenvatter:'vat een lange, openbare tekst samen, zodat jij kiest wat je zelf gaat lezen.'};
const OPDR=[
 ['De externe analyse van mijn startdocument',['Bepalen welke factoren ertoe doen (DESTEP, branche)','Zoektermen en bronnen bedenken','Zoeken in de bibliotheek en bij CBS','Lange rapporten doornemen','Cijfers controleren bij de bron','Conclusies trekken voor mijn opdrachtgever']],
 ['De deskresearch voor mijn StudentStart',['Bepalen wat ik over de uiting wil weten','Zoektermen bedenken','Artikelen en bronnen zoeken','Lange artikelen doornemen','Feiten en cijfers controleren bij de bron','Opschrijven wat ik vond, met APA']],
 ['De theorie en BIEB-fase van mijn startdocument',['Bepalen welke theorie ik nodig heb','Literatuur zoeken via de bibliotheek','Artikelen kiezen en lezen','Expertinterviews voorbereiden','Interviews afnemen en uitwerken','Theorie en interviews samenbrengen']]];

// uitleg bij elke stap in het onderdeel-scherm (begeleide modus), met de stap van de leerroute (UL)
const UIT={
 lijst:'Dit zijn de onderdelen van je product: zo is het al ontleed. Is een onderdeel groot, zoals de externe analyse, open het dan en knip het op bij Ontleden, met <i>+ Eigen stap toevoegen</i>. Je stappen komen in de lijst direct onder dat onderdeel; loop elke stap apart door. Onderaan de lijst kun je met <i>+ Losse stap toevoegen</i> een stap toevoegen die nergens onder hoort.',
 kop:'Begin hier: wat wordt in dit onderdeel beoordeeld, en wat moet van jou zijn? Daarmee weet je of hier je leerdoel zit, en dat heb je zo nodig bij Kiezen.',
 kiezen:'De vragen hieronder zijn de beslisboom: je antwoord op vraag 1 bepaalt welke vraag 2 je krijgt, en die geeft de manier. Beantwoord ze voor dit onderdeel, niet voor je hele product. Kies daarna een rol: samen-rollen laten jou denken, uitbesteed-rollen leveren iets wat jij controleert. Het advies is een advies; wijk je af, schrijf dan op waarom. Die regel is later je onderbouwing.',
 drie:'Vergelijk met hetzelfde onderdeel zonder AI. Sneller en beter zijn prima doelen, maar waar KB1 of WC1 staat, weegt leren het zwaarst.',
 spelregels:'Denk aan wat je straks in de chatbot plakt, niet aan het onderwerp. Je project in één zin mag; interne cijfers beschrijf je in eigen woorden; persoonsgegevens van respondenten, experts en klanten niet.',
 instrueren:'Kopieer de prompt en vul de [haakjes] in. Laat de instructies staan die AI beperken ("geef geen hoofdvraag", "verzin geen cijfers"): die maken het verschil tussen een antwoord dat je kunt controleren en een antwoord dat je moet geloven.',
 evalueren:'Doe deze controle echt, en schrijf op wat je vond. Wat niet klopte, is goud voor regel 4 van je werkwijze in vijf regels.'};
const UL={kop:1,lijst:2,kiezen:3,drie:3,instrueren:4,evalueren:5,spelregels:6};
