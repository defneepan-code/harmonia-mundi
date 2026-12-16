/* V12 living library: independent daily, labelled AI notes. No private data sent. */
(()=>{
'use strict';
const CACHEKEY='hm-v12-ai-notes', AUTOKEY='hm-v12-ai-auto', LIMITKEY='hm-v12-ai-count';
const prompts={
 calendar:['Takvim','Bugün için 1 kısa doğa gözlemi veya günlük planlama önerisi. Kullanıcının etkinliklerini bilmediğini unutma.'],
 daily:['Günün ritüeli','Bugünün arşiv ritüelinden esinlenen kısa, ateşsiz ve güvenli bir düşünme pratiği.'],
 oracle:['Kehanet destesi','Bitki sembolizmine dair bir düşünme sorusu. Kart çekme, kart hakkını değiştirme veya kehanet iddiasında bulunma.'],
 flora:['Flora Mundi','Bir bitkinin arşivdeki ayırt edici botanik özelliğini açıkla. Tarihsel sembolizmi ayrı tut; tüketim önerme.'],
 recipes:['Bitkisel tarifler','Verilen tarifin malzemelerini ve hazırlanışını kullanarak küçük bir mutfak ipucu ver. Yeni yabani bitki, uçucu yağ, doz veya tıbbi iddia ekleme.'],
 natal:['Doğum haritam','Doğum haritasında bir kavramı öğret. Kişisel doğum bilgisi yok; yükselen, transit ya da gezegen konumu uydurma.'],
 sky:['Gökyüzü','Verilen yaklaşık ay evresi bilgisini açıkla; efemeris ya da güncel gezegen derecesi uydurma.'],
 ayurveda:['Ayurveda','Bir geleneksel Ayurveda kavramını açıkla; teşhis, tedavi veya takviye önerme.'],
 breath:['Nefes stüdyosu','Yumuşak, doğal nefes farkındalığına dair kısa öneri. Nefes tutma, hızlı nefes veya yoğun teknik önerme.'],
 meditation:['Meditasyon müzikleri','Verilen gerçek sanatçı ve eser için bir dinleme niyeti öner. Eserin içeriğini dinlemiş gibi konuşma, yeni eser ya da bağlantı uydurma.'],
 rituals:['Ritüel atlası','Arşivdeki ritüelin güvenli, ateşsiz bir sembolik yorumunu ver.'],
 alchemy:['Okült simya','Arşivdeki bitki, maden ve gezegen ilişkisini tarihsel sembolizm olarak açıkla; fiziksel veya tıbbi etki iddiası yapma.'],
 sedir:['Paul Sédir','Verilen okuma notunu açıkla. Yalnızca sağlanan kaynak adını kullan, sayfa ve alıntı uydurma.'],
 theosophy:['Teozofi','Verilen teozofik okuma notunu tarihsel öğreti olarak yorumla; bilimsel gerçek gibi sunma.'],
 stone:['Stone Mundi','Verilen taşın arşivdeki özelliği ile sembolik kullanımını ayır; sağlık veya enerji etkisi iddia etme.'],
 tarot:['Botanik tarot','Tarot arketipleri için genel bir öz-gözlem sorusu oluştur; kart seçme ve gelecek tahmini yapma.'],
 atlas:['Tabula Naturae','Verilen bitkinin sembolizmini bir gözlem sorusuna bağla. Yeni tarihsel eşleşme uydurma.'],
 fourth:['Dördüncü Yol','Verilen özgün düşünme notundan esinlenen bir öz-gözlem sorusu yaz; kitap alıntısı olarak sunma.'],
 grimoire:['Grimoire','Arşivdeki ezoterik kavramı tarihsel veya sembolik bağlamda açıkla.'],
 game:['Gizli Bahçe','Bir botanik öğrenme ipucu ver. Aktif oyun sorusunun cevabını, puanları veya kullanıcının ilerlemesini bilmediğini unutma.'],
 sync:['Eşzamanlılık','Günlük gözlem için bir soru yaz. Rastlantıların kesin mesaj olduğunu iddia etme; alternatif açıklamaları açık tut.'],
 profile:['Günlüğüm','Genel bir günlük yazma sorusu öner. Özel notlara, favorilere ve kimliğe erişimin yok.'],
 reminders:['Hatırlatmalar','Genel bir rutin planlama ipucu. Gerçek hatırlatma ayarlarını bilmediğini unutma.'],
 language:['Dil seçimi','Okült botanikte dil ve terim öğrenmeye dair kısa bir öneri. Uygulama kütüphanesinin tamamen çevrildiğini iddia etme.'],
 instagram:['Instagram','Harmonia Mundi için genel bir botanik paylaşım fikri. Instagram hesabına veya güncel gönderilere erişimin olmadığını unutma.'],
 searchall:['Kütüphanede ara','Botanik arşivinde etkili arama için kısa bir ipucu, örneğin Latince ad kullanımı.'],
 owner:['Marka editörü','Tarihsel bir botanik kaynak fişi hazırlamak için kısa bir editoryal öneri. Yayın yapma, içerik ekleme veya yetki iddiası yok.']
};
let notes=stored(CACHEKEY,{});if(!notes||typeof notes!=='object'||Array.isArray(notes))notes={};
let auto=stored(AUTOKEY,false)===true, inflight=false, nextAt=0, pending=0, attempted=new Set(), errors={};
const keyOf=(p)=>p+'|'+v9lang;
const connected=()=>!!(v9token&&v9canonical(v9endpoint)===v9trustedEndpoint);
function pick(rows,shift=0){return rows&&rows.length?rows[mod(serial(today())+shift,rows.length)]:null}
function context(p){let d=daily(today()),x,r=[];const add=(title,body,cat=p)=>{if(title&&body)r.push({title:String(title).slice(0,160),body:String(body).slice(0,690),cat})};
 if(p==='flora'||p==='atlas'||p==='game'){x=d.f;add(x[0],x.slice(1).join(' · '),'flora')}
 if(p==='daily'||p==='rituals'){x=p==='daily'?d.r:pick(rituals);add(x[0],x.slice(1).join(' · '),'rituals')}
 if(p==='recipes'){x=pick(HM_RECIPES);add(x.title,x.ingredients+' · '+x.steps+' · '+x.safety)}
 if(p==='ayurveda'){x=pick(HM_AYURVEDA);add(x[0],x[1])}
 if(['sedir','alchemy','theosophy'].includes(p)){x=pick(hmLore(p).filter(y=>y[2]!=='owner'));let source=HM_SOURCES[x[2]];add(x[0],x[1]+' · '+(source?.name||'Arşiv notu')+' · '+(x[3]||''))}
 if(p==='stone'){x=pick(stone);add(x[0],x.slice(1).join(' · '))}
 if(p==='grimoire'){x=d.g;add(x[0],x.slice(1).join(' · '))}
 if(p==='fourth')add('Özgün editoryal düşünme notu',v9day(today(),HM_FOURTH));
 if(p==='sky')add('İstanbul için uygulamadaki yaklaşık Ay evresi',d.moon.name);
 if(p==='meditation'){x=pick(allTracks());add(x.title,x.artist)}
 return r;
}
function count(){let c=stored(LIMITKEY,{day:today(),n:0});return c?.day===today()?Math.max(0,Number(c.n)||0):0}
function currentBox(){return document.getElementById('hm12live')}
function paint(){let el=currentBox();if(!el||!prompts[page])return;let p=page,k=keyOf(p),n=notes[k],fresh=n?.day===today(),status=errors[k]||'';el.innerHTML=`<div class="hm12-live-head"><span class="eyebrow">✧ HARMONIA AI · GÜNLÜK NOT</span><button class="plain hm12-live-refresh" data-hm12refresh aria-label="AI notunu yenile" ${inflight?'disabled':''}>↻ Yenile</button></div>${n?`<p class="hm12-live-text">${v9formatAnswer(n.text)}</p><p class="note">${esc(label(n.day))} · ${fresh?'Bugünün AI yorumu':'Önceki AI yorumu'} · Doğrulanmış yeni kaynak değildir.</p>`:'<p class="note">Bu bölüm için günlük yapay zekâ notu burada görünür.</p>'}${status?`<p class="note" role="status">${esc(status)}</p>`:''}${!connected()?'<button class="plain" data-go="guide">AI bağlantısını aç ›</button>':''}<details class="hm12-live-options"><summary>Günlük AI ayarları</summary><label><input type="checkbox" id="hm12auto" ${auto?'checked':''}> Bölüm açıldığında günlük notu otomatik yenile</label><p class="note">Yalnızca açık bölüm, tarih ve kamuya açık arşiv örneği gönderilir. Özel notlar, doğum bilgileri, oyun puanı ve kart seçimleri gönderilmez. Otomatik notlar isteğe bağlıdır; ücretsiz kota Rehber ile paylaşılır. İnternet yoksa arşiv çalışmaya devam eder.</p><button class="plain" data-hm12erase>AI notlarını bu cihazdan sil</button></details>`;}
function attach(){if(!prompts[page])return;let el=currentBox();if(!el){el=document.createElement('article');el.id='hm12live';el.className='card hm12-live';const h=app.querySelector('.pagehead');if(h)h.after(el);else app.prepend(el)}paint();}
function cancel(){if(pending){clearTimeout(pending);pending=0}}
async function update(p,manual=false){if(page!==p||!prompts[p]||!connected()||document.hidden)return;let k=keyOf(p),day=today(),lang=v9lang,attempt=k+'|'+day;if(!manual&&(!auto||notes[k]?.day===day||attempted.has(attempt)))return;
 if(inflight||v9busy||Date.now()<nextAt){if(manual||auto){errors[k]='AI notu sırada; istek aralığı korunuyor.';paint();cancel();pending=setTimeout(()=>{pending=0;update(p,manual)},Math.max(1000,nextAt-Date.now()+150));}return}
 if(count()>=35){errors[k]='Bu cihazın günlük AI notu sınırına ulaşıldı. Arşiv kullanılabilir.';paint();return}
 attempted.add(attempt);inflight=true;nextAt=Date.now()+15000;errors[k]='Günün notu hazırlanıyor…';paint();save(LIMITKEY,{day,n:count()+1});
 try{let [title,instruction]=prompts[p];let q=`Harmonia Mundi bölüm adı: ${title}. İstanbul tarihi: ${day}. ${instruction} 2-4 cümle, en fazla 100 kelime. Genel bir editoryal AI notu yaz; yalnızca sağlanan kayıtları kaynak olarak kullan. Özel veriye veya internete erişim iddiasında bulunma.`;
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),45000);let res,data;try{res=await fetch(v9trustedEndpoint,{method:'POST',redirect:'error',signal:abort.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+v9token},body:JSON.stringify({messages:[{role:'user',content:q}],records:context(p),language:lang})});data=await res.json()}finally{clearTimeout(timer)}
 if(!res.ok||typeof data.answer!=='string'||!data.answer.trim()){const e=Error('HTTP '+res.status);e.status=res.status;throw e}notes[k]={day,text:data.answer.trim().slice(0,4000)};let entries=Object.entries(notes).sort((a,b)=>String(b[1]?.day).localeCompare(String(a[1]?.day))).slice(0,80);notes=Object.fromEntries(entries);save(CACHEKEY,notes);delete errors[k];
 }catch(e){errors[k]=e.status===429?'AI kullanım sınırına ulaşıldı. Daha sonra Yenile ile dene.':e.status===401?'Erişim kodunu Harmonia Rehber’de kontrol et.':`AI notu alınamadı${e.status?' (HTTP '+e.status+')':''}. Mevcut arşiv kullanılabilir.`;}finally{inflight=false;if(page===p)paint();else if(prompts[page]){paint();update(page)}}
}
const prev=render;render=function(p,scroll=true){cancel();prev(p,scroll);attach();if(prompts[page])update(page)};
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-hm12refresh')){if(!connected()){render('guide');return}cancel();update(page,true)}if(b.hasAttribute('data-hm12erase')){notes={};save(CACHEKEY,notes);attempted.clear();errors={};paint()}});
document.addEventListener('change',e=>{if(e.target.id==='hm12auto'){auto=e.target.checked;save(AUTOKEY,auto);cancel();if(auto)update(page)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else if(prompts[page]){paint();update(page)}});
})();
