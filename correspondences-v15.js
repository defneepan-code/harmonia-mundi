/* Harmonia Mundi — Tabula Naturae: explicit historical records, not inferred affinities. */
const HM_CORRESPONDENCES27=(()=>{
'use strict';
const AGR='https://www.esotericarchives.com/agrippa/op1.htm';
const SED='https://www.biodiversitylibrary.org/item/198339';
const originalScan='https://upload.wikimedia.org/wikipedia/commons/6/63/Paul_Sedir_-_Les_Plantes_Magiques_%281902%29.pdf';
HM_SOURCES.agrippa.url=AGR;
HM_SOURCES.sedirOriginal={name:'Paul Sédir · Les plantes magiques (1902), özgün Fransızca metin',url:originalScan,detail:'Paris, Bibliothèque Chacornac; bitki sözlüğü'};
const p=(name,genus='',note='')=>({name,genus,note});
// Genus is used only as a navigation aid. The historical source gives common names, not modern species identifications.
const planets=[
 {name:'Güneş',glyph:'☉',chapter:23,metals:['Altın'],stones:['Kan taşı','Yakut'],plants:[p('Defne','Laurus'),p('Şakayık','Paeonia'),p('Balme (oğulotu adıyla da anılır)','','Metindeki balme adı tarihsel ve geniş anlamlıdır; modern tür kesinleşmez.'),p('Nane','Mentha'),p('Safran','Crocus sativus'),p('Mercanköşk','Origanum majorana'),p('Günlük reçinesi'),p('Karanfil baharatı','','Dianthus caryophyllus (süs karanfili) ile eşleştirilmedi.'),p('Marigold','','Tarihsel adı Calendula veya Tagetes türüne kesin olarak bağlanmadı.')],theme:'Işıltı ve güneşe benzerlik'},
 {name:'Ay',glyph:'☽',chapter:24,metals:['Gümüş'],stones:['Dağ kristali','Selenit','İnci','Beril'],plants:[p('Biberiye','Salvia rosmarinus'),p('Zeytin','Olea europaea'),p('Hayıt','Vitex agnus-castus'),p('Çördük'),p('Palmiye')],theme:'Nem ve ay benzerliği'},
 {name:'Satürn',glyph:'♄',chapter:25,metals:['Kurşun','Altın'],stones:['Oniks','Safir','Kalsedon','Manyetit'],plants:[p('Nergis','Narcissus'),p('Helleborus','Helleborus'),p('Kimyon'),p('Sedef otu'),p('Adamotu'),p('Çam'),p('Servi')],theme:'Ağırlık ve koyu görünüm'},
 {name:'Jüpiter',glyph:'♃',chapter:26,metals:['Kalay','Gümüş','Altın'],stones:['Beril','Safir','Zümrüt'],plants:[p('Fesleğen','Ocimum basilicum'),p('Nane','Mentha'),p('Menekşe','Viola'),p('At kestanesi','Aesculus hippocastanum'),p('Elma','Malus'),p('Armut','Pyrus'),p('Zeytin','Olea europaea'),p('Badem','Prunus dulcis'),p('Kızılcık','Cornus'),p('Meşe'),p('Fındık')],theme:'Büyüme ve besleyicilik'},
 {name:'Mars',glyph:'♂',chapter:27,metals:['Demir','Kırmızı pirinç'],stones:['Kan taşı','Jasper','Ametist','Manyetit'],plants:[p('Defne','Laurus'),p('Helleborus','Helleborus'),p('Kurtboğan','Aconitum'),p('Kızılcık','Cornus'),p('Isırgan'),p('Sarımsak'),p('Soğan','','Allium giganteum süs soğanıyla bir tutulmadı.'),p('Hardal')],theme:'Keskinlik ve yakıcılık'},
 {name:'Venüs',glyph:'♀',chapter:28,metals:['Gümüş','Pirinç'],stones:['Beril','Zümrüt','Safir','Karnelyan','Lapis lazuli','Mercan'],plants:[p('Menekşe','Viola'),p('Kekik','Thymus'),p('Nar','Punica granatum'),p('Armut','Pyrus'),p('Kişniş','Coriandrum sativum'),p('Laden reçinesi','Cistus','Ladanum çeşitli Cistus türlerinden elde edildiği için tek tür belirtilmez.'),p('Mersin'),p('Mine çiçeği'),p('Gül (Lucifer gülü)','','Özel tarihsel ad; Rosa damascena gibi modern bir türle özdeşleştirilmedi.')],theme:'Estetik ve hoş koku'},
 {name:'Merkür',glyph:'☿',chapter:29,metals:['Cıva','Kalay'],stones:['Zümrüt','Akik','Topaz'],plants:[p('Mercanköşk','Origanum majorana'),p('Maydanoz'),p('Fındık'),p('Şahtere')],theme:'Çeşitlilik ve karma nitelikler'}
];
const sedir=[
 {name:'Gül',genus:'Rosa',entry:'Rosier',kind:'İnisiyasyon',text:'Sédir gülü Gül-Haç geleneğine bağlar; sevgi ve sabırla birlikte şehitlik ve Meryem sembolizmini de anar.'},
 {name:'Biberiye',genus:'Salvia rosmarinus',entry:'Romarin / Libanotis',kind:'Ev ve gelenek',text:'Biberiyeyi Roma ev kültündeki Lares figürlerine bağlar; eski sıcak-kuru nitelendirmesini kullanır.'},
 {name:'Zeytin',genus:'Olea europaea',entry:'Olivier',kind:'Mitoloji',text:'Zeytini Minerva ile ilişkilendirir ve barışın simgesi olarak yorumlar.'},
 {name:'Zambak',genus:'Lilium',entry:'Lis',kind:'Yaratılış',text:'Zambağı yaratılışın ve ilksel ateş ile su ilişkisinin simgesi olarak ele alır; Cebrail ile Meryem anlatısına değinir.'},
 {name:'Lotus',genus:'',entry:'Lotos / Lotus',kind:'Karşılaştırma',text:'Lotusun dinî simgesini zambakla karşılaştırır. Tarihsel Lotus adı tek bir modern türe bağlanmadı.'},
 {name:'Nilüfer',genus:'Nymphaea',entry:'Nénuphar / Nymphéa',kind:'Erdem',text:'Nilüferi yardımseverlik erdemiyle ilişkilendirir.'},
 {name:'Siklamen',genus:'Cyclamen',entry:'Cyclamen',kind:'Mitoloji',text:'Bitkiyi Apollon’a adar; kök ve yaprağı farklı imzalar altında inceler. Gezegen işaretleri bu taramada kesin okunmadı.'},
 {name:'Nergis',genus:'Narcissus',entry:'Narcisse',kind:'Mitoloji',text:'Nergisin Furyalar ile ilişkilendirildiği eski adak geleneğini aktarır.'},
 {name:'Küpe çiçeği',genus:'Fuchsia',entry:'Fuchsia',kind:'Gül-Haç',text:'Küpe çiçeğini Gül-Haç bitki listesine dahil eder.'},
 {name:'Portakal',genus:'Citrus sinensis',entry:'Oranger',kind:'Erdem',text:'Portakal ağacını iffet sembolü olarak kaydeder.'},
 {name:'Elma',genus:'Malus',entry:'Pommier',kind:'Mitoloji',text:'Elma ağacını Ceres ile, meyvesini ise Âdem’in düşüşü anlatısıyla ilişkilendirir.'},
 {name:'Arnika',genus:'Arnica montana',entry:'Arnica Montana',kind:'Gül-Haç',text:'Arnica montana adını Gül-Haç bitkileri arasında listeler.'},
 {name:'Sarmaşık',genus:'Hedera',entry:'Lierre',kind:'Gezegen ve mitoloji',planet:'Merkür',text:'Sarmaşığı Merkür’e adanmış sayar ve Bacchus’un tacı ile ilişkilendirir.'},
 {name:'Mersin',genus:'Myrtus',entry:'Myrte',kind:'Gezegen ve mitoloji',planet:'Venüs',text:'Mersini Venüs ve Lares figürlerine bağlar.'},
 {name:'Böğürtlen',genus:'',entry:'Ronce',kind:'Gezegen ve erdem',planet:'Satürn',text:'Dikenli böğürtlen çalısını Satürn ve kıskançlık sembolizmi altında ele alır. Ahududuya özgü bir karşılık olarak kullanılmadı.'},
 {name:'Çam',genus:'Pinus',entry:'Pin',kind:'Mitoloji',text:'Çam ağacını Kybele ve Pan ile ilişkilendirir.'}
];
const historicalNote='Tarihsel sembolizm; güncel botanik sınıflaması, sağlık önerisi veya fiziksel gezegen etkisi değildir.';
const sourceLink=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const latinMatch=(entry,x)=>entry.genus&&(x[1]===entry.genus||x[1].startsWith(entry.genus+' '));
const floraLinks=entry=>flora.map((x,i)=>({x,i})).filter(({x})=>latinMatch(entry,x));
const relationLabel=entry=>entry.genus?'Modern adlarla okuma bağlantısı; tarihi kaynak tür teşhisi sayılmaz.':'Modern tür eşlemesi yapılmadı.';
const chapter=g=>'I. kitap, bölüm '+g.chapter;
function append(cat,title,body,source,locator){
 if(!HM_LORE[cat].some(x=>normText(x[0])===normText(title)))HM_LORE[cat].push([title,body,source,locator]);
}
// Add curated records to the existing library and AI index without modifying private data.
for(const g of planets){
 const names=g.plants.map(x=>x.name).join(', ');
 append('alchemy',g.name+' · Gezegen ailesi',`${g.theme}. Bitkiler: ${names}. Metaller: ${g.metals.join(', ')}. Taşlar: ${g.stones.join(', ')}. Bu öğeler aynı tarihsel bölümde geçer; fiziksel ilişki veya bitki-taş reçetesi değildir.`,'agrippa',chapter(g));
 for(const f of g.plants){
  append('alchemy',g.name+' · '+f.name,`Agrippa bu tarihsel bitki adını ${g.name} gezegen ailesine dahil eder. ${f.note||relationLabel(f)} ${historicalNote}`,'agrippa',chapter(g));
 }
}
for(const x of sedir)append('sedir',x.name+' · '+x.kind,x.text+' '+historicalNote,'sedirOriginal','Bitki sözlüğü, '+x.entry);
const old=HM_LORE.alchemy.find(x=>x[0]==='Birden çok gezegen');
if(old){old[1]='Agrippa aynı bitkiyi birden fazla göksel başlık altında ele alır. Nane Güneş ve Jüpiter, kişniş Venüs ve Satürn ile ilişkilendirilir. Bu tarihsel çoklu sınıflamadır.';old[3]='I. kitap, bölüm 32';}
append('alchemy','Satürn · Kişniş','Agrippa, kişnişi Venüs ve Satürn ile birlikte listeler. Bu, aynı bitkinin birden fazla tarihsel karşılık taşıyabileceğini gösterir.','agrippa','I. kitap, bölüm 32');
// Dedicated plant anatomy key, not direct correspondences for each species.
const parts=[['Kök','Satürn'],['Odun','Mars'],['Yaprak','Ay'],['Çiçek','Venüs'],['Meyve','Jüpiter'],['Tohum ve kabuk','Merkür']];
let mode='plant',planetIndex=0;
const planetMatches=x=>planets.flatMap(g=>g.plants.filter(f=>latinMatch(f,x)).map(f=>({g,f}))).concat(x[1]==='Coriandrum sativum'?[{g:{name:'Satürn',chapter:32,glyph:'♄'},f:p('Kişniş','Coriandrum sativum')}]:[]);
function card(title,body){return `<article class="card"><h3>${esc(title)}</h3>${body}</article>`;}
function buttons(f){return floraLinks(f).map(({i,x})=>`<button class="plain" data-plant="${i}">${esc(x[0])} · ${esc(x[1])} ›</button>`).join('');}
function sedirCard(x){
 return card(x.name+' · '+x.kind,`<p>${esc(x.text)}</p>${x.planet?`<p><b>Tarihsel gezegen atfı:</b> ${esc(x.planet)}</p>`:''}<p class="note">Sédir, 1902 · Bitki sözlüğü, ${esc(x.entry)} · ${sourceLink(originalScan,'Fransızca özgün metin')} · ${sourceLink(SED,'Kütüphane nüshası')}</p><p class="note">${esc(relationLabel(x))}</p>${buttons(x)}`);
}
function planetCard(g){
 const plants=g.plants.slice();
 if(g.name==='Satürn')plants.push(p('Kişniş','Coriandrum sativum','Ayrıca I. kitap, bölüm 32.'));
 return `<article class="card"><div class="eyebrow">Agrippa · ${esc(chapter(g))}</div><h2>${esc(g.glyph+' '+g.name)}</h2><p>${esc(g.theme)}</p><h3>Metaller</h3><p>${esc(g.metals.join(' · '))}</p><h3>Taşlar ve mineraller</h3><p>${esc(g.stones.join(' · '))}</p><p class="note">Cıva ve kurşun toksiktir; metal veya mineral karışımı hazırlanmaz. Tarihsel adlar bugünkü mineralojiyle her zaman bire bir eşleşmez.</p><h3>Bitkiler ve reçineler</h3><div>${plants.map(x=>`<details class="v8detail"><summary><b>${esc(x.name)}</b></summary><p class="note">${esc(x.note||relationLabel(x))}</p>${buttons(x)}</details>`).join('')}</div><p class="note">${esc(chapter(g))} · ${sourceLink(AGR,'Özgün bölümü incele')}</p></article>`;
}
function plantPanel(){
 const x=flora[v9atlasIndex]||flora[0];
 const agr=planetMatches(x);
 const sr=sedir.filter(r=>latinMatch(r,x));
 return card(x[0],`<p><i>${esc(x[1])}</i></p><p>${esc(x[2]||'')}</p><button class="action" data-plant="${flora.indexOf(x)}">Botanik dosyası ›</button>`)+
 card('Gezegen karşılıkları',agr.length?agr.map(({g,f})=>`<p><b>${esc(g.glyph+' '+g.name)}</b> · ${esc(f.name)}<br><span class="note">${esc(chapter(g))} · ${sourceLink(AGR,'Agrippa')}</span></p>`).join('')+`<p class="note">${esc(historicalNote)} Bu bağlar tür düzeyinde kesin teşhis sayılmaz.</p>`:'<p>Bu seçili bitki için henüz kaynakta doğrulanmış bir gezegen bağlantısı bulunmuyor. Karşılık uydurulmaz.</p>')+
 (sr.length?sr.map(sedirCard).join(''):card('Paul Sédir','<p>Bu bitki için henüz doğrulanmış sözlük kaydı eşleştirilmedi.</p>'))+
 card('Bitkinin bölümleri · Agrippa',`<p class="note">Genel sembolik anatomi şeması; seçili tür için özel atıf değildir.</p>${parts.map(x=>`<p>${esc(x[0])} · <b>${esc(x[1])}</b></p>`).join('')}<p class="note">I. kitap, bölüm 30 · ${sourceLink(AGR,'Kaynağı incele')}</p>`)+
 card('Arşivdeki tarif adı eşleşmeleri',(()=>{
   const key=normText(x[0]),generic=new Set(['cicegi','otu','benzeri']);
   const name=key.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!generic.has(w)).join(' ');
   const matches=HM_RECIPES.map((r,i)=>({r,i})).filter(({r})=>name&&normText(r.title+' '+r.ingredients).includes(name)).slice(0,12);
   return '<p class="note">Yalnızca ad benzerliğine göre listelenir; türün yenilebilir veya güvenli olduğunu göstermez.</p>'+
     (matches.map(({r,i})=>`<button class="plain" data-v8recipe="${i}">${esc(r.title)} ›</button>`).join('')||'<p>Ad eşleşmesi bulunmadı.</p>');
 })())+
 card('Özgün sembolik düşünme',`<p>${esc(v9day(today(),HM_TAROT).name)} · ${esc(v9day(today(),HM_TAROT).theme)}. Bu temayı bitkinin biçimiyle yalnızca bir benzetme olarak düşün.</p><p>${esc(v9day(today(),HM_FOURTH))}</p><p class="note">Editoryal öz-gözlem notu; Sédir veya Agrippa alıntısı değildir.</p>`)+
 card('Arşivde diğer kayıtları ara',`<button class="plain" data-hm15search="${esc(x[0])}">Kütüphanede bu bitkiyi ara ›</button>`);
}
function atlas(){
 const controls=[['plant','Bitkiler'],['planet','Gezegenler'],['sedir','Paul Sédir']].map(([k,label])=>`<button class="${mode===k?'action':'plain'}" data-hm15mode="${k}" aria-pressed="${mode===k}">${label}</button>`).join(' ');
 return head('Tabula Naturae')+`<article class="v8intro"><h2>Okült botanik atlası</h2><p>Bitkiler, madenler ve tarihsel gezegen karşılıklarını kaynağıyla keşfet.</p><div class="row wrap">${controls}</div><p class="note">Aynı bitki birden fazla başlıkta yer alabilir. Farklı kaynaklar birleştirilerek yeni iddia üretilmez.</p></article>`+
 (mode==='plant'?`<label for="v9atlasselect">Bitki seç</label><select class="search" id="v9atlasselect">${flora.map((x,i)=>`<option value="${i}" ${i===v9atlasIndex?'selected':''}>${esc(x[0])} · ${esc(x[1])}</option>`).join('')}</select>`:mode==='planet'?`<label for="hm15planet">Gezegen seç</label><select class="search" id="hm15planet">${planets.map((g,i)=>`<option value="${i}" ${i===planetIndex?'selected':''}>${esc(g.glyph+' '+g.name)}</option>`).join('')}</select>`:`<article class="card"><h3>Les plantes magiques · 1902</h3><p>Fransızca özgün bitki sözlüğünden seçilen ${sedir.length} maddede mitolojik ve sembolik içerik özetlenir. Eski tedavi iddiaları ve reçeteler aktarılmadı; okunaksız astroloji işaretleri yorumlanmadı.</p><p>${sourceLink(originalScan,'Özgün metin')} · ${sourceLink(SED,'Nüsha kaydı')}</p></article>`)+ '<div id="v9atlasresult"></div>';
}
v9pages.atlas=atlas;
const originalLorePage=hmLorePage;
hmLorePage=function(cat){
 const body=originalLorePage(cat);
 if(cat==='alchemy'||cat==='sedir'){
  const to=cat==='alchemy'?'planet':'sedir';
  return body+`<article class="card"><h3>Tabula Naturae</h3><button class="action" data-hm15open="${to}">Kaynaklı karşılık atlasını aç ›</button></article>`;
 }
 return body;
};
v9AtlasFill=function(){
 const el=document.querySelector('#v9atlasresult');if(!el)return;
 el.innerHTML=mode==='planet'?planetCard(planets[planetIndex]):mode==='sedir'?sedir.map(sedirCard).join(''):plantPanel();
};
document.addEventListener('click',e=>{if(e.target.closest('[data-v9atlasplant]'))mode='plant';},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(['plant','planet','sedir'].includes(b.dataset.hm15mode)){mode=b.dataset.hm15mode;render('atlas',false);}
 if(['planet','sedir'].includes(b.dataset.hm15open)){mode=b.dataset.hm15open;render('atlas');}
 if(b.dataset.hm15search){render('searchall');const q=document.querySelector('#v8allq');if(q){q.value=b.dataset.hm15search;v8Search();}}
});
document.addEventListener('change',e=>{if(e.target.id==='hm15planet'){let i=Number(e.target.value);if(Number.isInteger(i)&&planets[i]){planetIndex=i;v9AtlasFill();}}});
// Existing menu entry is retained, with a clearer description for the rebuilt atlas.
const groups=hm12Groups;
hm12Groups=function(){return groups().map(([title,items])=>[title,items.map(x=>x[0]==='atlas'?[x[0],x[1],'Bitki · gezegen · maden',x[3]]:x)]);};
return Object.freeze({planets:Object.freeze(planets),sedir:Object.freeze(sedir),agrippaURL:AGR,sedirURL:originalScan});
})();
