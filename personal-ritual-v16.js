/* HARMONIA MUNDI · Astrum Personale. Offline, optional natal comparison.
 * Astronomy = date/time positions. Astrology and botanical associations = historical symbolism.
 * This module does not use fetch, AI, remote storage or location APIs.
 */
(()=>{
'use strict';
const MIN='2026-01-01',MAX='2032-12-31',PREF='hm-v16-personal-enabled',DONE='hm-v16-practice-done';
const weekdayPlanet=[0,1,4,2,5,3,6];
const aspectDefs=[[0,'Kavuşum'],[60,'Sekstil'],[90,'Kare'],[120,'Üçgen'],[180,'Karşıt']];
const plans=[
 {theme:'Yön ve berraklık',plants:['Defne','Safran','Nane','Mercanköşk'],steps:['Aydınlık bir yerde otur ve önündeki günün niteliğini düşün.','Bugün önem verdiğin tek bir niyeti yaz.','Bu niyete hizmet eden küçük, uygulanabilir bir adımı seç.'],question:'Bugün hangi davranışım gerçek niyetimle uyumlu olabilir?'},
 {theme:'Duygu ve iç ritim',plants:['Biberiye','Zeytin','Hayıt'],steps:['Bir dakika doğal nefesini değiştirmeden dinlen.','İçinde bulunan duyguyu yargılamadan adlandır.','Kendine bugün nasıl nazik davranabileceğini not et.'],question:'Günün ritminde dinlenmeye nerede yer açabilirim?'},
 {theme:'Düşünce ve ifade',plants:['Mercanköşk'],steps:['Kısa bir metin oku ve tek bir cümleyi seç.','Cümleyi kendi sözlerinle yeniden kur.','Bugün hangi konuşmada daha dikkatli dinleyebileceğini yaz.'],question:'Bir düşünceyi ifade etmeden önce hangi varsayımımı sınayabilirim?'},
 {theme:'Uyum ve estetik',plants:['Menekşe','Kekik','Kişniş'],steps:['Bir çiçeğin fotoğrafındaki biçim, ritim ve renkleri incele.','Bu görüntüden sana çağrışan üç sözcüğü yaz.','Günü güzelleştirecek küçük, gönüllü bir eylem seç.'],question:'Güzellik ve sınırlar arasında nasıl denge kuruyorum?'},
 {theme:'İrade ve sınır',plants:['Defne','Kızılcık'],steps:['Bugün enerjini dağıtan bir işi fark et.','Güvenli ve ulaşılabilir tek bir öncelik belirle.','Bir sonraki küçük adımı yaz; acele etmeden başla.'],question:'Hangi sınır bana daha bilinçli hareket etme alanı açar?'},
 {theme:'Öğrenme ve genişleme',plants:['Fesleğen','Zeytin','Nane'],steps:['Bugün öğrendiğin ya da öğrenmek istediğin bir şeyi yaz.','Bir bitkinin arşivdeki botanik dosyasını incele.','Yeni bilginin sana neyi sorgulattığını not et.'],question:'Hangi merakım bugün daha çok araştırmaya değer?'},
 {theme:'Sadelik ve süreklilik',plants:['Nergis'],steps:['Günün sorumluluklarından birini gerçekçi biçimde belirle.','Bir dakikalık doğal nefes farkındalığıyla mola ver.','Yarım kalan bir işi tamamlamak veya gerektiğinde ertelemek için küçük bir plan yaz.'],question:'Süreklilik ile katılık arasındaki farkı nerede görebilirim?'}
];
let day=today(),enabled=stored(PREF,false)===true;
const calendarDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
const validDay=s=>calendarDate(s)&&s>=MIN&&s<=MAX;
const clampDay=s=>validDay(s)?s:s<MIN?MIN:MAX;
day=clampDay(day);
function skyFor(s){
 if(!validDay(s))return null;
 const row=HM_SKY[serial(s)];
 return Array.isArray(row)&&row.slice(0,7).length===7&&row.slice(0,7).every(Number.isFinite)?row.slice(0,7):null;
}
function birthPositions(){
 if(!enabled)return {status:'off'};
 if(!v8Natal||!v8Natal.date)return {status:'missing'};
 if(v8Natal.unknown)return {status:'unknown'};
 try{
  const n=v8Natal;
  if(!calendarDate(n.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time||''))return {status:'invalid'};
  if(n.city!=='custom'&&!Object.hasOwn(v8cities,n.city))return {status:'invalid'};
  const cfg=v8cities[n.city]||[Number(n.lat),Number(n.lon),String(n.zone||'')];
  if(n.city==='custom'&&(!String(n.lat??'').trim()||!String(n.lon??'').trim()||!cfg[2]||!Number.isFinite(cfg[0])||!Number.isFinite(cfg[1])||Math.abs(cfg[0])>66||Math.abs(cfg[1])>180))return {status:'invalid'};
  const u=v8UTC(n.date,n.time,cfg[2]);
  if(u.ambiguous)return {status:'ambiguous'};
  const positions=v8Positions(u.ms).slice(0,7).map(x=>x.lon);
  return positions.length===7&&positions.every(x=>Number.isFinite(x)&&x>=0&&x<360)?{status:'ok',positions}:{status:'invalid'};
 }catch{return {status:'invalid'};}
}
function compare(sky,birth){
 const rows=[];
 for(let i=0;i<sky.length;i++)for(let j=0;j<birth.length;j++){
  const d=180-Math.abs(180-Math.abs(sky[i]-birth[j]));
  for(const [angle,name] of aspectDefs){
   const orb=Math.abs(d-angle);
   if(orb<=2)rows.push({i,j,angle,name,orb});
  }
 }
 return rows.sort((a,b)=>a.orb-b.orb||a.i-b.i||a.j-b.j);
}
function botanical(planet,s){
 const candidates=plans[planet].plants.map(name=>{
  const floraIndex=flora.findIndex(x=>normText(x[0])===normText(name));
  const lore=HM_LORE.alchemy.find(r=>r[2]==='agrippa'&&normText(r[0])===normText(hmPlanets[planet]+' · '+name));
  return {name,floraIndex,lore};
 }).filter(x=>x.floraIndex>=0&&x.lore);
 return candidates.length?candidates[mod(serial(s),candidates.length)]:null;
}
function readDone(){
 const x=stored(DONE,{});
 return x&&typeof x==='object'&&!Array.isArray(x)?x:{};
}
function recordStatus(checked){
 const saved=readDone();
 if(checked)saved[day]=true;else delete saved[day];
 const next=Object.fromEntries(Object.entries(saved).filter(([d,v])=>validDay(d)&&v===true).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,366));
 return save(DONE,next);
}
const statusText={
 off:'Doğum haritası eşleştirmesi kapalı. Günlük klasik gezegen sembolizmi kullanılıyor.',
 missing:'Bu cihazda kayıtlı doğum haritası yok. İstersen doğum bilgilerini ekle.',
 unknown:'Doğum saati bilinmediği için kesin olmayan kişisel açı listelenmiyor.',
 ambiguous:'Doğum saatindeki saat dilimi geçişi iki olası an üretiyor. Kişisel açı uydurulmaz.',
 invalid:'Doğum bilgisi veya efemeris hesabı geçersiz. Günlük rehber kullanılabilir.'
};
function section(title,body){return `<article class="card"><h3>${esc(title)}</h3>${body}</article>`;}
function result(){
 const sky=skyFor(day),birth=birthPositions(),aspects=sky&&birth.status==='ok'?compare(sky,birth.positions):[];
 const primary=aspects[0]||null,wd=weekdayPlanet[date(day).getUTCDay()];
 const i=primary?primary.i:wd,plan=plans[i],bot=botanical(i,day),m=moon(day);
 const status=birth.status==='ok'?(primary?'Aşağıdaki 2° tolerans içindeki en yakın geometrik ana açıya göre sembolik tema seçildi.':'2° toleransta ana açı bulunamadı; günün klasik gezegen teması kullanılıyor.'):statusText[birth.status];
 const completed=readDone()[day]===true;
 const skyInfo=sky?`<div class="row between"><strong>Ay ${esc(hmSigns[Math.floor(sky[1]/30)])}</strong><span>${esc(m.name)} · %${esc(m.light??'—')}</span></div><details><summary>Günün 7 klasik gök cisminin konumları</summary>${sky.map((n,j)=>`<div class="hm-pos"><span>${esc(hmGlyph[j]+' '+hmPlanets[j])}</span><b>${esc(hmPos(n))}</b></div>`).join('')}</details><p class="note">İstanbul · 12.00, tropikal jeosantrik konumlar. Uygulamadaki günlük efemeris tablosu.</p>`:'<p>Bu gün için geçerli gökyüzü verisi bulunamadı.</p>';
 let aspectInfo=`<p class="note">${esc(status)}</p>`;
 if(primary){
  aspectInfo+=`<p><b>${esc(hmPlanets[primary.i]+' (günlük) · '+hmPlanets[primary.j]+' (doğum)')}</b> · ${esc(primary.name)} · tam açıdan fark ${primary.orb.toFixed(2)}°</p><details><summary>Diğer yakın açılar (${Math.max(0,aspects.length-1)})</summary>${aspects.slice(1,8).map(a=>`<div class="hm-pos"><span>${esc(hmPlanets[a.i]+' / '+hmPlanets[a.j]+' · '+a.name)}</span><b>${a.orb.toFixed(2)}°</b></div>`).join('')||'<p>Başka yakın açı yok.</p>'}</details>`;
 }
 if(['missing','unknown','ambiguous','invalid'].includes(birth.status))aspectInfo+='<button class="plain" data-go="natal">Doğum haritasını kontrol et ›</button>';
 aspectInfo+='<p class="note">Açılar hesaplanan geometrik ilişkilerdir. Astrolojik anlamlandırma gözlem ve düşünme içindir; olacakları öngörmez.</p>';
 const plant=bot?section('Günün bitki sembolü',`<div class="eyebrow">Tarihsel karşılık · Agrippa</div><h3>${esc(bot.name)}</h3><p><i>${esc(flora[bot.floraIndex][1])}</i></p><p>${esc(bot.lore[1])}</p>${hmSource(bot.lore)}<p class="note">Yalnızca botanik görselini incele; kayıttan tüketim, temas veya tedavi önerisi çıkarılmaz.</p><button class="plain" data-plant="${bot.floraIndex}">Botanik dosyasını aç ›</button>`):section('Günün bitki sembolü','<p>Bu tema için doğrulanmış arşiv eşleşmesi yok. Bitki adı uydurulmadı.</p>');
 return section('Günün gökyüzü',skyInfo)+section('Kişisel geometrik eşleşme',aspectInfo)+
 `<article class="card"><div class="eyebrow">${esc(hmGlyph[i]+' '+hmPlanets[i])} · ${primary?'Kişisel sembolik tema':'Günün klasik gezegen teması'}</div><h2>${esc(plan.theme)}</h2><p class="note">Editoryal, ateşsiz ve tüketimsiz öz-gözlem pratiği · yaklaşık 3–5 dakika.</p><ol>${plan.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><p><b>${esc(plan.question)}</b></p><label class="v8check"><input type="checkbox" id="hm16done" ${completed?'checked':''}> Bu pratiği tamamladım</label><p id="hm16status" class="note" role="status">${completed?'Bu gün tamamlandı. Kayıt cihazında.':'Tamamlanma kaydı yalnızca bu cihazda saklanır.'}</p><button class="plain" data-go="profile">Kişisel günlüğü aç ›</button></article>`+
 plant+section('Daha fazla bilgi','<button class="plain" data-go="atlas">Tabula Naturae ›</button> <button class="plain" data-go="sky">Astrum Mundi ›</button>');
}
function personal(){
 return head('Kişisel ritüel rehberi')+`<article class="v8intro"><span class="v8overline">ASTRUM PERSONALE</span><h2>Günün kişisel ritmi</h2><p>Gökyüzü, tarihsel okült botanik ve günlük öz-gözlem.</p></article><article class="card"><label for="hm16date">Rehberin tarihi</label><input class="search" id="hm16date" type="date" min="${MIN}" max="${MAX}" value="${esc(day)}"><button class="plain" id="hm16today">Bugüne dön</button><label class="v8check"><input type="checkbox" id="hm16personal" ${enabled?'checked':''}> Kayıtlı doğum haritamla kişiselleştir</label><p class="note">İsteğe bağlıdır. Doğum bilgilerinden yalnızca cihazında açı hesaplanır; sunucuya, AI rehberine veya başka bir hesaba gönderilmez.</p></article><div id="hm16result">${result()}</div>`;
}
v9pages.personalritual=personal;
function refresh(){const el=document.querySelector('#hm16result');if(el)el.innerHTML=result();}
document.addEventListener('change',e=>{
 if(e.target.id==='hm16date'){
  if(validDay(e.target.value))day=e.target.value;else e.target.value=day;
  refresh();
 }else if(e.target.id==='hm16personal'){
  enabled=e.target.checked===true;
  save(PREF,enabled);refresh();
 }else if(e.target.id==='hm16done'){
  const ok=recordStatus(e.target.checked===true),st=document.querySelector('#hm16status');
  if(!ok)e.target.checked=readDone()[day]===true;
  if(st)st.textContent=ok?(e.target.checked?'Bu gün tamamlandı. Kayıt cihazında.':'Tamamlanma işareti kaldırıldı.'):'Cihaza kaydedilemedi.';
 }
});
document.addEventListener('click',e=>{
 if(e.target.closest('#hm16today')){day=clampDay(today());const d=document.querySelector('#hm16date');if(d)d.value=day;refresh();}
});
const groups=hm12Groups;
hm12Groups=function(){return groups().map(([title,items])=>[title,title==='Günlük yolculuk'?[['personalritual','Kişisel ritüel','Gökyüzü ve doğum haritası',19],...items]:items]);};
const previousNatalPage=v8NatalPage;
v8NatalPage=function(){return previousNatalPage()+'<article class="card"><h3>Astrum Personale</h3><button class="action" data-go="personalritual">Kişisel ritüel rehberine geç ›</button></article>';};
document.addEventListener('click',e=>{if(e.target.closest('[data-hm16sky]'))day=clampDay(hmSkyDate);},true);
const previousSky=hmSkyPage;
hmSkyPage=function(){return previousSky()+'<article class="card"><button class="action" data-go="personalritual" data-hm16sky>Bu gökyüzünü kişisel rehberde incele ›</button></article>';};
})();
