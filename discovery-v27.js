/* V27 — Herbarium field key, historical reverse atlas and a personal daily plan.
   Photographs remain in page memory; identification is a manual, bounded comparison. */
const HM27=(()=>{
 const options={
  habit:{herb:'Otsu',shrub:'Çalı / odunsu',tree:'Ağaç',climber:'Sarmaşık / tırmanıcı',bulb:'Soğanlı',succulent:'Etli yapraklı'},
  leaf:{narrow:'Dar / şerit gibi',oval:'Oval / mızraksı',heart:'Kalp biçimli',divided:'Parçalı / bileşik',lobed:'Loplu / derin dişli',fleshy:'Kalın / etli'},
  flower:{daisy:'Papatya benzeri başçık',spike:'Başak / sıralı küçük çiçekler',bell:'Çan / boru biçimi',star:'Yıldız / açık taç',cluster:'Toplu küçük çiçekler',layer:'Katmanlı / fırfırlı',column:'Belirgin geniş taç ve merkez',complex:'Çok parçalı karmaşık çiçek'},
  color:{white:'Beyaz / krem',yellow:'Sarı / turuncu',pink:'Pembe / kırmızı',purple:'Mor / mavi',green:'Yeşilimsi'}
 };
 // Each row references a concrete Flora Mundi species and a named university plant profile.
 const rows=[
 [1,'shrub','narrow','cluster','purple white','Dar, çizgisel yapraklar; kenarlar içe kıvrılabilir. Odunsu dallarda küçük, dudaklı çiçekler.','salvia-rosmarinus'],
 [2,'herb','oval','daisy','yellow','Sarı ya da turuncu, çok sayıda ışınsal çiçekçikten oluşan başçık; basit, uzunca yapraklar.','calendula-officinalis'],
 [3,'shrub','narrow','spike','purple white','Gri-yeşil dar yapraklar ve dalın tepesinde uzanan mor tonlu çiçek başağı.','lavandula-angustifolia'],
 [4,'tree shrub','oval','cluster','yellow green','Dikdörtgene yakın mızraksı, derimsi yaprak; küçük soluk sarımsı çiçek kümeleri.','laurus-nobilis'],
 [5,'herb','divided','daisy','white yellow','İnce parçalı yapraklar; beyaz dış ışınlar ve sarı, yükselen merkez.','matricaria-chamomilla'],
 [6,'herb','heart','star','purple white','Tabanda kalbe benzeyen yaprak rozeti; çoğunlukla mor, beş taç yapraklı çiçek.','viola-odorata'],
 [7,'tree shrub','narrow oval','cluster','white','Zıt dizili uzunca yapraklar; alt yüzey gümüşi görünür. Küçük açık renkli çiçekler.','olea-europaea'],
 [8,'herb','narrow','layer','pink white yellow','İnce gri-yeşil yapraklar; kenarları dişli, çoğu kültivarda kat kat taç yaprak.','dianthus-caryophyllus'],
 [9,'herb','oval','daisy','pink purple white','Mor ya da pembe dış ışınlar çoğunlukla aşağı eğilir; belirgin konik merkez.','echinacea-purpurea'],
 [10,'climber shrub','divided','star','white','Tırmanıcı gövde, bileşik yapraklar; küçük beyaz yıldız biçimli çiçekler.','jasminum-officinale'],
 [11,'herb','heart oval','cluster','white','Buruşuk, oval veya kalbe yakın yaprak; küçük krem-beyaz çiçek kümeleri.','melissa-officinalis'],
 [15,'bulb','narrow','bell','white','Toprağa yakın şerit yapraklar; tek, aşağı bakan beyaz çiçek ve içte yeşil işaretler.','galanthus-nivalis'],
 [44,'shrub','oval','column','pink yellow white','Büyük açık taç; ortada öne uzanan belirgin erkek organ sütunu, geniş yaprak.','hibiscus-rosa-sinensis'],
 [51,'herb','lobed','daisy','yellow','Tabandaki uzun, derin dişli yapraklar; yapraksız sapta sarı çiçek başçığı.','taraxacum-officinale'],
 [52,'herb','heart oval','daisy','yellow pink','Dik uzun gövde, geniş kaba yaprak, büyük ışınsal başçık ve koyu merkez.','helianthus-annuus'],
 [64,'climber','lobed','complex','purple white','Tırmanıcı sürgün, avuç biçiminde loplu yapraklar; çiçekte çember halinde ince şeritler ve belirgin merkez.','passiflora-caerulea'],
 [74,'herb','oval','bell spike','purple pink white','Yüksek gövdenin bir yanında aşağı yönelen boru biçimli benekli çiçekler. Zehirli tür; dokunma veya toplama.','digitalis-purpurea'],
 [85,'succulent','fleshy','spike','yellow','Tabanda rozet oluşturan uzun, etli, kenarları dişli yapraklar; uzun sapta borumsu çiçekler.','aloe-vera'],
 [94,'herb','oval','spike','purple pink white','Zıt dizili mızraksı yapraklar; çoğu yaprak gövdeye çok kısa sapla veya sapsız bağlanır.','mentha-spicata'],
 [95,'shrub','narrow oval','cluster','purple pink white','Alçak odunsu dallar üzerinde çok küçük yapraklar ve küçük dudaklı çiçek kümeleri.','thymus-vulgaris'],
 [96,'shrub herb','oval','spike','purple pink white','Gri-yeşil, tüylü, buruşuk oval yapraklar; çiçekler dik başaklarda dizilir.','salvia-officinalis'],
 [98,'herb','oval','spike','white purple','Zıt dizili, genişçe oval yapraklar; dal ucunda beyaz veya mor küçük çiçekler.','ocimum-basilicum']
 ].map(([i,habit,leaf,flower,color,note,slug])=>Object.freeze({i,habit:habit.split(' '),leaf:leaf.split(' '),flower:flower.split(' '),color:color.split(' '),note,url:'https://plants.ces.ncsu.edu/plants/'+slug+'/'}));
 const validFilters=x=>Object.fromEntries(Object.entries(options).map(([k,v])=>[k,Object.hasOwn(v,x?.[k])?x[k]:'']));
 function candidates(x){const f=validFilters(x),used=Object.keys(f).filter(k=>f[k]);return used.length<2?[]:rows.filter(r=>used.every(k=>r[k].includes(f[k])))}
 const G=HM_CORRESPONDENCES27;
 const kinds={planet:'Gezegen',plant:'Bitki / reçine',stone:'Taş / mineral',metal:'Metal',symbol:'Simya imgesi'};
 const graph=G.planets.flatMap((p,i)=>[
  ...p.plants.map(x=>({p:i,type:'plant',name:x.name,latin:x.genus,note:x.note})),
  ...p.stones.map(name=>({p:i,type:'stone',name})),
  ...p.metals.map(name=>({p:i,type:'metal',name}))
 ]);
 // Explicit cross-references to pre-existing, cited records; no new inferred planet relation.
 const readings=[
 [0,['Gül'],['Jüpiter','Venüs','Ay']], [1,['Biberiye'],['Güneş']], [2,['Lavanta'],['Merkür']],
 [3,['Aynısafa'],['Güneş']], [4,['Melisa'],['Jüpiter']], [5,['Kekik','Yabani kekik'],['Venüs']],
 [6,['Rezene'],['Merkür']], [7,['Calamint'],['Merkür']], [8,['Hodan','Bugloss'],['Jüpiter']],
 [17,['Mavi nilüfer'],[]],
 [34,[],[],['Dört element']], [35,[],[],['Çifte çeşme']], [36,[],['Güneş','Ay'],['Kraliyet çifti']],
 [37,[],[],['Altın ve gümüş madenleri'],['Altın','Gümüş']], [38,[],[],['Felsefi ağaç']],
 [39,[],[],['Atalanta fugiens']], [41,['Gül'],[]]
 ].map(([i,plants,planets,symbols=[],metals=[]])=>({i,links:[...plants.map(name=>({type:'plant',name})),...planets.map(name=>({type:'planet',name})),...symbols.map(name=>({type:'symbol',name})),...metals.map(name=>({type:'metal',name}))]}));
 const allNodes=[...G.planets.map(p=>({type:'planet',name:p.name})),...graph.map(n=>({type:n.type,name:n.name})),...G.sedir.map(s=>({type:'plant',name:s.name})),...readings.flatMap(r=>r.links)];
 const nodes=[...new Map(allNodes.map(n=>[n.type+'|'+n.name,n])).values()];

 const key=n=>n.type+'|'+n.name, getNode=k=>nodes.find(n=>key(n)===k);
 function planetIndices(n){return n.type==='planet'?G.planets.flatMap((p,i)=>p.name===n.name?[i]:[]):[...new Set(graph.filter(x=>x.type===n.type&&x.name===n.name).map(x=>x.p))]}
 const phases=['Yeni Ay','Büyüyen Hilal','İlk Dördün','Büyüyen Şişkin Ay','Dolunay','Küçülen Şişkin Ay','Son Dördün','Küçülen Hilal'];
 const phaseIndices=[7,8,9,rituals.length,10,11,12,rituals.length+1];
 // Append only, preserving all existing ritual/favorite record IDs.
 rituals.push(['Büyüyen şişkin ay · Gelişimin adımları','7 dk · Defter · Başladığın bir işi seç. İlerlemeni gösteren iki somut ayrıntıyı ve henüz eksik olan bir küçük adımı yaz.'],
 ['Küçülen hilal · Sessiz kapanış','5 dk · Defter · Döngüden geriye kalan bir öğrenmeyi yaz. Yarın için alan açmak üzere bir işi bırak veya yeniden planla.']);
 for(const i of [phaseIndices[3],phaseIndices[7]])HM_V19_META.rituals.set(i,{category:'Ay döngüsü',source:'Harmonia Mundi · özgün editoryal tasarım',url:'',heritage:'Ayın astronomik evreleri üzerine çağdaş sembolik öz-gözlem; tarihsel reçete değildir.',kind:'Harmonia Mundi · çağdaş ritüel',safety:'Ateş, tütsü veya tüketim gerektirmez.'});
 const dailyIndex=(s,m)=>{const i=phases.indexOf(m?.name);return i>=0?phaseIndices[i]:date(s).getUTCDay()};
 const intents={
  nature:{label:'Doğayı keşfet',tasks:[['Bir ayrıntıya bak','fieldkey','Bir yaprak, çiçek veya ağaç formunu zarar vermeden gözlemle.'],['Bir araştırma oku','scientia','Bir çalışmanın bulgusu ile kanıt sınırını ayır.'],['Günün izi','profile','Gözlemini bir cümleyle not et.']]},
  wisdom:{label:'Kadim bilgi',tasks:[['Bir karşılık seç','tabula27','Aynı tarihsel kaynakta geçen bitki, taş ve gezegenleri incele.'],['Kaynak metni oku','fontes','Bir simgenin tarihsel bağlamını öğren.'],['Kendi yorumun','profile','Kaynak ile kişisel düşünceni ayrı ayrı not et.']]},
  quiet:{label:'Sakinleşme',tasks:[['Küçük bir mola','quiet','Rahatça otur; nefesini zorlamadan çevreni fark et.'],['Kendi ritminde dinle','audio','Bir rehber metni seç ve dinle veya oku.'],['Günü toparla','profile','Dinlenmeye ayırabileceğin bir boşluk belirle.']]},
  ritual:{label:'Günün ritüeli',tasks:[['Ay döngüsüne bak','daily','Bugünün astronomik evresini ve sembolik ritüelini incele.'],['Bir pratik seç','personalritual','Kendi tercihine göre kişisel rehberi aç.'],['Küçük bir adım','profile','Bugün yapabileceğin gerçekçi tek bir adımı yaz.']]},
  stones:{label:'Taşları keşfet',tasks:[['Fiziksel özelliği oku','stone','Bir taşın sınıfı, görünüşü ve oluşumunu incele.'],['Tarihsel karşılık','tabula27','Mineral adını seç ve hangi kaynakta yer aldığını gör.'],['Gözlem ve yorum','profile','Fiziksel özellik ile simgesel çağrışımı ayrı ayrı not et.']]}
 };
 const durations={3:[1,1,1],7:[2,2,3],15:[5,5,5]};
 const validIntent=x=>Object.hasOwn(intents,x)?x:'nature',validDuration=x=>Object.hasOwn(durations,x)?Number(x):7;
 return {options,rows,validFilters,candidates,G,kinds,graph,nodes,readings,key,getNode,planetIndices,phases,phaseIndices,dailyIndex,intents,durations,validIntent,validDuration};
})();
(()=>{
'use strict';
const M=HM27;
const oldDaily=daily;daily=function(s){const d=oldDaily(s),i=M.dailyIndex(s,d.moon);return {...d,r:rituals[i]||d.r,ritualIndex:i}};
const route=(p,t)=>'<button class="plain" data-go="'+p+'">'+esc(t)+' ›</button>';
const source=(url,t)=>'<a class="plain" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' ↗</a>';
const promos=()=>'<section class="hm27-promos"><button class="hm27-hero-link" data-go="dayplan"><b>Benim Harmonia günüm</b><small>3 · 7 · 15 dakika · Kendi niyetinle</small><span aria-hidden="true">›</span></button><div class="hm27-duo"><button class="hm27-hero-link" data-go="fieldkey"><b>Botanik saha rehberi</b><small>Fotoğraf ve tür karşılaştırması</small><span aria-hidden="true">›</span></button><button class="hm27-hero-link" data-go="tabula27"><b>Tabula Naturae</b><small>Karşılıkların etkileşimli atlası</small><span aria-hidden="true">›</span></button></div></section>';
let filters=M.validFilters({}),photo='',photoStatus='',fieldTitle={habit:'Bitkinin genel formu',leaf:'Yaprak biçimi',flower:'Çiçek biçimi',color:'Çiçeğin rengi'};
function clearPhoto(){if(photo)try{URL.revokeObjectURL(photo)}catch{};photo='';photoStatus=''}
function setPhoto(file){
 if(!file)return;clearPhoto();
 if(!/^image\/(jpeg|png|webp|gif|heic|heif|avif)$/i.test(file.type)||file.size>20*1024*1024||file.size<=0){photoStatus='20 MB altında desteklenen bir fotoğraf seç.';return}
 try{photo=URL.createObjectURL(file);photoStatus='Fotoğraf yalnızca karşılaştırma için cihazında açıldı.'}catch{photoStatus='Fotoğraf önizlemesi açılamadı.'}
}
function preview(){return (photo?'<img id="hm27-image" src="'+esc(photo)+'" alt="Karşılaştırma için seçtiğin bitki fotoğrafı"><button class="plain" id="hm27-remove">Fotoğrafı kaldır</button>':'')+'<p role="status" class="note" id="hm27-photo-status">'+esc(photoStatus)+'</p>'}
function paintPhoto(){const e=document.getElementById('hm27-preview');if(e)e.innerHTML=preview();const im=document.getElementById('hm27-image');if(photo&&im?.addEventListener)im.addEventListener('error',()=>{clearPhoto();photoStatus='Bu görüntü biçimi tarayıcıda açılamadı. JPEG veya PNG deneyebilirsin.';paintPhoto()},{once:true})}
function fieldResults(){
 const out=document.getElementById('hm27-fieldresults'),status=document.getElementById('hm27-fieldstatus');if(!out||!status)return;
 const count=Object.values(filters).filter(Boolean).length,r=M.candidates(filters);
 status.textContent=count<2?'En az iki görünür özellik seç.':r.length?r.length+' olası arşiv eşleşmesi':'Seçimlerle eşleşen tür yok.';
 out.innerHTML=count<2?'':r.length?r.map(x=>{const p=flora[x.i];return '<article class="card hm27-candidate"><h3>'+esc(p[0])+'</h3><i>'+esc(p[1])+'</i><p>'+esc(x.note)+'</p><div class="row wrap"><button class="plain" data-plant="'+x.i+'">Botanik dosyası ›</button>'+source(x.url,'Üniversite tür profili')+'</div></article>'}).join(''):'<p class="note">Arşiv tüm türleri kapsamaz. Bir özelliği kaldırmayı dene veya bir uzmana danış.</p>';
}
v9pages.fieldkey=()=>head('Botanik saha rehberi')+'<section class="hm27-banner"><img src="hero-botanica.jpg" alt=""><div><h2>Bir bitkiyle karşılaş.</h2><p>Fotoğrafına bak, gözlemlerini seç ve '+M.rows.length+' yaygın tür arasında karşılaştır.</p></div></section><article class="card"><h3>Fotoğraf (isteğe bağlı)</h3><div class="hm27-file"><label for="hm27-camera">Kamera ile çek</label><input id="hm27-camera" type="file" accept="image/*" capture="environment"><label for="hm27-gallery">Galeriden seç</label><input id="hm27-gallery" type="file" accept="image/*"></div><div id="hm27-preview">'+preview()+'</div><p class="note">Fotoğraf yüklenmez veya saklanmaz. Otomatik görüntü tanıma yapılmaz: özellikleri sen seçersin.</p></article><article class="card"><h3>Gördüklerini işaretle</h3>'+Object.entries(M.options).map(([k,v])=>'<label for="hm27-'+k+'">'+fieldTitle[k]+'</label><select id="hm27-'+k+'" class="search" data-hm27-trait="'+k+'"><option value="">Bilmiyorum / görülmüyor</option>'+Object.entries(v).map(([id,label])=>'<option value="'+id+'" '+(filters[k]===id?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select>').join('')+'<button class="plain" id="hm27-cleartraits">Seçimleri temizle</button><p id="hm27-fieldstatus" role="status" class="note"></p></article><div id="hm27-fieldresults"></div><p class="note">Bu aday listesi kesin tür teşhisi değildir. Benzer veya zehirli türler ve farklı kültivarlar olabilir. Sonuca dayanarak bitkiyi yeme, toplama, çay yapma veya cilde sürme. Kaynak: NC State Extension Gardener Plant Toolbox.</p>'+route('flora','Tam Flora Mundi arşivi');
let chosen=M.nodes[0],graphType='',graphSearch='';
const nodeButton=n=>'<button class="hm27-node '+(M.key(chosen)===M.key(n)?'hm27-current':'')+'" data-hm27-node="'+esc(M.key(n))+'" '+(M.key(chosen)===M.key(n)?'aria-current="true"':'')+'>'+esc(n.name)+'</button>';
function nodeList(){
 const q=normText(graphSearch),a=M.nodes.filter(n=>(!graphType||n.type===graphType)&&(!q||normText(n.name+' '+(M.kinds[n.type]||'')).includes(q)));
 const el=document.getElementById('hm27-nodes'),s=document.getElementById('hm27-graphstatus');if(el)el.innerHTML=a.map(nodeButton).join('')||'<p>Eşleşme yok.</p>';if(s)s.textContent=a.length+' atlas başlığı';
}
function graphDetails(){
 const el=document.getElementById('hm27-relations');if(!el)return;const n=chosen,indices=M.planetIndices(n),related=n.type==='plant'?M.G.sedir.filter(x=>x.name===n.name):n.type==='planet'?M.G.sedir.filter(x=>x.planet===n.name):[];
 const panels=indices.map(i=>{
  const p=M.G.planets[i];return '<article class="card hm27-connection"><div class="hm27-planet"><span aria-hidden="true">'+p.glyph+'</span><div><h3>'+esc(p.name)+'</h3><p>'+esc(p.theme)+'</p></div></div><p class="note">Agrippa · De occulta philosophia, I.'+p.chapter+' · Aynı tarihsel kaynak bölümü</p>'+['plant','stone','metal'].map(type=>'<h4>'+esc(M.kinds[type])+'</h4><div class="hm27-nodegrid">'+M.graph.filter(x=>x.p===i&&x.type===type).map(nodeButton).join('')+'</div>').join('')+source(M.G.agrippaURL,'Agrippa özgün kaynak / çeviri')+'</article>'}).join('');
 const sedir=related.map(s=>'<article class="card"><h3>Paul Sédir · '+esc(s.name)+'</h3><p>'+esc(s.text)+'</p><p class="note">Les plantes magiques (1902), '+esc(s.entry)+(s.planet?' · '+esc(s.planet):' · Gezegen atfı çıkarılmadı')+'</p>'+source(M.G.sedirURL,'Özgün Fransızca metin')+'</article>').join('');
 const other=M.readings.filter(r=>r.links.some(x=>M.key(x)===M.key(n))).map(r=>{const x=HM_FONTES21[r.i];return '<article class="card"><p class="eyebrow">'+esc(x.author)+'</p><h3>'+esc(x.title)+'</h3><p>'+esc(x.historical)+'</p><p class="note">'+esc(x.work+' · '+x.locator)+'</p><div class="hm27-nodegrid">'+r.links.filter(x=>M.key(x)!==M.key(n)).map(nodeButton).join('')+'</div>'+source(x.url,'Kaynağı incele')+'</article>'}).join('');
 el.innerHTML='<h2>'+esc(n.name)+' <small class="note">'+esc(M.kinds[n.type])+'</small></h2>'+(panels+sedir+other||'<p class="note">Bu başlık için kaynaklandırılmış bir bağlantı yok.</p>')+'<p class="note">Aynı tarihsel bölümde bulunmak, fiziksel etki veya doğrudan bitki–mineral eşleşmesi anlamına gelmez. Modern tür kimliği ve tarihsel adlar ayrı değerlendirilir. Metal ve taşlar yutulmaz, suya katılmaz.</p><button class="plain" data-hm27-search="'+esc(n.name)+'">Kütüphanede bu başlığı ara ›</button>';
}
v9pages.tabula27=()=>head('Tabula Naturae · Karşılıklar')+'<section class="hm27-banner"><img src="oracle-hero.jpg" alt=""><div><h2>Doğanın sembolik haritası</h2><p>Bir bitkiden gezegene, bir mineralden özgün kaynağa ilerle.</p></div></section><article class="card"><label for="hm27-graph-q">Atlas başlığı ara</label><input id="hm27-graph-q" class="search" type="search" value="'+esc(graphSearch)+'" placeholder="Örn. Zeytin, Zümrüt, Ay"><label for="hm27-graph-type">Başlık türü</label><select id="hm27-graph-type" class="search"><option value="">Tümü</option>'+Object.entries(M.kinds).map(([k,v])=>'<option value="'+k+'" '+(k===graphType?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select><p id="hm27-graphstatus" class="note" role="status"></p><div id="hm27-nodes" class="hm27-nodegrid hm27-node-scroll"></div></article><div id="hm27-relations"></div>'+route('atlas','Ayrıntılı okült botanik atlası')+route('pathways','Gezegen okuma yolları');
const planKey='hm-v27-daily-preference',progressKey='hm-v27-daily-progress';
let pref=stored(planKey,{}),intent=M.validIntent(pref?.intent),duration=M.validDuration(pref?.duration??7);
function planId(){return [today(),intent,duration].join('|')}
function readProgress(){let p=stored(progressKey,{});return p&&typeof p==='object'&&!Array.isArray(p)?p:{}}
function done(){let a=readProgress()[planId()];return Array.isArray(a)?[...new Set(a.filter(i=>[0,1,2].includes(i)))]:[]}
function savePlan(){return save(planKey,{intent,duration})}
function saveDone(i,checked){const set=new Set(done());if(checked)set.add(i);else set.delete(i);let p=readProgress();p[planId()]=[...set];p=Object.fromEntries(Object.entries(p).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}\|\w+\|(?:3|7|15)$/.test(k)&&Array.isArray(v)).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,100));return save(progressKey,p)}
function planDetails(){const d=daily(today()),p=M.intents[intent],finished=done();return '<article class="card hm27-plan"><p class="eyebrow">'+esc(label(today()))+' · İstanbul</p><h2>'+esc(d.moon.icon+' '+d.moon.name)+'</h2><p>Günün sembolik ritüeli: <b>'+esc(d.r[0])+'</b></p><p class="note">Ay bilgisi astronomik; günlük ritüel tarihsel sembolizmden esinlenen kişisel bir pratik.</p>'+route('daily','Günün rehberi')+'<h3>'+esc(p.label)+' · '+duration+' dakika</h3><progress id="hm27-progress" max="3" value="'+finished.length+'" aria-label="Pratik ilerlemesi"></progress><p id="hm27-plan-status" role="status" class="note">'+finished.length+' / 3 tamamlandı</p></article>'+p.tasks.map(([title,p,to],i)=>'<article class="card hm27-plan-step"><div><span class="note">'+M.durations[duration][i]+' dk</span><h3>'+esc(title)+'</h3></div><p>'+esc(to)+'</p><label><input type="checkbox" data-hm27-done="'+i+'" '+(finished.includes(i)?'checked':'')+'> Tamamlandı</label>'+route(p,'Bölümü aç')+'</article>').join('')+'<p class="note">Niyet, süre ve bu işaretler cihazda kalır. İstediğin adımı atlayabilirsin. Süre ve ilerleme zorunluluk değildir.</p>'}
v9pages.dayplan=()=>head('Benim Harmonia günüm')+'<section class="hm27-banner"><img src="ritual-tea.jpg" alt=""><div><h2>Bugün neye yer açalım?</h2><p>Merakına ve ayırabileceğin zamana göre bir rehber oluştur.</p></div></section><article class="card"><label for="hm27-intent">Niyetim</label><select id="hm27-intent" class="search">'+Object.entries(M.intents).map(([k,v])=>'<option value="'+k+'" '+(k===intent?'selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select><div class="hm27-time" role="group" aria-label="Ayıracağın süre">'+[3,7,15].map(x=>'<button data-hm27-time="'+x+'" aria-pressed="'+(x===duration)+'">'+x+' dk</button>').join('')+'</div><p id="hm27-prefstatus" role="status" class="note"></p></article><div id="hm27-plan">'+planDetails()+'</div>'+route('personalritual','Doğum haritası ile kişisel ritüel');
const oldHome=home,oldExplore=explore,oldAtlas=v9pages.atlas,oldPersonal=v9pages.personalritual,oldPrivacy=v9pages.privacy,oldPlantPage=plantPage;
home=()=>{const h=oldHome(),m='<section class="hm25-choice"';return h.includes(m)?h.replace(m,promos()+m):h+promos()};
explore=()=>{const h=oldExplore(),header=h.match(/<div class="pagehead"[\s\S]*?<\/div>/)?.[0];return header?h.replace(header,header+promos()):promos()+h};
v9pages.atlas=()=>oldAtlas()+route('tabula27','Etkileşimli karşılık haritası');
v9pages.personalritual=()=>oldPersonal()+route('dayplan','Niyetine göre günlük Harmonia planı');
v9pages.privacy=()=>oldPrivacy()+'<article class="card"><h3>Botanik saha rehberi ve günlük plan</h3><p>Seçilen bitki fotoğrafı yalnızca bu ekranın belleğinde önizlenir; yüklenmez, kaydedilmez. Ekrandan çıkınca önizleme bağlantısı silinir. Günlük plan tercihi ve tamamlama işaretleri cihazda saklanır; AI isteğine veya mevcut yedek dosyasına eklenmez.</p></article>';
plantPage=()=>oldPlantPage()+route('fieldkey','Saha rehberinde türleri karşılaştır');
const priorRender=render;render=function(p,scroll=true){if(page==='fieldkey'&&p!=='fieldkey')clearPhoto();priorRender(p,scroll);if(page==='fieldkey'){paintPhoto();fieldResults()}if(page==='tabula27'){nodeList();graphDetails()}};
function refreshPlan(){const out=document.getElementById('hm27-plan'),s=document.getElementById('hm27-prefstatus');if(out)out.innerHTML=planDetails();if(s)s.textContent=savePlan()?'Tercihin bu cihazda kaydedildi.':'Tercihin bu oturum için değişti.'}
document.addEventListener('change',e=>{const el=e.target,d=el.dataset||{};
 if(page==='fieldkey'&&['hm27-camera','hm27-gallery'].includes(el.id)){setPhoto(el.files?.[0]);paintPhoto();el.value=''}
 if(page==='fieldkey'&&Object.hasOwn(M.options,d.hm27Trait)){filters=M.validFilters({...filters,[d.hm27Trait]:el.value});fieldResults()}
 if(page==='tabula27'&&el.id==='hm27-graph-type'){graphType=Object.hasOwn(M.kinds,el.value)?el.value:'';nodeList()}
 if(page==='dayplan'&&el.id==='hm27-intent'){intent=M.validIntent(el.value);refreshPlan()}
 if(page==='dayplan'&&d.hm27Done!==undefined){const i=Number(d.hm27Done);if(![0,1,2].includes(i))return;const ok=saveDone(i,el.checked),n=done().length,p=document.getElementById('hm27-progress'),s=document.getElementById('hm27-plan-status');if(p)p.value=n;if(s)s.textContent=ok?n+' / 3 tamamlandı':'İşaret kaydedilemedi.'}
});
document.addEventListener('input',e=>{if(page==='tabula27'&&e.target.id==='hm27-graph-q'){graphSearch=e.target.value;nodeList()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset||{};
 if(page==='fieldkey'&&b.id==='hm27-remove'){clearPhoto();paintPhoto()}
 if(page==='fieldkey'&&b.id==='hm27-cleartraits'){filters=M.validFilters({});render('fieldkey',false)}
 if(page==='tabula27'&&d.hm27Node){const n=M.getNode(d.hm27Node);if(n){chosen=n;nodeList();graphDetails();const result=document.getElementById('hm27-relations');result?.scrollIntoView?.({block:'nearest',behavior:'smooth'})}}
 if(page==='tabula27'&&d.hm27Search){render('searchall');const q=document.getElementById('v8allq');if(q){q.value=d.hm27Search;v8Search()}}
 if(page==='dayplan'&&d.hm27Time){duration=M.validDuration(d.hm27Time);document.querySelectorAll('[data-hm27-time]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.hm27Time)===duration)));refreshPlan()}
});
})();
