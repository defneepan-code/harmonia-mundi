/* Harmonia Mundi · Bibliotheca Occulta V19. Original editorial practices, not transcriptions. */
const HM_V19_META={stone:new Map(),rituals:new Map()};
(()=>{
'use strict';
const A=['Heinrich Cornelius Agrippa · De occulta philosophia I, 23–29','https://www.esotericarchives.com/agrippa/op1.htm'];
const S=['Paul Sédir · Les plantes magiques (1902), özgün eser','https://www.biodiversitylibrary.org/item/198339'];
const O=['Orphik İlahiler · Thomas Taylor çevirisi','https://www.theoi.com/Text/OrphicHymns1.html'];
const D=['Homerosçu Demeter İlahisi · mitolojik bağlam','https://ftp.theoi.com/Text/HomericHymns1.html'];
const L=['Ripley Tomarı · Wellcome Collection, simya ikonografisi','https://wellcomecollection.org/guides/exhibitions/the-cult-of-beauty/captions-and-transcripts'];
const E=['Metropolitan Museum of Art · Antik Mısır takıları','https://www.metmuseum.org/art/collection/search/544421'];
const T=['Metropolitan Museum of Art · Antik Mısır’da turkuaz','https://www.metmuseum.org/essays/turquoise-in-ancient-egypt'];
const G=['GIA · Gem Encyclopedia, taş tanımı için','https://www.gia.edu/gem-encyclopedia'];
const M=['Mindat · Mineraloji dizini, madde adına göre','https://www.mindat.org/mineralindex.php'];
const U=['USGS · Kayaç ve mineral ayrımı','https://www.usgs.gov/faqs/what-difference-between-a-rock-and-a-mineral'];
const food='Mutfak tarifi; yalnız gıda amaçlı malzeme kullan. Alerjini dikkate al. Bitki özü, uçucu yağ, reçine veya taş ekleme.';
const decor='Yalnız dekoratif, ateşsiz uygulama. İçme, cilde sürme, yakma; çocuklardan ve evcil hayvanlardan uzak tut.';
const paper='Kuru sembolik çalışma; canlı alev, tütsü dumanı, toz mineral veya uçucu yağ gerekmez.';
const F=['Agrippa · De occulta philosophia I, 44 · tarihsel koku karşılıkları','https://www.esotericarchives.com/agrippa/op1.htm'];
const EG=['Metropolitan Museum of Art · Ancient Egyptian Amulets','https://www.metmuseum.org/essays/egyptian-amulets'];
const GR=['Oxford Classical Dictionary · Antik Yunan ev kültü','https://academic.oup.com/edited-volume/61673/chapter-abstract/548205756'];
const GF=['Oxford Classical Dictionary · İlk hasat sunuları','https://academic.oup.com/edited-volume/61673/chapter-abstract/548937168'];
const recipeGroups=['Gezegen fincanları','Ay ve mevsim sofrası','Ateşsiz tütsü atölyesi','Simya mutfağı','Botanik tılsımlar','Akdeniz & antik semboller'];
// title, group, ingredients, method, inspiration, source (independent from the modern recipe)
const R=[
['Sol Invictus · Güneşin defne fincanı',0,'200 ml sıcak su; 1 küçük gıda tipi defne yaprağı; 2 ince portakal kabuğu şeridi','Defneyi ve portakal kabuğunu fincana bırak. Beş dakika sonra süz. Pencerenin önünde ilk yudumunu al ve bugün görünür kılacağın bir niteliği düşün.','Agrippa defneyi Güneş karşılıkları arasında anar; fincan tarifimiz çağdaş bir uyarlamadır.',A],
['Luna · Ayın zeytin sofrası',0,'1 dilim ekmek; 4 zeytin; 1 çay kaşığı zeytinyağı; 2 salatalık dilimi','Ekmeği küçük bir tabağa yerleştir, zeytinleri çevresinde hilal biçiminde diz. Yağı ekmeğe gezdir. Birkaç dakika günün hangi duygusuna yer açacağını düşün.','Zeytin, Agrippa’nın Ay ile de ilişkilendirdiği bitkilerdendir. Sofra tasarımı bize aittir.',A],
['Mars · Kızıl eşik fincanı',0,'200 ml sıcak su; 2 ince elma dilimi; 1 küçük tarçın parçası','Elmayı ve tarçını suya bırak, beş dakika sonra süz. Önüne bir kâğıt koy: Bugün neye hayır demek istiyorsun? Tek bir cümle yaz.','Mars teması klasik gezegen sembolizminden; elma-tarçın eşlemesi Harmonia yorumudur.',A],
['Mercurius · Sözün mercanköşkü',0,'200 ml sıcak su; 1/4 çay kaşığı kuru mutfak mercanköşkü; 1 ince limon dilimi','Mercanköşkünü üç dakika suda bekletip süz. Limonu ekle. Fincanı yanında tutarken uzun bir düşünceyi tek bir açık cümleye indir.','Agrippa mercanköşkünü Merkür karşılıklarında anar; içecek onun reçetesi değildir.',A],
['Jupiter · Genişleyen bahçe',0,'200 ml oda sıcaklığında su; 3 taze fesleğen yaprağı; 3 armut dilimi','Armut ve fesleğeni sürahide hafifçe karıştır. Buzdolabında 15 dakika dinlendir. Tadını alırken bu hafta paylaşabileceğin tek şeyi hatırla.','Fesleğen ve armut Agrippa’nın Jüpiter bitkileri arasındadır.',A],
['Venus · Nar ve armut kâsesi',0,'Yarım armut; 2 yemek kaşığı nar tanesi; 2 yemek kaşığı yoğurt','Yoğurdu kâseye yay. Armut dilimlerini ve narı iki karşılıklı yay olarak yerleştir. Bugün güzelliği bir görüntüden çok bir davranış olarak tanımla.','Nar ve armut Agrippa’nın Venüs listesindeki tarihsel adlardandır.',A],
['Saturnus · Zamanın sade ekmeği',0,'1 dilim tam tahıllı ekmek; 1 çay kaşığı zeytinyağı; 1 tutam kuru kekik','Ekmeği küçük bir tabağa koy. Yağı gezdir, kekiği serp. Yalnızca bir lokmaya dikkat et ve bugün bitirebileceğin en küçük işi yaz.','Satürn’ün sınır ve zaman teması klasik sembolizme dayanan modern editoryal yorumdur; bu malzemelerin Satürn’e tarihsel atfı yapılmıyor.',A],
['Yeni Ay · Beyaz sayfa suyu',1,'200 ml su; 3 salatalık dilimi; 2 taze nane yaprağı','Salatalıkla naneyi suya ekle. Yanına boş bir kâğıt koy; yeni ayı başlangıç işareti olarak kullan ve tek bir niyet seç.','Orphik Ay ilahisindeki göksel figürden özgür esinlenme; evre ritüeli modern tasarımdır.',O],
['Büyüyen hilal · İlk tomurcuk',1,'3 yemek kaşığı yoğurt; 1/2 armut; 1 çay kaşığı yulaf','Armutu incecik dilimle, yoğurdun bir kenarına hilal biçiminde diz. Yulafı üzerine bırak. Başlattığın şeyin bir sonraki küçük adımını düşün.','Ay evresini büyümenin metaforu olarak kullanan özgün Harmonia tarifi.',null],
['Dolunay · Gümüş çiçek kâsesi',1,'100 g sade yoğurt; 4 üzüm; 1 yemek kaşığı yulaf','Üzümleri ikiye böl, kâsenin çevresinde bir çember oluştur. Yulafı ortasına serp. Bugün tamamlanan bir şeyi adlandır; kalanı yarına bırak.','Ay ve döngü sembolizmi; tarihsel reçete değil.',O],
['Küçülen Ay · Geceye bırakılan elma',1,'1 küçük elma; 1 yemek kaşığı su; 1 tutam mutfak tarçını','Elmayı dilimleyip suyla küçük bir tencerede yumuşayana dek pişir. Tarçını ekle. Ilıyınca servis et; günün yüklerinden birini yaz ve kâğıdı geri dönüşüme ayır.','Küçülen ayı bırakış metaforu olarak kullanan modern tarif.',null],
['İlkbahar eşiği · Tohum tabağı',1,'2 yemek kaşığı yoğurt; 1 yemek kaşığı yulaf; 3 çilek (mevsiminde)','Yoğurt üzerine yulafı ve kesilmiş çilekleri yerleştir. İlkbahar niyetini büyütülebilir bir eyleme dönüştür: bugün beş dakika nereden başlayabilirsin?','Demeter mitindeki mevsimsel dönüş imgesinden modern esinlenme.',D],
['Yaz gündönümü · Altın narenciye',1,'200 ml soğuk su; 2 portakal dilimi; 3 nane yaprağı','Portakal ve naneyi suya bırak. 10 dakika beklet. Gündönümünü ışığın hatırlatıcısı olarak kullan; bu mevsim neye daha fazla vakit ayıracağını yaz.','Güneş figürü ve ışık teması Orphik ilahilerden esinlenmedir.',O],
['Sonbahar eşiği · Hasat kâsesi',1,'Yarım elma; 2 ceviz içi; 2 yemek kaşığı yulaf; 3 yemek kaşığı yoğurt','Elmayı küp doğra, yoğurtla birleştir. Cevizi ve yulafı üzerine ekle. Yıl içinde edindiğin bir deneyimi ve teşekkür etmek istediğin birini düşün.','Demeter ve hasat imgesinden modern sofra uyarlaması.',D],
['Kış gündönümü · Karanlıkta ışık',1,'200 ml sıcak su; 2 ince portakal dilimi; 1 küçük tarçın parçası','Tarçını ve portakalı beş dakika suda bekletip süz. Yanına küçük bir LED mum koy. Kış boyunca korumak istediğin bir alışkanlığı yaz.','Karanlık ve ışık karşıtlığı modern mevsimsel yorumdur.',null],
['Aether · Sessiz günlük reçinesi',2,'1 çay kaşığı iri günlük reçinesi; 1 çay kaşığı kuru lavanta; kapaklı küçük cam kavanoz','Reçineyi ezmeden kavanoza yerleştir; lavantayı yanına ekle. Kapağını kapat, üzerine Aether yaz. Duman yerine malzemelerin biçim ve rengini gözlemle.','Antik sunu ve koku kültürüne Orphik ilahiler üzerinden esinlenme; tarihsel tütsü karışımı değildir.',O],
['Myrrha · Eşiğin mühürlü kesesi',2,'1 çay kaşığı iri mür reçinesi; 1 kuru defne yaprağı; kapaklı kutu','Mürü ve defneyi birbirine karıştırmadan kutuda iki ayrı yana koy. Kapağı kapat. Kutunun altına korumak istediğin bir sınırın adını yaz.','Sédir’in bitki sembolizmi ve tarihsel koku kültüründen özgün tasarım.',S],
['Helios · Altın defne harmanı',2,'2 kuru defne yaprağı; 1 çay kaşığı tamamen kurutulmuş portakal kabuğu; kapaklı kavanoz','Defneyi kırmadan kavanoza yerleştir, kabuğu etrafına diz. Kavanozu gün ışığını doğrudan almayan bir rafta tut. Onu cesaretin görsel işareti olarak seç.','Defne, Agrippa’nın Güneş karşılıklarındadır.',A],
['Aphrodite · Gül ve mercanköşk buketi',2,'1 çay kaşığı kuru gül yaprağı; 1/2 çay kaşığı kuru mercanköşk; kapaklı cam şişe','Gülü altta, mercanköşkünü üstte iki katman hâlinde yerleştir. Şişeyi kapat. Bir teşekkür notunun yanında sakla.','Sédir’in gül sembolizmiyle esin ilişkisi vardır; karışım özgündür.',S],
['Hermes · Yeşil söz kutusu',2,'1 çay kaşığı kuru mercanköşk; 1 kuru defne yaprağı; küçük kutu; kâğıt','Mercanköşkünü kapaklı kutuya, defne yaprağını üstüne yerleştir. İletmek istediğin mesajı ayrı bir kâğıda yaz ve üç kez sadeleştir.','Mercanköşkü Agrippa’nın Merkür bitki karşılıkları arasındadır.',A],
['Juno · Nar kabuğunun tacı',2,'2 küçük, tamamen kuru nar kabuğu parçası; 1 kuru portakal kabuğu; kapaklı kutu','Kabukları bir taç kıvrımı gibi kutunun kenarına diz. Kapat. İçeriği yalnız yılın bereketini simgeleyen bir obje olarak sakla.','Antik mitolojiye serbest görsel yorum; Juno’ya ait tarihsel tütsü tarifi olarak sunulmaz.',null],
['Gaia · Toprağın sessiz kokusu',2,'1 çay kaşığı kuru biberiye; 1 çay kaşığı kuru mutfak kekiği; kapaklı cam kavanoz','Bitkileri iki küçük yığın hâlinde koy ve kapağı kapat. Toprağı hatırlatan renkleri izle; sadece bir somut işi tamamlamaya karar ver.','Sédir’in bitki merkezli sembolik yaklaşımından esinlenme.',S],
['Nigredo · Siyah ve beyaz tabak',3,'2 yemek kaşığı yoğurt; 1 yemek kaşığı siyah çekirdeksiz üzüm; 1 çay kaşığı yulaf','Üzümü kes, yoğurdun bir kenarına koy; yulafı karşı kenara serp. Koyu renkten açığa geçişi izle ve bugün fark ettiğin bir gölge alışkanlığını yaz.','Simya evrelerinin modern renk metaforu; tarihsel laboratuvar işlemi değil.',L],
['Albedo · Ay sütü (içecek)',3,'150 ml pastörize süt veya şekersiz bitkisel içecek; 1/4 çay kaşığı gıda tipi vanilya','Sütü ılıt, vanilyayı karıştır. Beyaz bir fincanda servis et. Bugün zihnini kalabalıklaştıran gereksiz bir düşünceyi not al.','Simya ikonografisindeki beyazlık imgesine özgün mutfak uyarlaması.',L],
['Citrinitas · Altın elma',3,'1/2 elma; 1/2 portakal; 2 yemek kaşığı yoğurt','Meyveleri küçük parçalar hâlinde kes, yoğurdun üzerine sarı ve turuncu bir halka oluştur. Bir fikri eyleme dönüştüreceğin yeri belirle.','Sarı renk ve aydınlanma metaforu; tarihsel formül iddiası yok.',L],
['Rubedo · Narın kırmızı dönüşü',3,'2 yemek kaşığı nar tanesi; 1/2 elma; 3 yemek kaşığı yoğurt','Elma küplerini yoğurtla karıştır, narı üzerine yay. Her kaşıkta tamamlamak istediğin işin bir aşamasını düşün.','Simyasal kızıllığı tamamlanma simgesi olarak kullanan çağdaş yorum.',L],
['Solve et Coagula · İki doku',3,'1 olgun muz; 2 yemek kaşığı yoğurt; 1 yemek kaşığı yulaf','Muzu çatalla ez, yoğurdu ekle, yulafla yeni bir kıvam oluştur. Kâğıda çözmek ve yeniden kurmak istediğin bir alışkanlığı iki sütunda yaz.','Simyasal çözme ve birleştirme ilkesinin güvenli mutfak metaforu.',L],
['Coniunctio · Birleşen iki tat',3,'1/2 armut; 1/2 elma; 1 yemek kaşığı yoğurt; 1 tutam tarçın','İki meyveyi ayrı ayrı dilimle. Sonra ortak bir kâsede yoğurt ve tarçınla birleştir. Birbiriyle çelişen iki fikrin ortak noktasını düşün.','Simyadaki birleşme imgesinden modern esinlenme.',L],
['Prima Materia · Tohumdan biçime',3,'3 yemek kaşığı yulaf; 100 ml süt veya bitkisel içecek; 1/2 muz','Yulafı seçtiğin içecekle paket talimatına göre pişir. Muz dilimlerini üzerine yerleştir. Dönüşümün ham maddeyle başladığını hatırla: elinde zaten ne var?','Simyasal ilk madde kavramı burada yalnızca metafordur.',L],
['Aurum · Altın renkli pirinç',3,'1 küçük kâse pişmiş sade pirinç; 1 çay kaşığı zeytinyağı; 1 tutam mutfak zerdeçalı','Pişmiş pirinci yağ ve zerdeçalla karıştırıp ılık servis et. Altın rengini sahip olunacak bir nesne değil, geliştirmek istediğin nitelik olarak düşün.','Simyanın altın imgesinden esinlenme; metal dönüşümü veya safran içerdiği iddia edilmez.',L],
['Rosarium · Gül mühürü',4,'3 kuru gül yaprağı; küçük kâğıt; kapaklı zarf','Kâğıda kendine vermek istediğin tek sözü yaz. Yaprakları kâğıdın yanına yerleştir, zarfı kapat. Ay sonunda açıp sözünü nasıl tuttuğunu gözden geçir.','Sédir’in gül ve Gül-Haç anlatısına çağdaş editoryal uyarlama.',S],
['Defne · Eşik kartı',4,'1 kuru defne yaprağı; karton; ip; kuru yapıştırıcı','Defneyi kartona sabitle, kartı bir rafa as. Arkasına bugünkü önceliğini yaz. Defnenin yanında sadece gerçekten yapabileceğin bir iş bulunsun.','Güneş-defne tarihsel karşılığı Agrippa’dan; tılsım özgün tasarım.',A],
['Zeytin · Barış halkası',4,'2 kuru zeytin yaprağı veya kâğıt çizimi; karton halka; kalem','Yaprakları halka üzerinde karşılıklı yerleştir. Bir anlaşmazlıkta kendi payını ve karşı tarafa söylemek istediğin sakin cümleyi yaz.','Zeytin, Agrippa’nın Ay ve Jüpiter atıflarıyla da ilişkilidir; çalışma modern.',A],
['Fesleğen · Cömertlik kartı',4,'1 fesleğen yaprağı çizimi; küçük kart; yeşil kalem','Kartı ikiye böl. Bir yüzüne paylaşabileceğin bir bilgiyi, diğerine o bilgiyi vereceğin kişinin adını yaz. Gün içinde uygun bir anda paylaş.','Fesleğenin Jüpiter atfı tarihsel, uygulama Harmonia yorumudur.',A],
['Nar · Yedi çekirdek çizimi',4,'Kâğıt; kırmızı kalem; küçük zarf','Kâğıda yedi nar tanesi çiz. Her birine minnet duyduğun bir şeyin baş harfini koy. Zarfa sakla ve ay sonunda yeniden oku.','Narın Venüs karşılığı Agrippa’da bulunur; yedi çekirdek kuralı tarihsel değildir.',A],
['Biberiye · Hatırlama yaprağı',4,'1 dal kuru biberiye; küçük kapaklı kutu; kâğıt','Dalı kutuya koy, kapağını kapat. Bugün hatırlamak istediğin bir anı tek cümleyle yaz. Kâğıdı kutunun altına bırak.','Biberiye bitki sembolizmi için Sédir ve Agrippa arşivlerine genel esin; tarihsel uygulama iddiası yok.',S],
['Demeter · Hasat ekmeği',5,'1 dilim ekmek; 1 çay kaşığı zeytinyağı; 3 zeytin','Ekmeği paylaşmaya uygun iki parçaya ayır, zeytinyağını gezdir. Hasat temasını bugün emeği görünmeyen birini takdir etmek için kullan.','Demeter’in tahıl ve hasatla mitolojik ilişkisine modern sofra uyarlaması.',D],
['Persephone · Narın dönüşü',5,'2 yemek kaşığı nar tanesi; 1/2 armut; 100 ml sade yoğurt','Armut dilimlerini narla birleştir, yoğurdu yanında tut. Dönüşün neyi geride bırakmak ve neyi geri almak anlamına geldiğini iki ayrı cümleyle yaz.','Homerosçu Demeter İlahisi’ndeki nar motifi; tarihsel tarif değildir.',D],
['Hestia · Evin merkezinde zeytin',5,'1 dilim ekmek; 4 zeytin; 1 tatlı kaşığı yoğurt','Ekmeğin üzerine yoğurt sür, zeytinleri yanında servis et. Sofranın merkezini toparla, bir an evin hangi hâlinin sana iyi geldiğini düşün.','Antik Yunan ev kültünde ocağın Hestia ile anlamlandırılmasına çağdaş uyarlama.',GR],
['Isis · Mavi boncuğun sofrası',5,'1/2 armut; 4 yaban mersini; 3 yemek kaşığı yoğurt','Armutu kes, yoğurdun üzerine koy ve mavi meyveleri etrafına diz. Mavi rengi korunma dileğinin görsel metaforu olarak kullan; taş veya mineral ekleme.','Met’in Antik Mısır takı arşivindeki mavi malzeme geleneğinden modern sofra tasarımı; Isis’e ait reçete değildir.',E],
['Nil · Yeşil kıyı',5,'4 salatalık dilimi; 2 yemek kaşığı yoğurt; 3 nane yaprağı','Salatalıkları küçük bir tabakta akarsu çizgisi biçiminde diz, yoğurt ve naneyi yanına ekle. Günün içinde akışına bırakabileceğin bir şeyi seç.','Antik Mısır renk ve doğa imgesine özgün yorum; tarihsel tarif iddiası yok.',null],
['Artemis · Ormanın kapalı kutusu',4,'1 kuru defne yaprağı; 1 küçük kuru dal; 1 kâğıt ay çizimi; kutu','Dal ile yaprağı kutuya koy; ay çizimini kapağa yapıştır. Kendine sessizlik için ayıracağın on dakikayı takvimine kaydet.','Orphik Artemis imgesinden özgün sembolik atölye.',O],
['Dionysos · Üzüm çemberi',5,'6 çekirdeksiz üzüm; 1/2 armut; 1 yemek kaşığı yoğurt','Üzümleri ikiye bölerek çember oluştur, armudu merkeze koy. Yoğurdu yanına ekle. Bir şey üretmek için kendine oyun alanı aç. Alkolsüz bir sofra.','Orphik Dionysos figüründen modern, alkolsüz uyarlama.',O],
['Demeter · Tohum ve söz',4,'1 küçük kâğıt; kahverengi kalem; 3 kuru tahıl tanesi; kapaklı kutu','Kâğıda büyütmek istediğin bir beceriyi yaz. Tahılları ayrı kapalı kutuda tut. Haftada bir kez beceriye ayırdığın zamanı kaydet.','Demeter’in tahıl motifi; sembolik egzersiz modern.',D],
['Asteria · Ay kâğıdı ve gül',4,'1 küçük siyah karton; 3 kuru gül yaprağı çizimi; beyaz kalem','Karton üzerine üç yıldız çiz. Her yıldızın altına geceyi dinlendirici kılacak bir küçük alışkanlık yaz. Kartı yatağın uzağında bir rafa yerleştir.','Göksel sembolizmden Harmonia’ya özgü uygulama.',null]
];
R.push(
['Solis · Agrippa’nın altın reçine kutusu',2,'1 çay kaşığı iri günlük reçinesi; 1/2 çay kaşığı iri damla sakızı; 2 bütün karanfil; kapaklı kutu','Kutuda üç ayrı bölme oluştur. Günlük, sakız ve karanfili ayrı bölmelere koy. Kapağını kapat, altına güneş simgesini çiz. Duman üretmeden görsel bir gezegen sunağı hazırla.','I.44 Güneş atfında aromatik reçineler ve karanfil geçer. Hayvansal ve tehlikeli tarihsel bileşenler çıkarılmıştır; orijinal reçete uygulanmamalıdır.',F],
['Luna · Defne yaprağının hilali',2,'3 kuru defne yaprağı; 1 çay kaşığı iri günlük reçinesi; şeffaf kapaklı kutu','Defne yapraklarını hilal gibi diz, reçineyi dış kıvrıma yerleştir. Kapağı kapat ve açık renk kumaş üzerine koy. Bu gece yalnız dinlenmeye ayıracağın zamanı seç.','I.44 Ay için günlük ve yaprakları, özellikle defneyi anar. Bu ateşsiz seçki tarihsel formülün güvenli bir yeniden tasarımıdır.',F],
['Mercurii · Tarçın kabuğu ve sakız',2,'1 küçük tarçın çubuğu; limonun tamamen kuru kabuğundan 2 parça; 1/2 çay kaşığı iri damla sakızı; kapaklı kavanoz','Kabukları ve sakızı camın içinde katmanla. Üstüne Merkür işaretini taşıyan küçük bir kart iliştir. Kavanoz kapalı kalsın; mesajına açıklık ve ölçü kazandırmaya niyet et.','I.44 Merkür için aromatik kabuklar, tarçın ve turunç kabuğu ile sakızı listeler. Formül çağdaş, ateşsiz ve yenmeyen dekorasyondur.',F],
['Veneris · Kırmızı gül ve safran imgesi',2,'1 tatlı kaşığı kuru kırmızı gül yaprağı; 2 sarı kâğıt şerit; kapaklı küçük kutu','Gülleri kutunun ortasına yerleştir; sarı şeritleri safranın rengini temsil edecek şekilde çevresine koy. Kapağı kapat. Güzelliği özen gösterdiğin bir şeyle ilişkilendir.','Agrippa I.44 Venüs’e gül ve safran gibi çiçekleri bağlar. Sarı kâğıt safranın görsel ikamesidir; tarihsel formül değildir.',F],
['Jovis · Karanfil ve genişleme kabı',2,'5 bütün karanfil; 1 küçük kapaklı cam şişe; mavi kâğıt','Karanfilleri şişeye koy ve kapağı kapat. Mavi kâğıda bu ay paylaşacağın bir bilgiyi yaz. Şişeyi üzerine yerleştir; yiyecek ya da tütsü olarak kullanma.','I.44 Jüpiter’e aromatik meyveler, karanfil ve başka kokular bağlanır. Bu sade seçki modern editoryal uyarlamadır.',F],
['Martis · Ahşap imgesiyle eşik',4,'Sürdürülebilir kaynaktan hazır, işlenmemiş küçük ahşap parça veya fotoğraf; kırmızı kart','Ahşabı veya fotoğrafını kartın yanına koy. Kartta günün sınırını tek cümleyle belirt. Ahşabı yakma, kesme veya tozlandırma; yalnızca dokusuna ve biçimine bak.','I.44 Mars’a aromatik odunlar atfeder. Tarihsel formüldeki toksik ve sakıncalı bileşenler kullanılmaz; ahşap görünümü çağdaş metafordur.',F],
['Saturni · Mürün zaman sandığı',2,'1 çay kaşığı iri mür reçinesi; siyah kâğıt; kapaklı küçük kutu','Mürü kutunun içine yerleştir, kapağını kapat. Siyah kâğıdı altına koy ve üzerine bir bitiş tarihi yaz. Kutuyu yalnızca düzen ve sınırın görsel işareti olarak kullan.','I.44 Satürn’e mür atfı da bulunur. Eski formülün zararlı bitki ve hayvansal malzemeleri çıkarılmıştır; yakılmayan modern tasarım.',F],
['Aparche · İlk hasat paylaşımı',5,'1 küçük kâse pişmiş buğday veya arpa; 1 çay kaşığı zeytinyağı; 2 küçük kâse','Pişmiş tahılı yağıyla karıştır ve iki kâseye pay et. Birini kendine, diğerini paylaşabileceğin birine ayır. Emeğin değerini hatırla; gıdayı israf etme.','Antik Yunan’da tarımsal ilk ürün sunuları belgelenmiştir; yenilen sofra paylaşımı modern uyarlamadır.',GF],
['Hestia · İlk lokma',5,'1 dilim ekmek; 1 çay kaşığı zeytinyağı; küçük tabak','Ekmeğin ilk parçasını tabağa koy, üzerine yağı gezdir. Kısa bir teşekkür anından sonra sofrada tüket. Ocağa yiyecek atma veya alev yakma.','Antik Yunan ev kültünde ocağa ilk lokma sunusu kaydedilmiştir; bu güvenli sofra karşılığı özgün uyarlamadır.',GR]
);
for(const [title,g,ingredients,steps,heritage,src] of R)HM_RECIPES.push({title,category:'Okült · '+recipeGroups[g],ingredients,steps,heritage,source:src?src[0]:'Harmonia Mundi · özgün editoryal tasarım',url:src?src[1]:'',safety:[2,4].includes(g)?decor:food,kind:'Harmonia Mundi · çağdaş uyarlama',occult:true});
const ritualGroups=['Yedi gezegen','Ay döngüsü','Mevsim eşikleri','Simya & dönüşüm','Antik mitoslar','Botanik ritüeller','Stone Mundi'];
// title, group, duration, materials, instructions, context, source
const RR=[
['Helios · Güneşe açılan pencere',0,'5 dk','Pencere, defne yaprağı çizimi, kalem','Güneşe doğrudan bakmadan yüzünü gün ışığına çevir. Defne çiziminin altına bugün saklamayacağın bir yeteneğini yaz. Onu kullanmak için ilk adımı seç.','Agrippa’nın Güneş-defne atfıyla çağdaş bir uygulama.',A],
['Luna · Suyun üstündeki kelime',0,'5 dk','Kâse su, kâğıt','Kâsenin yanında otur, yüzeyindeki yansımayı izle. Duygunu tek sözcükle adlandır. Kâğıda yaz ve duyguyla yapacağın eylemi birbirinden ayır. Suyu dök.','Orphik Ay figüründen öz-gözlem uyarlaması.',O],
['Mars · Kırmızı çizgi',0,'4 dk','Kırmızı kalem, kart','Kartın ortasına yatay bir çizgi çek. Üstüne kabul ettiğin, altına artık kabul etmeyeceğin bir davranışı yaz. Bu sınırı nasıl sakince ifade edeceğini planla.','Klasik Mars sembolizminin günlük sınır çalışması olarak yorumu.',A],
['Hermes · Kapalı mektup',0,'7 dk','Zarf, kâğıt, kalem','Söylenmemiş bir düşünceyi yaz. Tekrar oku, suçlayıcı sözcükleri çıkar. Zarfa kapatmadan önce göndermenin gerçekten gerekli olup olmadığını düşün.','Orphik Hermes ve iletişim temasını çağdaş pratiğe dönüştürür.',O],
['Jupiter · Cömertlik hesabı',0,'5 dk','Kâğıt, fesleğen çizimi','Sayfayı iki sütuna ayır: sahip olduğun bilgi ve paylaşabileceklerin. Birini seç, karşılık beklemeden aktarabileceğin uygun bir an belirle.','Agrippa’nın Jüpiter-fesleğen bağına özgün uygulama.',A],
['Venus · Güzelliğin iki yüzü',0,'6 dk','Gül çizimi, ayna','Aynaya bakarken yargılayıcı bir cümle fark edersen onu bir gözleme dönüştür. Gülün yanına kendinde sevdiğin bir davranışı, sonra başkasında takdir ettiğini yaz.','Sédir’in gül simgesinden çağdaş öz-gözlem.',S],
['Saturnus · Zaman kapısı',0,'8 dk','Saat, kalem','Sekiz dakika boyunca tek bir küçük alanı düzenle. Bitince bıraktığın işi değil, tamamladığını kaydet. Yarın için yalnız bir sınır belirle.','Klasik Satürn temalarının modern zaman yönetimi yorumu.',A],
['Yeni Ay · Görünmez tohum',1,'5 dk','Koyu kart, beyaz kalem','Bir tohum biçimi çiz. İçine bu döngüde gerçekten besleyebileceğin tek bir niyet yaz; dışına haftalık bir eylem. Kartı göz önünde tut.','Modern ay evresi günlüğü; tarihsel ritüel iddiası yok.',null],
['Büyüyen hilal · İlk yaprak',1,'5 dk','Kâğıt, yeşil kalem','Bir yaprak çiz ve damarlarına üç küçük adımı yaz. En kolay adımı bugün seç. Sonraki evrelerde gerçekleşenleri işaretle.','Ay döngüsünün büyüme metaforuyla özgün çalışma.',null],
['İlk dördün · Yol ayrımı',1,'6 dk','İki küçük kart','Bir karta sürdürmek istediğini, diğerine değiştirmek istediğini yaz. İkisini karşılaştır; bugün hangisinin senden somut bir karar istediğini belirle.','Ay evresi etiketi sembolik bir zaman hatırlatıcısıdır.',null],
['Dolunay · Gümüş çember',1,'8 dk','Kâğıt, beyaz veya gümüş kalem, LED mum','Bir çember çiz. İçine bu dönemde tamamlanan üç şeyi, dışına henüz tamamlanmayanı yaz. Önce tamamlananları kabul et. LED ışığını kapatınca çalışmayı bitir.','Orphik Ay imgesinden modern ritüel.',O],
['Son dördün · Düğümün çözülüşü',1,'5 dk','Kısa ip, kâğıt','İpe gevşekçe bir düğüm at. Bir alışkanlığı temsil etsin. Düğümü açarken o alışkanlığın yerine koyacağın daha uygulanabilir davranışı yaz.','Ay döngüsü metaforu; fiziksel etki iddiası yok.',null],
['Karanlık Ay · Sessizlik odası',1,'5 dk','Sessiz oda, not defteri','Bildirimleri sustur, otur. Nefesini değiştirmeden dış sesleri dinle. Kalan sorularını deftere sırala ama bugün hepsini yanıtlamak zorunda olmadığını hatırla.','Özgün içe dönüş uygulaması.',null],
['İlkbahar ekinoksu · İki eşit alan',2,'8 dk','İki boş kâse, iki kâğıt yaprak','Bir kâseye dinlenmek, ötekine üretmek istediğin zamanı temsil eden kartları koy. İki alanı dengelemek için takviminde gerçekçi bir değişiklik yap.','Mevsimsel dengeyi Demeter’in dönüş imgesiyle çağdaş yorumlar.',D],
['Yaz gündönümü · Işığın defteri',2,'6 dk','Sarı kalem, defter','Güvenli gölge veya pencere önünde bir ışık izi çiz. Yılın sana açtığı alanı ve en çok vakit vermek istediğin şeyi yaz.','Güneş sembolizmi Orphik ilahilerden esinlenir.',O],
['Sonbahar ekinoksu · Hasat terazisi',2,'8 dk','Kâğıt, iki yaprak çizimi','Bir yaprağa kazanımlarını, diğerine bırakabileceğin yükleri yaz. Birini bugün takviminden veya yapılacaklar listenden çıkar.','Demeter ve hasat anlatısına modern uyarlama.',D],
['Kış gündönümü · Tek ışık',2,'5 dk','LED mum, defter','Işığı yak ve yılın en zor anlarından öğrendiğin bir şeyi yaz. Sonra kış boyunca koruyacağın tek alışkanlığı seç.','Işığın dönüşü mevsimsel metafordur.',null],
['Nigredo · Gölgeyle kâğıt üzerinde',3,'7 dk','Koyu kalem, beyaz kâğıt','Kâğıda karışık çizgiler çiz ve seni meşgul eden bir düşünceyi merkeze yaz. Sonra kenara, bu düşünceyi sınayabilecek tek bir soruyu ekle.','Simyanın karanlık evresine çağdaş öz-gözlem yorumu.',L],
['Albedo · Beyaz sayfa',3,'5 dk','Beyaz kâğıt, kalem','Bir sayfaya üç cümle yaz; hangilerinin gözlem, hangilerinin yorum olduğunu işaretle. Gözlem cümlesini yeni sayfaya geçir.','Beyazlık ve ayrıştırma simyasal ikonografiden metafor olarak alınır.',L],
['Rubedo · Mühürlenen karar',3,'6 dk','Kırmızı kalem, kart','Tamamladığın bir işin adını kartın ortasına yaz. Kırmızı çemberle çevrele. Öğrendiğin bir şeyi ve şimdi neye geçeceğini belirt.','Kızıllığın tamamlanma imgesine özgün çalışma.',L],
['Solve · Parçalara ayır',3,'8 dk','Kâğıt, makas veya elle yırtılabilir kâğıt','Karmaşık bir hedefi beş parçaya yaz. Kâğıdı böl, parçaları sırala. İlk parçayı al ve yalnız onunla ilgili plan yap.','Simyasal çözme ilkesini düşünme metaforu olarak kullanır.',L],
['Coagula · Yeniden bir araya',3,'8 dk','Önceden yazılmış kartlar, zarf','Daha önce yazdığın fikirleri grupla. Ortak bir amaç taşıyanları bir zarfa yerleştir. Zarfın üzerine uygulanabilir ilk adımı yaz.','Simyasal birleştirme ilkesinden modern editoryal uyarlama.',L],
['Coniunctio · Karşıtlar masası',3,'7 dk','İki kâğıt, kalem','Bir kâğıda aklın, diğerine duygun ne söylüyor yaz. Kesiştikleri bir cümle bul. Son kararı somut koşullara ve değerlerine göre ver.','Birleşme sembolizmine özgün pratik.',L],
['Demeter · Emeğin görünmeyen yüzü',4,'5 dk','Tahıl veya ekmek çizimi, defter','Çizime bak ve sofrasına katkı veren insanları düşün. Bugün bir emeği açıkça takdir et. Tahıl sunusu yapmana veya yiyeceği israf etmene gerek yok.','Demeter ilahisindeki tahıl temasına çağdaş etik ritüel.',D],
['Persephone · Dönüş yolculuğu',4,'7 dk','Nar çizimi, iki kart','Bir karta geride bıraktığın bir dönemi, diğerine geri dönmesini istediğin bir niteliği yaz. Narı geçiş işareti olarak kullan.','Demeter ilahisindeki Persephone ve nar motifi.',D],
['Hestia · Ocağın etrafında',4,'5 dk','Düzenli masa, LED ışık','Masanın ortasını boşalt, küçük bir ışık koy. Evin bir ortak alanını toparla. Geri kalan zamanda yalnızca otur veya biriyle sakin bir konuşma yap.','Antik Yunan ev kültünde Hestia ve ocağın kutsallığı belgelenmiştir; modern uyarlama.',GR],
['Artemis · Kendi alanın',4,'6 dk','Ay çizimi, defter','Ay çiziminin yanına yalnız kalmaya ihtiyaç duyduğun bir zamanı yaz. O zaman dilimini takvimde ayır ve erişilebilir bir sınır koy.','Artemis mitolojik figüründen özgün kişisel alan yorumu.',O],
['Gül-Haç · Kalbin dört yönü',5,'8 dk','Gül çizimi, kâğıt, kalem','Gülün çevresine dört sözcük yaz: sevgi, sabır, dikkat, davranış. Her sözcüğe bir örnek ver. Sonuncusunu bugün uygulanacak küçük bir eyleme dönüştür.','Sédir’in gül ve inisiyasyon sembolizminden özgün uyarlama.',S],
['Defne · Sözü tutmak',5,'4 dk','Defne çizimi veya kuru yaprak, kart','Kartına bugün yerine getirebileceğin tek bir sözü yaz. Defneyi yanında görsel işaret olarak tut. Akşam sözünü yerine getirip getirmediğine bak.','Agrippa’nın Güneş-defne karşılığına modern uygulama.',A],
['Zeytin · İki dal',5,'7 dk','İki zeytin yaprağı çizimi','Bir dala kendi bakışını, diğerine karşı tarafın olası bakışını yaz. Varsayımlarını olgu gibi kabul etmeden ikisini ayır. Uygunsa bir soru sor.','Zeytin tarihsel karşılığına dayanan çağdaş barış metaforu.',A],
['Lapis · Derin mavi sayfa',6,'5 dk','Mavi kalem; taş veya fotoğraf isteğe bağlı','Taşın veya resmin rengini incele, sonra bir gerçeği ve henüz bilmediğin bir şeyi iki sütuna yaz. Bilinmeyeni açık bırak.','Antik Mısır takılarındaki lapis kullanımından esinlenen modern bilgelik ritüeli.',E],
['Turkuaz · Göğün hatırlatıcısı',6,'5 dk','Turkuaz renkli kart; taş veya fotoğraf isteğe bağlı','Kartı pencere yanına koy. İçinden geçen bir dileği yaz; sonra dileği destekleyecek gerçek bir adımı seç. Taşı suya koyma.','Mısır’da turkuazın tarihsel kullanımı; pratik günümüz tasarımı.',T],
['Dağ kristali · Berrak bakış',6,'6 dk','Saydam bir obje veya fotoğraf, defter','Bir sayfaya gözlemlediğin olayı ve o olay hakkında kurduğun yorumu ayrı ayrı yaz. İkisi arasındaki farkı çizgiyle belirt.','Kuvarsın görünüşüne dayalı özgün sembolik egzersiz; fiziksel tesir iddiası yok.',G],
['Obsidyen · Aynadaki gölge',6,'5 dk','Koyu renk kart veya pürüzsüz taş fotoğrafı','Koyu yüzeyde fark ettiğin yansımaya bak. Kendin hakkında kaba bir yargı yerine gözlemlenebilir bir davranış yaz. Keskin taşa dokunma.','Volkanik camın görünüşünden metaforik çalışma.',G]
];
RR.push(
['Wedjat · Göz ve bütünlük',4,'6 dk','Kâğıt, mavi kalem, müze görseli','Müze örneğindeki Wedjat gözünün ana çizgilerini kâğıda aktar. Altına bugün daha dikkatle görmek istediğin şeyi yaz. Kartı bir çalışma masasının kenarında tut.','Met koleksiyonunda Wedjat gözlü tılsımlar belgelenmiştir; çizim uygulaması çağdaş, koruyucu güç garantisi vermez.',EG],
['Djed · Omurga ve süreklilik',4,'5 dk','Kâğıt, kalem','Met’teki Djed sütunu örneğinden esinle dikey bir çizgi ve yatay katmanlar çiz. Her katmana sürdürdüğün bir değeri yaz; bu hafta birini davranışa dönüştür.','Djed sütunu Antik Mısır tılsım repertuvarında kayıtlıdır; çalışma modern yorumdur.',EG],
['Khepri · Küçük skarabe kartı',4,'7 dk','Skarabe müze görseli, kart, kalem','Skarabe biçimini müze görselinden gözlemle ve kendi çizimini yap. Kartın arkasına yeniden başlamak istediğin işi yaz. Bir sonraki adımını belirle.','Met koleksiyonunda farklı skarabe tılsımları mevcuttur; çağdaş çizim uygulaması.',EG],
['Papirüs · Katlanan söz',4,'6 dk','Kâğıt, ip, kalem','Kâğıda kendin için anlamlı bir ilke yaz. Küçük bir biçimde katla ve gevşekçe iple bağla. Bir hafta sonra açarak davranışlarınla karşılaştır.','Mısır’da yazılı tılsımların katlanmış papirüs veya ketenle taşındığı belgelenir; büyü metni yerine özgün düşünce kullanılır.',EG],
['Hestia · Eşik sofrası',4,'5 dk','Küçük ekmek parçası, tabak','İlk lokmayı küçük tabağa al ve evindeki emeğe teşekkür et. Ardından lokmayı tüket. Ateş, dökülen içki veya gıda israfı gerekmez.','Oxford Classical Dictionary antik ocak ve ilk lokma sunularını belgeler; güvenli çağdaş uyarlama.',GR],
['Panspermia · Hasadın çeşitliliği',2,'7 dk','Çeşitli tahıl ve meyvelerin üç çizimi; karton','Üç çizimi bir çemberde birleştir. Her birinin temsil ettiği bir emek alanını yaz. Kartın arkasına bu hafta yapacağın bir paylaşımı not et.','Antik Yunan’da karışık ilk ürün sunuları belgelenmiştir; çalışmamız yiyecek israfı olmayan modern tasarımdır.',GF]
);
for(const [title,g,duration,materials,steps,heritage,src] of RR){
 const i=rituals.length;
 rituals.push([title,duration+' · Malzemeler: '+materials+'\nUygulama: '+steps]);
 HM_V19_META.rituals.set(i,{category:ritualGroups[g],source:src?src[0]:'Harmonia Mundi · özgün editoryal tasarım',url:src?src[1]:'',heritage,kind:'Harmonia Mundi · çağdaş ritüel',safety:paper});
}
// Mineral identity, editorial theme, distinctive practice. Historical notes are separate from symbolic interpretation.
const groups=['Kuvars & silis','Feldispat','Silikat mineralleri','Beril & turmalin','Granat','Karbonat','Oksit & cevher','Tuzlar & diğer mineraller','Kayaç & organik malzemeler'];
const ST=[
['Pembe kuvars',0,'Kuvarsın pembe renkli çeşidi.','Şefkat','Kendine söylediğin sert bir cümleyi, bir dostuna söyleyeceğin saygılı cümleye dönüştür.',G],
['Ametist',0,'Mor renkli kuvars.','Ölçülülük','Bugün aşırıya kaçtığın bir alanı belirle; bir küçük ölçü kuralı koy.',G],
['Dağ kristali',0,'Renksiz, saydam kuvars.','Berraklık','Defterinde olguları yorumlardan ayır; iki sütun kullan.',G],
['Ay taşı',1,'Feldispatın adularesans denen ışık oyunu sergileyen gemolojik çeşidi.','Döngü','Bu ay tekrarlanan bir düşünceyi ve değişen bir davranışı not et.',G],
['Hematit',6,'Demir oksit; metalik gri veya kırmızımsı görünebilir.','Ağırlık ve denge','Ayaklarını zeminde hissederken bugün tamamlanabilecek tek işi seç.',M],
['Lapis lazuli',8,'Lazurit ve başka mineraller içerebilen mavi kayaç.','Derinlik','Bildiklerinle yalnızca inandıklarını ayır, bir araştırma sorusu bırak.',E,'Met’in Mısır takı arşivinde lapis lazuli malzeme olarak kayıtlıdır.'],
['Sitrin',0,'Sarı veya turuncumsu kuvars; piyasada ısıl işlem görmüş örnekler de bulunur.','Görünürlük','Bugünkü emeğinin bir sonucunu açık bir cümleyle ifade et.',G],
['Dumanlı kuvars',0,'Kahverengiden koyuya uzanan kuvars çeşidi.','Ayıklama','Yapılacaklar listenin artık gerekmeyen bir maddesini çiz.',G],
['Süt kuvars',0,'Kapanımların etkisiyle bulanık beyaz görünen kuvars.','Belirsizlik','Yanıtını bilmediğin bir soruyu açıkça yaz; acele hüküm verme.',M],
['Rutil kapanımlı kuvars',0,'İğnemsi rutil kapanımları içeren kuvars.','Bağlantı','Ayrı görünen iki işin birbirine nasıl bağlandığını çiz.',G],
['Aventurin',0,'Yansıtıcı kapanımlarla ışıltı kazanan kuvars malzemesi.','Olasılık','Bir kararı vermeden önce iki alternatif üret.',M],
['Kaplan gözü',0,'Lifli yapısı nedeniyle şeritli kedi gözü etkisi gösterebilen kuvars malzemesi.','Dikkat','Bir ayrıntıyı üç farklı açıdan gözlemle.',G],
['Şahin gözü',0,'Mavimsi gri, lifli görünümlü kaplan gözüyle ilişkili malzeme.','Perspektif','Bir sorun hakkında uzaktan bakıldığında neyin değiştiğini yaz.',M],
['Prasem',0,'Yeşil kuvars için kullanılan geleneksel adlardan biri.','Sadeleşme','Günün planındaki renkli ayrıntıları tek bir hedefte topla.',M],
['Akik',0,'Genellikle bantlı mikrokristalin silis malzemesi.','Katmanlar','Bir deneyimi olay, duygu ve karar olarak üç katmana ayır.',G],
['Kalsedon',0,'Mikrokristalin silis; akik ve karnelyan gibi çeşitleri bulunur.','Yumuşak ifade','Zor bir isteği net ama sakin bir cümleyle kur.',G],
['Krizopraz',0,'Nikel bileşikleriyle yeşil renk kazanan kalsedon çeşidi.','Yenilenme','Eski bir alışkanlığın yerine denemek istediğin küçük davranışı seç.',G],
['Karnelyan',0,'Demir oksitlerle turuncu-kırmızı tonlar alan kalsedon.','Eylem','Düşündüğün bir işe beş dakikalık başlangıç ver.',E,'Antik Mısır takılarında karnelyan örnekleri Met koleksiyonunda görülür.'],
['Oniks',0,'Paralel bantlar gösterebilen kalsedon; ticari adlandırmalar değişebilir.','Sınır','Bugünün iki vazgeçilmez önceliğini birbirinden ayır.',G],
['Sardoniks',0,'Kahverengi-kırmızı ve açık renkli bantlı kalsedon.','Tutarlılık','Verdiğin ve henüz tutmadığın bir sözü gözden geçir.',M],
['Jasper',0,'Opak, çoğunlukla çeşitli mineral kapanımları içeren silisli malzeme.','Dayanıklılık','Büyük bir hedefin bugün ulaşılabilir kısmını işaretle.',M],
['Kan taşı',0,'Yeşil kalsedon üzerinde kırmızı lekelerle tanınan heliotrop.','Cesaret','Bir korkuyu adlandır, güvenli bir ilk adım belirle.',M],
['Çakmak taşı',0,'Yoğun mikrokristalin silisli kayaç; kırıldığında keskin kenar oluşturabilir.','Kıvılcım','Kâğıda bugünkü ilk fikrini çiz; taşı kırma veya vurma.',U],
['Opal',0,'Su içerebilen amorf silis; kıymetli opalde renk oyunu görülebilir.','Değişkenlik','Fikrinin ışığa göre değil, yeni kanıta göre değişebileceğini hatırla.',G],
['Ateş opali',0,'Sarı, turuncu veya kırmızı gövde rengiyle tanınan opal.','Yaratım','On dakika içinde tamamlanabilecek bir taslak çiz.',G],
['Hiyalit',0,'Saydam, camsı görünüşlü opal çeşidi.','İnce ayrıntı','Bir nesnenin çevresindeki ışığı güvenli bir ortamda gözlemle.',M],
['Ortoklaz',1,'Potasyum feldispat türü.','Yapı','Bir projedeki taşıyıcı düşünceyi bir cümleye indir.',M],
['Mikroklin',1,'Triklinik potasyum feldispat.','Geometri','Tekrarlanan bir düzeni kâğıda çiz ve bir değişkenini değiştir.',M],
['Amazonit',1,'Yeşil-mavi mikroklin çeşidi.','İfade','Sana önemli gelen bir ihtiyacı emir değil rica olarak söyle.',G],
['Albit',1,'Sodyumca zengin plajiyoklaz feldispat.','Başlangıç','Boş bir sayfanın ilk satırına sade bir amaç yaz.',M],
['Labradorit',1,'Plajiyoklaz feldispat; labradoresans denen renk oyunu gösterebilir.','Gizli açı','Bir işi başka yöntemle yapmanın yolunu tasarla.',G],
['Anortit',1,'Kalsiyumca zengin plajiyoklaz feldispat.','Temel','Bir fikrin dayandığı varsayımı yaz ve sınanabilir kıl.',M],
['Oligoklaz',1,'Plajiyoklaz serisinin sodyumca zengin ara bileşimli üyelerinden.','Ara ton','Kesin siyah-beyaz düşündüğün bir konunun orta seçeneğini bul.',M],
['Andezin',1,'Plajiyoklaz serisinin ara bileşimli üyesi.','Geçiş','İki gelecek senaryosuna geçiş için ortak bir hazırlık seç.',M],
['Sanidin',1,'Yüksek sıcaklıkta oluşan potasyum feldispat çeşidi.','Dönüşüm','Değişen koşullara uyum için revize etmen gereken bir planı seç.',M],
['Güneş taşı',1,'Işıltılı kapanımlar gösterebilen feldispat; çeşitli feldispat türleri olabilir.','Işıltı','Küçük bir başarının hangi emekle oluştuğunu kaydet.',G],
['Beril',3,'Berilyum-alüminyum silikat mineral ailesi.','Çok yüzlülük','Aynı niteliğin üç farklı davranış biçimini yaz.',G],
['Zümrüt',3,'Krom veya vanadyum etkisiyle yeşil renkteki beril.','Gelişim','Bir beceriye bu hafta ayırabileceğin vakti planla.',G],
['Akuamarin',3,'Mavi-yeşilimsi mavi beril.','Açıklık','Bir uzun metni üç açık maddeye indir.',G],
['Morganit',3,'Pembe veya şeftali tonlu beril.','Yakınlık','Bir kişiye içten ve beklentisiz teşekkür et.',G],
['Heliodor',3,'Sarı-altın tonlu beril için kullanılan gemolojik ad.','Güneş imgesi','Bir hedefin aydınlık tarafını ve gerektirdiği emeği ayrı yaz.',M],
['Goshenit',3,'Renksiz beril çeşidi.','Tarafsızlık','Bir görüşe katılmadan önce karşı gerekçeyi de yaz.',M],
['Turmalin',3,'Bileşimi geniş değişkenlik gösteren borlu silikat mineral grubu.','Çeşitlilik','Bir gruptaki farklı katkıları isimlendir ve takdir et.',G],
['Şörl',3,'Genellikle siyah, demirce zengin turmalin türü.','Sınır','Kişisel sınırını belirten tek bir olumlu cümle oluştur.',M],
['Elbait',3,'Lityum içeren, farklı renkler gösterebilen turmalin türü.','Renklerin dili','Renkleri kullanarak üç ayrı duyguyu resmet.',M],
['Dravit',3,'Magnezyumca zengin turmalin türü.','Süreklilik','Düzenli yaptığın bir işin faydasını hatırla.',M],
['Topaz',2,'Flor ve hidroksil içeren alüminyum silikat; renkler doğal veya işlem görmüş olabilir.','Seçicilik','Bir satın alma veya kararın gerçek gerekçesini yaz.',G],
['Kiyanit',2,'Alüminyum silikat; kristal yönlerine göre sertliği değişir.','Yön','Bir işin uygun sırasını üç adımda planla.',M],
['Andaluzit',2,'Alüminyum silikat; renkleri bakış yönüne göre değişebilir.','Çift bakış','Kararının hem kısa hem uzun vadeli sonucunu düşün.',G],
['Sillimanit',2,'Kiyanit ve andaluzitle aynı nominal kimyasal bileşimi paylaşan farklı yapılı mineral.','Koşullar','Aynı hedef için farklı koşullarda kullanılacak iki yöntem belirle.',M],
['Stavrolit',2,'Bazı örneklerinde haç biçimli ikizlenme görülen silikat.','Kesişim','İki yolun ortak değerini bul, kâğıda kesişen çizgilerle göster.',M],
['Olivin',2,'Magnezyum-demir silikat mineral grubu.','Başlangıcın maddesi','Bir işin ham girdilerini listele; eksik olanı belirle.',M],
['Peridot',2,'Olivin grubunun mücevher niteliğindeki yeşil çeşidi.','Canlanma','Bugün yeniden başlatabileceğin eski bir merakını seç.',G],
['Epidot',2,'Kalsiyum, alüminyum ve demir içerebilen silikat.','Birlikte büyüme','Bir ortak çalışmada kimin hangi katkıyı yaptığını kaydet.',M],
['Zoisit',2,'Kalsiyum-alüminyum silikat.','Oluşum','Görünüşte ham olan bir fikri küçük bir prototipe dönüştür.',M],
['Tanzanit',2,'Mavi-mor mücevher çeşidi zoisit.','Yön değiştirme','Bir soruya alışılmış yanıtın dışında bir seçenek yaz.',G],
['Prehnit',2,'Kalsiyum-alüminyum silikat; açık yeşil tonları yaygındır.','İç bahçe','Çevrende huzurlu bir köşe kurmak için tek küçük değişiklik yap.',M],
['Vesuvianit',2,'Kalsiyumca zengin karmaşık silikat.','Karmaşıklık','Bir projenin ana bileşenlerini bir şemaya dök.',M],
['Rodonit',2,'Pembe manganez silikat; koyu damarlar gösterebilir.','İz bırakmak','Bir anlaşmazlıktan öğrendiğin şeyi yaz; bir suçlama yazma.',M],
['Spodümen',2,'Lityum-alüminyum piroksen minerali.','Potansiyel','Henüz değerlendirmediğin bir kaynağı belirle.',M],
['Kunzit',2,'Pembe-mor spodümen çeşidi; bazı örneklerde renk ışıkla solabilir.','Hassasiyet','Bir duyarlılığını koruyacak çevresel düzenlemeyi seç.',G],
['Hiddenit',2,'Yeşil renkli spodümen çeşidi.','Keşif','Bugün fark etmediğin bir ayrıntıyı dikkatlice ara.',M],
['Jadeit',2,'Sodyum-alüminyum piroksen; jade adıyla kullanılan iki ana malzemeden biri.','İşçilik','Sabrını verdiğin bir işin küçük detayını geliştir.',G],
['Nefrit',2,'Aktinolit-tremolit grubundan lifli, dayanıklı jade malzemesi.','Devamlılık','Her gün kısa süreyle yapmayı seçtiğin bir iş belirle.',G],
['Diopsit',2,'Kalsiyum-magnezyum piroksen.','Birliktelik','İki beceriyi bir araya getiren küçük bir proje düşün.',M],
['Enstatit',2,'Magnezyum bakımından zengin piroksen.','Denge','Bir gün içinde iş ile dinlenmeye ayırdığın zamanı gözden geçir.',M],
['Serpantin',2,'Magnezyumlu silikat grubudur; bazı türleri tehlikeli asbest lifleri taşıyabilir.','Sınır ve dönüş','Yalnız bir fotoğrafa bakarak eğrisel bir çizgi çiz; ham lifli örneği kullanma.',M],
['Talk',2,'Çok yumuşak tabakalı magnezyum silikat.','Nazik temas','Sert bir eleştiriyi somut ve nazik geri bildirime çevir; taşı öğütme.',M],
['Muskovit',2,'Açık renkli yapraklanabilen mika.','Katman','Bir düşüncenin hangi deneyimlerden oluştuğunu sırala.',M],
['Biyotit',2,'Koyu renkli mika grubunda kullanılan isim.','Gölgeli katman','Bir sonuç için görünmeyen katkıları listele.',M],
['Lepidolit',2,'Lityum içeren mika malzemesi için kullanılan tarihsel ad.','İncelik','Bugün gereksiz yere hızlandığın bir anı kaydet.',M],
['Sodalit',2,'Sodyumlu aluminosilikat; mavi örnekleri yaygındır.','Sözcükler','Bir konuyu üç sade terimle tarif et.',M],
['Lazurit',2,'Sodalit grubunun mavi minerallerinden; lapis lazulinin önemli bileşeni.','Mavinin kaynağı','Bir nesnenin görünüşü ile bileşimini iki ayrı başlıkta düşün.',M],
['Skapolit',2,'Sodyum ve kalsiyum bileşimi değişebilen silikat mineral grubu.','Ara bileşim','İki yaklaşımı birleştirmenin uygulanabilir yolunu yaz.',M],
['Apofillit',2,'Su ve flor/hidroksil içerebilen silikat mineral grubu.','Şeffaflık','Niyetin ile davranışın arasında uyum olup olmadığını incele.',M],
['Natrolit',2,'Sodyum-alüminyum silikat, zeolit minerali.','İnce ağ','Sana destek veren kişilerin bağlantı haritasını çiz; iğneli örneğe dokunma.',M],
['Stilbit',2,'Zeolit grubunun çoğunlukla açık tonlu mineralleri.','Kavis','Bir planı tamamen bozmadan esnetebileceğin kısmı seç.',M],
['Heulandit',2,'Zeolit mineral grubu; levhamsı kristal biçimleri görülebilir.','Alan','Takviminde küçük bir boşluk aç ve ona gerçekten alan bırak.',M],
['Kavansit',2,'Mavi, vanadyum içeren hidratlı silikat.','Nadir ayrıntı','Bir koleksiyon fotoğrafındaki rengi betimle; ham örneği tozlandırma.',M],
['Sugilit',2,'Mor tonlarıyla bilinen karmaşık silikat minerali.','İç dünya','Bir rüya veya hayalin sende uyandırdığı imgeyi çiz.',M],
['Çaroit',2,'Mor, desenli görünebilen karmaşık silikat.','Akış','Bir düşüncenin nasıl değiştiğini baştan sona yaz.',M],
['Pektolit',2,'Sodyum-kalsiyum silikat.','İplik','Küçük ama birbirini tamamlayan işleri sıraya diz.',M],
['Larimar',2,'Mavi pektolit için kullanılan ticari ad.','Kıyı','Bir sınırın iki tarafında da neyin değerli olduğunu yaz.',M],
['Granat',4,'Farklı bileşimleri olan silikat mineral grubu.','Kor','Uzun vadeli hedefinin bugün canlı kalan bölümünü seç.',G],
['Almandin',4,'Demir-alüminyum granat.','Sebat','Yarım bıraktığın işin sonraki somut adımını belirle.',M],
['Pirop',4,'Magnezyum-alüminyum granat.','İrade','İstek ile plan arasındaki farkı deftere iki sütunda yaz.',M],
['Spessartin',4,'Manganez-alüminyum granat, turuncu tonlar gösterebilir.','Canlılık','Bir fikre renk katan tek yaratıcı değişikliği dene.',M],
['Grossular',4,'Kalsiyum-alüminyum granat.','Uyum','Bütçen ve zamanınla uyumlu bir karar seç.',M],
['Andradit',4,'Kalsiyum-demir granat.','Kontrast','Bir tasarımdaki koyu ve açık değerleri incele.',M],
['Uvarovit',4,'Kalsiyum-krom granat; karakteristik yeşil tonlar gösterebilir.','Nüans','Görünüşte aynı iki ayrıntı arasındaki küçük farkı not et.',M],
['Kalsit',5,'Kalsiyum karbonat; belirgin dilinim ve bazı örneklerde çift kırılma.','İki görüntü','Olayın iki ayrı yorumunu yazarak olguyu ortada tut.',M],
['Aragonit',5,'Kalsiyum karbonatın kalsitten farklı kristal yapılı biçimi.','Biçim','Aynı fikri bir şema ve kısa metinle iki biçimde ifade et.',M],
['Dolomit',5,'Kalsiyum-magnezyum karbonat minerali; kayaç adı olarak da kullanılır.','Ortak temel','Bir ekip çalışmasında herkesin uzlaşabileceği zemini belirle.',M],
['Magnezit',5,'Magnezyum karbonat; beyaz örnekleri boyanarak taklit malzeme yapılabilir.','Özgünlük','Bir obje alırken ticari ad ile mineral adını karşılaştır.',M],
['Siderit',5,'Demir karbonat minerali.','Gizli yük','Üstündeki yükün gerçekten sana mı ait olduğunu yaz.',M],
['Rodokrozit',5,'Manganez karbonat; pembe-kırmızı tonlar görülebilir.','Yumuşak kararlılık','Bir isteğini hem kendine hem başkasına saygılı biçimde ifade et.',M],
['Malakit',5,'Yeşil, bakır içeren karbonat-hidroksit; tozu zararlıdır.','Dönüşen çizgiler','Bantların fotoğrafını incele; üç adımda gelişen bir fikir çiz. Ham taşı işleme.',M],
['Azurit',5,'Mavi bakır karbonat-hidroksit; koleksiyon malzemesidir.','Derin dikkat','Bir sanat eserindeki mavi tonu tarif et; taşı öğütme veya suya koyma.',M],
['Smithsonit',5,'Çinko karbonat, farklı pastel renklerde olabilir.','İnce fark','Bir renk paletindeki iki benzer tonu karşılaştır.',M],
['Serüzit',5,'Kurşun karbonat; toksik kurşun içeriği nedeniyle yalnız kapalı koleksiyon örneği veya fotoğraf.','Mesafe','Bu kaydı, her güzel nesnenin güvenli kullanım nesnesi olmadığını hatırlamak için oku.',M],
['Korindon',6,'Alüminyum oksit; yakut ve safir mücevher çeşitleridir.','Kararlılık','Değişmez değerlerinle değiştirilebilir yöntemlerini ayır.',G],
['Yakut',6,'Krom etkisiyle kırmızı renkli korindon.','Açık irade','Bugün istediğin şeyi dolaylı değil, doğrudan ve saygılı ifade et.',G],
['Safir',6,'Yakut dışındaki gemolojik korindon çeşitleri; mavi en bilinen renktir.','Odak','Uzun süreli bir hedef için kesintisiz tek çalışma aralığı ayır.',G],
['Spinel',6,'Magnezyum-alüminyum oksit; farklı renkli gemolojik çeşitleri bulunur.','Kimlik','Bir şeyin görünüşüyle gerçek kimliğini karıştırmadığın bir örnek bul.',G],
['Manyetit',6,'Demir oksit; doğal manyetik özellikler gösterebilir.','Yönelim','Bir pusula çiz, dört yöne bu haftanın olası önceliklerini yaz.',M],
['Rutil',6,'Titanyum dioksit; kuvars içinde iğne kapanımları oluşturabilir.','Çizgi','Bir fikri tek net çizgide gösterecek taslak yap.',M],
['Anataz',6,'Titanyum dioksitin rutilden farklı kristal yapılı biçimi.','Başka biçim','Bir problemi tersine çevirip yeniden tanımla.',M],
['Kasiterit',6,'Kalay dioksit, önemli kalay cevheri.','İşleniş','Ham malzemenin ürüne dönüşmesindeki emeği düşün.',M],
['Krizoberil',6,'Berilyum-alüminyum oksit; berilden farklı mineral.','Ayırt etme','İki benzer terimin farkını araştır ve yaz.',G],
['Aleksandrit',6,'Işık türüne göre renk değişimi gösterebilen krizoberil çeşidi.','Koşullu bakış','Bir kararı hangi koşullar altında değiştireceğini önceden yaz.',G],
['Florit',7,'Kalsiyum florür; çeşitli renkler ve belirgin dilinim.','Düzen','Renkli kartlarla üç ayrı işi sınıflandır.',M],
['Halit',7,'Sodyum klorür minerali; kübik yapı ve suda çözünürlük.','Sınırların çözülmesi','Bir çizgiyi silip daha uygun yere yeniden çiz; koleksiyon örneğini tatma.',M],
['Jips',7,'Hidratlı kalsiyum sülfat; yumuşak mineral.','Şekil alma','Bir fikri sertleştirmeden önce taslakta düzelt.',M],
['Selenit',7,'Saydam veya yarı saydam jips çeşidi için kullanılan ad.','Ay ışığı imgesi','Beyaz kâğıtta bir ışık alanı çiz; taşı suya koyma.',M],
['Anhidrit',7,'Susuz kalsiyum sülfat.','Eksilen unsur','Bir planın ihtiyaç duyduğu ama henüz bulunmayan kaynağı belirle.',M],
['Barit',7,'Baryum sülfat, yoğun mineral.','Ağırlık','Zamanını en çok tüketen üç işi gerçek süreleriyle karşılaştır.',M],
['Selestit',7,'Stronsiyum sülfat; açık mavi örnekleri yaygındır.','Gökyüzü imgesi','Bir gökyüzü fotoğrafındaki geçiş tonlarını çiz.',M],
['Apatit',7,'Kalsiyum fosfat mineral grubu.','Yapı taşı','Bir öğrenme hedefini üç küçük parçaya ayır.',M],
['Turkuaz',7,'Hidratlı bakır-alüminyum fosfat.','Göğün rengi','Bir mavi karta umut ettiğin sonucu ve ona götüren davranışı yaz.',T,'Met’in Antik Mısır’da turkuaz incelemesi, takı ve kültürel anlam bağlamını açıklar.'],
['Varisit',7,'Hidratlı alüminyum fosfat, yeşil tonları olabilir.','Sükûnet','Günün en yoğun anına kısa bir ara yerleştir.',M],
['Pirit',6,'Demir disülfür, metalik sarı görünüm.','Görüntü ve gerçek','Bir iddiayı doğrulamadan önce dayandığın kanıtı yaz; cevheri ısıtma.',M],
['Markazit',6,'Pirit ile aynı bileşime fakat farklı kristal yapıya sahip demir disülfür.','Ayrım','Benzer sonuçları üreten iki farklı süreci karşılaştır.',M],
['Galena',6,'Kurşun sülfür; kurşun içerdiği için yalnız kapalı koleksiyon örneği veya fotoğraf.','Güvenli mesafe','Mineral fotoğrafındaki küpleri çiz, fiziksel örneği ritüelde kullanma.',M],
['Kalkopirit',6,'Bakır-demir sülfür, pirinç sarısı metalik cevher.','Gizli içerik','Bir nesnenin ardındaki üretim zincirini merak ederek araştır.',M],
['Bornit',6,'Bakır-demir sülfür; yüzey oksitlenmesi renkli tonlar oluşturabilir.','Yüzey değişimi','Bir şeyin zaman içinde değişen görünüşünü iki çizimde göster.',M],
['Obsidyen',8,'Volkanik cam; kırıkları keskin olabilir.','Gölge ve yansıma','Koyu bir kart üzerinde bir davranışını yargısız tarif et; keskin örneği kullanma.',U],
['Bazalt',8,'Volkanik, çoğunlukla ince taneli magmatik kayaç.','Katılaşma','Bir taslağı sonlandırmak için bitiş ölçütü belirle.',U],
['Granit',8,'Kuvars, feldispat ve başka minerallerden oluşabilen derinlik magmatik kayacı.','Bileşenler','Bir yapının güçlü kalması için gereken katkıları listele.',U],
['Mermer',8,'Karbonatlı kayaçların başkalaşmasıyla oluşan kayaç.','Zamanın izi','Mimari bir yüzeyde doğal damar ile uygulama detayını ayrı gözlemle.',U],
['Traverten',8,'Karbonat çökelmesiyle oluşan gözenekli kayaç.','Birikim','Uzun bir işte küçük adımların birikimini takvimde işaretle.',U],
['Pomza',8,'Gaz kabarcıkları nedeniyle gözenekli volkanik kayaç.','Boşluk','Kalabalık bir planda bilinçli olarak boş alan bırak.',U],
['Kehribar',8,'Fosilleşmiş ağaç reçinesinden oluşan organik gem malzemesi.','Bellek','Eski bir anıyı bugünkü bakışınla yeniden yaz; reçineyi ısıtma.',G],
['Jet',8,'Odunsu organik maddenin jeolojik dönüşümüyle oluşan siyah malzeme.','Hatıra','Kaybettiğin bir şeyden koruduğun değeri adlandır.',M],
['İnci',8,'Yumuşakçaların oluşturduğu organik kökenli, karbonatlı gem malzemesi.','Kat kat gelişim','Geçmişteki bir çabanın bugün bıraktığı olumlu izi not et.',G],
['Mercan',8,'Deniz canlılarının oluşturduğu iskelet kökenli gem malzemesi; tür ve ticaret kuralları önemlidir.','Yaşayan ağ','Mercan görseliyle ekosistem ilişkilerini düşün; doğal mercan toplama.',G],
['Lepidolitli pegmatit',8,'Lityumlu mika içerebilen iri kristalli magmatik kayaç.','Birleşik yapı','Bir fotoğrafı incele, görünür farklı bileşenleri ayırarak çiz.',U],
['Ametrin',0,'Mor ametist ve sarı sitrin renk bölgelerinin birlikte görüldüğü kuvars.','Karşıtların uyumu','Bir düşüncenin hem akılcı hem yaratıcı yanını yan yana çiz.',G],
['İyolit',2,'Kordiyeritin mücevher çeşidi; yönlere göre farklı renk gösterebilir.','Bakış yönü','Aynı olaya üç farklı rolün açısından bak.',G],
['Zirkon',2,'Zirkonyum silikat; kübik zirkonya ile aynı mineral değildir.','Gerçek ad','Bir taşın satıcı etiketini güvenilir mineral adıyla karşılaştır.',G],
['Elmas',6,'Kristal yapılı karbon; yüksek sertliğiyle bilinir.','Seçilen değer','Bir değerini zor koşulda nasıl sürdüreceğini yaz.',G],
['Moldavit',8,'Meteor çarpmasıyla ilişkili doğal silisli cam, bir tektit türü.','Beklenmedik dönüş','Beklenmedik bir değişikliğin ne öğrettiğini bir cümleye indir.',M],
['Krisokol',2,'Bakır içeren mavi-yeşil silikat malzemesi; yapısı ve bileşimi değişebilir.','Akışkan ifade','Bir zor konuşma için açık ve yumuşak bir başlangıç cümlesi yaz.',M],
['Serafinit',2,'İpeksi desenli klorit malzemesi için kullanılan ticari ad.','Kanat imgesi','Bir desenin fotoğrafından özgün bir botanik çizimi üret.',M],
['Dumortierit',2,'Bor içeren alüminyum silikat; mavi renkli örnekleri vardır.','Disiplin','Her gün beş dakika sürdürebileceğin bir öğrenme çalışması seç.',M],
['Tsavorit',4,'Yeşil renkli grossular granat çeşidi.','Filizlenen karar','Bir hedefe dair bugün geliştireceğin tek ayrıntıyı belirle.',G],
['Hessonit',4,'Turuncu-kahverengi grossular granat çeşidi.','Olgunluk','Geçmişte acele verdiğin bir kararda şimdi neyi farklı yapacağını yaz.',G],
['Pietersit',0,'Lifli, kırıntılı ve ışık oyunu gösteren silisli gem malzemesi.','Dağınık çizgiler','Kaotik bir düşünceyi kesişen çizgilerle haritaya dönüştür.',M],
];
const baseSafety='Sembolik ve estetik kullanım; tedavi, enerji aktarımı veya fiziksel etki iddiası yoktur. Taşı içecek içine koyma, ısıtma, öğütme veya tozunu soluma. Fotoğraf da yeterli.';
for(const [title,g,identity,theme,practice,src,historical] of ST){
 let i=stone.findIndex(x=>x[0]===title);
 const body=identity+'\nHarmonia yorumu: '+theme+'. '+practice+(historical?'\nTarihsel kayıt: '+historical:'');
 if(i<0){i=stone.length;stone.push([title,theme,body]);}else{stone[i][1]=theme;stone[i][2]=body;}
 HM_V19_META.stone.set(i,{category:groups[g],source:src[0],url:src[1],kind:'Mineral tanımı · özgün sembolik yorum',heritage:historical||'',safety:baseSafety});
}
const tokenize=q=>normText(q).split(/[^a-z0-9]+/).filter(Boolean);
const matches=(data,q)=>{const s=normText(data);return tokenize(q).every(t=>s.includes(t));};
const sourceLine=m=>m?.source?'<p class="note">'+esc(m.source)+(m.url?' · <a href="'+esc(m.url)+'" target="_blank" rel="noopener noreferrer">Kaynağı incele ↗</a>':'')+'</p>':'';
const metadata=m=>m?'<p class="note">'+esc(m.kind)+'</p>'+(m.heritage?'<p><strong>Kaynak ve bağlam:</strong> '+esc(m.heritage)+'</p>':'')+sourceLine(m)+(m.safety?'<p class="note">'+esc(m.safety)+'</p>':''):'';
const oldEntries19=entries,oldLibrary19=library;
let libraryFilter='';
entries=function(p,q=''){
 if(!['stone','rituals'].includes(p))return oldEntries19(p,q);
 const meta=HM_V19_META[p],own=libraryFilter?'':customCards(p,q);
 const rows=lists[p].map((x,i)=>({x,i,m:meta.get(i)})).filter(({x,m})=>(!libraryFilter||libraryFilter==='earlier'&&!m||m?.category===libraryFilter)&&matches([...x,m?.category,m?.source,m?.heritage].filter(Boolean).join(' '),q)).sort((a,b)=>Number(!!b.m)-Number(!!a.m));
 return '<p class="note" role="status">'+(rows.length+(!libraryFilter?custom.filter(x=>x.cat===p&&normText(x.title+' '+x.body+' '+x.detail).includes(normText(q))).length:0))+' kayıt</p>'+rows.map(({x,i,m})=>'<details class="card v8detail hm19-record" id="hm19-'+p+'-'+i+'"><summary><span class="eyebrow">'+esc(m?.category||(p==='rituals'?'İlk arşiv · ritüel':'İlk arşiv · taş'))+'</span><b>'+esc(x[0])+'</b><span aria-hidden="true">›</span></summary>'+(p==='stone'?'<p><i>'+esc(x[1])+'</i></p>':'')+'<p class="preline">'+esc(x.slice(p==='stone'?2:1).join(' · '))+'</p>'+metadata(m)+(m?'':'<p class="note">Özgün önceki arşiv kaydı; V19 kaynaklı seçkisinden ayrı.</p>')+favBtn(p+'-'+i,x[0])+'</details>').join('')+own+(!rows.length&&!own?'<p>Sonuç bulunamadı.</p>':'');
};
library=function(p){
 if(!['stone','rituals'].includes(p))return oldLibrary19(p);
 libraryFilter='';
 const meta=HM_V19_META[p],groups=p==='stone'?ST.map(x=>groupsForStone(x[0])):ritualGroups;
 function groupsForStone(title){return meta.get(stone.findIndex(x=>x[0]===title))?.category}
 const cats=[...new Set(groups.filter(Boolean))];
 return head(titles[p])+'<div class="v8intro"><span class="v8overline">'+(p==='stone'?'STONE MUNDI':'RITUALIA')+'</span><h2>'+lists[p].length+' kayıt</h2><p>'+(p==='stone'?'Taşın mineral kimliği, Harmonia yorumu ve güvenli sembolik uygulama.':'Gezegen, mevsim, simya ve botanik temalarında uygulanabilir çalışmalar.')+'</p></div><label for="search">Arama</label><input class="search" type="search" id="search" placeholder="'+(p==='stone'?'Taş, renk, mineral, tema…':'Ritüel, gezegen, malzeme…')+'" aria-label="Ara"><label for="hm19group">Kategori</label><select class="search" id="hm19group"><option value="">Tümü</option>'+cats.map(x=>'<option>'+esc(x)+'</option>').join('')+(lists[p].length>meta.size?'<option value="earlier">Önceki arşiv</option>':'')+'</select><div id="results">'+entries(p)+'</div>';
};
document.addEventListener('change',e=>{if(e.target.id==='hm19group'&&['stone','rituals'].includes(page)){libraryFilter=e.target.value;document.querySelector('#results').innerHTML=entries(page,document.querySelector('#search').value);}});
v8Recipes=function(){
 const categories=[...new Set(HM_RECIPES.map(x=>x.category))].sort((a,b)=>Number(b.startsWith('Okült'))-Number(a.startsWith('Okült')));
 return head('Botanik tarifler')+'<div class="v8intro"><span class="v8overline">ATELIER BOTANICA</span><h2>'+HM_RECIPES.length+' tarif ve atölye</h2><p>Okült botanikten ilham alan özgün tarifler, mevsimsel sofralar ve ateşsiz atölyeler. Tarihsel kaynak ve çağdaş tarif birbirinden ayrıdır.</p></div><label for="v8recipeq">Tarif, malzeme veya kaynak ara</label><input class="search" id="v8recipeq" type="search" placeholder="Gül, defne, Ay, simya…"><label for="v8recipecat">Kategori</label><select class="search" id="v8recipecat"><option value="">Tümü</option><option value="occult">Tüm okült tarifler</option>'+categories.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><div id="v8recipeList"></div>';
};
v8RecipeList=function(){
 const q=document.querySelector('#v8recipeq')?.value||'',c=document.querySelector('#v8recipecat')?.value||'';
 const rows=HM_RECIPES.map((x,i)=>({x,i})).filter(({x})=>(!c||c==='occult'&&x.occult||x.category===c)&&matches([x.title,x.ingredients,x.category,x.steps,x.source,x.heritage].filter(Boolean).join(' '),q)).sort((a,b)=>Number(normText(b.x.title)===normText(q))-Number(normText(a.x.title)===normText(q))||Number(!!b.x.occult)-Number(!!a.x.occult));
 const own=c?[]:custom.filter(x=>x.cat==='recipes'&&matches(x.title+' '+x.body,q));
 document.querySelector('#v8recipeList').innerHTML='<p class="note" role="status">'+(rows.length+own.length)+' sonuç</p>'+rows.map(({x,i})=>'<details class="card v8detail hm19-recipe" id="hm19-recipe-'+i+'"><summary><span class="eyebrow">'+esc(x.category)+'</span><b>'+esc(x.title)+'</b><span aria-hidden="true">›</span></summary><p><strong>Malzemeler:</strong> '+esc(x.ingredients)+'</p><p><strong>Hazırlık:</strong> '+esc(x.steps)+'</p>'+(x.occult?metadata(x):'<p class="note">'+esc(x.safety)+'</p>')+favBtn('recipe-v8-'+i,x.category+' · '+x.title)+'</details>').join('')+own.map(x=>'<article class="card"><h3>'+esc(x.title)+'</h3><p class="preline">'+esc(x.body)+'</p></article>').join('')+(!rows.length&&!own.length?'<p>Sonuç bulunamadı.</p>':'');
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!b.dataset.hm19open)return;
 const [p,idx]=b.dataset.hm19open.split(':'),i=Number(idx);if(!['stone','rituals'].includes(p)||!Number.isInteger(i)||!lists[p][i])return;
 render(p); const input=document.querySelector('#search');input.value=lists[p][i][0];document.querySelector('#results').innerHTML=entries(p,input.value);document.getElementById('hm19-'+p+'-'+i)?.setAttribute('open','');
});
})();
