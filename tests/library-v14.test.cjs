const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),map=new Map(),listeners={},storage=new Map();
class E{constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.dataset={};this.classList={toggle(){},remove(){},add(){}}}
 querySelector(sel){return sel==='.pagehead'?new E('pagehead'):null} after(){} prepend(){} insertAdjacentHTML(_,html){this.innerHTML+=html} setAttribute(){} removeAttribute(){}}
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
// The service worker must not clear Chronos or another Pages app's caches.
(async()=>{
 const handlers={},deleted=[],claimed={done:false};
 const sw=vm.createContext({
  self:{registration:{scope:'https://example.github.io/harmonia-mundi/'},location:{origin:'https://example.github.io'},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{},clients:{claim:async()=>{claimed.done=true}}},
  URL,Set,Promise,Response,fetch:async()=>{throw Error('offline')},
  caches:{keys:async()=>['chronos-cache','hm-flower-v13-occult-icon-20261213','hm-flower-v14-library-20261216','hm-flower-v15-atlas-20261216','hm-flower-v16-personal-20261216'],delete:async n=>{deleted.push(n)},open:async()=>({addAll:async()=>{},match:async r=>String(r).endsWith('index.html')?new Response('offline shell'):undefined})}
 });
 vm.runInContext(fs.readFileSync('sw.js','utf8'),sw);
 let pending;
 handlers.activate({waitUntil:p=>pending=p});
 await pending;
 assert.deepEqual(deleted,['hm-flower-v13-occult-icon-20261213','hm-flower-v14-library-20261216','hm-flower-v15-atlas-20261216']);
 assert.ok(claimed.done);
 let response;
 handlers.fetch({request:{method:'GET',url:'https://example.github.io/Chronos/',mode:'navigate'},respondWith:p=>response=p});
 assert.equal(response,undefined);
 handlers.fetch({request:{method:'GET',url:'https://example.github.io/harmonia-mundi/',mode:'navigate'},respondWith:p=>response=p});
 assert.equal(await (await response).text(),'offline shell');
 console.log('All service-worker isolation tests passed');
})().catch(e=>{console.error(e);process.exitCode=1});
