// oKIES-maatje: schermen, keuzes, bewaren per tabblad, kopiëren en afdrukken.
function U(k){return st.uitleg?`<div class="uitleg"><b>Uitleg.</b> ${UIT[k]} <a href="#" onclick="go('les',{les:${UL[k]}});return false">Lees meer</a></div>`:''}
const ICO=k=>`<img class="kico" src="iconen/okies-${k}.png" alt="">`;
/* v0.3: de vijf oKIES-letters als speltegels (vormgeving Iris) */
const STAP={o:['ontleden','Ontleden'],K:['kiezen','Kiezen'],I:['instrueren','Instrueren'],E:['evalueren','Evalueren'],S:['spelregels','Spelregels']};
const TEGEL=(l,extra)=>`<span class="tegel t-${l.toLowerCase()} ${extra||''}"><img src="iconen/okies-${STAP[l][0]}.png" alt=""><b>${l}</b></span>`;
const STKOP=(l,titel,sub)=>`<h3 class="sthead">${TEGEL(l)}<span><span class="stnaam">${STAP[l][1]}</span>${titel?`<span class="sttitel">${titel}</span>`:''}${sub?`<span class="stsub">${sub}</span>`:''}</span></h3>`;
let st={sj:'startdocument',i:0,keuze:null,rol:null,q:{},p:[],vb:false,uitleg:true,les:0,ant:{},
 m:{opdracht:'',vbi:0,stappen:'',stap:null,q:{},keuze:null,rol:null,p:[],pr_rol:'',pr_context:'',pr_instr:'',pr_vb:'',controle:''}};
const ta=(v,ph)=>`<textarea rows="${Math.max(2,Math.ceil(String(v).length/70))}" placeholder="${esc(ph)}">${esc(v)}</textarea>`;
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function go(s,extra){Object.assign(st,extra||{});if(s==='ond')laad();render(s);window.scrollTo(0,0)}
function pil(a,adv){return `<span class="pil ${a} ${adv?'adv':''}">${NAAM[a]}</span>`}
function chips(l){return l.map(x=>`<span class="chip">${x}</span>`).join('')}
function vbOnd(){return st.vb?VB[st.sj].ond[st.i]:null}
function laad(){const v=vbOnd();st.keuze=null;st.rol=null;st.q={};st.p=[];if(!st.vb){const c=D().ond[OND()[st.i].id];if(c){st.keuze=c.keuze||null;st.rol=c.rol||null;st.q=Object.assign({},c.q||{});st.p=(c.p||[]).slice()}return}if(!v)return;
 st.q=v.k==='zelf'?{a:'ja',b:'nee'}:v.k==='samen'?{a:'ja',b:'ja'}:{a:'nee',c:'ja'};
 st.keuze=v.k;st.rol=v.r||null;st.q.Leren=v.l;st.q.Snelheid=v.s;st.q.Kwaliteit=v.q;st.p=v.p.slice()}
function privStand(o){const p=st.p;if(p[1]==='ja')return'R';if(p[0]==='ja')return'O';if(p[0]==='nee'&&p[1]==='nee')return'G';return o[7]}
function vm(){const sj=S[st.sj],o=OND()[st.i],v=vbOnd();
 const m={onderdeel:lc(o[0]),product:sj.product,criteriumtekst:o[1].length?o[1].map(x=>LU[x]).join(' '):'[plak het criterium uit je beoordelingsformulier]'};
 if(st.vb){m.projectzin=VB[st.sj].velden[0];m.onderwerp=VB[st.sj].onderwerp;Object.assign(m,(v&&v.f)||{})}
 else{const d=D(),z=(d.velden[0]||'').trim(),t=(d.velden[1]||'').trim();if(z){m.projectzin=z;m.onderwerp=z}if(st.sj==='studentstart'&&t)m['theorie of model']=t}
 return m}
// eindigt een ingevulde waarde op . ? of !, dan vervalt de punt die erna in de prompt staat (geen ".." of "?.")
const slot=(w,p)=>/[.?!]$/.test(String(w).trim())?'':p;
function vulT(t){const m=vm();return t.replace(/\[([^\]]+)\](\.?)/g,(x,k,p)=>m[k]!==undefined?m[k]+slot(m[k],p):x)}
function vul(t){const m=vm();
 return esc(t).replace(/\[([^\]]+)\](\.?)/g,(x,k,p)=>m[k]!==undefined?`<mark>${esc(m[k])}</mark>`+slot(m[k],p):x)}
const ISCHERP=`<div class="ischerp"><h4>Instrueer scherp <em>vier delen in elke prompt</em></h4><div class="rij">${[['rol','Rol','wie moet AI zijn?'],['context','Context','wat moet het weten?'],['instructie','Instructie','wat moet het doen?'],['voorbeeld','Voorbeeld','hoe ziet goed eruit?']].map(([i,t,v],n)=>`<div class="p${n+1}"><b><span class="pico"><img src="iconen/okies-prompt-${i}.png" alt=""></span>${t}</b>${v}</div>`).join('')}</div></div>`;
const PD=[['Rol:','rol'],['Context:','context'],['Tekst:','context'],['Instructies:','instructie'],['Voorbeeld','voorbeeld']];
function delen(h){return h.split('\n').map(l=>{const d=PD.find(x=>l.startsWith(x[0]));return `<div class="pdeel">${d?`<img src="iconen/okies-prompt-${d[1]}.png" alt="${d[1]}">`:'<span style="width:30px"></span>'}<div>${l}</div></div>`}).join('')}
function render(s){if(s==='ond'&&!st.vb)bewaarOnd();bewaar();const A=document.getElementById('app');document.getElementById('vbbalk').style.display=st.vb?'block':'none';
 if(s==='start'){document.getElementById('sub').textContent='Kies per onderdeel hoe je AI inzet, en verantwoord het.';
 A.innerHTML=`<section class="hero"><div class="tegels" role="img" aria-label="oKIES: ontleden, kiezen, instrueren, evalueren, spelregels">${['o','K','I','E','S'].map(l=>`<span class="tegelcel">${TEGEL(l,'groot')}<small>${STAP[l][1]}</small></span>`).join('')}</div><p class="herokop">Kies per onderdeel hoe je AI inzet, en verantwoord het.</p></section><div class="startgrid"><div class="leer"><b>Liever eerst de methode leren?</b> Neem een opdracht waar je mee aan de slag wilt, en leer in acht korte stappen hoe je AI daarbij bewust inzet: met uitleg, een voorbeeld, een oefening op je eigen opdracht en een vraag om te checken of je het snapt (ongeveer vijftien minuten).<p><button onclick="go('les',{les:0})">Leer de methode</button></p></div>
 <div class="modi"><h2>Aan de slag met je eigen product</h2><p>Loop de onderdelen langs en kies per onderdeel: zelf, samen met AI, of uitbesteden. Je krijgt per onderdeel een advies, een privacycheck en een prompt om te kopiëren. Aan het eind heb je je werkwijze, op te slaan als PDF.</p>
 <div class="big"><button onclick="go('project',{sj:'startdocument',vb:false})">Startdocument<span>Hier vul je je eigen project in. Workshop: begin hier. 10 onderdelen.</span></button>
 <button onclick="go('project',{sj:'studentstart',vb:false})">StudentStart<span>Voor de StudentStart: je incheck-presentatie, wikipagina en reflectie. 7 onderdelen.</span></button></div></div></div>
 <div class="card vb"><b>Alleen bekijken: een voorbeeld.</b> Bekijk een uitgewerkt voorbeeld van een verzonnen student, met alle keuzes, prompts en het overzicht ingevuld. Hierin kun je niets invullen.<p><button class="tl" onclick="go('project',{sj:'startdocument',vb:true})">Voorbeeld Startdocument</button> <button class="tl" onclick="go('project',{sj:'studentstart',vb:true})">Voorbeeld StudentStart</button></p></div>
 <div class="card accent"><b>Wat je invult, blijft alleen in dit tabblad.</b> Sluit je het, dan is het weg. Sla je overzicht op als PDF voordat je stopt. Je hoeft niet alles in één keer: doe de onderdelen waar je nu aan werkt. De app stuurt niets weg en heeft geen AI ingebouwd. De prompts werken in elke chatbot; welke je gebruikt, kies je zelf.</div>
 `;return}
 if(s==='les'){document.getElementById('sub').textContent='De methode leren';renderLes(A);return}
 const sj=S[st.sj];document.getElementById('sub').textContent=sj.naam+(st.vb?' · voorbeeld':'');
 if(s==='project'){const ss=st.sj==='studentstart',w=st.vb?VB[st.sj].velden:D().velden;A.innerHTML=`<h2>${ss?'Jouw StudentStart':'Jouw afstudeerproject'}</h2>
 <div class="card white">${ss?`<p class="small">Bij StudentStart presenteer je een <b>uiting</b> (iets wat een merk naar buiten brengt: een reclame, campagne, post of verpakking) of een <b>trend</b> (een ontwikkeling bij consumenten of in de markt), en koppel je die aan theorie.</p><label>Welke uiting of trend kies je?${tv(0,w[0],'bijvoorbeeld: een reclame die je deze week zag')}</label><br><label>Welke theorie denk je erbij te gebruiken? (mag nog leeg)${tv(1,w[1],'bijvoorbeeld: emotionele merkbinding')}</label>`:`<p class="small">Schrijf op waar je afstudeerproject over gaat. Het hoeft nog niet perfect: je voorlopige vraag is genoeg.</p><label>Je afstudeerproject in één zin${tv(0,w[0],'bijvoorbeeld: hoe kan een merk jongere klanten binden zonder korting')}</label><br><label>Soort opdrachtgever${tv(1,w[1],'bijvoorbeeld: middelgroot modemerk (geen naam nodig)')}</label>`}</div>
 <div class="card accent">Waarom vragen we dit? De app vult hiermee alvast de prompts in die je per onderdeel krijgt. Dit komt dus in een chatbot terecht. Schrijf het zo dat het in een chatbot mag: geen naam van je opdrachtgever, geen interne cijfers.</div>
 <div class="nav"><button class="sec" onclick="go('start')">Terug</button><button onclick="go('lijst')">Naar de onderdelen</button></div>`;return}
 if(s==='lijst'){A.innerHTML=`<div class="paginakop">${TEGEL('o','groot')}<h2>Ontleden: de onderdelen van je ${sj.naam}</h2></div><p>${sj.kern}</p>${U('lijst')}<p class="small">${st.vb?'Gekleurd: de keuze van de voorbeeldstudent. Licht: het standaardadvies, als de student daarvan afweek.':'Je hoeft niet alles vandaag. Begin bij het onderdeel waar je nu aan werkt. De pil is het standaardadvies; jij kiest.'}</p>
 <ul class="list">${OND().map((o,i)=>{const c=D().ond[o.id],v=st.vb?VB[st.sj].ond[i]:(c&&c.keuze?{k:c.keuze,r:c.rol}:null);return `<li class="${o.bij!=null?'deel':(heeftDeel(i)?'heeftdeel':'')}" tabindex="0" role="button" onclick="go('ond',{i:${i}})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('ond',{i:${i}})}"><span class="nr">${nr(i)}</span><span class="nm">${esc(o[0])}<span class="lu">${chips(o[1])}</span></span><span class="status">${v?'<span class="vink">✓</span> '+pil(v.k)+(v.r?` <span class="small rolnaam">${RI(v.r)}${v.r}</span>`:'')+(o[2]&&v.k!==o[2]?' '+pil(o[2],1):''):(o[2]?pil(o[2]):'')}</span></li>`}).join('')}</ul>
 ${st.vb?'':`<div class="q"><input type="text" id="nieuwestap" placeholder="Losse stap, bijvoorbeeld: expertinterview voorbereiden" onkeydown="if(event.key==='Enter')eigenStap()" style="flex:1;min-width:200px"> <button class="sec" onclick="eigenStap()">+ Losse stap toevoegen</button></div>`}
 <div class="nav"><button class="sec" onclick="go('project')">Terug</button><button onclick="go('overzicht')">Naar het overzicht</button></div>`;return}
 if(s==='ond'){const o=OND()[st.i],k=st.keuze,wc=o[1].includes('WC1'),v=vbOnd();
 const jn=(key,vraag)=>`<div class="q"><b>${vraag}</b>${['ja','nee'].map(a=>`<button class="sec ${st.q[key]===a?'sel':''}" onclick="kies('${key}','${a}')">${a}</button>`).join('')}</div>`;
 const boom=jn('a','1. Leren: moet je dit zelf kunnen, of zit hier je leerdoel?')+(st.q.a==='ja'?jn('b','2. Wil je hulp bij het leren: uitleg, oefening of feedback?'):'')+(st.q.a==='nee'?jn('c','2. Wordt het met AI beter of sneller, én kun je het resultaat zelf controleren?'):'');
 const rb=r=>`<button class="sec ${st.rol===r?'sel':''}" style="padding:3px 10px;margin:3px" onclick="st.rol=st.rol==='${r}'&&st.keuze==='zelf'?null:'${r}';render('ond')">${RI(r)}${r}</button>`;
 const res=k?`<div class="res">Jouw keuze: ${pil(k)}
 ${k==='zelf'&&o[3]?`<br>Eventueel daarna als hulp, zonder dat AI het werk doet: ${rb(o[3])}`:''}
 ${ROL[k].length?'<br>Kies een rol: '+ROL[k].map(rb).join(''):''}
 ${st.rol?`<br><span class="small rolnaam">${RI(st.rol)}De ${st.rol} ${ROLUIT[st.rol]}</span>`:''}
 ${o[2]?`<br><span class="small">Standaardadvies voor dit onderdeel: ${pil(o[2])} ${o[2]==='zelf'?(o[3]?'(eventueel daarna '+RI(o[3])+o[3]+')':''):'met rol '+RI(o[3])+o[3]}</span>`:''}
 ${o[2]&&k!==o[2]?`<label class="small"><br>Waarom kies jij anders? (één regel)${st.vb?ta(v&&v.a||'',''):tb('a',cur().a||'','')}</label>`:''}
 <label class="small"><br>Waarom deze keuze? (één regel; dit is later je onderbouwing)${st.vb?ta(v?v.w:'',''):tb('w',cur().w||'','')}</label></div>`:'';
 const rol=st.rol,ps=privStand(o);
 const pv=(n,vraag)=>`<div class="q"><b>${vraag}</b>${['ja','nee'].map(a=>`<button class="sec ${st.p[n]===a?'sel':''}" onclick="st.p[${n}]='${a}';render('ond')">${a}</button>`).join('')}</div>`;
 A.innerHTML=`<div class="ondkop"><p class="small"><a href="#" onclick="go('lijst');return false">Onderdelen</a> › ${plek(st.i)}</p>
 <div class="schakel"><button class="sec" onclick="st.uitleg=!st.uitleg;render('ond')">Uitleg bij elke stap: ${st.uitleg?'aan':'uit'}</button></div><h2>${esc(o[0])}</h2><p>${chips(o[1])}</p>
 <nav class="spoor" aria-label="Stappen in dit onderdeel">${['o','K','I','E','S'].map(l=>`<a href="#st-${l.toLowerCase()}" onclick="document.getElementById('st-${l.toLowerCase()}').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return false">${TEGEL(l)}<span>${STAP[l][1]}</span></a>`).join('')}</nav></div>
 ${v?`<div class="card vb"><b>Voorbeeld.</b> Zo heeft de verzonnen student dit onderdeel ingevuld. Klik gerust andere antwoorden aan om te zien wat er verandert.</div>`:''}
 <div class="card station" id="st-o">${STKOP('o','',plek(st.i))}${o.bij!=null?(P=>`<b>Deze stap hoort bij ${esc(P[0])}.</b> Daar wil de assessor zien: ${P[4]}<br><b>Wat van jou moet zijn:</b> ${P[5]}`)(BASE[st.sj][o.bij]):`<b>Wat de assessor hier wil zien.</b> ${o[4]}<br><b>Wat van jou moet zijn.</b> ${o[5]}`}<br><b>Risico.</b> ${o[6]}${o[1].length?`<details class="small"><summary>Criterium</summary>${o[1].map(x=>LU[x]).join('<br>')}</details>`:''}${U('kop')}${knipVeld(o)}</div>
 ${wc?'<div class="warn"><b>WC1: originaliteit.</b> AI maakt ideeën snel gemiddeld. Bedenk eerst zelf je oplossingsrichting; gebruik AI daarna om aan te vullen of aan te vallen, niet om te bedenken.</div>':''}
 <div class="card white station" id="st-k">${STKOP('K')}${U('kiezen')}<details class="small"><summary>Bekijk de hele beslisboom</summary>${BOOM(st.q)}${ISCHERP}</details>${boom}${res}
 <h4>De drie vragen</h4><p class="small">Vergeleken met dit onderdeel zonder AI.</p>${U('drie')}
 ${['Leren','Snelheid','Kwaliteit'].map(n=>`<div class="lsk"><b>${n}</b>${['−','=','+'].map(x=>`<button class="sec ${st.q[n]===x?'sel':''}" onclick="st.q['${n}']='${x}';render('ond')">${x}</button>`).join('')}</div>`).join('')}
 ${st.q.Leren==='−'&&(o[1].includes('KB1')||wc)?'<div class="warn">Hier zit je beoordeling. Kun je dit straks in het assessment uitleggen?</div>':''}</div>
 <div class="card white station" id="st-i">${STKOP('I',rol?RI(rol)+rol:'')}${U('instrueren')}<p class="verwijs">${TEGEL('S')}<span>Voordat je iets in je chatbot plakt: check bij <a href="#st-s" onclick="document.getElementById('st-s').scrollIntoView();return false">Spelregels</a> of het erin mag.</span></p>
 ${rol?`<div class="prompt">${delen(vul(PROMPT[rol]))}</div><p class="small">Vier promptdelen: ${['rol|rol','context|context','instructie|instructies','voorbeeld|voorbeeld'].map(x=>{const[i,w]=x.split('|');return `<span class="pw"><img src="iconen/okies-prompt-${i}.png" alt="">${w}</span>`}).join(', ')}.</p><p><button onclick="kopieer(vulT(PROMPT[st.rol]),this)">Kopieer prompt</button> <span class="small">${st.vb?'Gemarkeerd: wat de app en de student hebben ingevuld. De rest vult de student zelf in, bijvoorbeeld de eigen tekst.':'Gemarkeerd: wat de app al voor je invulde.'}</span></p>`:!k?'<p>Beantwoord eerst vraag 1 en 2 bij Kiezen. Dan zie je hier wat je doet.</p>':k!=='zelf'?'<p>Kies bij Kiezen eerst een rol. Dan staat hier je prompt om te kopiëren.</p>':'<p>Zelf doen, wel met dezelfde vragen: verwacht eerst wat eruit moet komen; maak het en noteer waar je vastliep; check bij de bron; vraag feedback aan een medestudent of je coach; leg vast wat je zelf deed en waarom zonder AI.</p>'}</div>
 <div class="card white station" id="st-e">${STKOP('E')}${U('evalueren')}<p>${rol?CHECK[rol]:'Check je werk bij de bron, niet uit je hoofd.'}</p><p class="small">Let op drie valkuilen: verzonnen (bronnen en cijfers die niet bestaan), eenzijdig (wat ontbreekt?), te aardig (laat AI je idee aanvallen).</p></div>
 <div class="card white station" id="st-s">${STKOP('S','Mag dit erin?')}${U('spelregels')}
 ${pv(0,'Werk je hier met vertrouwelijke gegevens van je opdrachtgever (interne cijfers, documenten)?')}${pv(1,'Met persoonsgegevens van respondenten, experts of klanten?')}${pv(2,'Weet je welke afspraken je opdrachtgever over AI heeft?')}
 <div class="priv ${ps}"><b>${{G:'Groen: mag erin.',O:'Oranje: zet de echte gegevens niet in de chatbot; beschrijf ze in eigen woorden of anonimiseer eerst.',R:'Rood: geen persoonsgegevens van respondenten, experts of klanten in een chatbot. Anonimiseer eerst, of doe dit deel zelf.'}[ps]}</b>${st.p[2]==='nee'?'<br>Vraag je opdrachtgever welke afspraken er over AI zijn, en meld je AI-gebruik (transparantie).':''}<br><span class="small">Je gebruikt je eigen chatbot. Deze spelregels gelden voor elke tool.</span></div></div>
 <div class="nav"><button class="sec" onclick="go('ond',{i:Math.max(0,st.i-1)})">Vorige</button><button class="sec" onclick="go('lijst')">Onderdelen</button>${st.i<OND().length-1?`<button onclick="go('ond',{i:st.i+1})">Volgende</button>`:`<button onclick="go('overzicht')">Overzicht</button>`}</div>`;return}
 if(s==='overzicht'){const rij=rijen(),n=k=>rij.filter(([r])=>r.k===k).length,rg=regels();
 const min=rij.filter(([r,o])=>r.l==='−'&&(o[1].includes('KB1')||o[1].includes('WC1')));
 A.innerHTML=`<h2>Overzicht: ${sj.naam}</h2>
 <p class="small">${kopregel()}</p>
 ${rij.length?`<div class="stats" aria-hidden="true"><div class="stat zelf"><b>${n('zelf')}</b><span>zelf</span></div><div class="stat samen"><b>${n('samen')}</b><span>samen met AI</span></div><div class="stat uit"><b>${n('uit')}</b><span>uitbesteed</span></div></div><div class="tabel"><table><tr><th>Onderdeel</th><th>Aanpak</th><th>Rol</th><th>L</th><th>S</th><th>K</th><th>Waarom</th></tr>${rij.map(([r,o])=>`<tr${o.bij!=null?' class="deel"':''}><td>${o.bij!=null?'↳ ':''}${esc(o[0])}</td><td>${pil(r.k)}</td><td data-l="Rol: ">${r.r?`<span class="rolnaam">${RI(r.r)}${r.r}</span>`:''}</td><td data-l="Leren ">${r.l||''}</td><td data-l="Snelheid ">${r.s||''}</td><td data-l="Kwaliteit ">${r.q||''}</td><td data-l="Waarom: ">${esc(r.w||'')}${r.a?'<br><span class="small">Afwijking van het advies: '+esc(r.a)+'</span>':''}</td></tr>`).join('')}</table></div>
 <div class="card accent"><b>Patroon.</b> Je deed ${n('zelf')} ${n('zelf')===1?'onderdeel':'onderdelen'} zelf, ${n('samen')} samen met AI en ${n('uit')} uitbesteed. ${min.length?'Bij '+min.map(([r,o])=>esc(o[0])).join(' en ')+' staat leren op min, terwijl daar je beoordeling zit (KB1 of WC1). Kun je dat in het assessment uitleggen?':'Bij geen enkel KB1- of WC1-onderdeel staat leren op min.'} Een spiegel, geen oordeel.</div>`:'<div class="card accent">Je hebt nog bij geen enkel onderdeel een keuze gemaakt. Ga terug naar de onderdelen en begin bij het onderdeel waar je nu aan werkt.</div>'}
 <h3 class="sthead op-veld">${TEGEL('S')}<span><span class="sttitel">Je werkwijze in vijf regels</span></span></h3>
 <div class="card white">${REGELS.map((l,i)=>`<label>${l}${st.vb?`<textarea rows="${Math.max(2,Math.ceil(rg[i].length/85))}">${esc(rg[i])}</textarea>`:tb('r:'+i,rg[i],'')}</label>`).join('')}</div>
 <p class="small">${st.sj==='startdocument'?'Bij het startdocument kun je dit bij het onderdeel methode zetten: zo maak je je methode transparant.':''}${st.vb?'':' Sla je overzicht op als PDF of kopieer het als tekst: sluit je het tabblad, dan is wat je invulde weg.'}</p>
 <div class="nav"><button class="sec" onclick="go('lijst')">Terug</button><span><button class="sec" onclick="kopieer(overzichtTekst(),this,true)">Kopieer als tekst</button> <button onclick="opgeslagen=JSON.stringify(DATA);voorPrint();window.print()">Opslaan als PDF</button></span></div>`;}}
function kies(key,a){st.q[key]=a;if(key==='a'){delete st.q.b;delete st.q.c;st.keuze=null;st.rol=null}
 if(key==='b')st.keuze=a==='ja'?'samen':'zelf';if(key==='c')st.keuze=a==='ja'?'uit':'zelf';
 if(key!=='a'){const o=OND()[st.i];st.rol=st.keuze==='zelf'||!o[2]?null:(ROL[st.keuze].includes(o[3])?o[3]:ROL[st.keuze][0])}
 render('ond')}
// ===== Eigen invoer: bewaren per tabblad (sessionStorage, besluit 18-11-2026) =====
const SK='okies-maatje-v1',BASIS={studentstart:S.studentstart.ond.length,startdocument:S.startdocument.ond.length};
const REGELS=['1. Gebruikt (vooringevuld uit je keuzes)','2. Gecontroleerd','3. Zelf besloten','4. Klopte niet','5. Geleerd'];
const leeg=()=>({velden:['',''],ond:{},extra:[],regels:['','','','','']});
let DATA=null,opgeslagen='';
try{DATA=JSON.parse(sessionStorage.getItem(SK)||'null')}catch(e){DATA=null}
if(!DATA||!DATA.studentstart||!DATA.startdocument)DATA={studentstart:leeg(),startdocument:leeg(),m:null};
// Eigen stappen (1.1.6): een deelstap ({t,bij}) hoort bij een onderdeel en staat er direct onder; een losse stap (tekst) staat achteraan.
// Keuzes worden bewaard per id: het nummer van het onderdeel, of 'x'+plaats in extra voor een eigen stap.
const BASE={studentstart:S.studentstart.ond.slice(),startdocument:S.startdocument.ond.slice()};
BASE.studentstart.forEach((o,i)=>o.id=i);BASE.startdocument.forEach((o,i)=>o.id=i);
const kort=n=>n.replace(/\s*\([^)]*\)/g,'').trim();
function mkStap(k,e,n){const deel=e&&typeof e==='object',t=deel?e.t:e;
 const o=[deel?kort(BASE[k][e.bij][0])+': '+t:t,deel?BASE[k][e.bij][1].slice():[],null,'feedbackgever','Je eigen stap: wat moet hier straks liggen?','Bepaal zelf wat hier van jou moet zijn.','Let op de privacycheck en op verzonnen bronnen en cijfers.','G'];
 o.id='x'+n;o.bij=deel?e.bij:null;o.t=t;return o}
function bouw(k){const ex=DATA[k].extra||[],uit=[];
 BASE[k].forEach((o,i)=>{uit.push(o);ex.forEach((e,n)=>{if(e&&typeof e==='object'&&e.bij===i)uit.push(mkStap(k,e,n))})});
 ex.forEach((e,n)=>{if(!(e&&typeof e==='object'))uit.push(mkStap(k,e,n))});S[k].ond=uit}
function OND(){return st.vb?BASE[st.sj]:S[st.sj].ond}
const heeftDeel=i=>{const l=OND();return l[i].bij==null&&l[i+1]&&l[i+1].bij===l[i].id};
// nummer in de lijst: onderdelen en losse stappen 01, 02 ...; een deelstap 03.1, 03.2 ...
function nr(i){const l=OND(),o=l[i],p=x=>String(x).padStart(2,'0');
 if(o.bij!=null)return p(o.bij+1)+'.'+l.slice(0,i+1).filter(x=>x.bij===o.bij).length;
 return p(l.slice(0,i+1).filter(x=>x.bij==null).length)}
function plek(i){const l=OND(),o=l[i];
 return o.bij!=null?`Deelstap ${nr(i)} bij onderdeel ${o.bij+1}`:`Onderdeel ${+nr(i)} van ${l.filter(x=>x.bij==null).length}`}
function knipVeld(o){if(st.vb||typeof o.id!=='number')return '';const l=OND(),d=l.filter(x=>x.bij===o.id);
 return `<div class="knip"><b>Is dit onderdeel groot? Knip het op in je eigen stappen.</b>
 <div class="q"><input type="text" id="knipstap" placeholder="bijvoorbeeld: trends ordenen" onkeydown="if(event.key==='Enter')knipStap()" style="flex:1;min-width:180px"> <button class="sec" onclick="knipStap()">+ Eigen stap toevoegen</button></div>
 ${d.length?`<p class="small">Open een stap en kies per stap: vraag 1 en 2, een rol en waarom.</p><div class="kniprijen">${d.map(x=>{const i=l.indexOf(x);return `<a href="#" class="kniprij" onclick="go('ond',{i:${i}});return false"><span class="knr">${nr(i)}</span><span>${esc(x.t)}</span><span aria-hidden="true">›</span></a>`}).join('')}</div>`:''}</div>`}
['studentstart','startdocument'].forEach(bouw);
if(DATA.m)Object.assign(st.m,DATA.m);
function D(){return DATA[st.sj]}
function cur(){const d=D(),id=OND()[st.i].id;return d.ond[id]||(d.ond[id]={})}
function bewaar(){DATA.m=st.m;try{sessionStorage.setItem(SK,JSON.stringify(DATA))}catch(e){}}
function bewaarOnd(){const c=cur();c.keuze=st.keuze;c.rol=st.rol;c.q=Object.assign({},st.q);c.p=st.p.slice()}
function tb(b,v,ph){return `<textarea data-b="${b}" rows="${Math.max(2,Math.ceil(String(v).length/70))}" placeholder="${esc(ph)}">${esc(v)}</textarea>`}
function tv(n,v,ph){return st.vb?ta(v,ph):tb('v:'+n,v,ph)}
document.addEventListener('input',e=>{const b=e.target&&e.target.dataset?e.target.dataset.b:null;if(b&&!st.vb){const d=D(),[k,n]=b.split(':');
 if(k==='v')d.velden[+n]=e.target.value;else if(k==='r'){d.regels[+n]=e.target.value;if(n==='0')d.r1eigen=e.target.value.trim()!==''}else cur()[k]=e.target.value}bewaar()});
function eigenStap(){const el=document.getElementById('nieuwestap'),t=(el&&el.value||'').trim();if(!t)return;
 D().extra.push(t);bouw(st.sj);bewaar();render('lijst')}
function knipStap(){const el=document.getElementById('knipstap'),t=(el&&el.value||'').trim();if(!t)return;
 D().extra.push({t,bij:OND()[st.i].id});bouw(st.sj);bewaar();render('ond');const n=document.getElementById('knipstap');if(n)n.focus({preventScroll:true})}
function rijen(){const sj=S[st.sj];
 if(st.vb)return VB[st.sj].ond.map((r,i)=>[r,BASE[st.sj][i]]);
 return OND().map((o,i)=>{const c=D().ond[o.id];if(!c||!c.keuze)return null;const q=c.q||{};
  return [{k:c.keuze,r:c.rol,l:q.Leren,s:q.Snelheid,q:q.Kwaliteit,w:c.w||'',a:o[2]&&c.keuze!==o[2]?(c.a||''):''},o]}).filter(Boolean)}
function regels(){if(st.vb)return VB[st.sj].regels;const d=D();
 if(!d.r1eigen){const ai=rijen().filter(([r])=>r.k!=='zelf');
  d.regels[0]=ai.length?'Ik gebruikte AI bij: '+ai.map(([r,o])=>lc(o[0])+' ('+(r.k==='samen'?'samen met AI':'uitbesteed')+(r.r?', als '+r.r:'')+')').join('; ')+'. De rest deed ik zelf.':''}
 return d.regels}
function kopregel(){const v=st.vb?VB[st.sj].velden:D().velden,a=(v[0]||'').trim(),b=(v[1]||'').trim();
 return st.sj==='startdocument'?(a?'Project: '+esc(a):'Project: nog niet ingevuld'):(a?'Uiting: '+esc(a):'Uiting: nog niet ingevuld')+(b?' · Theorie: '+esc(b):'')}
function overzichtTekst(){const sj=S[st.sj],rij=rijen(),rg=regels(),t=[];
 t.push('oKIES-maatje: overzicht '+sj.naam);t.push(kopregel().replace(/&lt;/g,'<').replace(/&quot;/g,'"').replace(/&amp;/g,'&'));t.push('');
 rij.forEach(([r,o])=>{t.push((o.bij!=null?'  - ':'- ')+o[0]+': '+NAAM[r.k]+(r.r?' (rol: '+r.r+')':'')+'.'+(r.l||r.s||r.q?' Leren '+(r.l||'?')+', snelheid '+(r.s||'?')+', kwaliteit '+(r.q||'?')+'.':'')+(r.w?' Waarom: '+r.w:'')+(r.a?' Afwijking van het advies: '+r.a:''))});
 if(!rij.length)t.push('(nog geen keuzes gemaakt)');
 t.push('');t.push('Werkwijze in vijf regels');REGELS.forEach((l,i)=>t.push(l.replace(' (vooringevuld uit je keuzes)','')+': '+(rg[i]||'')));
 return t.join('\n')}
function kopieer(t,btn,isOverzicht){const ok=()=>{btn.textContent='Gekopieerd';if(isOverzicht)opgeslagen=JSON.stringify(DATA)};
 const terug=()=>{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(e){btn.textContent='Kopiëren lukte niet'}x.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,terug);else terug()}
function heeftInvoer(){return ['studentstart','startdocument'].some(k=>{const d=DATA[k];return d.velden.some(x=>x.trim())||d.regels.some((x,i)=>x.trim()&&(i>0||d.r1eigen))||d.extra.length||Object.values(d.ond).some(c=>c.keuze)})}
window.addEventListener('beforeunload',e=>{if(heeftInvoer()&&JSON.stringify(DATA)!==opgeslagen){e.preventDefault();e.returnValue=''}});
// Afdrukken (PDF): toon de inhoud van elk tekstvak als gewone tekst; een tekstvak kapt lange tekst af op papier.
function voorPrint(){document.querySelectorAll('.printtekst').forEach(x=>x.remove());
 document.querySelectorAll('#app textarea').forEach(t=>{const d=document.createElement('div');d.className='printtekst';d.textContent=t.value.trim()||'(niet ingevuld)';t.after(d)})}
window.addEventListener('beforeprint',voorPrint);
const VERSIE='1.1.12';
document.getElementById('versie').textContent=VERSIE;
render('start');
