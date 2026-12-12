const HM_SOURCES={
 sedir:{name:'Paul Sédir · Les plantes magiques (1902)',url:'https://www.biodiversitylibrary.org/item/198339',detail:'1902 Fransızca nüsha; ayrıca İngilizce baskının yayımlanmış bölüm örneği.'},
 sedirExcerpt:{name:'Paul Sédir · Occult Botany, bölüm 3 (yayınevi örneği)',url:'https://www.simonandschuster.net/books/Occult-Botany/Paul-Sedir/9781644112601'},
 agrippa:{name:'H. C. Agrippa · De occulta philosophia, I. kitap (1533)',url:'https://esotericarchives.com/agrippa/agripp1b.htm'},
 besant:{name:'Annie Besant · The Ancient Wisdom (1897)',url:'https://anandgholap.net/Ancient_Wisdom-AB.htm'},
 hodson:{name:'Geoffrey Hodson · Teozofi Wiki, yaşamı ve doğa ruhları',url:'https://www.theosophy.wiki/en/Geoffrey_Hodson'}
};
const HM_LORE={alchemy:[
['Güneş · altın','Agrippa altını parlaklığı nedeniyle Güneş ile eşler. Simyasal karşılıklar doğa nesnelerinin aynı sembolik ailede okunmasıdır.','agrippa','I, 23'],
['Ay · gümüş · kristal','Ay ailesine gümüş, kristal ve nemli maddeler dâhil edilir; burada yansıtma ve su ortak temalardır.','agrippa','I, 24'],
['Mars · demir · ısırgan','Demir, dikenli ve yakıcı bitkiler Mars başlığında buluşur. Isırgan bu tarihsel benzetmenin örneklerindendir.','agrippa','I, 27'],
['Venüs · zümrüt · menekşe','Agrippa menekşeyi ve zümrüdü Venüs ile ilişkilendirir; kokunun ve güzelliğin sembolik yakınlığı önemlidir.','agrippa','I, 28'],
['Jüpiter · kalay · meşe','Kalay ve meşe Jüpiter karşılıkları arasındadır. Büyüme ve genişleme bu sınıflandırmanın temalarıdır.','agrippa','I, 26'],
['Merkür · cıva · mercanköşk','Mercanköşk ve cıva Merkür başlığında yer alır. Bu yalnızca tarihsel sembolizmdir; cıva zehirlidir, kullanılmamalıdır.','agrippa','I, 29'],
['Satürn ve kök','Kökler, Agrippa’nın bitki anatomisine uyguladığı gezegensel şemada Satürn’e bağlanır.','agrippa','I, 30'],
['Venüs ve çiçek','Çiçek bitkide Venüs’ün güzellik ilkesiyle eşleştirilirken odunsu yapı Mars’a atfedilir.','agrippa','I, 30'],
['Ay ve yaprak','Yaprak Ay’a, tohum ve kabuk ise Merkür’e atfedilir. Böylece aynı bitki birden fazla karşılık taşır.','agrippa','I, 30'],
['Jüpiter ve meyve','Agrippa meyveyi Jüpiter başlığına yerleştirir; bitkinin bölümleri ayrı ayrı yorumlanır.','agrippa','I, 30'],
['Venüs · nar','Nar, Venüs’e bağlanan meyveler arasındadır. Bu ilişki klasik Kıbrıs mitolojisiyle de ilişkilendirilir.','agrippa','I, 28'],
['Mars · soğan','Soğanın göz yaşartması, Mars’a atfedilen yakıcı özelliklerin geleneksel örneklerindendir.','agrippa','I, 27'],
['Merkür · maydanoz','Maydanoz Merkür listesindedir; tarihsel sınıflamada karma nitelikler ve küçük yapraklar dikkat çeker.','agrippa','I, 29'],
['Jüpiter · zeytin','Zeytin ve zeytinyağı Jüpiter’in bitkisel karşılıklarında geçer.','agrippa','I, 26'],
['Venüs · kekik','Kekik Venüs listesinde yer alır; bu durum modern bitkisel sınıflandırma değil, kokuyla kurulan tarihsel bir karşılıktır.','agrippa','I, 28'],
['Birden çok gezegen','Bir doğal nesne yalnız bir yıldızın karşılığı sayılmaz. Agrippa’ya göre çoklu göksel etkiler birlikte düşünülür.','agrippa','I, 33'],
['Mars · ametist','Ametist, Agrippa’nın Mars taşları arasında da bulunur. Ezoterik kaynaklar arasındaki farklılıkları not etmek gerekir.','agrippa','I, 27'],
['Merkür · akik','Akik, Merkür başlığındaki taşlardan biridir; farklı renklerin bir aradalığı bu aileyle bağdaştırılır.','agrippa','I, 29']
],sedir:[
['Yeryüzündeki yıldız','Sédir bitkiyi göksel düzenin yeryüzündeki bir izdüşümü olarak tasavvur eder. Bu, kitabın okült okuma biçimidir.','sedirExcerpt','Bölüm 3'],
['Taç yaprakların dili','Sédir’in imza öğretisinde taç yaprak rengi göksel, yaprak biçimi yersel niteliklerin işareti sayılır.','sedirExcerpt','Bölüm 3'],
['Üç anahtar','Bitkinin görünüşünü yorumlamak için ikili, dörtlü ve yedili anahtarlar önerilir.','sedirExcerpt','Bölüm 3'],
['Dörtlü anahtar','Dört element, bitkiyi duyular ve geleneksel zodyak sınıfları üzerinden okumanın bir yoludur.','sedirExcerpt','Bölüm 3'],
['Toprak ve koku','Sédir’in dörtlü anahtarında toprak, bitkinin kokusu üzerinden okunur.','sedirExcerpt','Bölüm 3'],
['Su ve tat','Su anahtarı tat ile ilişkilendirilir; bu tarihsel sınıflama, bilinmeyen bitkileri tatma önerisi değildir.','sedirExcerpt','Bölüm 3'],
['Ateş ve biçim','Ateş anahtarı görme duyusu ve bitkinin biçimiyle eşleştirilir.','sedirExcerpt','Bölüm 3'],
['Yedili anahtar','Yedili sistem bitki niteliklerini geleneksel yedi gezegen üzerinden yorumlar.','sedirExcerpt','Bölüm 3'],
['Koç imzası','Sédir, Koç örneğinde ateş-toprak bileşimini kullanarak bitkisel görünüş ve duyusal nitelikleri birlikte yorumlar.','sedirExcerpt','Bölüm 3'],
['Okült fitogenez','Eserin ilk kuramsal alanlarından biri bitki âleminin ezoterik kökeni ve gelişimidir.','sedir','Eserin kapsamı'],
['Bitki fizyognomisi','Fizyognomi, dış görünüşü iç niteliklerle ilişkilendiren imza öğretisinin adıdır.','sedir','Eserin kapsamı'],
['Bitki sözlüğü','Eserin son kısmında bitkiler, astral karşılıkları ve dönemin geleneksel kullanımlarıyla sözlük düzeninde incelenir.','sedir','Eserin kapsamı']
],theosophy:[
['Doğa ruhları','Besant, mineral ve bitki biçimlerinin oluşumuna katılan görünmez doğa varlıkları tasavvur eder.','besant','Bölüm II'],
['Bitkisel yaşam akımları','Bitkilerin yaşam süreçlerine doğa ruhlarının rehberlik ettiği fikri, Besant’ın astral âlem öğretisindedir.','besant','Bölüm II'],
['Mineralden bitkiye','Teozofik anlatıda yaşam mineral biçimlerin katılığından bitkisel biçimlerin esnekliğine ilerler.','besant','Bölüm VII'],
['Grup ruhu','Besant bitki türlerini monadik grup ruhlarıyla açıklar; bu modern biyolojik türleşme kuramı değildir.','besant','Bölüm VII'],
['Ağaç ve mevsimler','Uzun ömürlü ağaçların mevsimsel döngüleri, Besant’ın öğretisinde hatırlamanın ilk işaretleri olarak yorumlanır.','besant','Bölüm VII'],
['Biçim ve simetri','Kristal büyüme eksenleri, teozofik biçim düzeni düşüncesinde başlangıç örneği olarak kullanılır.','besant','Bölüm VII'],
['Yaşamın sürekliliği','Besant, bitkinin topraktan madde almasını yaşam ve biçimin dönüşümü hakkında bir öğretiye bağlar.','besant','Fedakârlık yasası'],
['Deva geleneği','Geoffrey Hodson, bitkiler ve taşlarla ilişkili doğa ruhlarını insanlığa paralel bir evrim çizgisi olarak tasvir eder.','hodson','Yazarın öğretisi'],
['Duyum ve bitki','Besant bitki âlemine yaygın bir duyum atfeder; bu, bitkilerde insan benzeri bilinç bulunduğunu kanıtlamaz.','besant','Bölüm VII'],
['Elemental krallıklar','Teozofik kozmolojide mineral ve bitki âlemlerinden önce üç elemental krallık düşünülür.','besant','Bölüm VII']
]};

HM_LORE.sedir.push(['Hava ve dokunuş','Sédir, bitkinin bedenini hava ve dokunma duyusuyla ilişkilendirir.','sedirExcerpt','Bölüm 3'],['Beşinci öz','İşitme, beşinci özün sembolik anahtarıdır.','sedirExcerpt','Bölüm 3'],['Saf elementlerin sınırı','İmza sisteminde tek elementli tipler kuramsaldır; gerçek bitkiler için karma tipler kullanılır.','sedirExcerpt','Bölüm 3'],['Boğa imzası','Boğa, bu özel şemada ateşin toprağı olarak ele alınır; genel astrolojideki element sınıflamasıyla birebir aynı değildir.','sedirExcerpt','Bölüm 3'],['Koç ve mür','Koç imzasının parfüm karşılığı olarak mür geçer; bu yalnızca tarihsel bir atıftır.','sedirExcerpt','Bölüm 3']);
HM_LORE.theosophy.push(['Cins ve tür ayrımı','Besant, bitkisel çeşitlenmeyi grup ruhlarının ayrışmasıyla açıklar; bu ezoterik bir anlatıdır.','besant','s. 188–189'],['Yetiştirme ve çeşitlilik','Besant, insan eliyle yetiştirmenin farklı koşullar oluşturarak bu varsayımsal ayrışmayı hızlandırdığını düşünür.','besant','s. 189'],['Yağmur ve kuraklık','Teozofik metinde karşıt çevre koşulları, farkı algılamaya ilişkin bir sembolik örnek oluşturur.','besant','s. 190'],['Mineral biçimlerin dönüşümü','Besant toprağın bitki gelişimindeki rolünü kendi fedakârlık öğretisiyle ilişkilendirir.','besant','s. 280–281']);
