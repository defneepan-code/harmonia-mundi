/* V24 mobile preparation: install guidance, local backup and native-only notifications.
 * No user account, billing, analytics, or public AI credentials are created here. */
const HM_MOBILE24=(()=>{
 const MAX_BYTES=4*1024*1024;
 const keys=['hm-journal','hm-favorites','hm-v5-events','hm-v9-sync'];
 const plain=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const str=(v,n)=>typeof v==='string'&&v.length<=n;
 const dateKey=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const map=(v,fn)=>plain(v)&&Object.keys(v).length<=5000&&Object.entries(v).every(([k,x])=>!['__proto__','prototype','constructor'].includes(k)&&fn(k,x));
 const valid={
  'hm-journal':v=>map(v,(k,x)=>dateKey(k)&&str(x,50000)),
  'hm-favorites':v=>map(v,(k,x)=>str(k,160)&&str(x,400)),
  'hm-v5-events':v=>Array.isArray(v)&&v.length<=3000&&v.every(x=>plain(x)&&str(x.id,120)&&str(x.title,120)&&dateKey(x.date)&&validTime(x.time)&&str(x.note,2000)&&[-1,0,5,10,15,30,60,1440].includes(x.alert))&&new Set(v.map(x=>x.id)).size===v.length,
  'hm-v9-sync':v=>map(v,(k,x)=>dateKey(k)&&plain(x)&&x.day===k&&str(x.observation,2000)&&str(x.meaning||'',2000)&&str(x.alternatives||'',2000))
 };
 function collect(storage){
  const data={};for(const k of keys){const raw=storage.getItem(k);if(raw!==null){const v=JSON.parse(raw);if(!valid[k](v))throw Error('Geçersiz yerel kayıt: '+k);data[k]=v}}
  const s=JSON.stringify({format:'harmonia-mundi-backup',version:1,created:new Date().toISOString(),data},null,2);
  if(new TextEncoder().encode(s).length>MAX_BYTES)throw Error('Yedek 4 MB sınırını aşıyor.');return s;
 }
 function decode(s){
  if(typeof s!=='string'||new TextEncoder().encode(s).length>MAX_BYTES)throw Error('Yedek çok büyük.');
  const x=JSON.parse(s);if(x?.format!=='harmonia-mundi-backup'||x.version!==1||!plain(x.data))throw Error('Harmonia yedek dosyası değil.');
  const entries=Object.entries(x.data);if(!entries.length||entries.some(([k,v])=>!keys.includes(k)||!valid[k](v)))throw Error('Yedek kayıtları geçersiz.');
  return entries;
 }
 function restore(storage,entries){
  // Validate again immediately before writing; preserve unlisted data and all credentials.
  if(!Array.isArray(entries)||!entries.length||entries.some(([k,v])=>!keys.includes(k)||!valid[k](v)))throw Error('Geçersiz kayıt.');
  const old=entries.map(([k])=>[k,storage.getItem(k)]);let touched=[];
  try{for(const [k,v] of entries){touched.push(k);storage.setItem(k,JSON.stringify(v));}}
  catch(err){for(const [k,v] of old.filter(([k])=>touched.includes(k))){try{if(v===null)storage.removeItem(k);else storage.setItem(k,v)}catch{}}throw Error('Yedek geri yüklenemedi; depolamayı kontrol et.');}
 }
 function planned(now=new Date()){
  const list=[];const start=today();for(let i=0;i<14;i++){const s=addDays(start,i);for(let j=0;j<remDefs.length;j++){const x=remDefs[j],r=rem[x.id];if(!r?.on||(x.id==='moon'&&!moonEvent(s)))continue;const at=new Date(s+'T'+r.time+':00+03:00');if(at<=now)continue;list.push({id:240000+i*10+j,title:'Harmonia Mundi',body:x.id==='moon'?moonEvent(s)+' · Ay ajandası':x.name,at:at.toISOString(),page:x.page})}}
  return list;
 }
 return Object.freeze({keys:Object.freeze(keys),MAX_BYTES,collect,decode,restore,planned});
})();
(()=>{
 'use strict';
 const native=typeof window!=='undefined'&&window.HarmoniaNative?.isNative?window.HarmoniaNative:null;
 const URL_PUBLIC='https://defneepan-code.github.io/harmonia-mundi/';
 let installPrompt=null,busy=false;
 const isStandalone=()=>!!native||!!navigator.standalone||(typeof window.matchMedia==='function'&&window.matchMedia('(display-mode: standalone)').matches);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(page==='install')render('install',false);});
 window.addEventListener('appinstalled',()=>{installPrompt=null;if(page==='install')render('install',false)});
 const card=()=>'<article class="card"><h3>Harmonia Mundi uygulaması</h3><div class="row wrap"><button class="plain" data-go="install">'+(isStandalone()?'Uygulama bilgileri':'Telefonuna kur ›')+'</button><button class="plain" data-go="data">Yedekleme ve gizlilik ›</button></div></article>';
 const prevHome=home,prevProfile=profile,prevReminders=reminderPage;
 home=()=>prevHome().replace('<div class="hm20-sectionhead"><h2>Kütüphane</h2>',(!isStandalone()?'<button class="plain v8wide" data-go="install">Telefonuna Harmonia Mundi’yi kur ›</button>':'')+'<div class="hm20-sectionhead"><h2>Kütüphane</h2>')+card();
 profile=()=>prevProfile()+card();
 v9pages.install=()=>head('Harmonia Mundi uygulaması')+'<article class="card"><img src="icon-arcana-v13-192.png" alt="Harmonia Mundi uygulama simgesi" style="width:78px;height:78px;border-radius:18px"><h2>Harmonia Mundi Flower Essences</h2><p>'+ (isStandalone()?'Uygulama görünümünde kullanıyorsun.':'Kütüphaneni ana ekranına taşı.')+'</p>'+(!native&&!isStandalone()?'<h3>iPhone ve iPad</h3><ol><li>Safari’de bu sayfayı aç.</li><li>Paylaş menüsünden Ana Ekrana Ekle’yi seç.</li><li>Web uygulaması olarak aç seçeneğini etkinleştir ve Ekle’ye dokun.</li></ol><h3>Android</h3><p>Chrome menüsünden Uygulamayı yükle veya Ana ekrana ekle seçeneğini kullan.</p>'+(installPrompt?'<button class="action v8wide" id="hm24install">Uygulamayı yükle</button>':''):'')+'<p class="note">Web sürümü mağaza üyeliği olmadan kullanılabilir. Arşiv ve yerel rehber için hesap gerekmez; çevrimiçi AI ayrı erişim gerektirir.</p><button class="action v8wide" id="hm24share">Uygulama bağlantısını paylaş</button><p id="hm24status" role="status" class="note"></p></article><article class="card"><h3>Veri ve destek</h3><button class="plain v8wide" data-go="data">Kişisel kayıtları yedekle ›</button><button class="plain v8wide" data-go="privacy">Gizlilik bildirimi ›</button><button class="plain v8wide" data-go="terms">Kullanım bilgileri ›</button><a href="https://www.instagram.com/harmoniamundifloweressences/" target="_blank" rel="noopener noreferrer">Harmonia Mundi ile iletişim ↗</a></article>';
 v9pages.data=()=>head('Kişisel kayıtlar')+'<article class="card"><h2>Yedekleme</h2><p>Günlük, favoriler, etkinlikler ve eşzamanlılık gözlemlerini tek bir dosyada sakla. Erişim kodu, doğum verileri, AI sohbeti ve uygulama ayarları bu dosyaya dahil edilmez.</p><p class="note">Yedek şifrelenmez; özel bilgiler içerebilir. Yalnızca güvendiğin bir yerde sakla. Dosya otomatik olarak sunucuya gönderilmez.</p><button class="action v8wide" id="hm24export">Kişisel kayıtları yedekle</button><label for="hm24file">Yedeği geri yükle</label><input type="file" id="hm24file" accept=".json,application/json"><p class="note">Yedekte bulunan bölümlerin mevcut yerel kayıtları, onayından sonra değiştirilir. Önce mevcut kayıtlarını yedekle.</p><p id="hm24status" class="note" role="status"></p></article><button class="plain v8wide" data-go="privacy">Gizlilik bildirimi ›</button>';
 v9pages.privacy=()=>head('Gizlilik bildirimi')+'<article class="card"><h2>Verilerin nerede?</h2><p>Arşiv ve yerel rehber için hesap gerekmez. Günlük, favoriler, etkinlikler, doğum ve gözlem kayıtları bu tarayıcıda veya uygulamanın yerel depolamasında kalır. Bunlar kendiliğinden hesaplar arasında eşitlenmez.</p><p>İsteğe bağlı çevrimiçi AI, yalnızca gönderdiğin soru ve seçili herkese açık arşiv kayıtlarını Cloudflare üzerinde çalışan Harmonia sunucusuna iletir. Kod doğrulamak için erişim kodu gönderilir. Soruna özel kişisel bilgi yazma.</p><p>Arşiv görsellerini yüklediğinde ve dış kaynakları açtığında ilgili hizmet bağlantıyı işler; GitHub Pages ve Cloudflare gibi sağlayıcıların normal teknik kayıtları kendi koşullarına tabidir. Harici hizmetlerin saklama süreleri burada doğrulanmamıştır.</p><p>Yedekleme isteğe bağlıdır; dosyalar şifrelenmez. Uygulama veya tarayıcı verilerini silmek yerel kayıt kaybına neden olabilir.</p><a href="'+URL_PUBLIC+'privacy.html" target="_blank" rel="noopener noreferrer">Güncel çevrimiçi gizlilik bildirimi ↗</a></article><button class="plain v8wide" data-go="data">Veri yedekleme ›</button>';
 v9pages.terms=()=>head('Kullanım bilgileri')+'<article class="card"><h2>Bilgi, sembolizm ve gözlem</h2><p>Harmonia Mundi eğitim ve kişisel düşünme amaçlıdır. Botanik, tarihsel sembolizm ve bilimsel araştırmalar ayrı bağlamlarda sunulur. Tarot ve astroloji kesin gelecek tahmini değildir; sağlık, güvenlik, hukuk veya mali kararlar için kullanılmamalıdır.</p><p>Bitkiyi türünden emin olmadan kullanma. Tariflerde maddeye özgü güvenlik notlarını oku. AI yanıtlarında kaynakları kontrol et.</p><a href="'+URL_PUBLIC+'terms.html" target="_blank" rel="noopener noreferrer">Kullanım bilgilerini çevrimiçi aç ↗</a></article>';
 if(native){
  // Pilot server currently only authorizes the existing website origin; do not solicit or store its access code in native builds.
  v9token='';v9remember=false;
  const oldGuide=v9pages.guide,oldAsk=v9ask;
  v9pages.guide=()=>oldGuide().replace(/<button type="button" class="plain" id="hm17remote"[\s\S]*?<\/button>/,'').replace(/<article class="card"><details[^>]*><summary>AI bağlantı ayarları<\/summary>[\s\S]*?<\/details><\/article>/,'<article class="card"><h3>Yerel arşiv</h3><p>Bu mağaza öncesi test sürümünde çevrimiçi AI erişimi kapalıdır. Arşiv rehberi ücretsiz ve çevrimdışı kullanılabilir.</p></article>').replace('İstersen bağlantılı AI ile arşiv üzerinden yorum al.','Bu sürüm yerel arşivde çalışır.').replace('Yerel arama internet kullanmaz. AI düğmesi sadece bu soruyu ve seçilen kayıtları Harmonia sunucusuna gönderir; geçmiş sohbet, günlük ve doğum verileri gönderilmez. Özel bilgileri soruna yazma.','Yerel arama internet kullanmaz.').replace('AI erişim kodu henüz tanımlı değil','Çevrimiçi AI mağaza öncesi testte devre dışı');
  v9ask=(q)=>oldAsk(q,true);
  reminderPage=()=>prevReminders()+'<article class="card"><h3>Cihaz bildirimleri</h3><p>Seçili ritüel ve ay hatırlatmalarını İstanbul saatine göre önümüzdeki 14 gün için planla. Ayar değişince yeniden planla. İşletim sistemi bildirimi geciktirebilir.</p><button class="action v8wide" id="hm24notify">Cihaz bildirimlerini planla</button><button class="plain v8wide" id="hm24cancel">Planlanan bildirimleri iptal et</button><p id="hm24status" role="status" class="note"></p></article>';
  exportReminders=()=>native.shareFile('Harmonia_Mundi_Hatirlatmalar.ics',buildICS(),'text/calendar').catch(()=>soundStatus('Takvim paylaşımı açılamadı.'));
  native.onNotification?.(p=>{if(['home','calendar','daily'].includes(p))render(p)});
 }
 function status(msg){const el=document.getElementById('hm24status');if(el)el.textContent=msg;}
 async function exportBackup(){const data=HM_MOBILE24.collect(localStorage),name='Harmonia_Mundi_Yedek_'+today()+'.json';if(native){await native.shareFile(name,data,'application/json');status('Paylaşım ekranı açıldı; dosyayı güvenli bir yere kaydet.');return;}
 const url=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status('Yedek dosyan hazır.');}
 document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||busy)return;const id=b.id;if(!['hm24install','hm24share','hm24export','hm24notify','hm24cancel'].includes(id))return;busy=true;try{
 if(id==='hm24install'&&installPrompt){const p=installPrompt;installPrompt=null;await p.prompt();await p.userChoice;render('install',false);}
 if(id==='hm24share'){if(native)await native.shareLink(URL_PUBLIC);else if(navigator.share)await navigator.share({title:'Harmonia Mundi Flower Essences',url:URL_PUBLIC});else if(navigator.clipboard){await navigator.clipboard.writeText(URL_PUBLIC);status('Bağlantı kopyalandı.');}else status(URL_PUBLIC);}
 if(id==='hm24export')await exportBackup();
 if(id==='hm24notify'&&native){const list=HM_MOBILE24.planned();if(!list.length){status('Planlanacak hatırlatma yok.');return;}const n=await native.schedule(list);status(n+' bildirim önümüzdeki 14 gün için planlandı.');}
 if(id==='hm24cancel'&&native){await native.cancel();status('Planlanan cihaz bildirimleri iptal edildi.');}
 }catch(e){status(e?.name==='AbortError'?'İşlem iptal edildi.':String(e?.message||'İşlem tamamlanamadı.'));}finally{busy=false;}});
 document.addEventListener('change',async e=>{if(e.target.id!=='hm24file'||busy)return;const file=e.target.files?.[0];if(!file)return;busy=true;try{if(file.size>HM_MOBILE24.MAX_BYTES)throw Error('Yedek 4 MB sınırını aşıyor.');const records=HM_MOBILE24.decode(await file.text());if(!confirm('Yedekteki '+records.length+' bölümün mevcut kayıtları değiştirilecek. Devam edelim mi?')){status('İşlem iptal edildi.');return;}HM_MOBILE24.restore(localStorage,records);status('Kayıtlar geri yüklendi; uygulama yeniden açılıyor.');location.reload();}catch(err){status(err.message||'Yedek açılamadı.');}finally{busy=false;e.target.value='';}});
})();
