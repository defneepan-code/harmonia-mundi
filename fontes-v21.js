/* Harmonia Mundi V21 — Kadim Metinler. Turkish editorial summaries, not translations. */
const HM_FONTES21=(()=>{
 const out=[];
 const add=(group,author,work,url,kind,items)=>items.forEach(([title,locator,historical,reflection])=>out.push({group,author,work,url:typeof url==='function'?url(locator):url,kind,title,locator,historical,reflection}));
 const text='Tarihsel metin · özgün Türkçe özet';
 const artifact='Müze kaydı · tarihsel bağlam';
 const study='Akademik kaynak · editoryal özet';
 add('Okült botanik','Nicholas Culpeper','The Complete Herbal','https://www.gutenberg.org/cache/epub/49513/pg49513-images.html',text,[
 ['Gülün üç farklı gezegensel yüzü','Roses','Culpeper kırmızı gülleri Jüpiter, Şam güllerini Venüs, beyaz gülleri Ay yönetiminde değerlendirir. Bu ayrım tarihsel gül adları üzerinden yapılır; modern kültivar veya tür listesi değildir.','Gülün tek bir gezegene ait olduğunu varsaymak yerine her rengin ve geleneğin kendi sembolik diline kulak ver.'],
 ['Biberiye · Güneş ve Koç','Rosemary','Biberiyeyi Güneş ve Koç ile ilişkilendirir. Bu, erken modern İngiliz astrolojik bitki geleneği içinde okunmalıdır.','Biberiyeyi gün ışığının ve bilinçli hatırlamanın simgesi olarak günlüğüne davet et.'],
 ['Lavanta · Merkür','Lavender','Lavanta maddesinde Merkür yönetimini belirtir. Bu atıf, farklı ezoterik kaynakların lavanta için verdiği karşılıklardan bağımsız bir tarihsel kayıttır.','Bir kelime seç: bugün zihninde hangi düşüncenin berraklaşmasına izin vermek istiyorsun?'],
 ['Aynısafa · Güneş ve Aslan','Marigolds','Marigolds maddesinde Güneş ve Aslan karşılığı bulunur. Bu tarihsel ad aynısafa bağlamındadır; Tagetes cinsindeki kadife çiçeğine doğrudan aktarılmamalıdır.','Altın renkli bir çiçeği gözlemle. Onun açılma biçimi sana görünür olma konusunda ne düşündürüyor?'],
 ['Melisa · Jüpiter ve Yengeç','Balm','Balm maddesinde Jüpiter ve Yengeç birlikteliği vardır. Burada söz konusu olan yazarın astrolojik yönetim düzenidir.','Jüpiter’in genişleme, Yengeç’in yuva imgesini yan yana koy: büyümek senin için hangi güvenli alanı gerektiriyor?'],
 ['Kekik ve yabani kekik · Venüs','Thyme; Wild Thyme','Culpeper kekik için Venüs karşılığını, yabani kekik maddesinde Venüs ve Koç ilişkisini verir. İki tarihsel bitki adı birbirinden ayrıdır.','Yabani ve bahçede yetişen iki biçimi karşılaştır; aynı sembolik yönetimin farklı ifadeleri olabileceğini düşün.'],
 ['Rezene · Merkür ve Başak','Fennel','Rezene maddesinde Merkür ve Başak birlikte anılır. Bu bilgi tarihsel gezegen-burç ilişkisidir, farmakolojik bir açıklama değildir.','Rezenenin şemsiye biçimli çiçeklenişini bir desen olarak incele; küçük parçaların düzeni nasıl bir bütün kuruyor?'],
 ['Calamint · Merkür','Calamint','Calamint maddesinde Merkür yönetimi kaydedilir. Tarihsel İngilizce bitki adı, bugünkü bütün nane türlerine genellenemez.','Bir bitkiyi yalnızca ortak adıyla tanımak yerine yaprağını, kokusunu ve tür bilgisini birlikte incele.'],
 ['Hodan ve bugloss · Jüpiter ve Aslan','Borage and Bugloss','Yazar bu iki tarihsel adın yer aldığı maddede Jüpiter ve Aslan karşılığını kullanır. Bugloss adı tek bir modern türü kesin olarak belirlemez.','Bu atıfları mavi çiçeğin otomatik olarak Ay ile eşleştirilmemesi gerektiğini hatırlatan bir örnek olarak oku.']
 ]);
 add('Antik botanik','Theophrastos','Enquiry into Plants (Historia Plantarum)','https://topostext.org/work/242',text,[
 ['Bitkinin parçaları nasıl okunur?','I.1.7–8','Theophrastos bitkilerin yapısal farklılıklarını parçaları, konumları ve nitelikleri üzerinden inceler; tek bir parça bütün bitkileri tanımlamaz.','Bir bitkiyi tanımlamadan önce üç ayrıntısını çiz: yaprak dizilişi, gövde ve çiçeğin konumu.'],
 ['Ağaç, çalı ve otsu bitki','I.3.1–2','Ağaç, çalı, yarı çalı ve ot ayrımı yapar; bu grupları mutlak olmaktan çok karşılaştırmayı kolaylaştıran bir çerçevede ele alır.','Bitkilerin biçimlerinden bir bahçe planı çıkar: yükseklik, yoğunluk ve boşluk arasındaki ilişkiyi izle.'],
 ['Sarmaşığın farklı biçimleri','III.18.7–8','Sarmaşıkların yaprakları ve görünümleri üzerinden çeşitli ayrımlar aktarılır. Bir bitkinin görünümünün değişebileceği de bu tartışmanın parçasıdır.','Sarmaşığın bir yüzeye nasıl tutunduğuna bak; bağlılık ile bağımlılık arasındaki farkı düşün.'],
 ['Reçine ve zamkın ayrımı','IX.1.2–3','Bitkisel salgılar, kökenleri ve nitelikleri bakımından karşılaştırılır; reçineler ve zamklar farklı özellikleriyle ele alınır.','Bir tütsü geleneğini incelerken önce maddenin reçine mi, zamk mı, odun mu olduğunu araştır.'],
 ['Buhur ve mürün coğrafyası','IX.4.2','Buhur, mür, cassia ve tarçın gibi aromatik ürünlerin geldiği bölgeler üzerine eski dünyanın coğrafi bilgilerini aktarır. Bazı yer bilgileri anlatıya dayalıdır.','Bir kokunun yalnızca simgesini değil, toprağını ve tarih boyunca geçtiği yolları da düşün.'],
 ['Zeytin, incir ve narın çoğaltılması','II.1.2','Bitkilerin tohum, kök, dal ve başka parçalar aracılığıyla çoğalma biçimlerini karşılaştırır; zeytin, incir ve nar gibi kültür bitkilerini örnekler.','Aynı yaşamın farklı başlangıçlar bulabilmesi, yeniden başlama üzerine düşünmek için güzel bir imgedir.'],
 ['Bahçe otları ve yetiştirme bilgisi','VII.2.1','Bahçe bitkilerinin farklı çoğalma ve gelişme biçimleri üzerine gözlemler sunar; sedef otu, mercanköşk ve fesleğen gibi tarihsel adlar yer alır.','Bahçeni bir semboller listesi değil, mevsimlerle değişen yaşayan bir çalışma alanı olarak gör.']
 ]);
 add('Antik botanik','Dioskorides geleneği','Viyana Dioskorides yazması','https://www.unesco.at/en/communication/documentary-heritage/memory-of-the-world-in-austria/vienna-dioscurides-manuscript',study,[
 ['Resimli bitki yazmalarının mirası','UNESCO · Viyana yazması','Dioskorides’in antik bitki ve madde bilgisi, günümüze ulaşan erken Bizans dönemine ait resimli bir yazmada korunmuştur. Görsel ve yazılı bilgi birlikte taşınır.','Botanik çizimi bir teşhis ve kayıt disiplini olarak ele al; yalnızca dekoratif bir nesne olarak değil.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Blue lotus inlay','https://www.metmuseum.org/art/collection/search/548302',artifact,[
 ['Mavi nilüfer · Güneş ve yeniden doğuş','Koleksiyon 548302','Mavi su zambağı biçimli kakma, Mısır sanatının çiçek sembolizmini örnekler. Müzenin okumasında su zambağı güneş döngüsü ve yenilenmeyle ilişkilidir; botanik olarak gerçek lotusla aynı değildir.','Sabah bir çiçeğin açılışını gözlemle; yeniden doğuşu bir olaydan çok tekrar eden bir süreç olarak düşün.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Chalice fragment','https://www.metmuseum.org/art/collection/search/553664',artifact,[
 ['Papirüs ve nilüferin birlikteliği','Koleksiyon 553664','Kadeh parçasında su zambağı ve papirüs motifleri bulunur. Bu bitkiler Mısır’ın iki coğrafi bölgesinin simgeleri olarak bir araya getirilebilmiştir.','İki farklı bitkinin tek bir kapta buluşmasını ayrılık ve birlik arasındaki sembolik ilişki olarak oku.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Marsh bowl','https://www.metmuseum.org/art/collection/search/547570',artifact,[
 ['Hathor ve bataklık bitkileri','Koleksiyon 547570','Bataklık bitkilerinin bezeme dünyası, Hathor ve sunu kültürüyle ilişkili görsel bağlamda ele alınır. Nesne, antik dinî imgelerin gündelik biçimlerde nasıl var olabildiğini gösterir.','Bitki sembolünü bağlamından koparma; onu taşıyan kabı, işçiliği ve kullanım kültürünü birlikte incele.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Papyrus in Ancient Egypt','https://www.metmuseum.org/essays/papyrus-in-ancient-egypt',study,[
 ['Papirüs · Aşağı Mısır’ın bitkisel simgesi','Müze araştırması · Papirüs','Papirüs, Nil çevresindeki fiziksel yaşamın yanı sıra Aşağı Mısır ile ilişkilendirilen simgesel bir bitkidir. Bitkinin görüntüsü sanat ve nesne üretiminde kullanılır.','Bir bitkinin anlamının yaşadığı coğrafyadan nasıl doğduğunu izle; doğa ve kültür birbirinden kopuk değildir.'],
 ['Papirüs sütunları · Botanik mimari','Müze araştırması · Tapınak sütunları','Papirüsün biçimi anıtsal mimaride sütunlara ve başlıklara dönüşür. Bitkinin gövde ve çiçek yapısı taş malzemede yeniden ifade edilir.','Bir papirüs sapı ile sütun başlığını yan yana incele; doğal formun mimarlığa nasıl tercüme edildiğini gözlemle.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Egyptian Amulets','https://www.metmuseum.org/essays/egyptian-amulets',study,[
 ['Tılsımın rengi, malzemesi ve biçimi','Müze araştırması · Egyptian Amulets','Mısır tılsım kültüründe malzeme, renk, yazı ve biçim birlikte önem taşır. Simgesel değer yalnızca doğal taşa yüklenmez; fayans gibi yapay malzemeler de kullanılmıştır.','Taşın sözde gücünden önce tılsımın bütün tasarımını ve kültürünü incele; simge, malzeme ve niyet aynı şey değildir.']
 ]);
 add('Antik Mısır','The Metropolitan Museum of Art','Chalice fragment','https://www.metmuseum.org/art/collection/search/548329',artifact,[
 ['Çiçek biçimli kadeh','Koleksiyon 548329','Su zambağının biçimi bir kadeh tasarımına aktarılır. Müze bağlamı çiçeğin yeniden doğuş simgesi olarak kullanımını açıklar.','Bir kabı yalnızca işleviyle değil, taşıdığı biçimsel hafızayla da okuyabiliriz.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','Poemandres · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes1',text,[
 ['Poemandres · Yedi yönetici','I · Poemandres','Yaratılış anlatısında kozmik düzenle bağlantılı yedi yönetici ve kader kavramı yer alır. Bu geç antik kozmoloji, modern astronomik bir model değildir.','Yedi gezegeni bir zorunluluk listesi yerine, kendini gözlemlemek için tarihsel olarak kurulmuş bir simge sistemi olarak incele.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','The Cup or Monad · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes4',text,[
 ['Monad · Birlik ve Logos','IV · The Cup or Monad','Bu söylev yaratıcı ilkeyi tek ve her yerde bulunan bir kaynak olarak düşünür. Kozmosun meydana gelişi el emeğiyle değil Logos ile anlatılır.','Birlik fikrini tekdüzelikle karıştırma; farklılıkların hangi düzen içinde bir arada durabildiğini düşün.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','Though Unmanifest God Is Most Manifest · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes5',text,[
 ['Görünmeyenin görünür oluşu','V · Tat’a söylev','Metin görünmeyen ilkenin görünür dünyayı ortaya çıkardığını savunur. İlkenin kendisi ile tezahürleri arasındaki ayrım hermetik düşüncenin merkezine yerleştirilir.','Bir çiçeğin görünür formunu, onu mümkün kılan ama doğrudan görmediğin ilişkilerden ayırmayı dene.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','On Thought and Sense · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes9',text,[
 ['Düşünce ve duyum','IX · Asclepius’a söylev','Hermes düşünce ve duyusal algı arasındaki ilişkiyi tartışır; anlama, inanç ve kozmosun yaratıcı niteliği de bu söylevde ele alınır.','Bir kokuyu duyduğunda önce duyumu, sonra ona eklediğin anıyı kaydet. İkisini birbirine karıştırmadan incele.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','The Key · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes10',text,[
 ['Anahtar · Bilgi ve gnosis','X · The Key','Söylev iletilebilir bilgi ile deneyimsel ve birleştirici bilme arasındaki ayrımı işler. Bu ayrım hermetik bilme anlayışının bir parçasıdır.','Bir simge hakkında okuduklarınla, o simge üzerine düşünürken yaşadığın deneyimi ayrı ayrı yaz.']
 ]);
 add('Hermetizm ve Rönesans','Corpus Hermeticum','The Secret Sermon on the Mountain · G. R. S. Mead çevirisi','https://hermetic.com/texts/hermetica/hermes13',text,[
 ['Hermetik yeniden doğuş','XIII.12–13','Tat ile Hermes arasındaki konuşmada yeniden doğuş, bedensel bakış açısından farklı bir kavrayışa geçiş olarak betimlenir. On kudret ve on iki biçime ilişkin simgesel bir düzen vardır.','Dönüşümü fiziksel bir mucize vaadi olarak değil, kendini görme biçiminin değişmesi olarak düşün.']
 ]);
 add('Hermetizm ve Rönesans','Marsilio Ficino','De vita libri tres (1489)','https://plato.stanford.edu/archives/spr2021/entries/ficino/',study,[
 ['Ficino · Rönesans kozmolojisi','Stanford Encyclopedia of Philosophy · De vita','Ficino’nun 1489’da yayımlanan üç kitaplık eseri, Platoncu ve astrolojik kavramlarla insan yaşamı ve kozmos arasındaki bağı tartışır. Felsefe, dönemin tıp anlayışı ve göksel uyum düşüncesi iç içedir.','Bir gezegen karşılığını kaydederken hangi yüzyıla, felsefeye ve yazara ait olduğunu belirt.']
 ]);
 add('Hermetizm ve Rönesans','Marsilio Ficino','Man and Cosmos in the Renaissance','https://www.cambridge.org/core/journals/diogenes/article/abs/man-and-cosmos-in-the-renaissance-the-heavens-within-us-in-a-letter-by-marsilio-ficino/BF72FDD2C29956827EDEA7A2194C0808',study,[
 ['Mikrokozmos · İnsanın içindeki gökler','1477–1478 tarihli mektup üzerine akademik inceleme','Ficino’nun bir mektubu, insanı mikrokozmos olarak okuma biçimini ve doğum haritası bağlamındaki göksel sembolizmi inceleyen araştırmanın konusudur.','Gökyüzü senin iç dünyana bir soru sorabilir; kararlarını ise gerçek yaşam bilgilerinle ver.']
 ]);
 add('Simya','Ripley Scroll geleneği','Alchemical scroll','https://wellcomecollection.org/works/c6zug9t9',artifact,[
 ['Ripley Rulosu · İmgelerle anlatılan simya','Wellcome Collection · Beş panelli rulo','Rulonun panolarında simyacı, düzenek, sütun, kartal ve yeşil ejderha gibi figürlerle görsel bir anlatı kurulur. Nesne, simyanın resimli yazma geleneğine örnektir.','İmgeleri hemen çözmeye çalışmadan önce sırayla bak. Her figürün yanındaki figürle kurduğu ilişkiyi not et.']
 ]);
 add('Simya','Ripley Scroll geleneği','The Ripley Scroll','https://searcharchives.bl.uk/catalog/032-002748909',artifact,[
 ['Bir eserin çok sayıda nüshası','British Library · Ripley Scroll','Kütüphane kataloğu, 15. ve 17. yüzyıllar arasına tarihlenen çok sayıda Ripley rulosu nüshasının varlığını belirtir. Her nüshanın tasarımı ve kopyalanma tarihi aynı değildir.','Bir simya resmine kaynak verirken yalnızca eserin adını değil, hangi nüshaya baktığını da kaydet.']
 ]);
 add('Simya','Anonim simya yazması','Splendor Solis (1582)','https://searcharchives.bl.uk/catalog/040-001616146',artifact,[
 ['Dört elementin araştırılması','Harley MS 3469 · f. 4r','Minyatürde altın renkli sıvı içeren cam kap taşıyan bir simyacı bulunur. Yazıt dört elementin niteliklerini araştırma fikrine işaret eder.','Toprak, su, hava ve ateşi tarihsel düşünce kategorileri olarak oku; onları modern kimyasal elementlerle eşitleme.'],
 ['Çifte çeşme · Dönüşüm imgesi','Harley MS 3469 · f. 7r','Bir şövalye, simyasal dönüşümü temsil eden iki çeşmenin üzerinde betimlenir. Çeşme ve kalkan yazısı görsel anlatının parçasıdır.','İkiye ayrılan ve yeniden birleşen akışın simgesini çiz; hayatında hangi zıt parçaları bir araya getirmek istediğini düşün.'],
 ['Güneş ve Ay · Kraliyet çifti','Harley MS 3469 · f. 10r','Güneş ve Ay altında kral ve kraliçe resmedilir. Figürlerin tuttuğu yazılar simyasal kavramlara işaret eder.','İki karşıt niteliği tek bir doğruya zorlamadan, aynı kompozisyonda dengelemeyi düşün.'],
 ['Altın ve gümüş madenleri','Harley MS 3469 · f. 13v','Altın ve gümüş madenleri ile madencilerin çalışması, minyatürün üst bölümünde yer alır; aşağıda Ester ile Ahasuerus sahnesi bulunur.','Metallerin sembolik tarihini, onları topraktan çıkaran emek ve maddi kültürle birlikte ele al.'],
 ['Felsefi ağaç · Üç kuşak','Harley MS 3469 · f. 15r','Felsefi ağaç imgesi Aeneas, babası Anchises ve oğlu Silvius ile birlikte gösterilir. Ağacın görsel dili soy ve kuşaklar arası ilişkiyi de barındırır.','Kendi düşünsel soy ağacını yaz: seni biçimlendiren üç eser veya öğretmen kim?']
 ]);
 add('Simya','Michael Maier','Atalanta fugiens (1618) · Furnace and Fugue','https://lib.brown.edu/budp-publications/furnace-and-fugue',study,[
 ['Atalanta fugiens · Simya, resim ve müzik','Brown University · Dijital akademik edisyon','Maier, Ovidius’un Atalanta anlatısını elli simyasal amblemle yeniden yorumlar. Her amblem metin, resim ve üç sesli müzik içerir. Dijital edisyon bu öğeleri birlikte inceleme olanağı verir.','Bir simya amblemini resim, kelime ve ses olmak üzere üç farklı katmanla oku; anlamın yalnızca yazıda bulunmadığını hatırla.']
 ]);
 add('Antik taş ve çiçek kültürü','Yaşlı Plinius','Naturalis Historia (Bostock & Riley, 1855)',l=>'https://plinys.org/book-21/chapter-'+l.match(/\d+$/)[0]+'/',text,[
 ['Çiçek çelenklerinin kompozisyonu','XXI · Bölüm 1','Plinius çiçek renklerinin çeşitliliğini ve çelenklerin halka, eğik ve spiral düzenler içinde örülmesini anlatır. Doğal renkleri resim sanatının dahi eksiksiz karşılayamayacağını düşünür.','Bir çelenk oluştururken bitkiyi yalnızca anlamına göre değil, renk, form ve ritmine göre de seç.'],
 ['Gül · Roma’nın çiçek kültürü','XXI · Bölüm 10','Gülün tomurcuktan çiçeğe gelişimini tarif eder, gülün çelenklerin yanı sıra kokulu yağlar ve parfüm kültüründe yer aldığını aktarır.','Gülün tarihini tek bir mistik anlama indirgeme; koku sanatı ve bahçe kültürüyle bağını da keşfet.']
 ]);
 add('Antik taş ve çiçek kültürü','Yaşlı Plinius','Naturalis Historia (Bostock & Riley, 1855)',l=>'https://plinys.org/book-37/chapter-'+l.match(/\d+$/)[0]+'/',text,[
 ['Kehribar · Efsanelere kuşku','XXXVII · Bölüm 11','Plinius kehribar hakkında dolaşan olağanüstü anlatıları eleştirel biçimde aktarır; değerli malzemelerle lüks tüketim arasındaki ilişkiyi tartışır.','Bir taşın etrafındaki hikâyeler çoğaldığında merakını koru, fakat anlatı ile kanıtı aynı kefeye koyma.'],
 ['Kehribarın renkleri ve işlenmesi','XXXVII · Bölüm 12','Kehribarın renk, saydamlık ve parlaklık farklarından; ayrıca renginin işlenerek değiştirilebildiğinden söz eder.','Bir koleksiyon taşı alırken doğal, işlenmiş ve renklendirilmiş malzeme ayrımını araştır.'],
 ['Smaragdus · Yeşil renk ve doğa','XXXVII · Bölüm 16','Plinius smaragdus’un yeşilini yaprak ve çimenle karşılaştırır; renk ve ışığın görünümüne duyduğu hayranlığı anlatır. Tarihsel ad bugünkü zümrüt tanımıyla her durumda aynı değildir.','Yeşilin farklı tonlarını doğal ışıkta incele; tek bir renge birden fazla metafor sığabilir.'],
 ['Opal · Bir taşta farklı renklerin oyunu','XXXVII · Bölüm 21','Opal, kırmızı, mor ve yeşil görünümlerin bir araya geldiği olağanüstü bir malzeme olarak betimlenir. Taşa yüklenen yüksek değer üzerine bir Roma anlatısı da aktarılır.','Opali sabit bir renkten çok değişen bakış açılarının simgesi olarak ele al.'],
 ['Sapphiros · Antik ad, modern mineral','XXXVII · Bölüm 39','Eski sapphiros adı altın rengi noktalı, koyu mavi ve saydam olmayan bir malzeme için kullanılır. Çeviri notu bunun günümüz safirinden ziyade lapis lazuli olabileceğini belirtir.','Tarihsel taş adını bugünkü ticari etiketle eşitlemeden önce fiziksel tanımı ve kaynak notunu kontrol et.'],
 ['Amethystos · Antik bir eleştirel ses','XXXVII · Bölüm 40','Plinius mor taşların renk ve işlenişini anlatır; büyücülere atfedilen sarhoşluğu önleme ve koruma vaatlerini açıkça eleştirir. Tarihsel ad farklı mor mineralleri kapsayabilir.','Bir sembolü sevmek, onun hakkında ileri sürülen her doğaüstü iddiayı kabul etmek zorunda olmak değildir.']
 ]);
 return Object.freeze(out.map((r,i)=>Object.freeze({...r,id:'fontes-v21-'+i, caution:'Tarihsel kültür ve sembolizm kaydıdır; tıbbi öneri, fiziksel etki iddiası veya uygulama tarifi değildir.'})));
})();
(()=>{
 'use strict';
 const count=HM_FONTES21.length;
 const collection=()=>'<button class="plain v8wide" data-go="fontes">Kadim Metinler · '+count+' kaynaklı okuma ›</button>';
 const oldHome=home,oldExplore=explore;
 home=function(){return oldHome().replace('<button class="plain v8wide hm20-all"',collection()+'<button class="plain v8wide hm20-all"')};
 explore=function(){return oldExplore().replace('<div class="hm20-sectionhead"><h2>Kişisel rehber',collection()+'<div class="hm20-sectionhead"><h2>Kişisel rehber')};
 const groups=[...new Set(HM_FONTES21.map(r=>r.group))];
 const authors=[...new Set(HM_FONTES21.map(r=>r.author))];
 let filter='',author='',q='',limit=20;
 function card(r,i){return '<details class="card v8detail" id="hm21-'+i+'"><summary><span class="eyebrow">'+esc(r.group)+'</span><b>'+esc(r.title)+'</b><span aria-hidden="true">›</span></summary><p class="note">'+esc(r.kind)+' · '+esc(r.author)+'</p><h3>Tarihsel kayıt</h3><p>'+esc(r.historical)+'</p><h3>Harmonia okuması</h3><p>'+esc(r.reflection)+'</p><p class="note">'+esc(r.caution)+'</p><p class="note">'+esc(r.work)+' · '+esc(r.locator)+'</p><div class="row"><a class="plain" href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">Kaynağı aç ↗</a>'+favBtn(r.id,r.title)+'</div></details>'}
 function selection(){return HM_FONTES21.map((r,i)=>({r,i})).filter(({r})=>(!filter||r.group===filter)&&(!author||r.author===author)&&(!q||normText(q).split(/\s+/).every(t=>normText([r.title,r.historical,r.reflection,r.group,r.author,r.work,r.locator].join(' ')).includes(t))))}
 function fill(){const el=document.getElementById('hm21results'),status=document.getElementById('hm21status');if(!el||!status)return;const rows=selection();status.textContent=rows.length+' okuma'+(rows.length>limit?' · ilk '+limit:'');el.innerHTML=rows.slice(0,limit).map(({r,i})=>card(r,i)).join('')||'<p class="note">Eşleşen kayıt bulunamadı.</p>';if(rows.length>limit)el.insertAdjacentHTML('beforeend','<button class="action" id="hm21more">20 kayıt daha göster</button>')}
 function opts(values,current,label){return '<option value="">'+label+'</option>'+values.map(v=>'<option value="'+esc(v)+'"'+(v===current?' selected':'')+'>'+esc(v)+'</option>').join('')}
 v9pages.fontes=()=>head('Kadim Metinler')+'<article class="card"><h3>Fontes · Kaynak kütüphanesi</h3><p>'+count+' kaynaklı okuma. Tarihsel anlatılar, müze belgeleri ve Harmonia’nın ayrı sembolik yorumları.</p><p class="note">Özgün Türkçe özetlerdir, tam metin çevirileri değildir. Kaynak bağlantısı varsa internet gerekir; kayıtlar çevrimdışı da okunabilir.</p><label for="hm21q">Metinlerde ara</label><input class="search" type="search" id="hm21q" value="'+esc(q)+'" placeholder="Gül, Merkür, simya, Mısır…"><label for="hm21group">Gelenek</label><select class="search" id="hm21group">'+opts(groups,filter,'Bütün gelenekler')+'</select><label for="hm21author">Yazar / arşiv</label><select class="search" id="hm21author">'+opts(authors,author,'Bütün yazarlar ve arşivler')+'</select></article><div id="hm21status" role="status" aria-live="polite"></div><div id="hm21results">'+selection().slice(0,limit).map(({r,i})=>card(r,i)).join('')+'</div>';
 const prev=render;
 render=function(p,scroll=true){prev(p,scroll);if(p==='fontes')fill()};
 document.addEventListener('input',e=>{if(e.target.id==='hm21q'){q=e.target.value;limit=20;fill()}});
 document.addEventListener('change',e=>{if(e.target.id==='hm21group'){filter=e.target.value;limit=20;fill()}if(e.target.id==='hm21author'){author=e.target.value;limit=20;fill()}});
 document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='hm21more'){limit+=20;fill();return}
 if(b.dataset.hm21open!==undefined){const i=Number(b.dataset.hm21open);if(!Number.isInteger(i)||!HM_FONTES21[i])return;filter='';author='';q='';limit=Math.max(20,i+1);render('fontes');const el=document.getElementById('hm21-'+i);if(el){el.open=true;if(el.scrollIntoView)el.scrollIntoView({block:'start'});}}
 });
})();
