/* V25: intentional discovery, personal preferences and quiet practices.
 * No tracking, remote profiling, health assessments or account is required. */
const HM25 = (() => {
  const interests = {
    all: { label:'Tümü', title:'Keşfetmeye açık bir gün', text:'Bitkiler, semboller ve gökyüzü arasında kendi yolunu seç.', links:[['daily','Günün rehberi'],['scientia','Bilimsel araştırmalar']] },
    nature:{ label:'Doğa', title:'Bitkilerin dili', text:'Bir bitkiyi gözlemle; biyolojisini ve tarihsel sembolizmini ayrı ayrı keşfet.', links:[['flora','Flora Mundi'],['scientia','Bitkilerin gizli yaşamı']] },
    wisdom:{ label:'Kadim bilgelik', title:'Metinlerden sembollere', text:'Bir kaynak metin oku, ardından onun Harmonia yorumunu düşün.', links:[['fontes','Kadim metinler'],['atlas','Okült botanik atlası']] },
    ritual:{ label:'Ritüel', title:'Günün küçük merasimi', text:'Gökyüzünün sembolik dilinden bir düşünme pratiği seç.', links:[['rituals','Ritüel Atlası'],['personalritual','Kişisel rehber']] },
    stones:{ label:'Taşlar', title:'Yeryüzünün hafızası', text:'Minerallerin oluşumunu, özelliklerini ve geleneksel anlamlarını keşfet.', links:[['stone','Stone Mundi'],['pathways','Gezegen okuma yolları']] }
  };
  const paths=[
    {id:'flora',title:'Bitkilerin dili',image:'hero-botanica.jpg',subtitle:'Bilim, gözlem ve botanik',steps:[
      ['Bir bitki seç','flora','Yaprağının biçimini ve dokusunu, zarar vermeden gözlemle.'],
      ['Işık ve zaman','scientia','Bitkilerin biyolojik saatleri bölümünden bir araştırma oku.'],
      ['Köklerin dünyası','scientia','Bitkilerin sinyalleri konusunda bir bulgu ve bir sınır not et.'],
      ['Botanik arşiv','flora','Latince tür adlarını karşılaştır.'],
      ['Kültürün dili','atlas','Tarihsel karşılığı modern botanikten ayrı değerlendir.'],
      ['Duyu günlüğü','profile','Doğada fark ettiğin üç ayrıntıyı kendi günlüğüne yaz.'],
      ['Kendi gözlemin','quiet','Sessizce çevrendeki bir bitkiye zaman ayır.']
    ]},
    {id:'wisdom',title:'Kadim metinlerin izinde',image:'oracle-hero.jpg',subtitle:'Tarih, sembolizm ve kişisel düşünme',steps:[
      ['Bir kaynakla tanış','fontes','Bir tarihsel metin ve yazarını seç.'],
      ['Gülün sembolleri','sedir','Sédir’in bitki sembollerini kendi bağlamında oku.'],
      ['Yeryüzünün maddeleri','stone','Bir mineralin gerçek fiziksel özelliklerini incele.'],
      ['Klasik karşılıklar','pathways','Tarihsel gezegen–bitki–mineral eşleşmelerini karşılaştır.'],
      ['Simya dili','alchemy','Bir simya sembolünü seç; tarihsel anlamını araştır.'],
      ['Gözlem ve düşünce','fourth','Bir gözlem ile o gözleme verdiğin anlamı ayır.'],
      ['Kendi cümlen','profile','Hafta boyunca aklında kalan düşünceyi günlüğüne bırak.']
    ]},
    {id:'ritual',title:'Yedi küçük mola',image:'ritual-tea.jpg',subtitle:'Kendi ritminde duyusal farkındalık',steps:[
      ['Bir dakika sessizlik','quiet','Rahat bir yerde otur; doğal nefesini değiştirmeden dinlen.'],
      ['Bir renk seç','flora','Bir çiçeğin rengini ve biçimini gözlemle.'],
      ['Bir ses seç','meditation','İstersen günün müziğini dinle. Ses şiddetini rahat seviyede tut.'],
      ['Gökyüzünü izle','calendar','Ay evresine bak; sembolik anlamı düşün.'],
      ['Niyetini yaz','profile','Bugün neye zaman ayırmak istediğini not et.'],
      ['Duyularına dön','quiet','Çevrende gördüğün veya duyduğun bir ayrıntıya dikkat et.'],
      ['Kendi ritmini seç','rituals','Güvenlik notlarını okuyarak sana uygun bir sembolik pratik seç.']
    ]}
  ];
  const validInterest=k=>typeof k==='string'&&Object.hasOwn(interests,k)?k:'all';
  const validQuiet=n=>[1,3,5].includes(n)?n:3;
  const validProgress=x=>Object.fromEntries(paths.map(p=>[p.id,Array.isArray(x?.[p.id])?[...new Set(x[p.id].filter(n=>Number.isInteger(n)&&n>=0&&n<p.steps.length))]:[]]));
  function remaining(deadline,now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000))}
  function time(seconds){return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')}
  return {interests,paths,validInterest,validQuiet,validProgress,remaining,time};
})();
(()=>{
'use strict';
const M=HM25, interestKey='hm-v25-interest',progressKey='hm-v25-paths',quietKey='hm-v25-quiet-min';
let interest=M.validInterest(stored(interestKey,'all')),progress=M.validProgress(stored(progressKey,{})),minutes=M.validQuiet(stored(quietKey,3));
let activePath=M.paths[0].id,stepTarget=null,deadline=0,left=minutes*60,timer=null;
const route=(p,t,cls='plain')=>'<button class="'+cls+'" data-go="'+p+'">'+esc(t)+' <span aria-hidden="true">›</span></button>';
const pathButton=p=>'<button class="hm25-trail" data-hm25-path="'+p.id+'"><img src="'+p.image+'" alt="" loading="lazy"><span><b>'+esc(p.title)+'</b><small>'+esc(p.subtitle)+'</small><small>'+progress[p.id].length+' / '+p.steps.length+' tamamlandı</small></span><span class="hm25-chevron" aria-hidden="true">›</span></button>';
function choiceMarkup(){return Object.entries(M.interests).map(([k,v])=>'<button type="button" class="hm25-chip" data-hm25-interest="'+k+'" aria-pressed="'+(interest===k)+'">'+esc(v.label)+'</button>').join('')}
function recommended(){const v=M.interests[interest];return '<div class="hm25-recommend"><div><h3>'+esc(v.title)+'</h3><p>'+esc(v.text)+'</p></div><div class="hm25-links">'+v.links.map(([p,t])=>route(p,t)).join('')+'</div></div>';}
function choices(){return '<section class="hm25-choice" aria-label="İlgi alanına göre öneriler"><div class="hm25-heading"><h2>Bugün neye yakınsın?</h2></div><div class="hm25-chips" role="group" aria-label="İlgi alanın">'+choiceMarkup()+'</div><div id="hm25-recommend" aria-live="polite">'+recommended()+'</div><p class="hm25-foot" id="hm25-prefstatus">Seçimin yalnızca bu cihazda tercih olarak saklanır.</p></section>'}
function trailSection(){return '<section class="hm25-trails"><div class="hm25-heading"><h2>Keşif rotaları</h2><button class="hm25-textbutton" data-go="journeys">Tümü ›</button></div>'+M.paths.map(pathButton).join('')+'</section>'}
function quietPromo(){return '<button class="hm25-quiet-promo" data-go="quiet"><span><small>1 · 3 · 5 dakika</small><b>Sessiz bahçe</b><span>Bir süre sadece burada ol.</span></span><span aria-hidden="true" class="hm25-circle">☽</span></button>'}
const oldHome=home,oldExplore=explore,oldProfile=profile;
home=()=>{
 let out=oldHome();
 // Existing header, original assets, daily guide, library and all routes stay intact.
 const search=out.match(/<form id="hm20-search"[\s\S]*?<\/form>/)?.[0];
 if(search){out=out.replace(search,'').replace('<section class="hm20-hero">',search+'<section class="hm20-hero">');}
 out=out.replace('</section><div class="hm20-quick">','</section>'+quietPromo()+choices()+'<div class="hm20-quick">');
 out=out.replace('<div class="hm20-sectionhead"><h2>Bugün senin için',''+trailSection()+'<div class="hm20-sectionhead"><h2>Bugün senin için');
 return out;
};
explore=()=>oldExplore().replace('<div class="hm20-sectionhead"><h2>Botanik ve doğal taşlar',trailSection()+'<div class="hm20-sectionhead"><h2>Botanik ve doğal taşlar');
profile=()=>oldProfile()+'<article class="card hm25-profile"><h3>Keşif tercihlerin</h3><p>Önerilerini değiştirebilirsin. Bu seçimler ve rota işaretleri sunucuya gönderilmez.</p><div class="hm25-chips" role="group" aria-label="İlgi alanın">'+choiceMarkup()+'</div><p id="hm25-prefstatus" role="status" class="note"></p>'+route('journeys','Keşif rotalarım')+'</article>';
v9pages.journeys=()=>head('Keşif rotaları')+'<p class="hm25-intro">Yedi duraklık rehberler. İstediğin sırayla, kendi hızında ilerle.</p><div class="hm25-trails">'+M.paths.map(pathButton).join('')+'</div><p class="note">Tamamlama işaretlerin yalnızca bu cihazda kalır; mevcut yedek dosyasına dahil değildir.</p>';
v9pages.journey=()=>{
 const p=M.paths.find(x=>x.id===activePath)||M.paths[0],done=progress[p.id];
 return head(p.title)+'<article class="hm25-pathhero"><img src="'+p.image+'" alt=""><div><h3>'+esc(p.subtitle)+'</h3><p>'+done.length+' / '+p.steps.length+' durak tamamlandı</p><progress max="'+p.steps.length+'" value="'+done.length+'" aria-label="Rota ilerlemesi"></progress></div></article><div class="hm25-steps">'+p.steps.map(([title,page,task],i)=>'<article class="card hm25-step"><div class="hm25-step-top"><h3>'+esc(title)+'</h3><label><input type="checkbox" data-hm25-step="'+i+'" '+(done.includes(i)?'checked':'')+'> Tamamlandı</label></div><p>'+esc(task)+'</p>'+'<button class="plain" data-hm25-stepgo="'+i+'">Bölümü aç ›</button>'+'</article>').join('')+'</div><p id="hm25-progressstatus" role="status" class="note">İşaretler yereldir. Bir hedef süren ya da seri zorunluluğun yok.</p>'+route('journeys','Diğer rotalar');
};
v9pages.quiet=()=>head('Sessiz bahçe')+'<section class="hm25-quiet"><div class="hm25-night"><span aria-hidden="true">☽</span><h3>Şu ana dön.</h3><p>Rahat bir yerde otur. Nefesini zorlamadan doğal akışında bırak. Çevrendeki bir sese, bir renge veya bir yaprağa dikkat et.</p><div class="hm25-durations" role="group" aria-label="Mola süresi">'+[1,3,5].map(n=>'<button data-hm25-duration="'+n+'" aria-pressed="'+(minutes===n)+'">'+n+' dk</button>').join('')+'</div><div id="hm25-clock" class="hm25-clock" role="timer" aria-label="Kalan süre">'+M.time(left)+'</div><progress id="hm25-quiet-progress" aria-label="Mola ilerlemesi" max="'+minutes*60+'" value="'+(minutes*60-left)+'"></progress><div class="hm25-quiet-actions"><button id="hm25-start" class="hm25-primary">'+(deadline?'Duraklat':left===minutes*60||left===0?'Başlat':'Devam et')+'</button><button id="hm25-reset">Sıfırla</button></div><p id="hm25-quietstatus" role="status">'+(left===0?'Molan tamamlandı. Hazır olduğunda dönebilirsin.':'İstersen erken bitirebilirsin.')+'</p></div></section><p class="note">Otomatik ses veya bildirim yok; bu sayaç uygulama içinde çalışır. Sayfadan ayrıldığında duraklar.</p>'+route('journeys','Keşif rotalarına dön');
function clearTimer(){if(timer!==null){clearInterval(timer);timer=null}}
function paintClock(){const clock=document.getElementById('hm25-clock'),pr=document.getElementById('hm25-quiet-progress');if(clock)clock.textContent=M.time(left);if(pr)pr.value=String(minutes*60-left)}
function tick(){if(!deadline)return;left=M.remaining(deadline);paintClock();if(left===0){deadline=0;clearTimer();const b=document.getElementById('hm25-start'),s=document.getElementById('hm25-quietstatus');if(b)b.textContent='Başlat';if(s)s.textContent='Molan tamamlandı. Hazır olduğunda dönebilirsin.'}}
function pause(){if(deadline)left=M.remaining(deadline);deadline=0;clearTimer()}
const oldPrivacy=v9pages.privacy;v9pages.privacy=()=>oldPrivacy()+'<article class="card"><h3>Keşif tercihleri</h3><p>İlgi alanı, mola süresi ve rota işaretleri yalnızca yerel depoda kalır. Bunlar AI isteğine veya mevcut yedek dosyasına eklenmez.</p></article>';
const before=render;render=function(p,scroll=true){if(page==='quiet'&&p!=='quiet')pause();if(stepTarget!==p)stepTarget=null;before(p,scroll);if(p==='quiet'&&deadline)tick();
 if(stepTarget===p){const ph=app.querySelector('.pagehead');if(ph)ph.insertAdjacentHTML('afterend','<button class="plain v8wide hm25-return" data-go="journey">‹ Keşif rotasına dön</button>');}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const ds=b.dataset||{};
 if(ds.hm25Interest){interest=M.validInterest(ds.hm25Interest);const ok=save(interestKey,interest);document.querySelectorAll('[data-hm25-interest]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.hm25Interest===interest)));const r=document.getElementById('hm25-recommend'),s=document.getElementById('hm25-prefstatus');if(r)r.innerHTML=recommended();if(s)s.textContent=ok?'Tercihin bu cihazda güncellendi.':'Tercihin bu oturum için değişti; cihazda saklanamadı.';return;}
 if(ds.hm25Stepgo!==undefined&&page==='journey'){const p=M.paths.find(x=>x.id===activePath),i=Number(ds.hm25Stepgo);if(!Number.isInteger(i)||!p?.steps[i])return;stepTarget=p.steps[i][1];render(stepTarget);return;}
 if(ds.hm25Path){if(!M.paths.some(p=>p.id===ds.hm25Path))return;activePath=ds.hm25Path;render('journey');return;}
 if(ds.hm25Duration){if(page!=='quiet')return;pause();minutes=M.validQuiet(Number(ds.hm25Duration));left=minutes*60;save(quietKey,minutes);render('quiet',false);return;}
 if(page!=='quiet')return;
 if(b.id==='hm25-start'){if(deadline){pause();paintClock();b.textContent='Devam et';document.getElementById('hm25-quietstatus').textContent='Mola duraklatıldı.'}else{if(left===0)left=minutes*60;deadline=Date.now()+left*1000;b.textContent='Duraklat';document.getElementById('hm25-quietstatus').textContent='Mola başladı.';clearTimer();timer=setInterval(tick,250);tick();}}
 if(b.id==='hm25-reset'){pause();left=minutes*60;render('quiet',false);}
});
document.addEventListener('change',e=>{const el=e.target,i=Number(el.dataset?.hm25Step);if(page!=='journey'||!Number.isInteger(i)||i<0||i>=7)return;const set=new Set(progress[activePath]);if(el.checked)set.add(i);else set.delete(i);progress[activePath]=[...set];const ok=save(progressKey,progress);const hero=document.querySelector('.hm25-pathhero');if(hero){const p=hero.querySelector('p'),bar=hero.querySelector('progress');if(p)p.textContent=set.size+' / 7 durak tamamlandı';if(bar)bar.value=set.size;}const s=document.getElementById('hm25-progressstatus');if(s)s.textContent=ok?'İlerlemen bu cihazda güncellendi.':'İşaret bu oturumda değişti; cihazda saklanamadı.'});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page==='quiet'&&deadline){pause();const b=document.getElementById('hm25-start'),s=document.getElementById('hm25-quietstatus');if(b)b.textContent='Devam et';if(s)s.textContent='Mola duraklatıldı.';paintClock();}});
})();
