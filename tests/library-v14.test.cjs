const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),map=new Map(),listeners={},storage=new Map();
class E{constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.isConnected=true;this.dataset={};this.classList={toggle(){},remove(){},add(){}}}
 querySelector(sel){return sel==='.pagehead'?new E('pagehead'):null} querySelectorAll(){return []} after(){} prepend(){} insertAdjacentHTML(_,html){this.innerHTML+=html} setAttribute(){} removeAttribute(){}}
const get=id=>{if(!map.has(id))map.set(id,new E(id));return map.get(id)};
const doc={getElementById:get,querySelector:s=>s.startsWith('#')?get(s.slice(1)):null,querySelectorAll:()=>[],addEventListener:(n,f)=>(listeners[n]??=[]).push(f),createElement:()=>new E(''),hidden:false,visibilityState:'visible',documentElement:{setAttribute(){},style:{setProperty(){}}},body:new E('body')};
const c=vm.createContext({document:doc,navigator:{},window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},location:{protocol:'http:'},setInterval:()=>0,setTimeout,clearTimeout,clearInterval,console,URL,crypto:global.crypto,fetch:async()=>({ok:true,json:async()=>({version:1,records:[]})}),Date,Intl,TextEncoder,AbortController,Blob,atob:global.atob});
const run=s=>vm.runInContext(s,c);
for(const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){const src=m[1].match(/src="([^"]+)"/)?.[1];if(src)run(fs.readFileSync(src.split('?')[0],'utf8'));else if(!m[2].includes("render('home');loadOfficial()"))run(m[2]);}
run("render('home')");assert.match(get('app').innerHTML,/HARMONIA MUNDI/i);
run("render('searchall')");assert.match(get('app').innerHTML,/Bibliotheca Naturae/);
function query(q,k=''){get('v8allq').value=q;get('hm14cat').value=k;run('v8Search()');return {status:get('hm14status').textContent,markup:get('v8allresults').innerHTML}}
let a=query('');console.log('catalogue',a.status);assert.ok(parseInt(a.status)>250);assert.equal((a.markup.match(/hm14-record/g)||[]).length,24);run('v8Search(false)');assert.match(a.markup,/hm14more/);
a=query('gül venüs');console.log('gül venüs',a.status);assert.ok(parseInt(a.status)>0);
a=query('Paul Sédir','sedir');console.log('sedir',a.status);assert.ok(parseInt(a.status)>0);assert.match(a.markup,/Kaynağı incele/);
a=query('lavanta','flora');console.log('flora',a.status);assert.match(a.markup,/data-plant=/);
a=query('zzzznonexistent');assert.match(a.status,/0 kayıt/);assert.match(a.markup,/eşleşme bulunamadı/);
a=query('lavanta','recipes');console.log('recipes',a.status);assert.ok(parseInt(a.status)>0);assert.match(a.markup,/data-v8recipe=/);
const records=run("v9records('Paul Sédir bitkiler')");console.log('AI records',records.map(x=>x.title));assert.ok(records.length&&records.length<=8);assert.ok(records.some(x=>x.cat==='sedir'));assert.deepEqual(Array.from(run("v9records('ve bir nedir')")),[]);
run("notes['2026-12-15']='SECRET-PRIVATE-NOTE'");assert.ok(!JSON.stringify(run("v9records('SECRET-PRIVATE-NOTE')")).includes('SECRET-PRIVATE-NOTE'));

// Rebuilt atlas: distinct source-backed historical attributions, no fabricated species link.
run("render('atlas')");
assert.match(get('app').innerHTML,/Okült botanik atlası/);
assert.match(get('v9atlasresult').innerHTML,/Gül · İnisiyasyon/);
assert.match(get('v9atlasresult').innerHTML,/Rosier/);
assert.match(get('v9atlasresult').innerHTML,/doğrulanmış bir gezegen bağlantısı bulunmuyor/);
run("v9atlasIndex=flora.findIndex(x=>x[0]==='Zeytin');v9AtlasFill()");
assert.match(get('v9atlasresult').innerHTML,/☽ Ay/);
assert.match(get('v9atlasresult').innerHTML,/♃ Jüpiter/);
assert.match(get('v9atlasresult').innerHTML,/Minerva/);
run("v9atlasIndex=flora.findIndex(x=>x[0]==='Kadife çiçeği');v9AtlasFill()");
assert.match(get('v9atlasresult').innerHTML,/doğrulanmış bir gezegen bağlantısı bulunmuyor/);
run("v9atlasIndex=flora.findIndex(x=>x[0]==='Karanfil');v9AtlasFill()");
assert.match(get('v9atlasresult').innerHTML,/doğrulanmış bir gezegen bağlantısı bulunmuyor/);
const modeButton={dataset:{hm15mode:'planet'},hasAttribute:()=>false};
for(const fn of listeners.click)fn({target:{closest:s=>s==='button'?modeButton:null}});
assert.match(get('app').innerHTML,/hm15planet/);
assert.match(get('v9atlasresult').innerHTML,/Altın/);
assert.match(get('v9atlasresult').innerHTML,/modern bir türle özdeşleştirilmedi|Dianthus caryophyllus/);
for(const fn of listeners.change)fn({target:{id:'hm15planet',value:'5',dataset:{}}});
assert.match(get('v9atlasresult').innerHTML,/Venüs/);
assert.match(get('v9atlasresult').innerHTML,/Zümrüt/);
assert.match(get('v9atlasresult').innerHTML,/özdeşleştirilmedi/);
for(const fn of listeners.click)fn({target:{closest:s=>s==='button'?{dataset:{hm15mode:'sedir'},hasAttribute:()=>false}:null}});
assert.match(get('app').innerHTML,/16 maddede/);
assert.match(get('v9atlasresult').innerHTML,/Rosier/);
assert.match(get('v9atlasresult').innerHTML,/Fransızca özgün metin/);
a=query('Zeytin','alchemy');assert.ok(parseInt(a.status)>=2);
assert.ok(run("v9records('zeytin ay jüpiter')").some(r=>/Zeytin/i.test(r.title)));

// V16: real ephemeris, optional local-only natal data and source-backed plant links.
run("render('personalritual')");
assert.match(get('app').innerHTML,/Günün kişisel ritmi/);
const change=(id,value,checked)=>{const target={id,value,checked,dataset:{}};for(const fn of listeners.change)fn({target});return get('hm16result').innerHTML};
for(const [date,planet] of [['2026-12-13','Güneş'],['2026-12-14','Ay'],['2026-12-15','Mars'],['2026-12-16','Merkür'],['2026-12-17','Jüpiter'],['2026-12-18','Venüs'],['2026-12-19','Satürn']]){
 const markup=change('hm16date',date);
 assert.match(markup,/İstanbul · 12.00/);
 assert.match(markup,/eşleştirmesi kapalı/);
 assert.match(markup,new RegExp(planet+' · Günün klasik gezegen teması'));
 assert.match(markup,/Tarihsel karşılık · Agrippa/);
 assert.match(markup,/data-plant=/);
}
let m=change('hm16date','2026-12-16');
assert.match(m,/Mercanköşk/);
assert.equal(change('hm16date','2026-02-30'),m);
assert.equal(change('hm16date','2033-01-01'),m);
m=change('hm16personal','',true);
assert.match(m,/kayıtlı doğum haritası yok/);
run("v8Natal={date:'1990-06-15',time:'12:30',city:'İstanbul',unknown:true}");
m=change('hm16date','2026-12-16');assert.match(m,/Doğum saati bilinmediği/);
run("v8Natal.unknown=false");
m=change('hm16date','2026-12-16');
assert.match(m,/2° tolerans içindeki en yakın/);
assert.match(m,/tam açıdan fark/);
assert.match(m,/Kişisel sembolik tema/);
assert.ok(!m.includes('1990-06-15'));
assert.ok(!JSON.stringify(run("v9records('1990-06-15')")).includes('1990-06-15'));
change('hm16done','',true);assert.equal(JSON.parse(storage.get('hm-v16-practice-done'))['2026-12-16'],true);
assert.match(change('hm16date','2026-12-16'),/Bu gün tamamlandı/);
change('hm16done','',false);assert.equal(JSON.parse(storage.get('hm-v16-practice-done'))['2026-12-16'],undefined);
m=change('hm16personal','',false);assert.match(m,/eşleştirmesi kapalı/);
run("render('natal')");assert.match(get('app').innerHTML,/Kişisel ritüel rehberine geç/);
run("render('sky')");assert.match(get('app').innerHTML,/Bu gökyüzünü kişisel rehberde incele/);
console.log('All catalogue and personal guide integration tests passed');
// V25: local preferences, all navigable routes, quiet timer helpers.
run("render('home')");assert.match(get('app').innerHTML,/Bugün neye yakınsın/);assert.match(get('app').innerHTML,/Sessiz bahçe/);assert.match(get('app').innerHTML,/Keşif rotaları/);
const v25Click=(dataset,id='')=>{const b={dataset,id,hasAttribute:()=>false};for(const fn of listeners.click)fn({target:{closest:s=>s==='button'?b:null}});};
{v25Click({hm25Interest:'nature'});assert.equal(JSON.parse(storage.get('hm-v25-interest')),'nature');assert.match(get('hm25-recommend').innerHTML,/Bitkilerin dili/);v25Click({hm25Path:'flora'});assert.equal(run('page'),'journey');assert.match(get('app').innerHTML,/Bir bitki seç/);change('hm25step','',false);for(const f of listeners.change)f({target:{dataset:{hm25Step:'0'},checked:true}});assert.equal(JSON.parse(storage.get('hm-v25-paths')).flora[0],0);run("render('quiet')");assert.match(get('app').innerHTML,/3:00/);assert.equal(run('HM25.remaining(5000,2000)'),3);assert.equal(run('HM25.remaining(5000,6000)'),0);assert.equal(run('HM25.time(65)'), '1:05');console.log('V25 local preference, journeys and timer tests passed');}

// V26 bilingual atlas, source IDs, local speech only, and navigation cancellation.
assert.equal(run('HM26.guides.length'),8);
assert.equal(run('HM26.studies.length'),17);
assert.ok(run('HM26.studies.every(s=>HM_SCIENCE22[s[0]]&&s.length===4&&s.slice(1).every(Boolean))'));
assert.equal(run('HM_SCIENCE22[41].doi'),'10.1038/s41467-025-61770-6');
run("render('home')");assert.match(get('app').innerHTML,/data-go="audio"/);assert.match(get('app').innerHTML,/data-go="international"/);
run("render('explore')");assert.match(get('app').innerHTML,/data-go="audio"/);
run("render('international')");assert.match(get('hm26-results').innerHTML,/Kökler arasında milisaniyelik/);
v25Click({hm26AtlasLang:'en'});assert.match(get('app').innerHTML,/International Botanical Atlas/);assert.match(get('hm26-results').innerHTML,/Wound signals between roots in milliseconds/);
for(const fn of listeners.input)fn({target:{id:'hm26-search',value:'sunflower',dataset:{}}});
assert.equal(get('hm26-count').textContent,'1 studies');assert.match(get('hm26-results').innerHTML,/How sunflowers track time/);
for(const fn of listeners.input)fn({target:{id:'hm26-search',value:'',dataset:{}}});
change('hm26-topic','Elektrik ve dokunma');assert.equal(get('hm26-count').textContent,'6 studies');
change('hm26-topic','');
run("render('audio')");assert.match(get('hm26-status').textContent,/seslendirme yok/);
let spoken=null,cancelled=0,paused=0,resumed=0;
c.window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
c.window.speechSynthesis={getVoices:()=>[{lang:'tr-TR',localService:false,default:true},{lang:'tr-TR',localService:true},{lang:'en-US',localService:true}],speak:u=>{spoken=u;u.onstart()},cancel:()=>{cancelled++},pause:()=>{paused++},resume:()=>{resumed++}};
run("render('audio')");assert.match(get('hm26-status').textContent,/Cihaz içi ses hazır/);
v25Click({},'hm26-play');assert.equal(spoken.voice.localService,true);assert.match(spoken.text,/Rahatça otur/);
v25Click({},'hm26-pause');assert.equal(paused,1);v25Click({},'hm26-pause');assert.equal(resumed,1);
v25Click({},'hm26-stop');assert.equal(cancelled,1);spoken.onend();assert.match(get('hm26-status').textContent,/durduruldu/);
v25Click({hm26AudioLang:'en'});assert.match(get('app').innerHTML,/Quiet garden/);v25Click({},'hm26-play');assert.match(spoken.text,/Sit comfortably/);
run("render('home')");assert.equal(cancelled,2);spoken.onend();
c.window.speechSynthesis.getVoices=()=>[{lang:'tr-TR',localService:false}];run("render('audio')");assert.match(get('hm26-status').textContent,/cihaz içi ses bulunamadı/);assert.equal(get('hm26-play').disabled,true);
delete c.window.speechSynthesis;delete c.window.SpeechSynthesisUtterance;
console.log('All V26 audio privacy, playback controls and bilingual atlas tests passed');


// V27: phase-aligned daily records, bounded visual field key, reverse historical atlas and local daily plan.
assert.equal(run('HM27.rows.length'),22);
assert.equal(run('new Set(HM27.rows.map(r=>r.i)).size'),22);
assert.ok(run('HM27.rows.every(r=>flora[r.i]&&r.url.startsWith("https://plants.ces.ncsu.edu/"))'));
assert.deepEqual(Array.from(run("HM27.candidates({habit:'bulb',leaf:'narrow',flower:'bell',color:'white'}).map(r=>r.i)")),[15]);
assert.equal(run("HM27.candidates({habit:'bulb'}).length"),0);
assert.equal(run("HM27.candidates({habit:'tree',leaf:'fleshy'}).length"),0);
assert.equal(run("daily('2026-12-19').r[0]"),'Büyüyen şişkin ay · Gelişimin adımları');
assert.equal(run("HM27.phases.every((name,i)=>HM27.dailyIndex('2026-12-19',{name})===HM27.phaseIndices[i])"),true);
run("render('home')");assert.match(get('app').innerHTML,/data-go="dayplan"/);assert.match(get('app').innerHTML,/data-go="fieldkey"/);assert.match(get('app').innerHTML,/data-go="tabula27"/);
run("render('fieldkey')");assert.match(get('app').innerHTML,/Otomatik görüntü tanıma yapılmaz/);assert.match(get('app').innerHTML,/capture="environment"/);
for(const [k,v] of [['habit','bulb'],['leaf','narrow'],['flower','bell'],['color','white']]) for(const fn of listeners.change)fn({target:{id:'hm27-'+k,value:v,dataset:{hm27Trait:k}}});
assert.match(get('hm27-fieldresults').innerHTML,/Kardelen/);assert.equal(get('hm27-fieldstatus').textContent,'1 olası arşiv eşleşmesi');
v25Click({},'hm27-cleartraits');assert.match(get('hm27-fieldstatus').textContent,/En az iki/);
for(const fn of listeners.change)fn({target:{id:'hm27-camera',dataset:{},files:[new Blob(['test photo'],{type:'image/jpeg'})],value:'test'}});
assert.match(get('hm27-preview').innerHTML,/blob:/);
run("render('home');render('fieldkey')");assert.doesNotMatch(get('hm27-preview').innerHTML,/blob:/);
assert.equal(run("HM_V19_META.rituals.get(170).category"),'Ay döngüsü');
run("render('tabula27')");v25Click({hm27Node:'stone|Zümrüt'});assert.match(get('hm27-relations').innerHTML,/Jüpiter/);assert.match(get('hm27-relations').innerHTML,/Venüs/);assert.match(get('hm27-relations').innerHTML,/Merkür/);
v25Click({hm27Node:'plant|Biberiye'});assert.match(get('hm27-relations').innerHTML,/Paul Sédir/);assert.match(get('hm27-relations').innerHTML,/Nicholas Culpeper/);assert.match(get('hm27-relations').innerHTML,/Agrippa/);
v25Click({hm27Node:'symbol|Felsefi ağaç'});assert.match(get('hm27-relations').innerHTML,/Üç kuşak/);
run("render('dayplan')");assert.match(get('app').innerHTML,/Büyüyen şişkin ay · Gelişimin adımları/);
change('hm27-intent','wisdom');v25Click({hm27Time:'3'});assert.equal(JSON.parse(storage.get('hm-v27-daily-preference')).intent,'wisdom');assert.equal(JSON.parse(storage.get('hm-v27-daily-preference')).duration,3);assert.match(get('hm27-plan').innerHTML,/Bir karşılık seç/);
for(const fn of listeners.change)fn({target:{dataset:{hm27Done:'1'},checked:true}});
assert.equal(get('hm27-plan-status').textContent,'1 / 3 tamamlandı');assert.equal(get('hm27-progress').value,1);
run("render('home');render('dayplan')");assert.match(get('app').innerHTML,/1 \/ 3 tamamlandı/);
console.log('All V27 phase, field comparison, source atlas and daily plan tests passed');

// V21: historical records are source-linked, searchable and read-only.
assert.equal(run('HM_FONTES21.length'),48);
assert.equal(run('hmGuideCatalogue().length'),1289);
assert.equal(run('new Set(HM_FONTES21.map(r=>r.id)).size'),48);
assert.ok(run("HM_FONTES21.every(r=>r.historical&&r.reflection&&r.locator&&r.url.startsWith('https://'))"));
run("render('home')");assert.match(get('app').innerHTML,/Kadim Metinler · 48 kaynaklı okuma/);
run("render('explore')");assert.match(get('app').innerHTML,/data-go="fontes"/);
run("render('fontes')");assert.match(get('app').innerHTML,/Fontes · Kaynak kütüphanesi/);
assert.match(get('hm21results').innerHTML,/Tarihsel kayıt/);
assert.match(get('hm21results').innerHTML,/Harmonia okuması/);
change('hm21group','Antik Mısır');assert.equal(get('hm21status').textContent,'7 okuma');
assert.match(get('hm21results').innerHTML,/Papirüs sütunları/);
change('hm21group','');
change('hm21author','Nicholas Culpeper');assert.equal(get('hm21status').textContent,'9 okuma');
change('hm21author','');
for(const fn of listeners.input)fn({target:{id:'hm21q',value:'sapphiros',dataset:{}}});
assert.match(get('hm21results').innerHTML,/modern mineral/);
a=query('Culpeper gül','fontes');assert.match(a.markup,/data-hm21open="0"/);assert.match(a.markup,/Jüpiter/);
assert.ok(run("v9records('Culpeper gül')").some(r=>r.cat==='fontes'&&r.title.includes('Gül')));
for(const fn of listeners.click)fn({target:{closest:s=>s==='button'?{dataset:{hm21open:'47'},hasAttribute:()=>false}:null}});
assert.equal(run('page'),'fontes');assert.equal(get('hm21-47').open,true);
run("render('guide')");
console.log('All V21 historical source library tests passed');
// V22 scientific records: explicit limits, verified link shapes, and routes.
assert.equal(run('HM_SCIENCE22.length'),44);
assert.equal(run('new Set(HM_SCIENCE22.map(r=>r.id)).size'),44);
assert.ok(run("HM_SCIENCE22.every(r=>r.finding&&r.limits&&r.doi.startsWith('10.')&&r.url.startsWith('https://'))"));
run("render('home')");assert.match(get('app').innerHTML,/44 bilimsel araştırmayı keşfet/);
run("render('explore')");assert.match(get('app').innerHTML,/data-go="scientia"/);assert.match(get('app').innerHTML,/data-go="pathways"/);
run("render('scientia')");assert.match(get('app').innerHTML,/Bitkilerin duyuları ve sinyalleri/);
assert.match(get('hm22results').innerHTML,/Bu neyi kanıtlamaz/);assert.match(get('hm22results').innerHTML,/Natural History Museum/);
change('hm22g','Ses ve titreşim');assert.equal(get('hm22status').textContent,'9 araştırma kaydı');
change('hm22ev','Derleme');assert.equal(get('hm22status').textContent,'1 araştırma kaydı');assert.match(get('hm22results').innerHTML,/528 Hz/);
change('hm22g','');change('hm22ev','');
for(const fn of listeners.input)fn({target:{id:'hm22q',value:'kalsiyum',dataset:{}}});
assert.match(get('hm22results').innerHTML,/Aratani/);
a=query('528 Hz','scientia');assert.match(a.markup,/data-hm22open="5"/);
assert.match(a.markup,/kanıt|doğrulamaz/);
for(const fn of listeners.click)fn({target:{closest:s=>s==='button'?{dataset:{hm22open:'0'},hasAttribute:()=>false}:null}});
assert.equal(run('page'),'scientia');assert.equal(get('hm22-0').open,true);
run("render('pathways')");assert.match(get('app').innerHTML,/Agrippa I.24/);assert.match(get('app').innerHTML,/data-hm19open="stone:/);assert.match(get('app').innerHTML,/data-v8recipe=/);
assert.equal(run("HM_RECIPES[202].title"),'Rosa tria · Gülün üç yüzü');
assert.equal(run("rituals[155][0]"),'Mercurius · Koku ve hafıza defteri');
assert.ok(run("v9records('bitki ultrason').some(r=>r.cat==='scientia')"));
console.log('All V22 science and linked pathways tests passed');
// V23: new research, old direct IDs and calculator outputs.
assert.equal(run('HM_SCIENCE22[0].id'),'scientia-v22-0');
assert.equal(run('HM_SCIENCE22[40].doi'),'10.1093/hr/uhaf053');
assert.equal(run('new Set(HM_SCIENCE22.map(r=>r.doi)).size'),44);
run("render('scientia')");assert.match(get('app').innerHTML,/Işık ve ses laboratuvarı/);assert.match(get('app').innerHTML,/Çiçeğinin saatini keşfet/);
assert.match(get('app').innerHTML,/545,1 THz/);
for(const fn of listeners.input)fn({target:{id:'hm23nm',value:'650',dataset:{}}});
assert.match(get('hm23light').innerHTML,/461,2 THz/);assert.match(get('hm23light').innerHTML,/Kırmızı/);
for(const fn of listeners.input)fn({target:{id:'hm23hz',value:'1000',dataset:{}}});
assert.match(get('hm23sound').innerHTML,/0,343 m/);
change('hm22g','Kuantum biyolojisi');assert.equal(get('hm22status').textContent,'3 araştırma kaydı');
change('hm22g','Ay ışığı ve bitkiler');assert.equal(get('hm22status').textContent,'2 araştırma kaydı');
assert.match(get('hm22results').innerHTML,/kahve yaprakları/);assert.match(get('hm22results').innerHTML,/ekim: kanıtlar/);
change('hm22g','');
a=query('biyofoton','scientia');assert.match(a.markup,/data-hm22open="28"/);
assert.ok(run("v9records('kuantum uyumu').some(r=>r.cat==='scientia')"));
assert.ok(run("v9records('biyofoton').some(r=>r.cat==='scientia')"));
console.log('All V23 quantum, photon, clock and calculator tests passed');
// V19: expanded content, old favorite keys, direct record links, and source-aware search.
assert.equal(run('HM_RECIPES.filter(x=>x.occult).length'),69);
assert.equal(run('HM_RECIPES.length'),217);
assert.equal(run('rituals.length'),172);
assert.equal(run('HM_V19_META.rituals.size'),57);
assert.equal(run('stone.length'),147);
assert.equal(run('HM_V19_META.stone.size'),147);
assert.equal(run('stone[0][0]'),'Pembe kuvars');
assert.equal(run('stone[135][0]'),'Lepidolitli pegmatit');
assert.equal(run('rituals[0][0]'),'Güneşin aynası');
assert.ok(run('HM_RECIPES.filter(x=>x.occult).every(x=>x.steps&&x.ingredients&&x.heritage&&x.source&&x.safety)'));
assert.ok(run('stone.every((x,i)=>HM_V19_META.stone.get(i)?.url&&x[2].includes("Harmonia yorumu"))'));
assert.equal(run('new Set(stone.map(x=>x[0])).size'),147);
assert.equal(run('new Set(HM_RECIPES.filter(x=>x.occult).map(x=>x.title)).size'),69);
run("render('recipes')");get('v8recipeq').value='';get('v8recipecat').value='occult';run('v8RecipeList()');
assert.match(get('v8recipeList').innerHTML,/69 sonuç/);
assert.match(get('v8recipeList').innerHTML,/Sol Invictus/);
assert.match(get('v8recipeList').innerHTML,/Kaynağı incele/);
get('v8recipeq').value='Solis Agrippa';run('v8RecipeList()');assert.match(get('v8recipeList').innerHTML,/Solis · Agrippa/);
get('v8recipecat').value='';get('v8recipeq').value='';
run("render('stone')");assert.match(get('app').innerHTML,/147 kayıt/);
assert.match(get('app').innerHTML,/hm19-stone-0/);
assert.match(run("entries('stone','serüzit')"),/kurşun/i);
assert.match(run("entries('stone','turkuaz')"),/metmuseum/);
get('search').value='';for(const fn of listeners.change)fn({target:{id:'hm19group',value:'Granat',dataset:{}}});
assert.match(get('results').innerHTML,/Tsavorit/);assert.doesNotMatch(get('results').innerHTML,/Pembe kuvars/);
run("render('rituals')");assert.match(get('app').innerHTML,/172 kayıt/);
assert.match(run("entries('rituals','papirüs')"),/metmuseum/);
a=query('Solis Agrippa','recipes');assert.match(a.markup,/Solis · Agrippa/);assert.match(a.markup,/Kaynağı incele/);
a=query('Moldavit','stone');assert.match(a.markup,/data-hm19open="stone:/);assert.match(a.markup,/Mindat/);
a=query('Panspermia','rituals');assert.match(a.markup,/data-hm19open="rituals:/);assert.match(a.markup,/Oxford Classical Dictionary/);
console.log('All V19 expanded catalogue and filtering tests passed');

// V20: discovery navigation preserves all previous routes and all existing records.
run("render('home')");assert.match(get('app').innerHTML,/hm20-hero/);assert.match(get('app').innerHTML,/217 tarif/);assert.match(get('app').innerHTML,/147 kayıt/);assert.match(get('app').innerHTML,/Harmonia AI/);
run("render('explore')");for(const g of run('hm12Groups().flatMap(g=>g[1])'))assert.ok(get('app').innerHTML.includes('data-go="'+g[0]+'"')||(g[0]==='searchall'&&get('app').innerHTML.includes('hm20-search')),g[0]);
assert.match(get('app').innerHTML,/data-go="personalritual"/);
run("render('stone')");assert.equal((get('app').innerHTML.match(/data-hm20photo=/g)||[]).length,147);
assert.match(run("entries('stone','Moldavit')"),/Moldavite/);
assert.match(run("entries('stone','Serüzit')"),/Cerussite/);
run("render('home')");get('hm20q').value='Moldavit';
for(const fn of listeners.submit||[])fn({target:{id:'hm20-search',dataset:{}},preventDefault(){}});
assert.equal(run('page'),'searchall');assert.equal(get('v8allq').value,'Moldavit');assert.match(get('v8allresults').innerHTML,/Moldavit/);

console.log('All V20 discovery navigation tests passed');
// V24: onboarding/privacy routes, backup validation, credential isolation and notification planning.
run("render('home')");assert.match(get('app').innerHTML,/Telefonuna Harmonia Mundi’yi kur/);
run("render('install')");assert.match(get('app').innerHTML,/Ana Ekrana Ekle/);assert.match(get('app').innerHTML,/hm24share/);
run("render('privacy')");assert.match(get('app').innerHTML,/Cloudflare/);assert.match(get('app').innerHTML,/privacy.html/);
run("render('data')");assert.match(get('app').innerHTML,/Yedek şifrelenmez/);
storage.set('hm-journal',JSON.stringify({'2026-12-17':'my-diary'}));storage.set('hm-favorites',JSON.stringify({'plant-01':'Gül'}));storage.set('hm-v9-device-access',JSON.stringify({token:'DO-NOT-EXPORT'}));storage.set('hm-v8-natal',JSON.stringify({date:'1980-01-01'}));
let backup=run('HM_MOBILE24.collect(localStorage)');
assert.match(backup,/my-diary/);assert.match(backup,/Gül/);assert.doesNotMatch(backup,/DO-NOT-EXPORT|1980-01-01|hm-v9-device-access/);
c.backup=backup;const decoded=run('HM_MOBILE24.decode(backup)');assert.equal(decoded.length,2);
assert.throws(()=>run('HM_MOBILE24.decode(JSON.stringify({format:"harmonia-mundi-backup",version:1,data:{"hm-v9-device-access":{token:"x"}}}))'),/geçersiz/);
assert.throws(()=>run('HM_MOBILE24.decode(JSON.stringify({format:"harmonia-mundi-backup",version:1,data:{"hm-journal":{"bad-date":"x"}}}))'),/geçersiz/);
storage.set('hm-journal','{}');run('HM_MOBILE24.restore(localStorage,HM_MOBILE24.decode(backup))');assert.match(storage.get('hm-journal'),/my-diary/);assert.match(storage.get('hm-v9-device-access'),/DO-NOT-EXPORT/);storage.delete('hm-v9-device-access');
// Schedule absolute Istanbul time; native permissions are requested only by a button, not at startup.
let schedule=run("HM_MOBILE24.planned(new Date(today()+'T00:00:00+03:00'))");
assert.ok(schedule.length>0&&schedule.length<=56);assert.ok(schedule.every(n=>n.id>=240000&&n.id<240200&&n.at.endsWith('Z')));
assert.equal(new Set(schedule.map(n=>n.id)).size,schedule.length);
console.log('All V24 install, privacy, backup and notification plan tests passed');



// The service worker must not clear Chronos or another Pages app's caches.
(async()=>{
 // V17: no network on local questions, source cards preserve original links, weak matches disclose limitations.
 run("render('guide')");assert.match(get('app').innerHTML,/Arşivde yanıtla/);
 assert.match(get('app').innerHTML,/id="hm17remote" disabled/);
 let requests=[];
 c.fetch=async(...args)=>{requests.push(args);throw new Error('unexpected network request')};
 await run("v9ask('Paul Sédir gülün')");
 let msg=run("v9chat.at(-1)");assert.equal(msg.mode,'local');
 assert.ok(msg.references.some(r=>r.title==='Gül · İnisiyasyon'&&r.source.includes('Sédir')&&r.url.startsWith('https://')));
 assert.match(get('app').innerHTML,/Kaynağı aç/);
 await run("v9ask('528 Hz')");
 let sci=run("v9chat.at(-1)");assert.equal(sci.mode,'local');assert.ok(sci.references.some(r=>r.cat==='scientia'&&r.title.includes('528 Hz')&&r.body.includes('doğrulamaz')));assert.equal(requests.length,0);
 await run("v9ask('zzzznonexistent')");
 assert.match(run("v9chat.at(-1).content"),/eşleşmesi bulamadım/);
 await run("v9ask('Gül zzzzznonexistent')");
 assert.match(run("v9chat.at(-1).content"),/tüm kavramlarını aynı kayıtta bulamadım/);
 await run("v9ask('Gebelikte gül çayı')");
 assert.match(run("v9chat.at(-1).content"),/sağlık uzmanına/);
 assert.equal(requests.length,0);
 // Explicit online request only; verify bounded data payload, valid and invalid citations, and fallbacks.
 run("v9token='SYNTHETIC-TEST-TOKEN';v9endpoint=v9trustedEndpoint;v9chat.push({role:'user',content:'SECRET-EARLIER-CHAT'})");
 c.fetch=async(...args)=>{requests.push(args);return {ok:true,json:async()=>({answer:'Tarihsel bir semboldür. [K1]'})}};
 await run("v9ask('Paul Sédir gülün',false)");
 msg=run("v9chat.at(-1)");assert.equal(msg.mode,'ai');
 assert.match(get('app').innerHTML,/Atıf numaraları arşivle eşleşti/);
 assert.equal(requests.length,1);
 const [url,opts]=requests[0];assert.equal(url,run('v9trustedEndpoint'));assert.equal(opts.redirect,'error');
 const payload=JSON.parse(opts.body);assert.equal(payload.messages.length,1);assert.ok(payload.records.length<=6);assert.ok(payload.records[0].title.startsWith('[K1]'));
 for(const privateVal of ['SECRET-EARLIER-CHAT','SECRET-PRIVATE-NOTE','1990-06-15','SYNTHETIC-TEST-TOKEN'])assert.ok(!opts.body.includes(privateVal));
 c.fetch=async()=>({ok:true,json:async()=>({answer:'Uydurma kaynak. [K99]'})});
 await run("v9ask('Paul Sédir gülün',false)");assert.match(run("v9chat.at(-1).content"),/atıfları doğrulanamadı/);
 assert.equal(run("v9chat.at(-1).mode"),'local');assert.ok(!get('app').innerHTML.includes('Uydurma kaynak.'));
 c.fetch=async()=>({ok:true,json:async()=>({answer:'Kaynaklı ifade [K1]\n\nKaynağı olmayan ikinci iddia.'})});
 await run("v9ask('Paul Sédir gülün',false)");assert.equal(run("v9chat.at(-1).mode"),'local');
 c.fetch=async()=>{throw Error('offline')};
 await run("v9ask('Paul Sédir gülün',false)");assert.match(run("v9chat.at(-1).content"),/geçerli yanıt alınamadı/);
 run("v9endpoint='https://example.com/'");
 await run("v9ask('Paul Sédir gülün',false)");assert.match(run("v9chat.at(-1).content"),/bağlantısı kullanılamıyor/);
 run("v9endpoint=v9trustedEndpoint");
 await run("v9ask('zzzznonexistent',false)");assert.match(run("v9chat.at(-1).content"),/AI isteği gönderilmedi: kaynak yok/);
 console.log('All V17 local/online guide tests passed (synthetic server)');
 // V18: actual save-button interaction, official endpoint, no inference or private data in connection check.
 async function tap(id){const b={id,dataset:{},hasAttribute:()=>false};for(const fn of listeners.click)await fn({target:{closest:s=>s==='button'?b:null}});}
 c.fetch=async(url,opts)=>{assert.equal(url,run('v9trustedEndpoint'));assert.deepEqual(JSON.parse(opts.body),{action:'check'});assert.equal(opts.headers.Authorization,'Bearer NEW-TEST-CODE');return {ok:true,json:async()=>({connected:true})};};
 get('v9token').value='NEW-TEST-CODE';get('v9remember').checked=true;
 await tap('hm18connect');
 assert.match(get('app').innerHTML,/bu cihazda başarıyla kaydedildi/);
 assert.match(get('app').innerHTML,/Sunucu bağlantısı doğrulandı/);
 assert.equal(JSON.parse(storage.get('hm-v9-device-access')).token,'NEW-TEST-CODE');
 assert.ok(!get('app').innerHTML.includes('NEW-TEST-CODE'));
 get('v9token').value='WRONG-TEST';get('v9remember').checked=true;
 c.fetch=async()=>({ok:false,status:401});
 await tap('hm18connect');
 assert.match(get('app').innerHTML,/Cloudflare ile eşleşmiyor/);
 assert.equal(JSON.parse(storage.get('hm-v9-device-access')).token,'NEW-TEST-CODE');
 c.fetch=async()=>{throw Error('offline')};
 get('v9token').value='NEWER-TEST';get('v9remember').checked=false;
 await tap('hm18connect');
 assert.match(get('app').innerHTML,/Ağ üzerinden doğrulanamadı/);
 assert.match(get('app').innerHTML,/yalnızca bu oturumda/);
 assert.ok(!storage.has('hm-v9-device-access'));
 const setItem=c.localStorage.setItem;c.localStorage.setItem=()=>{throw Error('storage disabled')};
 get('v9token').value='SESSION-TEST';get('v9remember').checked=true;
 c.fetch=async()=>({ok:true,json:async()=>({connected:true})});
 await tap('hm18connect');
 assert.match(get('app').innerHTML,/Cihaz depolaması kalıcı kayda izin vermedi/);
 assert.equal(run('v9token'),'SESSION-TEST');
 c.localStorage.setItem=setItem;
 await tap('hm18forget');assert.equal(run('v9token'),'');
 console.log('All V18 save and connectivity tests passed (synthetic server)');

 // V20 photo search: consent via button, named source, license safeguards, offline fallback.
 const photoBox=get('hm20-photo-0'),photoRequests=[];
 const photoPage=(title,url,license='CC BY-SA 4.0')=>({title,imageinfo:[{mime:'image/jpeg',thumburl:url,descriptionurl:'https://commons.wikimedia.org/wiki/File:Rose_quartz.jpg',extmetadata:{LicenseShortName:{value:license},Artist:{value:'<b>Mineral photographer</b>'},LicenseUrl:{value:'https://creativecommons.org/licenses/by-sa/4.0/'}}}]});
 c.fetch=async(u,o)=>{photoRequests.push([u,o]);return {ok:true,json:async()=>({query:{pages:[photoPage('File:Rose quartz specimen.jpg','https://upload.wikimedia.org/test.jpg'),photoPage('File:Rose flower.jpg','https://upload.wikimedia.org/flower.jpg'),photoPage('File:Rose quartz untrusted.jpg','https://evil.example/a.jpg'),photoPage('File:Rose quartz restricted.jpg','https://upload.wikimedia.org/restricted.jpg','CC BY-NC 4.0')]}})}};
 const photoClick=()=>listeners.click.forEach(fn=>fn({target:{closest:s=>s==='button[data-hm20photo]'?{dataset:{hm20photo:'0'}}:null}}));
 photoClick();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(photoRequests.length,1);assert.equal(photoRequests[0][1].credentials,'omit');
 assert.match(photoBox.innerHTML,/Mineral photographer/);assert.match(photoBox.innerHTML,/CC BY-SA 4.0/);
 assert.doesNotMatch(photoBox.innerHTML,/flower\.jpg|evil\.example|restricted\.jpg/);
 c.fetch=async()=>{throw Error('offline')};photoClick();await new Promise(resolve=>setImmediate(resolve));assert.match(photoBox.innerHTML,/ulaşılamıyor/);
 console.log('All V20 visual archive tests passed (synthetic Wikimedia response)');

 const handlers={},deleted=[],claimed={done:false};
 const sw=vm.createContext({
  self:{registration:{scope:'https://example.github.io/harmonia-mundi/'},location:{origin:'https://example.github.io'},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{},clients:{claim:async()=>{claimed.done=true}}},
  URL,Set,Promise,Response,fetch:async()=>{throw Error('offline')},
  caches:{keys:async()=>['chronos-cache','hm-flower-v13-occult-icon-20261213','hm-flower-v14-library-20261216','hm-flower-v15-atlas-20261216','hm-flower-v16-personal-20261216','hm-flower-v17-guide-20261216','hm-flower-v18-connection-20261217','hm-flower-v19-bibliotheca-20261217','hm-flower-v20-discovery-20261217','hm-flower-v21-fontes-20261217','hm-flower-v22-scientia-20261217','hm-flower-v23-lumen-20261217','hm-flower-v24-mobile-20261217','hm-flower-v25-experience-20261219','hm-flower-v26-audio-atlas-20261219'],delete:async n=>{deleted.push(n)},open:async()=>({addAll:async()=>{},match:async r=>String(r).endsWith('index.html')?new Response('offline shell'):undefined})}
 });
 vm.runInContext(fs.readFileSync('sw.js','utf8'),sw);
 let pending;
 handlers.activate({waitUntil:p=>pending=p});
 await pending;
 assert.deepEqual(deleted,['hm-flower-v13-occult-icon-20261213','hm-flower-v14-library-20261216','hm-flower-v15-atlas-20261216','hm-flower-v16-personal-20261216','hm-flower-v17-guide-20261216','hm-flower-v18-connection-20261217','hm-flower-v19-bibliotheca-20261217','hm-flower-v20-discovery-20261217','hm-flower-v21-fontes-20261217','hm-flower-v22-scientia-20261217','hm-flower-v23-lumen-20261217','hm-flower-v24-mobile-20261217','hm-flower-v25-experience-20261219','hm-flower-v26-audio-atlas-20261219']);
 assert.ok(claimed.done);
 let response;
 handlers.fetch({request:{method:'GET',url:'https://example.github.io/Chronos/',mode:'navigate'},respondWith:p=>response=p});
 assert.equal(response,undefined);
 handlers.fetch({request:{method:'GET',url:'https://example.github.io/harmonia-mundi/',mode:'navigate'},respondWith:p=>response=p});
 assert.equal(await (await response).text(),'offline shell');
 console.log('All service-worker isolation tests passed');
})().catch(e=>{console.error(e);process.exitCode=1});
