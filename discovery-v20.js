/* Harmonia Mundi V20: mobile discovery and source-aware mineral imagery. */
(()=>{
'use strict';
const beforeEntries=entries;
const tiles=(items)=>items.map(hm12Tile).join('');
const quick=(key,title,sub,seed)=>hm12Tile([key,title,sub,seed]);
const header=(title,sub)=>'<div class="hm20-sectionhead"><h2>'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>';
const menuCard=(key,title,count,art,desc)=>'<button class="hm20-collection hm20-'+key+'" data-go="'+key+'">'+(art?'<img loading="lazy" alt="" src="'+art+'">':'<span class="hm20-stone-emblem" aria-hidden="true">◇</span>')+'<span class="hm20-collectionbody"><span class="hm20-count">'+esc(count)+'</span><b>'+esc(title)+'</b><small>'+esc(desc)+'</small><span aria-hidden="true" class="hm20-arrow">›</span></span></button>';
function collections(){return '<div class="hm20-collections">'+
 menuCard('flora','Flora Mundi',flora.length+' bitki','hero-botanica.jpg','Bitkiler, botanik ve sembolizm')+
 menuCard('stone','Stone Mundi',stone.length+' kayıt','','Taşlar ve mineraller')+
 menuCard('recipes','Botanik tarifler',HM_RECIPES.length+' tarif','ritual-tea.jpg','Okült tarifler ve atölyeler')+
 menuCard('rituals','Ritüel Atlası',rituals.length+' ritüel','oracle-hero.jpg','Ay, gezegen ve mevsim ritüelleri')+'</div>'}
function searchForm(){return '<form id="hm20-search" class="hm20-search" role="search"><label class="hm20-sr" for="hm20q">Kütüphanenin tamamında ara</label><input class="search" id="hm20q" type="search" placeholder="Bitki, taş, ritüel, kaynak…" autocomplete="off"><button class="action" type="submit">Ara</button></form>'}
home=function(){
 let s=today(),d=daily(s),tracks=allTracks(),t=tracks[mod(serial(s),tracks.length)];
 return v8Header()+'<div class="hm11-date">'+esc(label(s))+' · İstanbul</div>'+
 '<section class="hm20-hero"><img src="hero-botanica.jpg" alt="" fetchpriority="high"><div class="hm20-hero-inner"><span>BUGÜN · '+esc(d.moon?.name||'Ay döngüsü')+'</span><h2>'+esc(d.r[0])+'</h2><p>Günün ritüelini, bitkisini ve gökyüzünü keşfet.</p><button class="hm20-hero-button" data-go="daily">Bugünün rehberini aç ›</button></div></section>'+
 '<div class="hm20-quick"><button data-go="personalritual"><span aria-hidden="true">✧</span><b>Kişisel rehber</b><small>Gökyüzü ve ritüel</small></button><button data-go="guide"><span aria-hidden="true">✦</span><b>Harmonia AI</b><small>Kaynaklı arşiv asistanı</small></button></div>'+
 header('Kütüphane','Doğanın bilgeliğini ara ve keşfet.')+searchForm()+collections()+
 '<button class="plain v8wide hm20-all" data-go="explore">Tüm bölümleri keşfet ›</button>'+
 header('Bugün senin için','')+'<div class="hm12-grid">'+quick('oracle','Botanik kehanet destesi','Günde 3 sembolik kart',0)+quick('calendar','Ay ajandası','Takvim ve etkinlikler',18)+quick('sky','Gökyüzü','İstanbul için gökyüzü',19)+quick('meditation','Günün müziği',t.title+' · '+t.artist,14)+'</div>'+
 '<details class="hm20-more card"><summary>Günün okuma ve gözlem notları</summary>'+v9fourth(s)+v9note(s)+'</details>'+
 '<details class="hm20-more card"><summary>Günün botanik kompozisyonu</summary><div class="hm11-dayart">'+v9landscape(s)+'</div></details>';
};
explore=function(){
 const all=hm12Groups().flatMap(g=>g[1]);const byKey=new Map(all.map(x=>[x[0],x]));
 const groups=[
 ['Günlük yolculuk',['guide','calendar','daily','oracle','natal','sky','meditation']],
 ['Kadim öğretiler',['alchemy','sedir','theosophy','tarot','atlas','fourth','grimoire']],
 ['Beden ve zihinsel pratik',['ayurveda','breath']],
 ['Kişisel alan',['game','sync','profile','reminders','language','instagram','owner']]
 ];
 const visible=new Set(['flora','stone','recipes','rituals','searchall']);
 let section=groups.map(([title,keys])=>{let items=keys.map(k=>{visible.add(k);return byKey.get(k)}).filter(Boolean);return header(title,'')+'<div class="hm12-grid">'+tiles(items)+'</div>'}).join('');
 const extra=all.filter(x=>!visible.has(x[0]));if(extra.length)section+=header('Diğer bölümler','')+'<div class="hm12-grid">'+tiles(extra)+'</div>';
 return head('Keşfet')+searchForm()+header('Botanik ve doğal taşlar','')+collections()+header('Kişisel rehber','')+'<div class="hm12-grid">'+quick('personalritual','Günün kişisel ritmi','Kişisel gökyüzüyle ritüel',19)+'</div>'+section;
};
document.addEventListener('submit',e=>{
 if(e.target.id!=='hm20-search')return;
 e.preventDefault();
 const q=document.getElementById('hm20q')?.value?.trim()||'';
 render('searchall');const input=document.querySelector('#v8allq');if(input){input.value=q;const category=document.querySelector('#hm14cat');if(category)category.value='';v8Search();}
});
// Explicit English mineral names for clear Commons search terms; fallback opens a source search without asserting identification.
const names={
 'Pembe kuvars':'Rose quartz','Ametist':'Amethyst','Dağ kristali':'Rock crystal quartz','Ay taşı':'Moonstone feldspar','Hematit':'Hematite','Lapis lazuli':'Lapis lazuli','Sitrin':'Citrine quartz','Dumanlı kuvars':'Smoky quartz','Süt kuvars':'Milky quartz','Rutil kapanımlı kuvars':'Rutilated quartz','Aventurin':'Aventurine','Kaplan gözü':'Tiger eye quartz','Şahin gözü':'Hawk eye quartz','Prasem':'Prase quartz','Akik':'Agate','Kalsedon':'Chalcedony','Krizopraz':'Chrysoprase','Karnelyan':'Carnelian','Oniks':'Onyx chalcedony','Sardoniks':'Sardonyx','Jasper':'Jasper','Kan taşı':'Heliotrope bloodstone','Çakmak taşı':'Flint stone','Opal':'Opal','Ateş opali':'Fire opal','Hiyalit':'Hyalite opal','Ortoklaz':'Orthoclase','Mikroklin':'Microcline','Amazonit':'Amazonite','Albit':'Albite','Labradorit':'Labradorite','Anortit':'Anorthite','Oligoklaz':'Oligoclase','Andezin':'Andesine','Sanidin':'Sanidine','Güneş taşı':'Sunstone feldspar','Beril':'Beryl','Zümrüt':'Emerald','Akuamarin':'Aquamarine beryl','Morganit':'Morganite','Heliodor':'Heliodor','Goshenit':'Goshenite','Turmalin':'Tourmaline','Şörl':'Schorl','Elbait':'Elbaite','Dravit':'Dravite','Topaz':'Topaz','Kiyanit':'Kyanite','Andaluzit':'Andalusite','Sillimanit':'Sillimanite','Stavrolit':'Staurolite','Olivin':'Olivine','Peridot':'Peridot','Epidot':'Epidote','Zoisit':'Zoisite','Tanzanit':'Tanzanite','Prehnit':'Prehnite','Vesuvianit':'Vesuvianite','Rodonit':'Rhodonite','Spodümen':'Spodumene','Kunzit':'Kunzite','Hiddenit':'Hiddenite','Jadeit':'Jadeite','Nefrit':'Nephrite','Diopsit':'Diopside','Enstatit':'Enstatite','Serpantin':'Serpentine mineral','Talk':'Talc','Muskovit':'Muscovite','Biyotit':'Biotite','Lepidolit':'Lepidolite','Sodalit':'Sodalite','Lazurit':'Lazurite','Skapolit':'Scapolite','Apofillit':'Apophyllite','Natrolit':'Natrolite','Stilbit':'Stilbite','Heulandit':'Heulandite','Kavansit':'Cavansite','Sugilit':'Sugilite','Çaroit':'Charoite','Pektolit':'Pectolite','Larimar':'Larimar','Granat':'Garnet','Almandin':'Almandine','Pirop':'Pyrope','Spessartin':'Spessartine','Grossular':'Grossular','Andradit':'Andradite','Uvarovit':'Uvarovite','Kalsit':'Calcite','Aragonit':'Aragonite','Dolomit':'Dolomite mineral','Magnezit':'Magnesite','Siderit':'Siderite','Rodokrozit':'Rhodochrosite','Malakit':'Malachite','Azurit':'Azurite','Smithsonit':'Smithsonite','Serüzit':'Cerussite','Korindon':'Corundum','Yakut':'Ruby corundum','Safir':'Sapphire corundum','Spinel':'Spinel','Manyetit':'Magnetite','Rutil':'Rutile','Anataz':'Anatase','Kasiterit':'Cassiterite','Krizoberil':'Chrysoberyl','Aleksandrit':'Alexandrite','Florit':'Fluorite','Halit':'Halite','Jips':'Gypsum','Selenit':'Selenite gypsum','Anhidrit':'Anhydrite','Barit':'Barite','Selestit':'Celestine mineral','Apatit':'Apatite','Turkuaz':'Turquoise mineral','Varisit':'Variscite','Pirit':'Pyrite','Markazit':'Marcasite','Galena':'Galena','Kalkopirit':'Chalcopyrite','Bornit':'Bornite','Obsidyen':'Obsidian','Bazalt':'Basalt rock','Granit':'Granite rock','Mermer':'Marble rock','Traverten':'Travertine','Pomza':'Pumice','Kehribar':'Amber fossil resin','Jet':'Jet lignite gemstone','İnci':'Pearl gemstone','Mercan':'Coral gemstone','Lepidolitli pegmatit':'Lepidolite pegmatite','Ametrin':'Ametrine','İyolit':'Iolite cordierite','Zirkon':'Zircon','Elmas':'Diamond mineral','Moldavit':'Moldavite','Krisokol':'Chrysocolla','Serafinit':'Seraphinite clinochlore','Dumortierit':'Dumortierite','Tsavorit':'Tsavorite garnet','Hessonit':'Hessonite garnet','Pietersit':'Pietersite'
};
const termFor=i=>names[stone[i]?.[0]]||stone[i]?.[0]||'';
const commonsSearch=term=>'https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search='+encodeURIComponent(term);
function photoRow(i){
 const name=stone[i]?.[0];if(!name)return '';
 return '<div class="hm20-photo"><button class="plain" data-hm20photo="'+i+'">Kaynaklı görsel ara ↗</button> <a class="plain" target="_blank" rel="noopener noreferrer" href="'+esc(commonsSearch(termFor(i)))+'">Wikimedia arşivi ↗</a><div id="hm20-photo-'+i+'" class="hm20-photo-results" aria-live="polite"></div></div>'
}
entries=function(p,q=''){
 let out=beforeEntries(p,q);if(p!=='stone')return out;
 // V19 stable IDs; add visual source buttons only beside actual stone records.
 return out.replace(/(<details class="card v8detail hm19-record" id="hm19-stone-(\d+)">[\s\S]*?<\/summary>)/g,(_,prefix,i)=>prefix+photoRow(Number(i)));
};
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/\s+/g,' ').trim().slice(0,350);
const canon=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function trusted(url,hostname){try{const u=new URL(url);return u.protocol==='https:'&&u.hostname===hostname?u.href:''}catch{return ''}}
function matchName(title,term){
 const s=' '+canon(title.replace(/^File:/i,''))+' ', parts=canon(term).split(' ').filter(Boolean);
 // Require the substantive words, not just a generic "stone", "rock" or "mineral".
 const generic=new Set(['mineral','gemstone','stone','rock','feldspar','quartz','corundum','beryl','garnet','gypsum']);
 const meaningful=parts.filter(v=>!generic.has(v));if(!meaningful.length)return false;
 return parts.every(v=>s.includes(' '+v+' '));
}
function imageRows(pages,term){
 const result=[];
 for(const p of pages||[]){
  if(!p?.title||!matchName(p.title,term))continue;
  const im=p.imageinfo?.[0],m=im?.extmetadata||{},license=clean(m.LicenseShortName?.value),author=clean(m.Artist?.value);
  // Avoid uncertain or noncommercial licenses. Link to complete license and attribution page.
  if(!/^(CC BY(?:-SA)? [1-4]\.0|CC0(?: 1\.0)?|Public domain)$/i.test(license)||!author)continue;
  if(!['image/jpeg','image/png','image/webp'].includes(im.mime))continue;
  const thumb=trusted(im.thumburl,'upload.wikimedia.org'),file=trusted(im.descriptionurl,'commons.wikimedia.org');
  const l=trusted(m.LicenseUrl?.value,'creativecommons.org');if(!thumb||!file||(/^CC /i.test(license)&&!l))continue;
  result.push({title:p.title.replace(/^File:/i,''),author,license,thumb,file,l});if(result.length===3)break;
 }
 return result;
}
async function loadPhoto(i,box){
 const term=termFor(i);if(!term)return;
 box.innerHTML='<p class="note">Wikimedia görsel kayıtları aranıyor…</p>';
 try{
 const u='https://commons.wikimedia.org/w/api.php?origin=*&action=query&format=json&formatversion=2&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch='+encodeURIComponent('"'+term.replace(/"/g,'')+'"')+'&prop=imageinfo&iiprop=url%7Cmime%7Cextmetadata&iiurlwidth=560';
 const r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error('response');
 const data=await r.json(),images=imageRows(data.query?.pages,term);
 if(!box.isConnected)return;
 if(!images.length){box.innerHTML='<p class="note">Bu adla güvenilir biçimde eşleşen, uygun lisanslı görsel bulunamadı. Wikimedia arşivinden inceleyebilirsin.</p>';return;}
 box.innerHTML=images.map(z=>'<figure><a target="_blank" rel="noopener noreferrer" href="'+esc(z.file)+'"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(z.thumb)+'" alt="'+esc(z.title)+'"></a><figcaption>'+esc(z.title)+' · '+esc(z.author)+' · '+(z.l?'<a target="_blank" rel="noopener noreferrer" href="'+esc(z.l)+'">'+esc(z.license)+'</a>':esc(z.license))+' · <a target="_blank" rel="noopener noreferrer" href="'+esc(z.file)+'">Kaynak</a></figcaption></figure>').join('')+'<p class="note">Görsel arama eşleşmeleri örnek niteliğindedir; mineral teşhisi değildir. Dosya sayfasından kimliği ve lisansı kontrol edebilirsin.</p>';
 box.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{im.closest('figure')?.remove();if(!box.querySelector('figure'))box.innerHTML='<p class="note">Görseller yüklenemedi. Kaynak arşivini açabilirsin.</p>';}));
 }catch{if(box.isConnected)box.innerHTML='<p class="note">Görsel arşivine şu anda ulaşılamıyor. İnternet bağlantını kontrol et veya Wikimedia bağlantısını aç.</p>';}
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-hm20photo]');if(!b)return;const i=Number(b.dataset.hm20photo);if(!Number.isInteger(i)||!stone[i])return;const box=document.getElementById('hm20-photo-'+i);if(box)loadPhoto(i,box);});
})();