/* Harmonia Mundi V14 — local public catalogue and matching for the AI guide. */
let hmGuideCatalogue;
(()=>{
'use strict';
const categories={flora:'Flora Mundi',alchemy:'Okült Simya',sedir:'Paul Sédir',theosophy:'Teozofi',recipes:'Bitkisel tarifler',rituals:'Ritüel Atlası',stone:'Stone Mundi',grimoire:'Grimoire',ayurveda:'Ayurveda',breath:'Nefes',meditation:'Müzik',tarot:'Tarot arketipleri',fourth:'Dördüncü Yol',fontes:'Kadim Metinler',scientia:'Bitkilerin gizli yaşamı'};
const stop=new Set('bir ve ile icin nedir nasil ne hangi olarak bana olan mi mu bu su da de daha hakkinda ilgili bilgi bilgiye verir misin anlatir lutfen the and for what about a of in is tell me'.split(' '));
const words=s=>normText(s).split(/[^a-z0-9]+/).filter(Boolean);
const terms=q=>[...new Set(words(q).filter(t=>t.length>=2&&!stop.has(t)))].slice(0,12);
const canonical=s=>words(s).join(' ');
const match=(t,w)=>w===t?3:(t.length>=3&&w.length>=3&&(w.startsWith(t)||t.startsWith(w))?1:0);
function catalogue(){
 const rows=[];
 const add=(cat,title,detail,body,extras={})=>{
  if(!title)return;
  rows.push({cat,title:String(title),detail:String(detail||''),body:String(body||''),...extras});
 };
 flora.forEach((x,i)=>add('flora',x[0],x[1],x[2],{index:i}));
 HM_RECIPES.forEach((x,i)=>add('recipes',x.title,x.category,'Malzemeler: '+x.ingredients+'\nHazırlık: '+x.steps+'\n'+(x.heritage?'Kaynak ve bağlam: '+x.heritage+'\n':'')+x.safety,{index:i,source:x.source,url:safeURL(x.url),kind:x.kind}));
 for(const cat of ['rituals','stone','grimoire'])lists[cat].forEach((x,i)=>{
  const m=typeof HM_V19_META==='undefined'?null:HM_V19_META[cat]?.get(i);
  const body=cat==='stone'&&x.length>2?x.slice(2).join(' · '):x.slice(1).join(' · ');
  add(cat,x[0],m?.category||(cat==='stone'&&x.length>2?x[1]:''),[body,m?.heritage&&!body.includes(m.heritage)?'Kaynak ve bağlam: '+m.heritage:'',m?.safety].filter(Boolean).join('\n'),{index:i,source:m?.source,url:safeURL(m?.url),kind:m?.kind});
 });
 for(const cat of ['alchemy','sedir','theosophy'])hmLore(cat).forEach(x=>{
  const source=HM_SOURCES[x[2]];
  const label=x[2]==='study'?'Araştırma sorusu · doğrulanmış karşılık değildir':x[2]==='owner'?'Marka editörü':source?.name||'Arşiv notu';
  add(cat,x[0],x[3]||'',x[1],{source:label,url:safeURL(source?.url||x[4]),kind:x[2]==='study'?'Araştırma sorusu':x[2]==='owner'?'Marka editörü notu':'Tarihsel öğreti · özet'});
 });
 HM_AYURVEDA.forEach(x=>add('ayurveda',x[0],'Geleneksel kavram',x[1]));
 HM_BREATH.forEach(x=>add('breath',x[0],x[3]+' dk',x[4]));
 allTracks().forEach(t=>add('meditation',t.title,t.artist,[t.category,t.album].filter(Boolean).join(' · ')));
 HM_TAROT.forEach(t=>add('tarot',t.name,'Sembolik arketip',[t.theme,t.word].filter(Boolean).join(' · ')));
 HM_FOURTH.forEach((x,i)=>add('fourth','Öz-gözlem notu '+(i+1),'Özgün editoryal düşünme',x));
 if(typeof HM_FONTES21!=='undefined')HM_FONTES21.forEach((r,i)=>add('fontes',r.title,[r.group,r.author,r.locator].join(' · '),'Tarihsel kayıt: '+r.historical+'\nHarmonia okuması (editoryal yorum): '+r.reflection+'\n'+r.caution,{index:i,source:r.author+' · '+r.work+' · '+r.locator,url:safeURL(r.url),kind:r.kind}));
 if(typeof HM_SCIENCE22!=='undefined')HM_SCIENCE22.forEach((r,i)=>add('scientia',r.title,[r.group,r.evidence,r.species.join(' · ')].filter(Boolean).join(' · '),'Araştırmanın sınırı: '+r.limits+'\nDeney ve bulgu: '+r.finding,{index:i,source:r.author+' · '+r.journal+' ('+r.year+') · DOI '+r.doi,url:safeURL(r.url),kind:'Bilimsel kayıt · '+r.evidence}));
 // Only publicly published editor records, never journaling, birth data, or AI access codes.
 custom.filter(x=>!['alchemy','sedir','theosophy','music'].includes(x.cat)).forEach(x=>add(x.cat,x.title,x.detail,x.body,{source:'Harmonia Mundi · Marka editörü',url:safeURL(x.url),customId:x.id}));
 return rows;
}
function search(q,cat='',any=false){
 const tokens=terms(q),phrase=canonical(q);
 if(!tokens.length)return catalogue().filter(r=>!cat||r.cat===cat).map(r=>({r,score:0}));
 return catalogue().filter(r=>!cat||r.cat===cat).map(r=>{
  const title=words(r.title),detail=words([r.detail,r.source||'',categories[r.cat]||''].join(' ')),body=words(r.body);
  let hit=0,score=0;
  for(const t of tokens){
   const best=ws=>ws.reduce((m,w)=>Math.max(m,match(t,w)),0);
   const v=best(title)*12+best(detail)*6+best(body);
   if(v){hit++;score+=v;}
  }
  if(!hit||(!any&&hit!==tokens.length))return null;
  if(canonical(r.title)===phrase)score+=90;
  else if(canonical(r.title).includes(phrase))score+=25;
  if(hit===tokens.length)score+=15;
  return {r,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.r.title.localeCompare(b.r.title,'tr'));
}
let shown=24;
function action(r){
 if(r.cat==='flora'&&Number.isInteger(r.index))return 'data-plant="'+r.index+'"';
 if(r.cat==='flora'&&r.customId)return 'data-plant-custom="'+esc(r.customId)+'"';
 if(r.cat==='recipes'&&Number.isInteger(r.index))return 'data-v8recipe="'+r.index+'"';
 if(['stone','rituals'].includes(r.cat)&&Number.isInteger(r.index))return 'data-hm19open="'+r.cat+':'+r.index+'"';
 if(r.cat==='fontes'&&Number.isInteger(r.index))return 'data-hm21open="'+r.index+'"';
 if(r.cat==='scientia'&&Number.isInteger(r.index))return 'data-hm22open="'+r.index+'"';
 if(categories[r.cat])return 'data-go="'+esc(r.cat)+'"';
 return '';
}
function result(r){
 const open=action(r);
 return `<details class="card v8detail hm14-record"><summary><span class="eyebrow">${esc(categories[r.cat]||r.cat)}</span><b>${esc(r.title)}</b><span aria-hidden="true">›</span></summary>
 ${r.detail?`<p><i>${esc(r.detail)}</i></p>`:''}
 ${r.kind?`<p class="note">${esc(r.kind)}</p>`:''}
 <p class="preline" style="white-space:pre-line">${esc(r.body)}</p>
 ${r.source?`<p class="note">${esc(r.source)}${r.url?` · <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Kaynağı incele ↗</a>`:''}</p>`:''}
 ${open?`<button class="plain" ${open}>Bölümünde incele ›</button>`:''}</details>`;
}
v8SearchPage=function(){
 return head('Kütüphanede ara')+`<article class="card"><h3>Bibliotheca Naturae</h3><p class="note">Bitki, Latince ad, gezegen, kaynak veya kavram ara. Arşiv internet olmadan da taranabilir.</p><label for="v8allq">Arama</label><input class="search" id="v8allq" type="search" placeholder="Örn. gül Venüs, Paul Sédir" autocomplete="off"><label for="hm14cat">Bölüm</label><select id="hm14cat" class="search" style="width:100%;max-width:100%"><option value="">Bütün arşiv</option>${Object.entries(categories).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></article><div id="hm14status" role="status" aria-live="polite"></div><div id="v8allresults"></div>`;
};
v8Search=function(reset=true){
 const input=document.querySelector('#v8allq'),out=document.querySelector('#v8allresults'),sel=document.querySelector('#hm14cat'),status=document.querySelector('#hm14status');
 if(!input||!out||!sel||!status)return;
 if(reset)shown=24;
 const q=input.value.trim(),cat=sel.value;let rows=search(q,cat),partial=false;
 if(!rows.length&&terms(q).length>1){rows=search(q,cat,true);partial=rows.length>0;}
 if(q&&!terms(q).length){status.textContent='En az iki harflik, anlamlı bir arama sözcüğü yaz.';out.innerHTML='';return;}
 status.textContent=rows.length+' kayıt'+(rows.length>shown?' · ilk '+shown:'')+(partial?' · Tam eşleşme yok; ilgili sözcükler gösteriliyor.':'');
 out.innerHTML=rows.slice(0,shown).map(({r})=>result(r)).join('')||'<article class="card"><p>Arşivde eşleşme bulunamadı. Daha kısa bir sözcük ya da başka bir bölüm dene.</p></article>';
 if(rows.length>shown)out.insertAdjacentHTML('beforeend','<button class="action" id="hm14more">24 kayıt daha göster</button>');
};
const previousRender=render;
render=function(p,scroll=true){previousRender(p,scroll);if(p==='searchall')v8Search();};
document.addEventListener('change',e=>{if(e.target.id==='hm14cat')v8Search();});
document.addEventListener('click',e=>{if(e.target.closest('#hm14more')){shown+=24;v8Search(false);}});
hmGuideCatalogue=function(){return catalogue().map(r=>({...r,category:categories[r.cat]||r.cat}));};
v9records=function(q){
 if(!terms(q).length)return [];
 return search(q,'',true).slice(0,8).map(({r})=>({cat:r.cat,title:r.title,body:[r.source,r.detail,r.body].filter(Boolean).join(' · ')}));
};
})();
