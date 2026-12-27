// örnek cümlelerin Türkçesi; satır sırası words.js ile aynıdır: çeviri 1 | çeviri 2
const RAWTR = {
u1:`Her gün iş arkadaşlarımla öğle yemeği yerim.|Bir iş arkadaşım raporu bitirmeme yardım etti.
Sırlarımı yalnızca yakın arkadaşlarıma anlatırım.|Okuldan beri yakın arkadaşım.
Sayı attığımda takım arkadaşlarım tezahürat yaptı.|İyi bir takım arkadaşı her zaman pas verir.
Teyzeme hayranım çünkü asla pes etmez.|Birçok çocuk ünlü sporculara hayranlık duyar.
Babama çekmişim, ikimiz de çok sakiniz.|Kime benziyorsun, annene mi babana mı?
Oda arkadaşınla iyi geçiniyor musun?|Sınıfımdaki herkesle iyi geçinirim.
Sesli mesaj atarak iletişimi koparmıyoruz.|Sen taşındıktan sonra da görüşmeye devam edelim.
Çok güvenilirdir, bir şeye söz verirse yapar.|Uzun yolculuklar için güvenilir bir arabaya ihtiyacım var.
Çalışanlar güler yüzlü ve yardımseverdi.|Harita için teşekkürler, gerçekten çok işe yaradı.
Ev arkadaşım rahat biridir, hiçbir şey onu kızdırmaz.|Küçük sorunları dert etmeyecek kadar rahattır.
Sabırlı ol, otobüs birazdan gelir.|Bir öğretmen yavaş öğrenenlere karşı sabırlı olmalıdır.
Biri konuşurken telefonuna bakmak kabalıktır.|Garson o kadar kabaydı ki çıkıp gittik.
Herkesin hesabını ödemen cömertçeydi.|Amcam cömerttir, her zaman hediye getirir.
Buyurgan ablam bana hep ne giyeceğimi söyler.|Bu kadar emretme, bırak başkaları da karar versin.
Masası her zaman düzenlidir, üstünde dizüstü bilgisayardan başka bir şey olmaz.|Düzenli biri değilim, odam darmadağın.
Şirket tavsiye almak için bir danışmana para ödedi.|Finansal danışman olarak çalışıyor.
Tesisatçı çağır, mutfağın her yeri su!|Tesisatçı duşumuzu on dakikada tamir etti.
Kafe düşük ücret veriyor ama bahşişler iyi.|Ücretim her cuma ödenir.
Bu iş için öğretmenlik belgesi gerekir.|Okulu hiçbir diploma almadan bıraktı.
Kariyerine yeni mühendis olarak başladı.|Kırk yaşında meslek değiştirdi.
Hemşirelik zor ama saygın bir meslektir.|Hukuk mesleğindekiler uzun saatler çalışır.
Birçok öğrencinin hafta sonları yarı zamanlı işi var.|Yarı zamanlı çalışıyorum, haftada sadece üç gün.
Fabrika kapandığından beri işsiz.|Birçok oyuncu aylarca işsiz kalır.
Takımımızda elektronikten ben sorumluyum.|Parçaları sipariş etmekten kim sorumlu?
Annemle babam mobilya satan bir iş yeri işletiyor.|Tek başına iş yeri işletmek kolay değil.
Festivalin bilet işine yardım edecek gönüllülere ihtiyacı var.|Bir hayvan barınağında gönüllü çalışıyor.`,
u2:`Adını unutunca utandım.|Utanmış görünüyordu, yüzü kızardı.
O kadar iyi bir başlangıçtan sonra sonu hayal kırıklığıydı.|İlk sınavda hayal kırıklığı yaratan sonuçlar aldık.
Köpek gök gürültüsünden korkmuştu.|Uçmaktan korkuyorum.
Motorun bu kadar küçük olmasına hayret ettik.|Beni hatırlamana hayret ettim!
O sinir bozucu ses üst kattan geliyor.|İnsanların sinemada konuşması sinir bozucu.
Sınav haftasından sonra tamamen bitkindim.|On saatlik uçuştan sonra bitkin görünüyordu.
Örümceklerden ödü kopar.|Işıklar sönünce dehşete kapıldım.
Üniversiteyi kazandığımda ailem gurur duydu.|Takımımızla gerçekten gurur duyuyorum.
Kimse onu aramadığı için üzgündü.|Üzülme, sadece bir oyun.
Sunumdan önce hep gerilirim.|Gergin görünüyorsun. İlk görüşmen mi?
Kardeşinin başarısını kıskanıyor.|Çok kıskandım, ben de tatil istiyorum!
Sakin kal ve binadan yavaşça çık.|Sesi sakin ama ciddiydi.
Ana karakter genç bir dedektif.|O filmdeki karakterlerin hiçbirini sevmedim.
Konusu o kadar karmaşıktı ki takip edemedim.|Görüntüleri güzel ama olay örgüsü zayıf.
Oyuncu hayatının en iyi performansını sergiledi.|Akşam gösterisi sekizde başlıyor.
Her masal "bir varmış bir yokmuş" diye başlar.|Büyükannem uyku vaktinde bize masal anlatırdı.
İyi bir hikâye anlatıcısı ne zaman susacağını bilir.|Dedem harika bir hikâye anlatıcısıydı.
Harita yanlış olduğu için kaybolduk.|Eski şehirde kaybolmak kolaydır.
Kusura bakma, trafiğe takıldım.|Havaalanında iki saat takılıp kaldık.
Dil öğrenirken herkes hata yapar.|Adreste hata yaptım.
Hafta sonu için plan yaptın mı?|İstasyonda buluşmak için plan yaptık.
Çocuklar mutfağı dağıttı.|Yemek yaparken ortalığı dağıtmamaya çalış.
Acil bir telefon görüşmesi yapmam gerekiyor.|Acil değil, yarın cevap verebilirsin.`,
u3:`Bilgi yarışmaları genel kültürünü sınar.|Haber okumak genel kültürünü geliştirir.
Bu köprünün kaç yaşında olduğunu tahmin edebilir misin?|Cevabı bilmiyordum, o yüzden tahmin ettim.
Gördüğün her yeni kelimeyi not al.|Telefon numaramı not aldı.
Her gün on kelime ezberlerim.|Oyuncular uzun metinler ezberlemek zorundadır.
Sorunu çözmemiz bir hafta sürdü.|Bu bulmacayı çözebilir misin?
Trafiğin kolay bir çözümü yok.|İşe yarayan ucuz bir çözüm bulduk.
Tekrarımı son geceye bıraktım.|Bugün için iki saat tekrar yeter.
Matematiği iyi kavramış olman gerekir.|Konuyu kavrayışı mükemmel.
İyi hazırlık sınavları kolaylaştırır.|Düğün hazırlıkları aylar sürdü.
Gelemeyecekseniz lütfen bize bildirin.|Okul, değişiklik hakkında velileri bilgilendirdi.
Sınav puanım beklediğimden yüksekti.|Maçın son skoru neydi?
Karar ver artık, dükkân kapanıyor!|Mavi olan hakkında karar veremiyorum.
Bunu seçmeden önce üç daireyi değerlendirdik.|Yurt dışında okumayı düşündün mü?
Listeden doğru cevabı seç.|Takım için beş öğrenci seçtiler.
Bu gürültüde işime odaklanamıyorum.|Önce en önemli kısma odaklanalım.
Bu cümle mantıklı değil.|Biletleri erken almak mantıklı.
Burada yaşamanın bir avantajı deniz.|Uzun boylu olmak basketbolda avantajdır.
İki seçeneğimiz var: beklemek ya da yürümek.|En ucuz seçenek her zaman en iyisi değildir.
Kampüsün harika spor tesisleri var.|Otelin imkânları arasında havuz ve spor salonu var.
Birinci sınıf öğrencileri öğrenci yurdunda kalır.|Yurdum kütüphanenin yanında.
Doktorun muayenehanesi dokuzda açılır.|Dizinden ameliyat oldu.
Bisiklet şeridine park etme.|Otobüs şeridi boş ama kullanamayız.
Bir sonraki benzin istasyonunda duralım.|Benzin istasyonunda küçük bir dükkân var.
Eczaneden aspirin aldım.|Pazar günü açık bir eczane var mı?
Kurs hakkında bilgi almak için arıyorum.|Daire hakkında elli soru aldık.`,
u4:`Başarısızlıktan korkma, ondan ders çıkarabilirsin.|İlk roket fırlatılışı başarısızlıkla sonuçlandı.
Pes etme, neredeyse bitti!|Geçen yıl sigarayı bıraktı.
Öğle yemeğinden sonra çalışmaya devam ettik.|Devam et, dinliyorum.
O kadar hırslı ki kâğıt oyununda bile kaybetmekten nefret eder.|Mühendislik çok rekabetçi bir alandır.
Onunla satranç oynama, kaybetmeyi hazmedemez.|Kaybetmeyi hazmedemeyen biri her maçtan sonra sinirlenir.
Üç enstrüman çalan yetenekli bir müzisyen.|Okulumuzda birçok yetenekli genç oyuncu var.
Laboratuvarımızın katı güvenlik kuralları var.|Ailem yatma saati konusunda katıydı.
Konuşma sınavında başarılı oldum.|Bu yıl başarılı olursan bölümünü seçebilirsin.
Sipariş vermeden önce hesap oluşturmalısın.|Okul e-postamla hesap oluşturdum.
Komik videosu bir gecede viral oldu.|Bazı paylaşımların neden viral olduğunu kimse bilmiyor.
Yeni sitemiz pazartesi yayına giriyor.|Uygulama dün gece yayına girdi.
Şirket mayısta yeni bir telefon çıkaracak.|Altı aylık çalışmadan sonra siteyi açtılar.
Şifreni kimseyle paylaşma.|Fotoğrafları ailesiyle paylaştı.
Penisilinin keşfi milyonlarca hayat kurtardı.|Bilim insanları önemli bir keşif duyurdu.
Elektrikli arabaların gelişimi çok hızlı.|Bu uygulama hâlâ geliştirme aşamasında.
İyi liderlik takımı bir arada tutar.|Kulüp onun liderliğinde gelişti.
Tekerlek en eski icatlarımızdan biridir.|Onun icadı havadan temiz su üretiyor.
On dokuz yaşında dünya şampiyonu oldu.|Şampiyonlar kupayı kaldırdı.
Takımımız bir tasarım yarışmasına katılacak.|Yarışa 300'den fazla kişi katıldı.
Oyuncular sahaya koştu.|Saha oynanamayacak kadar ıslaktı.
Hakem oyunu durdurdu.|Taraftarlar hakeme kızgındı.
Kaleci iki penaltı kurtardı.|Kalecimiz takımın en uzun oyuncusu.
İki takım 2-2 berabere kaldı.|Bu maçta berabere kalırsak yine de finale çıkarız.
Oyuncular sırayla zar atar.|Uzun yolculukta arabayı sırayla kullandık.
Hangi takımı tutuyorsun?|Okul değiştirdiğimde ailem beni destekledi.`,
u5:`Haberin tamamını değil, sadece başlığını okudum.|Bugünkü manşetlerin hepsi seçimle ilgili.
Bir gazeteci belediye başkanıyla röportaj yaptı.|Yerel bir gazetede gazeteci olarak çalışıyor.
Mektubumu dergide yayımladılar.|İlk kitabı 2020'de yayımlandı.
Arabalar hakkında video içeriği üretiyor.|Sitenin her hafta yeni içeriğe ihtiyacı var.
Fotoğraf sahteydi, bilgisayarla yapılmıştı.|Sosyal medyadaki sahte haberlere dikkat et.
Aynı gün doğduğumuzu öğrendim.|İşten nasıl haberin oldu?
Her sabah yeni bir fotoğraf paylaşır.|Forumda bir soru paylaştım.
Aktivistler hükümetten ormanı korumasını istedi.|On beş yaşından beri iklim aktivisti.
Sahilleri temizlemek için bir kampanya başlattılar.|Plastiğe karşı kampanya başarılı oldu.
Eski kıyafetlerimi bir hayır kurumuna verdim.|Hayır kurumu evsiz ailelere yardım ediyor.
Hava kirliliği büyük şehirlerde ciddi bir sorun.|Elektrikli otobüsler gürültü kirliliğini azaltır.
Türkiye'nin kıyılarında ılıman bir iklim var.|İklim değişikliğini öğreniyoruz.
Geri dönüşüm çevre için iyidir.|Gelecek için çevreyi korumalıyız.
Lütfen çöpünüzü yanınızda götürün.|Parkın her yerinde çöp vardı.
Fabrika atıklarını nehre döküyor.|Onu almak para israfıydı.
Deprem bir doğal afettir.|Ülke bir doğal afete hazır değil.
Kâğıt, cam ve metali geri dönüştürüyoruz.|Bu şişeleri geri dönüştürebilirsin.
Her ay bir hastaneye para bağışlıyor.|Kitaplarımı okul kütüphanesine bağışladım.
Yeni yılı nasıl kutlarsınız?|Doğum gününü bir teknede kutladık.
İki yıl sonra üniversiteden mezun olacağım.|En yüksek notlarla mezun oldu.
Roma gezisinde nişanlandılar.|Kuzenim geçen hafta sonu nişanlandı.
Müdürlüğe terfi etti.|Terfi alırsam daha çok kazanırım.
Ben çocukken üç kez taşındık.|Kışın taşınmak streslidir.
Para yüzünden tartıştılar.|Seninle tartışmak istemiyorum.
Sınavı geçmek için altmış puan gerekiyor.|Sınavı geçince çok mutlu oldum.`,
u6:`Bu kütüphaneyi ünlü bir mimar tasarladı.|Kız kardeşim mimar olmak istiyor.
Besteci elliden fazla filme müzik yazdı.|Mozart büyük bir besteciydi.
Seyirciler beş dakika alkışladı.|Seyircilere komik bir hikâye anlattı.
Konser mekânı iki bin kişi alıyor.|Düğün için daha büyük bir mekâna ihtiyacımız var.
Sesinin eski bir kaydını dinledim.|Kayıt kalitesi kötü.
Müzede bir fotoğraf sergisi var.|Sergi pazar günleri ücretsiz.
Ressam bütün gününü atölyesinde geçirir.|Grup stüdyoda albüm yapıyor.
Tablonun konusu yaşlı bir çiftçi.|Okulda en sevdiğim ders fizikti.
Bu binanın sade tarzını seviyorum.|Yazı tarzını tanımak kolaydır.
Öğleden sonrayı bir sanat galerisinde geçirdik.|Galeri genç sanatçıların eserlerini sergiliyor.
Sessiz bir sahilde olduğunu hayal et.|Müziksiz bir hayat düşünemiyorum.
Çocukların harika bir hayal gücü vardır.|Hayal gücünü kullan ve bir son yaz.
Bu iş çok çalışmanın yanında yaratıcılık da ister.|Fazla kural yaratıcılığı öldürebilir.
Afiş için yaratıcı bir fikre ihtiyacımız var.|Yaratıcıdır, kendi kıyafetlerini diker.
İki ayağını da kullanan usta bir oyuncu.|Bu saati tamir etmek usta bir işçi ister.
Sanata yatkın değilim, kedi bile çizemem.|Filmin sanatsal değeri büyük.
Yemek iyiydi ama hizmet olağanüstüydü.|Olağanüstü çalışması için ödül aldı.
Su yaşam için şarttır.|Burada kask takmak zorunludur.
Arılar hakkında büyüleyici bir makale okudum.|Uçuşun tarihi çok ilginçtir.
On iki odalı kocaman bir evde yaşıyorlar.|Stadyumun dışında dev bir kalabalık vardı.
Kamera o kadar minik ki parmağına sığıyor.|Tek pencereli minicik bir dairede yaşıyorlar.
Çorbanın tadı berbattı.|Bütün hafta hava berbattı.
Cumartesileri buraya park etmek imkânsız.|Vaktin varsa hiçbir şey imkânsız değildir.`,
u7:`Antalya popüler bir tatil yeridir.|Varış yerimize gece yarısı ulaştık.
Müzenin önünde uzun bir kuyruk vardı.|Lütfen sırada bekleyin.
Roma'da iki gün gezip gördük.|Bugün gezmeye çıkamayacak kadar yorgunum.
Anneme küçük bir hediyelik eşya aldım.|O dükkân hediyelik eşya ve kartpostal satıyor.
Ayakkabıları çıkarmak yerel bir âdettir.|Her ülkenin kendi düğün gelenekleri vardır.
Bir saat trafikte kaldık.|Kaza büyük bir trafik sıkışıklığına yol açtı.
Fiyata uçuş ve konaklama dahil.|Burada ucuz konaklama bulmak zor.
Bagajınızı resepsiyona bırakabilirsiniz.|Bagajım uçağımla birlikte gelmedi.
Dağlarda bir kayak merkezinde kaldılar.|Tatil köyünün kendi özel plajı var.
Şehir gece hayatıyla ünlüdür.|Köyümüzde pek gece hayatı yok.
Döviz kuru bankada daha iyi.|Yolculuktan önce döviz kuruna bak.
Kale, başlıca turistik yerdir.|Burayı yılda bir milyon kişi ziyaret ediyor.
Araba kiralayıp kıyı boyunca gittik.|İstasyonun yakınında bisiklet kiralayabilirsin.
Hadi eski şehri yürüyerek keşfedelim.|Adayı tekneyle keşfettiler.
Kapıdaki tabelayı fark ettin mi?|Yeni ayakkabı giydiğini fark ettim.
Bu kadar geç olduğunun farkında değildim.|Anahtarlarını evde unuttuğunu fark etti.
Evimizin arkasından küçük bir dere akar.|Dereden soğuk su içtik.
Köy yeşil bir vadide yer alıyor.|Tepeden bütün vadiyi görebilirsin.
Camlar açık, kıyı boyunca gittik.|Fırtına kuzey kıyısını vurdu.
Şelaleyi görmeden önce sesini duyduk.|Şelaleye çok yakın yüzme.
Yağmur ormanında binlerce hayvan yaşar.|İnsanlar yağmur ormanını kesiyor.
Sessiz kırsalı şehre tercih ederim.|Kırlarda yürüyüşe çıktık.
Alpler Avrupa'nın en uzun sıradağlarından biridir.|İki ülkeyi bir sıradağ ayırır.
Efes antik bir şehirdir.|Evin altında çok eski paralar buldular.
Sokak otobüsler için çok dar.|Dar bir ahşap köprüden geçtik.
Göl sabahın erken saatlerinde huzurludur.|Telefonumsuz, huzurlu bir hafta sonu istiyorum.`,
u8:`Almadan önce toplam maliyeti hesapla.|Her parçanın ağırlığını hesapladık.
Salı gününe bir toplantı ayarladım.|Kapıyı tamir edecek birini ayarlayabilir misin?
Eski pili değiştirmek zorunda kaldık.|E-posta mektubun yerini aldı.
Neredeyse her makineyi tamir edebilir.|Tamir etmek yenisini almaktan ucuz.
Uygulamayı yükle ve giriş yap.|Yeni bir ısıtma sistemi kurdular.
Raf takmama yardım eder misin?|Hava kararmadan çadırı kurduk.
Bu makinenin nasıl açıldığını çözemiyorum.|Ne kadar boya alacağımızı hesaplamalıyız.
Garajı küçük bir atölyeye dönüştürdüler.|Yağmur kara dönüştü.
Bu hafta sonu kediye kim bakacak?|Aletlerine iyi bak, yıllarca dayanırlar.
Videoyu dün gece yükledim.|Lütfen ödevinizi cumadan önce yükleyin.
Bütün kısa videoları birleştirdi.|Bana komik bir video gönderdi.
Paylaşımına yüzlerce kişi yorum yaptı.|Bu konuda yorum yapmamayı tercih ederim.
Videoyu kurgulamam beş saat sürdü.|Göndermeden önce yazını düzenle.
Bitirince bilgisayarı kapat.|Dizüstü, işimin ortasında kapandı.
Çevrim içi sınav sırasında ekranım dondu.|Uygulama her açtığımda donuyor.
Önce telefonunu yeniden başlatmayı dene.|Dizüstünü yeniden başlattım, çalıştı.
Son değişikliği geri almak için buraya bas.|Bu işlemi geri alamazsın.
Yazıcı fişe takılı mı?|Dizüstünü fişe tak, pil azaldı.
Temizlemeden önce makineyi fişten çek.|Tatilden önce televizyonu hep fişten çekerim.
Telefonumu şarj etmeyi unuttum.|Pili şarj etmek bir saat sürüyor.
Sütümüz bitti.|Eve dönerken telefonumun şarjı bitti.
Program çöktü ve çalışmam kayboldu.|Oyun eski bilgisayarlarda çöküyor.
E-postama eki koymayı unuttum.|Tanımadığın birinden gelen eki açma.
İnternet bağlantısı bugün çok yavaş.|Bu kabloda gevşek bir bağlantı var.
Masanın yakınında priz var mı?|O duvardaki priz çalışmıyor.
Bir kopyasını USB belleğe kaydet.|Bu küçük depolama aygıtı bütün dosyalarımı alıyor.
Dosyayı yanlışlıkla sildim.|E-postayı yanlışlıkla herkese gönderdi.`,
sup:`Üç dili akıcı konuşuyor.|Gelecek yıl akıcı İngilizce konuşmak istiyorum.
Bütün soruları kendinden emin yanıtladı.|Yavaş ve kendinden emin konuş.
Pahalı kamera ekipmanımız yok.|Önce güvenlik ekipmanını kontrol et.
Kanalının bir milyon takipçisi var.|O paylaşımdan sonra biraz takipçi kaybetti.
Yurt dışında yaşamak harika bir deneyimdi.|Bu yazılımda pek tecrübem yok.
Yapıştırıcıyı gece boyunca kurumaya bırak.|Gece göl kenarında kamp yaptık.
Böceklerin altı bacağı vardır.|Bazı insanlar kızarmış böcek yer.
Dağlarda doğa yürüyüşü gezisine çıktık.|Doğa yürüyüşü için sağlam ayakkabı getir.
Uyanık kalmak için kahve içtim.|Film boyunca uyanık kalamadı.
Bütün kitabı bir günde okudum.|Takımın tamamı geç kaldı.
Tren tam zamanında geldi.|Projeyi zamanında bitirdik.
Başlamadan önce talimatları oku.|Talimatları takip etmek zordu.
Köpek çitin üstünden atladı.|Bahçe çitini beyaza boyadık.
Deniz kenarında çadırda uyuduk.|Çadırımız dört kişi için çok küçüktü.
Hayaletlere inanır mısın?|O evde hayalet olduğu söylenir.
Gece garip bir ses duydum.|Kimsenin cevap vermemesi tuhaf.
Sahilde bir video çektik.|Bu dersi kaydedebilir miyim?
Geleneksel yemekleri çok iyi pişirir.|Düğünde geleneksel kıyafetler giydiler.
Gençken her gün gitar çalardım.|Ergenlik çağında Londra'ya taşındı.
Yalnızca makarna gibi basit yemekler yapabilirim.|Cevap basit: her gün pratik yap.
Topluluk önünde konuşma korkusunu yendi.|İlk yıl birçok sorunun üstesinden geldik.`,
b2:`İyi bir planla hedeflerine ulaşabilirsin.|Bu sefer daha iyi sonuçlar elde ettik.
Uykusuzluk hafızanı etkiler.|Yağmur yarışı etkilemedi.
Yağmur yağmasına rağmen dışarı çıktık.|Kısa olmasına rağmen geziden keyif aldım.
Gece araba kullanmaktan kaçınırım.|Trafiğe yakalanmamak için erken çık.
Risklerin farkında mısın?|Yeni kuraldan haberim yoktu.
Arabanın ağırlığını azaltmamız gerekiyor.|Mağaza fiyatlarını düşürdü.
Bu iş sabır gerektirir.|Ders çok okuma gerektiriyor.
Fiyatlarda kayda değer bir artış oldu.|Bu önemli bir gelişme.
Bu film çocuklar için uygun değil.|Uygun bir malzeme arıyoruz.
Rüzgâr sürdürülebilir bir enerji kaynağıdır.|Şirket daha sürdürülebilir bir tasarım istiyor.
Yeni motor daha verimli.|Listeler beni daha verimli yapıyor.
Uzmanlar bunun iki milyona mal olacağını tahmin ediyor.|Üç gün süreceğini tahmin ediyorum.
Arkadaşımı kulübe katılmaya ikna ettim.|Kimse onu kalmaya ikna edemedi.
Stresle nasıl başa çıkıyorsun?|Bu sorunla yarın ilgileneceğim.
Harika bir fikir buldu.|Yeni bir isim bulmamız lazım.
Sınav kolay çıktı.|Sonunda haklı olduğu anlaşıldı.
Ödevini erteleme.|Toplantıyı pazartesiye ertelediler.
İngilizcem çok gelişti.|Güvenliği artırmak için tasarımı değiştirdik.
Bu staj harika bir fırsat.|Yurt dışında çalışma fırsatım oldu.
Zamanında bitirmek gerçekten zordu.|Sağlam bir zorluğu severim.
Bu yöntemin işe yaradığına dair kanıt yok.|Polis yeni kanıt buldu.
Zordu, yine de bitirdik.|Hastaydı. Buna rağmen işe geldi.
Ben çay severim, kardeşimse kahveyi tercih eder.|Eski model ağır, yenisiyse hafif.
Bütün projenin başında o var.|Bu bölümden kim sorumlu?`};
const EXTR = new Map();
for (const d of DECKS) RAWTR[d.id].split("\n").forEach((l, i) => l.split("|").forEach((t, j) => EXTR.set(d.words[i].ex[j], t)));
