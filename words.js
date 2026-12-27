// kelime | tür (n isim, v fiil, a sıfat, p kalıp) | Türkçe | örnek 1 | örnek 2   (*...* = hedef kelime)
const RAW = [
["u1","Ünite 1","İnsanlar, kişilik, iş",`
colleague|n|iş arkadaşı, meslektaş|I have lunch with my *colleagues* every day.|A *colleague* helped me finish the report.
close friend|n|yakın arkadaş|I only tell secrets to my *close friends*.|She has been my *close friend* since school.
teammate|n|takım arkadaşı|My *teammates* cheered when I scored.|A good *teammate* always passes the ball.
look up to|p|birine hayranlık/saygı duymak|I *look up to* my aunt because she never gives up.|Many children *look up to* famous athletes.
take after|p|(aileden birine) benzemek, çekmek|I *take after* my father; we are both very calm.|Who do you *take after*, your mum or your dad?
get on well with|p|iyi geçinmek|Do you *get on well with* your roommate?|I *get on well with* everyone in my class.
stay in touch|p|iletişimi koparmamak|We *stay in touch* by sending voice messages.|Let's *stay in touch* after you move.
reliable|a|güvenilir|He's very *reliable*: if he promises something, he does it.|I need a *reliable* car for long journeys.
helpful|a|yardımsever|The staff were friendly and *helpful*.|Thanks for the map, it was really *helpful*.
easy-going|a|rahat, uysal|My flatmate is *easy-going* and nothing makes her angry.|He's too *easy-going* to worry about small problems.
patient|a|sabırlı|Be *patient*, the bus will come soon.|A teacher must be *patient* with slow learners.
rude|a|kaba|It's *rude* to look at your phone while someone is talking.|The waiter was so *rude* that we left.
generous|a|cömert|It was *generous* of you to pay for everyone.|My uncle is *generous* and always brings gifts.
bossy|a|emretmeyi seven, buyurgan|My *bossy* sister always tells me what to wear.|Don't be so *bossy*, let others decide too.
tidy|a|düzenli, derli toplu|His desk is always *tidy*, with nothing on it but a laptop.|I'm not a *tidy* person; my room is a mess.
consultant|n|danışman|The company paid a *consultant* for advice.|She works as a financial *consultant*.
plumber|n|tesisatçı|Call a *plumber*, there's water all over the kitchen!|The *plumber* fixed our shower in ten minutes.
wage|n|ücret, yevmiye|The café pays a low *wage*, but the tips are good.|My *wages* are paid every Friday.
qualification|n|nitelik, diploma/belge|You need a teaching *qualification* for this job.|He left school with no *qualifications*.
career|n|kariyer, meslek hayatı|She started her *career* as a junior engineer.|He changed *career* at the age of forty.
profession|n|meslek (eğitim gerektiren)|Nursing is a difficult but respected *profession*.|People in the legal *profession* work long hours.
part-time|a|yarı zamanlı|Many students have a *part-time* job at weekends.|I work *part-time*, only three days a week.
out of work|p|işsiz|He's been *out of work* since the factory closed.|A lot of actors are *out of work* for months.
responsible for|p|-den sorumlu|I'm *responsible for* the electronics in our team.|Who is *responsible for* ordering the parts?
run a business|p|iş yeri işletmek|My parents *run a business* selling furniture.|It isn't easy to *run a business* alone.
volunteer|n|gönüllü|The festival needs *volunteers* to help with tickets.|She works as a *volunteer* at an animal shelter.`],
["u2","Ünite 2","Duygular ve hikâyeler",`
embarrassed|a|utanmış, mahcup|I was *embarrassed* when I forgot her name.|He looked *embarrassed* and his face went red.
disappointing|a|hayal kırıklığı yaratan|The ending was *disappointing* after such a good start.|We had *disappointing* results in the first test.
frightened|a|korkmuş|The dog was *frightened* by the thunder.|I'm *frightened* of flying.
amazed|a|hayrete düşmüş|We were *amazed* at how small the engine was.|I'm *amazed* that you remember me!
annoying|a|sinir bozucu|That *annoying* noise is coming from upstairs.|It's *annoying* when people talk in the cinema.
exhausted|a|bitkin, çok yorgun|After the exam week I was completely *exhausted*.|She looked *exhausted* after the ten-hour flight.
terrified|a|dehşete kapılmış|He's *terrified* of spiders.|I was *terrified* when the lights went out.
proud|a|gururlu|My parents were *proud* when I got into university.|I'm really *proud* of our team.
upset|a|üzgün, morali bozuk|She was *upset* because nobody called her.|Don't be *upset*, it's only a game.
nervous|a|gergin, heyecanlı|I always get *nervous* before a presentation.|You look *nervous*. Is it your first interview?
jealous|a|kıskanç|He's *jealous* of his brother's success.|I'm so *jealous*, I want a holiday too!
calm|a|sakin|Stay *calm* and leave the building slowly.|Her voice was *calm* but serious.
character|n|karakter, kişi (hikâyede)|The main *character* is a young detective.|I didn't like any of the *characters* in that film.
plot|n|olay örgüsü, konu|The *plot* was so complicated that I got lost.|It has beautiful pictures but a weak *plot*.
performance|n|performans, gösteri|The actor gave the best *performance* of his life.|The evening *performance* starts at eight.
fairy tale|n|masal|Every *fairy tale* starts with "once upon a time".|My grandmother told us *fairy tales* at bedtime.
storyteller|n|hikâye anlatıcısı|A good *storyteller* knows when to be silent.|My grandfather was a wonderful *storyteller*.
get lost|p|kaybolmak|We *got lost* because the map was wrong.|It's easy to *get lost* in the old town.
get held up|p|(trafikte vb.) takılıp gecikmek|Sorry, I *got held up* in traffic.|We *got held up* at the airport for two hours.
make a mistake|p|hata yapmak|Everybody *makes mistakes* when they learn a language.|I *made a mistake* with the address.
make plans|p|plan yapmak|Have you *made plans* for the weekend?|We *made plans* to meet at the station.
make a mess|p|ortalığı dağıtmak|The children *made a mess* in the kitchen.|Try not to *make a mess* while you cook.
urgent|a|acil|I need to make an *urgent* phone call.|It isn't *urgent*, you can answer tomorrow.`],
["u3","Ünite 3","Bilgi, kararlar, şehir",`
general knowledge|n|genel kültür|Quiz shows test your *general knowledge*.|Reading the news improves your *general knowledge*.
guess|v|tahmin etmek|Can you *guess* how old this bridge is?|I didn't know the answer, so I *guessed*.
note down|p|not almak|*Note down* every new word you see.|She *noted down* my phone number.
memorise|v|ezberlemek|I *memorise* ten words every day.|Actors have to *memorise* long texts.
solve|v|çözmek|It took us a week to *solve* the problem.|Can you *solve* this puzzle?
solution|n|çözüm|There's no easy *solution* to traffic.|We found a cheap *solution* that works.
revision|n|(sınav için) tekrar|I left my *revision* until the last night.|Two hours of *revision* is enough for today.
understanding|n|anlayış, kavrama|You need a good *understanding* of maths.|Her *understanding* of the topic is excellent.
preparation|n|hazırlık|Good *preparation* makes exams easier.|The *preparations* for the wedding took months.
inform|v|bilgilendirmek|Please *inform* us if you can't come.|The school *informed* parents about the change.
score|n|puan, skor|My test *score* was higher than I expected.|What was the final *score* of the match?
make up your mind|p|karar vermek|*Make up your mind*, the shop is closing!|I can't *make up my mind* about the blue one.
consider|v|göz önünde bulundurmak, düşünmek|We *considered* three flats before we chose this one.|Have you *considered* studying abroad?
select|v|seçmek|*Select* the correct answer from the list.|They *selected* five students for the team.
focus on|p|-e odaklanmak|I can't *focus on* my work with this noise.|Let's *focus on* the most important part first.
make sense|p|mantıklı olmak|This sentence doesn't *make sense*.|It *makes sense* to buy tickets early.
advantage|n|avantaj|One *advantage* of living here is the sea.|Being tall is an *advantage* in basketball.
option|n|seçenek|We have two *options*: wait or walk.|The cheapest *option* isn't always the best.
facilities|n|imkânlar, tesisler|The campus has great sports *facilities*.|The hotel's *facilities* include a pool and a gym.
hall of residence|n|öğrenci yurdu|First-year students live in a *hall of residence*.|My *hall of residence* is next to the library.
surgery|n|muayenehane (BrE); ameliyat|The doctor's *surgery* opens at nine.|He had *surgery* on his knee.
lane|n|şerit; dar yol|Don't park in the cycle *lane*.|The bus *lane* is empty, but we can't use it.
petrol station|n|benzin istasyonu|Let's stop at the next *petrol station*.|There's a small shop in the *petrol station*.
chemist's|n|eczane (BrE)|I bought some aspirin at the *chemist's*.|Is there a *chemist's* open on Sunday?
enquiry|n|bilgi isteme, soru|I'm calling to make an *enquiry* about the course.|We received fifty *enquiries* about the flat.`],
["u4","Ünite 4","Başarı, teknoloji, spor",`
failure|n|başarısızlık|Don't be afraid of *failure*, you can learn from it.|The first rocket launch was a *failure*.
give up|p|vazgeçmek, bırakmak|Don't *give up*, you're nearly there!|He *gave up* smoking last year.
carry on|p|devam etmek|We *carried on* working after lunch.|*Carry on*, I'm listening.
competitive|a|rekabetçi, hırslı|She's so *competitive* that she hates losing at cards.|Engineering is a very *competitive* field.
bad loser|n|kaybetmeyi hazmedemeyen kişi|Don't play chess with him, he's a *bad loser*.|A *bad loser* gets angry after every match.
talented|a|yetenekli|She's a *talented* musician who plays three instruments.|Our school has many *talented* young players.
strict|a|katı, kuralcı|Our lab has *strict* safety rules.|My parents were *strict* about bedtime.
do well|p|başarılı olmak|I *did well* in the speaking exam.|If you *do well* this year, you can choose your course.
create an account|p|hesap oluşturmak|You must *create an account* before you order.|I *created an account* with my school email.
go viral|p|internette hızla yayılmak|His funny video *went viral* overnight.|Nobody knows why some posts *go viral*.
go live|p|yayına girmek|Our new website *goes live* on Monday.|The app *went live* last night.
launch|v|piyasaya sürmek, başlatmak|The company will *launch* a new phone in May.|They *launched* the site after six months of work.
share|v|paylaşmak|Don't *share* your password with anyone.|She *shared* the photos with her family.
discovery|n|keşif, buluş|The *discovery* of penicillin saved millions of lives.|Scientists announced an important *discovery*.
development|n|gelişme, geliştirme|The *development* of electric cars is very fast.|This app is still in *development*.
leadership|n|liderlik|Good *leadership* keeps a team together.|The club improved under her *leadership*.
invention|n|icat|The wheel is one of our oldest *inventions*.|His *invention* makes clean water from the air.
champion|n|şampiyon|She became world *champion* at nineteen.|The *champions* lifted the cup.
take part in|p|-e katılmak|Our team will *take part in* a design competition.|Over 300 people *took part in* the race.
pitch|n|(futbol vb.) saha|The players ran onto the *pitch*.|The *pitch* was too wet to play on.
referee|n|hakem|The *referee* stopped the game.|The fans were angry with the *referee*.
goalkeeper|n|kaleci|The *goalkeeper* saved two penalties.|Our *goalkeeper* is the tallest player in the team.
draw|v|berabere kalmak; çizmek|The two teams *drew* 2-2.|If we *draw* this match, we still go to the final.
take turns|p|sırayla yapmak|The players *take turns* to throw the dice.|We *took turns* driving on the long trip.
support|v|desteklemek|Which team do you *support*?|My family *supported* me when I changed schools.`],
["u5","Ünite 5","Haberler, çevre, önemli günler",`
headline|n|manşet, haber başlığı|I only read the *headline*, not the whole story.|The *headlines* today are all about the election.
journalist|n|gazeteci|A *journalist* interviewed the mayor.|She works as a *journalist* for a local paper.
publish|v|yayımlamak|They *published* my letter in the magazine.|Her first book was *published* in 2020.
content|n|içerik|He makes video *content* about cars.|The site needs fresh *content* every week.
fake|a|sahte|The photo was *fake*, made by a computer.|Be careful with *fake* news on social media.
find out|p|öğrenmek, ortaya çıkarmak|I *found out* that we were born on the same day.|How did you *find out* about the job?
post|v|(internette) paylaşmak, yayımlamak|She *posts* a new photo every morning.|I *posted* a question on the forum.
activist|n|aktivist, eylemci|*Activists* asked the government to protect the forest.|She has been a climate *activist* since she was fifteen.
campaign|n|kampanya|They started a *campaign* to clean the beaches.|The *campaign* against plastic was a success.
charity|n|hayır kurumu|I gave my old clothes to a *charity*.|The *charity* helps homeless families.
pollution|n|kirlilik|Air *pollution* is a big problem in large cities.|Electric buses reduce noise *pollution*.
climate|n|iklim|Turkey has a mild *climate* on the coast.|We're learning about *climate* change.
environment|n|çevre|Recycling is good for the *environment*.|We must protect the *environment* for the future.
rubbish|n|çöp|Please take your *rubbish* home with you.|There was *rubbish* all over the park.
waste|n|atık; israf|The factory puts its *waste* in the river.|Buying it was a *waste* of money.
natural disaster|n|doğal afet|An earthquake is a *natural disaster*.|The country isn't ready for a *natural disaster*.
recycle|v|geri dönüştürmek|We *recycle* paper, glass and metal.|You can *recycle* these bottles.
donate|v|bağışlamak|He *donates* money to a hospital every month.|I *donated* my books to the school library.
celebrate|v|kutlamak|How do you *celebrate* New Year?|We *celebrated* her birthday on a boat.
graduate|v|mezun olmak|I'll *graduate* from university in two years.|She *graduated* with the highest marks.
get engaged|p|nişanlanmak|They *got engaged* on a trip to Rome.|My cousin *got engaged* last weekend.
get promoted|p|terfi almak|She *got promoted* to manager.|If I *get promoted*, I'll earn more.
move house|p|(evden eve) taşınmak|We *moved house* three times when I was a child.|It's stressful to *move house* in winter.
have an argument|p|tartışmak, kavga etmek|They *had an argument* about money.|I don't want to *have an argument* with you.
pass an exam|p|sınavı geçmek|You need sixty points to *pass the exam*.|I was so happy when I *passed the exam*.`],
["u6","Ünite 6","Sanat ve yaratıcılık",`
architect|n|mimar|A famous *architect* designed this library.|My sister wants to be an *architect*.
composer|n|besteci|The *composer* wrote music for over fifty films.|Mozart was a great *composer*.
audience|n|seyirci, dinleyici|The *audience* clapped for five minutes.|He told the *audience* a funny story.
venue|n|etkinlik mekânı|The concert *venue* holds two thousand people.|We need a bigger *venue* for the wedding.
recording|n|(ses/görüntü) kayıt|I listened to an old *recording* of her voice.|The *recording* quality is poor.
exhibition|n|sergi|There's an *exhibition* of photographs at the museum.|The *exhibition* is free on Sundays.
studio|n|stüdyo, atölye|The painter spends all day in her *studio*.|The band is in the *studio* making an album.
subject|n|konu; ders|The *subject* of the painting is an old farmer.|My favourite *subject* at school was physics.
style|n|tarz, stil|I like the simple *style* of this building.|His writing *style* is easy to recognise.
gallery|n|galeri|We spent the afternoon in an art *gallery*.|The *gallery* is showing work by young artists.
imagine|v|hayal etmek|*Imagine* you are on a quiet beach.|I can't *imagine* life without music.
imagination|n|hayal gücü|Children have a wonderful *imagination*.|Use your *imagination* and write an ending.
creativity|n|yaratıcılık|This job needs *creativity* as well as hard work.|Too many rules can kill *creativity*.
creative|a|yaratıcı|We need a *creative* idea for the poster.|She's *creative* and makes her own clothes.
skilful|a|becerikli, usta|He's a *skilful* player with both feet.|It takes a *skilful* worker to repair this clock.
artistic|a|sanatsal, sanata yatkın|I'm not *artistic*; I can't even draw a cat.|The film has great *artistic* value.
outstanding|a|olağanüstü, seçkin|The food was good, but the service was *outstanding*.|She got a prize for her *outstanding* work.
essential|a|şart, zorunlu|Water is *essential* for life.|It's *essential* to wear a helmet here.
fascinating|a|büyüleyici, çok ilginç|I read a *fascinating* article about bees.|The history of flight is *fascinating*.
huge|a|kocaman|They live in a *huge* house with twelve rooms.|There was a *huge* crowd outside the stadium.
tiny|a|minicik|The camera is so *tiny* that it fits on your finger.|They live in a *tiny* flat with one window.
horrible|a|berbat, korkunç|The soup tasted *horrible*.|We had *horrible* weather all week.
impossible|a|imkânsız|It's *impossible* to park here on Saturdays.|Nothing is *impossible* if you have time.`],
["u7","Ünite 7","Seyahat ve doğa",`
destination|n|varış yeri, gidilecek yer|Antalya is a popular holiday *destination*.|We reached our *destination* at midnight.
queue|n|kuyruk, sıra|There was a long *queue* outside the museum.|Please wait in the *queue*.
sightseeing|n|turistik gezi|We spent two days *sightseeing* in Rome.|I'm too tired to go *sightseeing* today.
souvenir|n|hediyelik eşya|I bought a small *souvenir* for my mother.|That shop sells *souvenirs* and postcards.
custom|n|gelenek, âdet|It's a local *custom* to take off your shoes.|Every country has its own wedding *customs*.
traffic jam|n|trafik sıkışıklığı|We sat in a *traffic jam* for an hour.|The accident caused a huge *traffic jam*.
accommodation|n|konaklama, kalacak yer|The price includes flights and *accommodation*.|It's hard to find cheap *accommodation* here.
luggage|n|bagaj|You can leave your *luggage* at reception.|My *luggage* didn't arrive with my flight.
resort|n|tatil beldesi|They stayed at a ski *resort* in the mountains.|The *resort* has its own private beach.
nightlife|n|gece hayatı|The city is famous for its *nightlife*.|There isn't much *nightlife* in our village.
exchange rate|n|döviz kuru|The *exchange rate* is better at the bank.|Check the *exchange rate* before you travel.
attraction|n|turistik yer, cazibe merkezi|The castle is the main tourist *attraction*.|This *attraction* gets a million visitors a year.
rent|v|kiralamak|We *rented* a car and drove along the coast.|You can *rent* bikes near the station.
explore|v|keşfetmek, gezip görmek|Let's *explore* the old town on foot.|They *explored* the island by boat.
notice|v|fark etmek|Did you *notice* the sign on the door?|I *noticed* that he was wearing new shoes.
realise|v|farkına varmak, anlamak|I didn't *realise* it was so late.|She *realised* she had left her keys at home.
stream|n|dere|A small *stream* runs behind our house.|We drank cold water from the *stream*.
valley|n|vadi|The village lies in a green *valley*.|From the top you can see the whole *valley*.
coast|n|kıyı, sahil|We drove along the *coast* with the windows open.|The storm hit the north *coast*.
waterfall|n|şelale|We could hear the *waterfall* before we saw it.|Don't swim too close to the *waterfall*.
rainforest|n|yağmur ormanı|Thousands of animals live in the *rainforest*.|People are cutting down the *rainforest*.
countryside|n|kırsal bölge|I prefer the quiet *countryside* to the city.|We went for a walk in the *countryside*.
mountain range|n|sıradağ|The Alps are one of the longest *mountain ranges* in Europe.|A *mountain range* separates the two countries.
ancient|a|antik, çok eski|Ephesus is an *ancient* city.|They found *ancient* coins under the house.
narrow|a|dar|The street is too *narrow* for buses.|We crossed a *narrow* wooden bridge.
peaceful|a|huzurlu|The lake is *peaceful* early in the morning.|I want a *peaceful* weekend without my phone.`],
["u8","Ünite 8","Beceriler ve teknik sorunlar",`
calculate|v|hesaplamak|*Calculate* the total cost before you buy.|We *calculated* the weight of each part.
arrange|v|ayarlamak, düzenlemek|I've *arranged* a meeting for Tuesday.|Can you *arrange* for someone to fix the door?
replace|v|yenisiyle değiştirmek|We had to *replace* the old battery.|Email has *replaced* letters.
repair|v|tamir etmek|He can *repair* almost any machine.|It's cheaper to *repair* it than to buy a new one.
install|v|kurmak, yüklemek|*Install* the app and sign in.|They *installed* a new heating system.
put up|p|(raf, çadır vb.) kurmak, asmak|Can you help me *put up* a shelf?|We *put up* the tent before it got dark.
work out|p|hesaplamak, çözüp bulmak|I can't *work out* how this machine opens.|We need to *work out* how much paint to buy.
turn into|p|-e dönüştürmek/dönüşmek|They *turned* the garage *into* a small workshop.|The rain *turned into* snow.
look after|p|-e bakmak, ilgilenmek|Who will *look after* the cat this weekend?|*Look after* your tools and they'll last for years.
upload|v|(internete) yüklemek|I *uploaded* the video last night.|Please *upload* your homework before Friday.
video clip|n|kısa video|She put all the *video clips* together.|He sent me a funny *video clip*.
comment on|p|hakkında yorum yapmak|Hundreds of people *commented on* her post.|I'd rather not *comment on* that.
edit|v|düzenlemek, kurgulamak|It took me five hours to *edit* the video.|*Edit* your essay before you send it.
shut down|p|kapatmak (bilgisayar vb.)|*Shut down* the computer when you finish.|The laptop *shut down* in the middle of my work.
freeze|v|donmak, takılmak|My screen *froze* during the online exam.|The app *freezes* every time I open it.
restart|v|yeniden başlatmak|Try to *restart* your phone first.|I *restarted* the laptop and it worked.
undo|v|geri almak|Press here to *undo* your last change.|You can't *undo* this action.
plug in|p|fişe takmak|Is the printer *plugged in*?|*Plug in* your laptop, the battery is low.
unplug|v|fişten çekmek|*Unplug* the machine before you clean it.|I always *unplug* the TV before a holiday.
charge|v|şarj etmek|I forgot to *charge* my phone.|It takes an hour to *charge* the battery.
run out of|p|tükenmek, bitmek|We've *run out of* milk.|My phone *ran out of* power on the way home.
crash|v|çökmek; çarpmak|The program *crashed* and I lost my work.|The game *crashes* on old computers.
attachment|n|e-posta eki|I forgot to add the *attachment* to my email.|Don't open an *attachment* from a stranger.
connection|n|bağlantı|The internet *connection* is very slow today.|There's a loose *connection* in this cable.
socket|n|priz|Is there a *socket* near the table?|The *socket* on that wall doesn't work.
storage device|n|depolama aygıtı|Save a copy on a USB *storage device*.|This small *storage device* holds all my files.
accidentally|a|yanlışlıkla|I *accidentally* deleted the file.|She *accidentally* sent the email to everyone.`],
["sup","Supplementary","Ek materyallerdeki kelimeler",`
fluently|a|akıcı şekilde|She speaks three languages *fluently*.|I want to speak English *fluently* next year.
confidently|a|kendinden emin şekilde|He answered all the questions *confidently*.|Speak slowly and *confidently*.
equipment|n|ekipman, donanım|We don't have expensive camera *equipment*.|Check your safety *equipment* first.
follower|n|takipçi|Her channel has a million *followers*.|He lost some *followers* after that post.
experience|n|deneyim, tecrübe|Living abroad was an amazing *experience*.|I don't have much *experience* with this software.
overnight|a|gece boyunca, geceleyin|Leave the glue to dry *overnight*.|We camped *overnight* near the lake.
insect|n|böcek|An *insect* has six legs.|Some people eat fried *insects*.
hiking trip|n|doğa yürüyüşü gezisi|We went on a *hiking trip* in the mountains.|Bring strong shoes for the *hiking trip*.
stay awake|p|uyanık kalmak|I drank coffee to *stay awake*.|He couldn't *stay awake* during the film.
entire|a|bütün, tüm|I read the *entire* book in one day.|The *entire* team was late.
on time|p|tam zamanında|The train arrived exactly *on time*.|We finished the project *on time*.
instruction|n|talimat, yönerge|Read the *instructions* before you start.|The *instructions* were difficult to follow.
fence|n|çit|The dog jumped over the *fence*.|We painted the garden *fence* white.
tent|n|çadır|We slept in a *tent* by the sea.|Our *tent* was too small for four people.
ghost|n|hayalet|Do you believe in *ghosts*?|People say there's a *ghost* in that house.
strange|a|garip, tuhaf|I heard a *strange* noise in the night.|It's *strange* that nobody answered.
record|v|kaydetmek|We *recorded* a video on the beach.|Can I *record* this lesson?
traditional|a|geleneksel|She can cook *traditional* dishes very well.|They wore *traditional* clothes at the wedding.
as a teenager|p|ergenlik çağında, gençken|*As a teenager*, I played the guitar every day.|She moved to London *as a teenager*.
simple|a|basit, sade|I can only cook *simple* meals like pasta.|The answer is *simple*: practise every day.
overcome|v|üstesinden gelmek|She *overcame* her fear of speaking in public.|We *overcame* many problems in the first year.`],
["b2","B2'ye geçiş","Kitap dışı, bir üst seviye",`
achieve|v|başarmak, elde etmek|You can *achieve* your goals with a good plan.|We *achieved* better results this time.
affect|v|etkilemek|Lack of sleep *affects* your memory.|The rain didn't *affect* the race.
although|a|-e rağmen, her ne kadar|*Although* it was raining, we went out.|I enjoyed the trip, *although* it was short.
avoid|v|kaçınmak, sakınmak|I *avoid* driving at night.|Leave early to *avoid* the traffic.
aware of|p|-in farkında|Are you *aware of* the risks?|I wasn't *aware of* the new rule.
reduce|v|azaltmak|We need to *reduce* the weight of the car.|The shop *reduced* its prices.
require|v|gerektirmek|This job *requires* patience.|The course *requires* a lot of reading.
significant|a|önemli, kayda değer|There was a *significant* rise in prices.|This is a *significant* improvement.
suitable|a|uygun|This film isn't *suitable* for children.|We're looking for a *suitable* material.
sustainable|a|sürdürülebilir|Wind is a *sustainable* source of energy.|The company wants a more *sustainable* design.
efficient|a|verimli|The new engine is more *efficient*.|Lists make me more *efficient*.
estimate|v|tahminî hesaplamak|Experts *estimate* that it will cost two million.|I *estimate* it will take three days.
persuade|v|ikna etmek|I *persuaded* my friend to join the club.|Nobody could *persuade* him to stay.
deal with|p|ile başa çıkmak, ilgilenmek|How do you *deal with* stress?|I'll *deal with* this problem tomorrow.
come up with|p|(fikir) bulmak, üretmek|She *came up with* a brilliant idea.|We have to *come up with* a new name.
turn out|p|sonunda ... çıkmak|The test *turned out* to be easy.|It *turned out* that he was right.
put off|p|ertelemek|Don't *put off* your homework.|They *put off* the meeting until Monday.
improve|v|geliştirmek, iyileşmek|My English has *improved* a lot.|We changed the design to *improve* safety.
opportunity|n|fırsat|This internship is a great *opportunity*.|I had the *opportunity* to work abroad.
challenge|n|zorluk, meydan okuma|Finishing on time was a real *challenge*.|I enjoy a good *challenge*.
evidence|n|kanıt|There's no *evidence* that this method works.|The police found new *evidence*.
nevertheless|a|yine de, buna rağmen|It was difficult; *nevertheless*, we finished it.|He was ill. *Nevertheless*, he came to work.
whereas|a|oysa, -iken (karşıtlık)|I like tea, *whereas* my brother prefers coffee.|The old model is heavy, *whereas* the new one is light.
in charge of|p|-den sorumlu, başında olan|She's *in charge of* the whole project.|Who is *in charge of* this department?`]
];
const DECKS = RAW.map(([id, name, topic, t]) => ({ id, name, topic, words: t.trim().split("\n").map(l => {
  const [w, pos, tr, ...ex] = l.split("|"); return { w, pos, tr, ex, src: id }; }) }));
