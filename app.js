{
const $=i=>document.getElementById(i), esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const hi=s=>esc(s).replace(/\*(.+?)\*/g,"<mark>$1</mark>"), plain=s=>String(s||"").replace(/\*/g,""), gap=s=>esc(s).replace(/\*(.+?)\*/g,"_____");
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"), day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const key=w=>w.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80);
// anlamı ortak olan kelimeler yanlış şık olarak kullanılmaz
const same=(a,b)=>{const p=t=>t.split(/[,;]/).map(x=>x.replace(/\(.*?\)/g,"").trim()).filter(Boolean),q=p(b);return p(a).some(x=>q.includes(x))};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STEP=[0,1,3,7,16,35], BANK=new Map(), DECK={}, ALL=[], WEB=window.KD_WEB, tts=WEB.tts;
for(const d of DECKS){DECK[d.id]=d;for(const w of d.words){w.id=key(w.w);BANK.set(w.id,w);ALL.push(w)}}
const POS={n:["isim","noun"],v:["fiil","verb"],a:["sıfat / zarf","adjective / adverb"],p:["kalıp","phrase"]};
const P={bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-6 8.5H9A9 9 0 0 1 3 11zM8 7.5c0-1.5 1-1.5 1-3M12 7.5c0-1.5 1-1.5 1-3M16 7.5c0-1.5 1-1.5 1-3"/>',drop:'<path d="M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11z"/>',path:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',talk:'<path d="M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5"/>',gift:'<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-6 0-5-5-2-4 1 .3 2 2 2 4zm0 0c6 0 5-5 2-4-1 .3-2 2-2 4z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',cup:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 14v4M8 20h8"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',play:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5v.01M18 14v.01"/>',send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',book:'<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',me:'<path d="M5 20V11M12 20V4M19 20v-6"/>',pen:'<path d="m4 20 1-5L16 4l4 4L9 19zM13 20h7"/>',say:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',go:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ok:'<path d="m5 12 5 5 9-10"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',wave:'<path d="M2 8c2.5-3 4.5-3 7 0s4.5 3 7 0 4-3 6-1M2 16c2.5-3 4.5-3 7 0s4.5 3 7 0 4-3 6-1"/>',find:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`, BOLT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 1 4 14h7l-2 9L20 9h-7z"/></svg>';
const NAV=[["bugun",["Bugün","Today"],"home"],["yol",["Yol","Path"],"path"],["uniteler",["Kelimeler","Words"],"book"],["gunluk",["Günlük","Diary"],"pen"],["ben",["İlerleme","Progress"],"me"]];

/* ---- kayıt ---- */
let words={},days={},diary={},pet=null,tests={},talks={},opt={nw:5,rate:1,auto:true,unit:"u1",su:"dere",vol:.5,suT:30,tema:"",name:"",fx:true,gsrc:"all",level:"all",best:{},gseen:{},guide:0,seen:0},find="",ses=null,busy=new Set(),wr={},toastT;
// okunamayan kayıt silinmez, kd_bad altında saklanır
const load=()=>{try{const d=JSON.parse(localStorage.kd_data||"{}");words=d.words||{};days=d.days||{};diary=d.diary||{};pet=d.pet||null;tests=d.tests||{};talks=d.talks||{}}catch{try{localStorage.kd_bad=localStorage.kd_data}catch{}}};load();
try{opt={...opt,...JSON.parse(localStorage.kd_set||"{}")};if(!localStorage.kd_set&&DECK[localStorage.kd_unit])opt.unit=localStorage.kd_unit}catch{}
if(!DECK[opt.unit])opt.unit="u1";if(!["b1","b2","all"].includes(opt.level))opt.level="all";if(!opt.best||typeof opt.best!="object")opt.best={};
const save=()=>{try{localStorage.kd_data=JSON.stringify({words,days,diary,pet,tests,talks})}catch{toast(L("Bu cihaza kaydedilemedi.","Could not save on this device."))}}, saveOpt=()=>{try{localStorage.kd_set=JSON.stringify(opt)}catch{}};
// deneme sürümünü kullananların Lili'si ve kayıtları bir kez buraya taşınır
if(!pet)try{const k=JSON.parse(localStorage.kdt_data||"null");if(k?.pet){words={...words,...k.words};diary={...k.diary,...diary};tests=k.tests||{};talks=k.talks||{};pet=k.pet;
  for(const [i,x] of Object.entries(k.days||{})){const d={...days[i]};for(const f in x)d[f]=Math.max(d[f]||0,x[f]||0);days[i]=d}
  opt={...opt,...JSON.parse(localStorage.kdt_set||"{}"),name:opt.name||JSON.parse(localStorage.kdt_set||"{}").name||""};save();saveOpt()}}catch{}
const put=(id,v)=>{if(v)words[id]=v;else delete words[id];save()};
// gece yarısını geçen çalışma, başlamasından sonraki üç saat boyunca başladığı güne yazılır
const wd=()=>ses?.day&&Date.now()-ses.at<108e5?ses.day:day();
const bump=f=>{const k=wd(),d={q:0,ok:0,added:0,nw:0,...days[k]};f(d);days[k]=d;save()};
const fresh=w=>({w:w.w,tr:w.tr||"",pos:w.pos||"",src:w.src||"",ex:[...(w.ex||[])],ext:[],tip:"",mine:"",box:0,due:day(),added:day(),known:false,ok:0,bad:0});
const get=id=>{const m=words[id],b=BANK.get(id);return m||b?{...b,...m,id,tr:m?.tr||b?.tr||"",ex:m?.ex?.length?m.ex:b?.ex||[],ext:m?.ext||[],pos:m?.pos||b?.pos||""}:null};
const mine=()=>Object.keys(words).filter(i=>!words[i].known).map(get);
const due=()=>mine().filter(w=>w.tr&&w.due<=day()).sort((a,b)=>a.box-b.box||(a.due<b.due?-1:1));
const status=id=>{const w=words[id];return !w?"":w.known||w.box>=4?"yes":w.st=="mid"||w.box>=2?"mid":"no"};
const missed=()=>mine().filter(w=>w.bad>0&&w.box<3&&w.tr).sort((a,b)=>b.bad-a.bad);
function mark(id,s){const o=words[id],n={...fresh(get(id)),...o};n.known=s=="yes";n.st=s;if(s=="no"){n.box=0;n.due=day()}if(s=="mid"){n.box=1;n.due=day(1)}put(id,n)}
const lev=d=>/^(b2|kis|isd|ege|top|cev|tek|afi|sif|phb|bag)$/.test(d.id)?"b2":"b1", inLev=d=>opt.level=="all"||lev(d)==opt.level;
const fixLev=()=>{if(!inLev(DECK[opt.unit]))opt.unit=DECKS.find(inLev).id;if(DECK[opt.gsrc]&&!inLev(DECK[opt.gsrc]))opt.gsrc="all"};
const unseen=u=>DECK[u].words.filter(w=>!words[w.id]);
const nextNew=n=>{const o=DECKS.filter(inLev).map(d=>d.id),i=Math.max(0,o.indexOf(opt.unit));return [...o.slice(i),...o.slice(0,i)].flatMap(unseen).slice(0,n)};
const newLeft=()=>Math.min(Math.max(0,opt.nw-(days[day()]?.nw||0)),nextNew(99).length);
/* Lili: gün, mama (f) ve su (s) bitince tamamlanır (c). Yaş tamamlanan gün sayısından, seri takvimden hesaplanır;
   ikisi de ayrıca saklanmaz, bu yüzden sayı bozulamaz. */
const PET=window.KD_PET, care=()=>Object.values(days).filter(d=>d?.c).length;
const full=k=>{const d=days[k];return !!d&&(pet&&k>=pet.born?!!d.c:!!(d.c||d.q||d.g))};
// 7 günde bir kaçırılan gün seriyi bozmaz
function run(){const t=day(),K=Object.keys(days).filter(k=>k<=t&&k>=day(-800)&&full(k)).sort(),fr=new Set();if(!K.length)return {s:0,fr};
  const d=new Date(K[0]+"T12:00:00");let s=0,n=0,last=-9;for(let k=K[0];k<=t;d.setDate(d.getDate()+1),k=ymd(d),n++){if(full(k))s++;else if(k<t){if(s&&n-last>=7){last=n;fr.add(k)}else s=0}}return {s,fr}}
const streak=()=>run().s;
const wordsOK=()=>Object.keys(words).map(get).filter(w=>w?.tr), curU=()=>nextNew(1)[0]?.src||opt.unit;
const stops=d=>{const o=[];for(let i=0;i<d.words.length;i+=5)o.push(d.words.slice(i,i+5));return o}, seenAll=l=>l.every(w=>words[w.id]);
const pct=l=>Math.round(l.filter(w=>status(w.id)=="yes").length/l.length*100);

/* ---- dil ---- */
// Arayüz yalnızca İngilizcedir. L("Türkçe","English") çağrılarında ilk metin not olarak durur.
const L=(t,e)=>e, LI="https://www.linkedin.com/in/emirhan-cankurt-73559a333", URL0="https://emirhancankurt.github.io/wordvolt/";
const UN={u1:["Unit 1","People, personality, work"],u2:["Unit 2","Feelings and stories"],u3:["Unit 3","Information, decisions, the city"],u4:["Unit 4","Success, technology, sport"],u5:["Unit 5","News, environment, special days"],u6:["Unit 6","Art and creativity"],u7:["Unit 7","Travel and nature"],u8:["Unit 8","Skills and technical problems"],sup:["Supplementary","Words from the extra materials"],b2:["Moving to B2","Beyond the book, one level up"],ev:["Home and daily life","B1 pack, 40 words"],ye:["Food and shopping","B1 pack, 40 words"],sa:["Health and the body","B1 pack, 39 words"],ok:["School and work","B1 pack, 38 words"],in:["People and feelings","B1 pack, 39 words"],se:["City and travel","B1 pack, 40 words"],do:["Nature, science and society","B1 pack, 40 words"],fi:["Essential verbs","B1 pack, 51 words"],si:["Essential adjectives and adverbs","B1 pack, 52 words"],ph:["Phrasal verbs","B1 pack, 55 words"],ba:["Linking words and phrases","B1 pack, 59 words"],kis:["Personality and feelings","B2 pack, 36 words"],isd:["Business and money","B2 pack, 35 words"],ege:["Education and research","B2 pack, 36 words"],top:["Society, law and the news","B2 pack, 36 words"],cev:["Environment and science","B2 pack, 36 words"],tek:["Technology and engineering","B2 pack, 39 words"],afi:["Academic verbs","B2 pack, 47 words"],sif:["Advanced adjectives and adverbs","B2 pack, 49 words"],phb:["B2 phrasal verbs","B2 pack, 49 words"],bag:["B2 linkers and collocations","B2 pack, 44 words"]};
const uname=d=>L(d.name,UN[d.id]?.[0]||d.name), utopic=d=>L(d.topic,UN[d.id]?.[1]||d.topic);

/* ---- parçalar ---- */
function toast(m,undo){clearTimeout(toastT);$("toast").innerHTML=`<div><span>${esc(m)}</span>${undo?`<button id="undo">${L("Geri al","Undo")}</button>`:""}</div>`;if($("sheet").open)$("sheet").append($("toast"));else document.body.append($("toast"));
  if(undo)$("undo").onclick=()=>{undo();$("toast").innerHTML="";draw()};toastT=setTimeout(()=>$("toast").innerHTML="",undo?6000:3000)}
const say=t=>tts?.speak(plain(t),{rate:opt.rate}).catch(()=>{});
const lili=t=>tts?.speak(t,{rate:opt.rate,pitch:1.55}).catch(()=>{}), fx=k=>KD_GAME.fx(k);
const party=()=>`<div class="party" aria-hidden="true">${Array.from({length:34},(_,i)=>`<i style="--x:${(i*37)%100};--d:${(i%9)/12};--s:${(i*53)%90-45};--c:${["#ff9dbb","#ffd23f","#5fc7d0","#b9a1e6","#7fdcae"][i%5]}"></i>`).join("")}</div>`;
const hear=(t,c="")=>tts?`<button class="ico ${c}" data-a="say" data-t="${esc(plain(t))}" aria-label="${L("Dinle","Listen")}">${svg("say")}</button>`:"";
const bar=p=>`<span class="bar"><i style="width:${p}%"></i></span>`;
const stn=s=>({yes:L("Biliyorsun","You know it"),mid:L("Pekişiyor","Almost there"),no:L("Öğreniyorsun","Learning")}[s]||L("Yeni","New"));
const rowW=w=>`<button class="w" data-a="word" data-id="${w.id}"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut" lang="tr">${busy.has(w.id)?L("Anlamı aranıyor…","Looking it up…"):esc(w.tr)||L("Anlamı yok, dokunup yaz","No meaning yet, tap to add")}</span></span><i class="dot ${status(w.id)}" role="img" aria-label="${stn(status(w.id))}"></i></button>`;
const list=l=>`<div class="list">${l.map(rowW).join("")}</div>`;
const exs=(w,n=6)=>w.ex?.length?`<div class="ex">${w.ex.slice(0,n).map((e,i)=>{const t=EXTR.get(e)||w.ext?.[i];return `<button data-a="say" data-t="${esc(plain(e))}"><p lang="en">${hi(e)}</p>${t?`<p lang="tr">${esc(t)}</p>`:""}</button>`}).join("")}</div>`:"";
const pack=d=>!/^(u\d|sup|b2)/.test(d.id), short=d=>pack(d)?lev(d).toUpperCase():({sup:"+",b2:"B2"}[d.id]||d.id.slice(1));
const row1=(a,id,num,t,s,x="")=>`<button class="item" data-a="${a}" ${id?`data-id="${id}"`:""}>${num}<span class="g"><b>${t}</b><span class="mut sm">${s}</span>${x}</span>${svg("go")}</button>`;
const SU=window.KD_SU,SES={dere:["Dere","Stream"],yagmur:["Yağmur","Rain"],dalga:["Deniz","Sea"],meditasyon:["Meditasyon","Meditation"]},PAGES=["ayarlar","kilavuz","ekle","oyunlar","konus"];if(!SES[opt.su])opt.su="dere";
const off=()=>navigator.onLine===false;
const head=t=>`${off()?`<p class="offl">${L("İnternet yok. Kelimeler, testler ve oyunlar çalışır.","You are offline. Words, tests and games still work.")}</p>`:""}<div class="row sp"><h1>${t}</h1><span class="row" style="gap:8px"><button class="ico" data-a="page" data-id="ayarlar" aria-label="${L("Ayarlar","Settings")}">${svg("gear")}</button></span></div>`;
const sub=t=>`<div class="row"><button class="ico" data-a="back" aria-label="${L("Geri","Back")}">${svg("back")}</button><h1 class="g">${t}</h1></div>`;
const pick=(k,l)=>`<span class="pick">${l.map(([v,t])=>`<button data-a="opt" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${opt[k]===v}">${t}</button>`).join("")}</span>`;
const levPick=()=>`<div class="row sp"><span class="mut">${L("Seviyen","Your level")}</span>${pick("level",[["b1","B1"],["b2","B2"],["all",L("Hepsi","All")]])}</div>`;
const suBtn=()=>`<button class="ico su" data-a="su" aria-pressed="${!!SU.on}" aria-label="${L("Su sesi","Water sound")}">${svg("wave")}</button>`;
const credit=c=>`<a class="credit ${c||""}" href="${LI}" target="_blank" rel="noopener"><span class="in0">in</span><span>${L("Geliştiren","Made by")} <b>Emirhan Cankurt</b></span></a>`;
const theme=()=>{document.documentElement.style.colorScheme=opt.tema||"light dark";document.querySelectorAll("meta[name=theme-color]").forEach((m,i)=>m.content=["#eef8f8","#0b191d"][opt.tema?+(opt.tema=="dark"):i])};theme();
function sound(k){if(k&&k!=SU.on){opt.su=k;saveOpt();try{SU.play(k,opt.vol,opt.suT)}catch{toast(L("Bu cihazda ses çalınamadı.","This device could not play the sound."))}}else SU.stop(true);paint()}
const paint=()=>{if(ses)document.querySelectorAll(".su").forEach(b=>b.setAttribute("aria-pressed",!!SU.on));else draw()};SU.change=paint;
const clip0=t=>{const e=document.createElement("textarea");e.value=t;e.readOnly=true;e.style.cssText="position:fixed;top:0;opacity:0";document.body.append(e);e.select();e.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand("copy")}catch{}e.remove();return ok};
const clip=async(t,m)=>{let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{ok=clip0(t)}toast(ok?m:L("Kopyalanamadı.","Could not copy."))};
const share=t=>{if(navigator.share)navigator.share({title:"Lilivolt",text:t,url:URL0}).catch(()=>{});else clip(t+" "+URL0,L("Link kopyalandı","Link copied"))};

const synH=w=>{const y=SYN[w.w]||w.syn;return y?`<p class="syn"><span class="mut">${L("Eş anlamlısı","Synonyms")}</span> <b lang="en">${esc(y)}</b></p>`:""};

/* ---- günlük ---- */
let gd={text:"",date:"",edit:""},gv="metin",gt={};try{const d=JSON.parse(localStorage.kd_gun||"{}");gd={text:d.text||"",date:d.date||"",edit:d.edit||""}}catch{}
const keepG=()=>{try{localStorage.kd_gun=JSON.stringify(gd)}catch{}};
const enDate=d=>{const [y,m,g]=d.split("-").map(Number);return new Date(y,m-1,g).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const paras=e=>{const o=new Map();for(const x of e.s)if(x.en)o.set(x.p,[...(o.get(x.p)||[]),x.en]);return [...o.values()].map(l=>l.join(" "))};
const tap=t=>t.split(/([\p{L}][\p{L}'’-]*)/u).map((x,i)=>i%2?`<button class="tw" data-a="gw" data-w="${esc(x)}">${esc(x)}</button>`:esc(x)).join("");
const cleanG=(e,at)=>{const D=/^\d{4}-\d\d-\d\d$/,z=(x,n)=>typeof x=="string"?x.trim().slice(0,n):"",A0=x=>Array.isArray(x)?x:[];if(!e||typeof e!="object")return null;
  const s=A0(e.s).slice(0,150).filter(x=>x&&(z(x.en,9)||z(x.tr,9))).map(x=>({p:Math.max(0,Math.floor(+x.p)||0),en:z(x.en,900),tr:z(x.tr,900),note:z(x.note,500)}));if(!s.length)return null;
  const tries={};for(const [i,t] of Object.entries(e.tries||{}))if(s[i]&&t)tries[i]={t:z(t.t,900),ok:t.ok===true,fixed:z(t.fixed,900),note:z(t.note,900)};
  return {date:D.test(e.date)?e.date:day(),raw:z(e.raw,6000),title:z(e.title,80)||"My day",s,w:A0(e.w).slice(0,12).filter(x=>x&&key(z(x.w,60))&&z(x.tr,200)).map(x=>({w:z(x.w,60),tr:z(x.tr,200),pos:POS[x.pos]?x.pos:""})),tries,wait:e.wait===true,at:+e.at||at||Date.now()}};
function putG(id,v){if(v)diary[id]=v;else delete diary[id];save()}
const clearG=()=>{if($("gtext"))$("gtext").value=$("gtext").defaultValue;gd={text:"",date:"",edit:""};keepG()};
function doneG(e,view){const id=gd.edit&&diary[gd.edit]?gd.edit:Date.now().toString(36);putG(id,{...e,at:diary[id]?.at||e.at});clearG();gt={};gv=view||"metin";if(R().tab=="gunluk"&&!R().gid&&!R().over&&!R().page)to({tab:"gunluk",gid:id});else{toast(L("Günlük taslağın hazır","Your diary draft is ready"));if(!ses)draw()}}
const okG=()=>{if(gd.text.trim().length>9)return true;toast(L("Önce gününü birkaç cümleyle anlat.","First write a few sentences about your day."));$("gtext")?.focus();return false};
function entry(id){const e=diary[id],b=busy.has("g"),P0=paras(e);
  const X={
  metin:()=>P0.length?`<div class="set gt0">${P0.map(p=>`<div class="row" style="align-items:flex-start"><p class="g" lang="en">${tap(p)}</p>${hear(p)}</div>`).join("")}</div><p class="mut sm">${L("Bilmediğin kelimeye dokun, anlamı kelimelerine eklensin.","Tap a word you don't know to add it to your words.")}</p><button class="btn alt" data-a="gcopy">${L("Metni kopyala","Copy text")}</button>
   ${e.w.length?`<h2>${L("Yeni kelimeler","New words")}</h2><div class="list">${e.w.map((w,i)=>`<div class="w"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut" lang="tr">${esc(w.tr)}</span></span>${words[key(w.w)]?`<span class="mut sm">${L("Eklendi","Added")}</span>`:`<button class="btn alt sml" data-a="gword" data-i="${i}">${L("Ekle","Add")}</button>`}</div>`).join("")}</div>`:""}`:`<p class="mut">${L("Henüz İngilizce metin yok. “Kendin yaz” bölümünde cümlelerini yazıp kontrol ettir, metin burada oluşsun.","No English text yet. Write and check your sentences in “Write it” and your text will appear here.")}</p>`,
  cumle:()=>`<p class="mut">${L("Hoşuna gitmeyen İngilizce cümleyi değiştir, kendiliğinden kaydedilir.","Change any English sentence you like. It saves by itself.")}</p>${e.s.map((x,i)=>`<div class="set gc"><div class="row"><label class="g" lang="tr" for="ge-${id}-${i}">${esc(x.tr)}</label>${x.en?hear(x.en):""}</div><textarea id="ge-${id}-${i}" data-ge="${i}" lang="en" rows="2">${esc(x.en)}</textarea>${x.note?`<p class="mut sm" lang="tr">${esc(x.note)}</p>`:""}</div>`).join("")}`,
  dene:()=>`<p class="mut">${L("Türkçesine bak, İngilizcesini kendin yaz. Hepsini yazman şart değil.","Read the Turkish and write it in English yourself. You don't have to do them all.")}</p>${e.s.map((x,i)=>{const t=e.tries[i];return `<div class="set gc"><label lang="tr" for="gt-${id}-${i}">${esc(x.tr)}</label><textarea id="gt-${id}-${i}" data-gt="${id}-${i}" lang="en" rows="2" ${b?"disabled":""}>${esc(gt[id+"-"+i]??t?.t??"")}</textarea>${t?`<div class="fixed" aria-live="polite"><b>${t.ok?L("Dilbilgisi hatası bulunmadı","No grammar mistakes found"):L("Şöyle olabilir","Try this")}</b>${t.ok?"":`<p lang="en">${esc(t.fixed)}</p><p class="sm" lang="en">${esc(t.note)}</p>`}${x.en&&x.en!=t.fixed?`<p class="sm">${L("Örnek","Example")}: <span lang="en">${esc(x.en)}</span></p>`:""}</div>`:""}</div>`}).join("")}<button class="btn" data-a="gcheck" ${b?"disabled":""}>${b?L("Bakılıyor…","Checking…"):L("Cümlelerimi kontrol et","Check my sentences")}</button><p class="mut sm">${L("Cümlelerin LanguageTool servisine gönderilir. Dilbilgisine bakar, anlam hatalarını yakalayamaz.","Your sentences are sent to LanguageTool. It checks grammar but cannot catch wrong meanings.")}</p>`};
  return `<div class="row"><button class="ico" data-a="back" aria-label="${L("Geri","Back")}">${svg("back")}</button><h1 class="g" lang="en">${esc(e.title)}</h1></div><p class="mut" lang="en">${enDate(e.date)}</p>
  <span class="pick w3">${[["metin",L("Metin","Text")],["cumle",L("Cümleler","Sentences")],["dene",L("Kendin yaz","Write it")]].map(([v,t])=>`<button data-a="gview" data-v="${v}" aria-pressed="${gv==v}">${t}</button>`).join("")}</span>${X[gv]()}
  ${e.raw?`<div class="gd"><details><summary>${L("Türkçe anlattığın","What you wrote in Turkish")}${svg("go")}</summary><p class="mut" lang="tr" style="white-space:pre-wrap">${esc(e.raw)}</p></details></div>`:""}<div class="row"><button class="lnk" data-a="gedit">${L("Yeniden yaz","Rewrite")}</button><button class="lnk del" data-a="gdel">${L("Sil","Delete")}</button></div>`}

/* ---- ekranlar ---- */
const task=k=>k=="water"?"A quick review of your words":days[day()]?.f?"5 more new words":`${newLeft()||5} new words, about ${Math.max(3,Math.round((newLeft()||5)*.7))} minutes`;
let tapN=0;
function home(){const d=days[day()]||{},n=care(),a=PET.age(n),nx=PET.AGES[a+1],h=new Date().getHours(),nm=esc(pet?.name||"Lili"),y=day(-1);
  const miss=pet&&pet.born<=y&&!full(y)&&!d.f&&!d.s,late=h>=21||h<5,m=d.c?"joy":miss?"sad":late?"sleep":"",k=!d.f?"food":!d.s?"water":"";
  const l=PET.line(d.c?"joy":miss?"sad":late&&!tapN?"sleep":k,a,new Date().getDate()+tapN),sv=k&&saved(k);
  const T=(id,ic,t,on,act)=>`<button class="need ${on?"on":""}" data-a="${act}" ${act=="page"?`data-id="${t=="Talk"?"konus":"oyunlar"}"`:""}><i>${svg(on?"ok":ic)}</i><b>${t}</b><span>${on?"Done":id}</span></button>`;
  const g=PET.GIFTS.find(x=>x[0]>n),nt=h>=20||h<6;
  return `<section class="tank ${nt?"nt":""}">${PET.scene(n,nt)}<div class="say"><button data-a="lili" data-t="${esc(l)}" lang="en">${esc(l)}</button></div><button class="pat" data-a="pat" aria-label="Pet ${nm}">${PET.draw(a,m)}</button><i class="bub"></i><i class="bub"></i><i class="bub"></i></section>
  <div class="row sp who"><span><b>${nm}</b><span class="mut">${PET.AGES[a][1]}</span></span><span class="mut sm">${nx?`${nx[1]} in ${nx[0]-n} ${nx[0]-n==1?"day":"days"}`:`${n} days together`}</span></div>${nx?bar((n-PET.AGES[a][0])/(nx[0]-PET.AGES[a][0])*100):""}${g?`<p class="gift">${svg("gift")}<span>Next for the tank: ${g[1]} in ${g[0]-n} ${g[0]-n==1?"day":"days"}</span></p>`:""}
  <button class="btn volt feed" data-a="${k||"food"}"><span><b>${sv?"Continue":k=="water"?"Change the water":k?`Feed ${nm}`:"Give a snack"}</b><small>${sv?"Pick up where you left off":task(k||"food")}</small></span></button>
  <div class="needs">${T("New words","bowl","Food",d.f,"food")}${T("Review","drop","Water",d.s,"water")}${T("Speak","talk","Talk",d.t,"page")}${T("Bonus","play","Play",d.g,"page")}</div>`}
/* hatırlatma */
const remO=()=>{const q=run(),t=day();let l="";for(const k in days)if(k<=t&&k>l&&full(k))l=k;return {on:!!opt.rem,hour:opt.remh??20,done:full(t),name:pet?.name||"Lili",s:q.s,last:l}};
const remSync=f=>pet?WEB.push.sync(remO(),f):Promise.resolve(false);
async function remOn(){const nm=pet?.name||"Lili",c=WEB.push.can();
  if(c!="ok"){toast(c=="install"?"Add the app to your home screen first, then turn this on there.":c=="denied"?"Notifications are blocked. Allow them for Lilivolt in your phone settings.":"This browser does not support notifications.");return}
  let p;try{p=await Notification.requestPermission()}catch{}
  if(p!="granted"){draw();toast(p=="denied"?"Notifications are blocked. Allow them for Lilivolt in your phone settings.":"Notifications were not allowed.");return}
  opt.rem=true;saveOpt();busy.add("rem");draw();const ok=await remSync(true);busy.delete("rem");if(!ok){opt.rem=false;saveOpt();WEB.push.off()}draw();toast(ok?`${nm} will remind you at ${opt.remh??20}:00`:off()?"You need internet to turn this on.":"Could not turn on reminders. Try again in a moment.")}
const remCard=()=>opt.rem||opt.remx||care()<1||!["ok","install"].includes(WEB.push.can())?"":`<section class="rem"><div class="row"><span class="num p">${svg("bell")}</span><div class="g"><b>Shall ${esc(pet?.name||"Lili")} remind you?</b><p class="mut sm">One short message a day, only if you have not studied yet.</p></div></div><div class="row"><button class="btn sml g" data-a="remon" ${busy.has("rem")?"disabled":""}>${busy.has("rem")?"Turning on…":"Yes, remind me"}</button><button class="btn alt sml g" data-a="remno">Not now</button></div></section>`;
/* seviye yolu: her durak 5 kelime, üç durakta bir oyun molası, sonunda büyük test */
let pathU="";
function path(){const U=DECKS.filter(inLev),id=pathU&&inLev(DECK[pathU])?pathU:curU(),d=DECK[id],S=stops(d),c=S.findIndex(l=>!seenAll(l)),i=U.findIndex(x=>x.id==id),all=c<0,X=[0,44,66,44,0,-44,-66,-44];let n=0;
  const node=(cls,ic,act,x,lab,sub,dis)=>`<li ${cls=="now"?'class="nw"':""} style="--x:${X[n++%8]}px"><button class="stop ${cls}" data-a="${act}" ${x} aria-label="${lab}" ${dis?"disabled":""}>${ic}</button>${sub||""}</li>`;
  return `${head("Path")}<div class="row pu"><button class="ico" data-a="pu" data-id="${U[i-1]?.id||""}" aria-label="Previous unit" ${i>0?"":"disabled"}>${svg("back")}</button><div class="g"><h2>${uname(d)}</h2><p class="mut sm">${utopic(d)}</p></div><button class="ico" data-a="pu" data-id="${U[i+1]?.id||""}" aria-label="Next unit" ${i<U.length-1?"":"disabled"}>${svg("go")}</button></div>${bar(S.filter(seenAll).length/S.length*100)}
  <ol class="path"><i class="bub"></i><i class="bub"></i><i class="bub"></i>${S.map((l,j)=>{const dn=seenAll(l),now=j==c;return node(dn?"dn":now?"now":"",dn?svg("ok"):now?PET.draw(PET.age(care()),""):j+1,"stop",`data-id="${id}" data-i="${j}"`,`Stop ${j+1}, ${dn?"done":now?"start here":"locked"}`,now?'<span class="tip">Start</span>':"",!dn&&!now)+(j%3==2&&j<S.length-1?node("gbr "+(all||j<c?"":"lk"),svg("play"),"ugame",`data-id="${id}"`,"Game break","",!(all||j<c)):"")}).join("")}
  ${node("cup "+(tests[id]?"won":all?"":"lk"),svg("cup"),"exam",`data-id="${id}"`,"Big unit test",`<span class="mut sm">${tests[id]?"Unit complete!":all?"Big test: get 80%":"Big test"}</span>`,!all)}</ol>`}
const V={
bugun(){const D=DECK[curU()],q=run(),m=missed().length;
  return `${head(opt.name?"Hi "+esc(opt.name.split(" ")[0]):"Today")}${home()}
  ${instCard()||remCard()}
  <div class="week" aria-label="Your week">${[-6,-5,-4,-3,-2,-1,0].map(i=>{const d=new Date();d.setDate(d.getDate()+i);const k=ymd(d),on=full(k),f=q.fr.has(k);return `<span class="${on?"on":f?"fz":""} ${i?"":"now"}"><i>${on?svg("ok"):f?svg("snow"):""}</i>${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]}</span>`}).join("")}</div>
  ${q.s?`<p class="fire">${BOLT}${q.s} day streak${q.fr.has(day(-1))&&!full(day())?", saved by your day off":""}</p>`:""}
  ${opt.guide?"":row1("page","kilavuz",'<span class="num y">?</span>',"How does it work?","A two-minute guide")}
  ${row1("tab","yol",`<span class="num">${short(D)}</span>`,uname(D),utopic(D),bar(stops(D).filter(seenAll).length/stops(D).length*100))}
  ${m?row1("missed","",`<span class="num r">${m}</span>`,"Practise your mistakes","Words you missed in tests"):""}
  ${row1("page","ekle",`<span class="num w0">${svg("plus")}</span>`,"Add your own words","Save words you meet in class")}
  <button class="item" data-a="su" aria-pressed="${!!SU.on}"><span class="num w0 ${SU.on?"on":""}">${svg("wave")}</span><span class="g"><b>Water sounds</b><span class="mut sm">${SU.on?SES[SU.on][1]+" is playing, tap to stop":"A calm sound while you study"}</span></span></button>`},
yol:path,
konus(){const L=KD_TALK.LIST,nx=L.findIndex(c=>!talks[c.id]),nm=esc(pet?.name||"Lili");return `${sub("Talk to "+nm)}<p class="mut">${nm} asks, you choose an answer and say it aloud. Finish one to open the next.</p>${L.map((c,i)=>{const dn=talks[c.id],on=dn||i==nx;return `<button class="item" data-a="talk" data-id="${i}" ${on?"":"disabled"}><span class="num ${dn?"full":on?"p":"w0"}">${dn?svg("ok"):on?svg("talk"):svg("lock")}</span><span class="g"><b lang="en">${esc(c.t)}</b><span class="mut sm">${dn?"Done, talk again any time":on?"4 questions, about 2 minutes":"Locked"}</span></span>${svg("go")}</button>`}).join("")}<p class="mut sm">When you use the microphone, your browser may send your voice to its own speech service (Google on Chrome, Apple on Safari) to turn it into text. The app does not save your voice.</p>`},
uniteler(){return `${head(L("Kelimeler","Words"))}${levPick()}<div class="srch">${svg("find")}<input id="find" type="search" placeholder="${L("Kelime ara","Search words")}" aria-label="${L("İngilizce ya da Türkçe ara","Search in English or Turkish")}" autocomplete="off" value="${esc(find)}"></div><div id="res" style="display:grid;gap:12px">${res()}</div>`},
oyunlar(){return sub(L("Oyunlar","Games"))+levPick()+KD_GAME.view()},
gunluk(){const b=busy.has("gm"),l=Object.entries(diary).sort(([,a],[,c])=>a.date<c.date?1:a.date>c.date?-1:c.at-a.at);
  return `${head(L("Günlük","Diary"))}<h2>${L("Bugün neler yaptın?","What did you do today?")}</h2><p class="mut">${L("Türkçe anlat, İngilizce günlük taslağın çıksın. Klavyendeki mikrofonla konuşarak da anlatabilirsin.","Write about your day in Turkish and get an English draft. You can also speak with the microphone on your keyboard.")}</p>
  <input type="date" id="gdate" aria-label="${L("Hangi gün?","Which day?")}" value="${esc(gd.date||day())}" ${b?"disabled":""}>
  <textarea id="gtext" lang="tr" aria-label="${L("Günün","Your day")}" maxlength="6000" style="min-height:170px" placeholder="Sabah derse gittim. Sonra takım toplantısına katıldım." ${b?"disabled":""}>${esc(gd.text)}</textarea>
  <button class="btn" data-a="gfast" ${b?"disabled":""}>${b?L("Hazırlanıyor…","Preparing…"):L("İngilizce taslağı çıkar","Get the English draft")}</button>
  <button class="btn alt" data-a="gself" ${b?"disabled":""}>${L("İngilizcesini kendim yazacağım","I'll write the English myself")}</button><p class="mut sm">${L("Cümlelerini noktayla ayır. Taslak için metnin MyMemory çeviri servisine gönderilir, özel bilgilerini yazma.","End each sentence with a full stop. For a draft, your text is sent to the MyMemory translation service, so leave out private details.")}</p>
  ${gd.edit?`<button class="lnk" data-a="gcancel">${L("Düzenlemekten vazgeç","Cancel editing")}</button>`:""}
  ${l.length?`<h2>${L("Günlüğüm","My diary")}</h2>${l.map(([i,x])=>`<button class="item" data-a="gopen" data-id="${i}"><span class="num">${+x.date.slice(8)}</span><span class="g" lang="en"><b>${esc(x.title)}</b><span class="mut sm">${enDate(x.date)}</span></span>${svg("go")}</button>`).join("")}`:""}`},
ekle(){const l=mine().reverse().filter(w=>!w.src||w.added==day()).sort((a,b)=>a.added<b.added?1:a.added>b.added?-1:0);
  return `${sub(L("Kelime ekle","Add words"))}<form id="addform" style="display:grid;gap:12px"><label class="mut" for="draft">${L("Bugün karşına çıkan, bilmediğin kelimeleri yaz. Araya virgül koy.","Type the words you didn't know today. Put a comma between them.")}</label><textarea id="draft" lang="en" autocapitalize="none" placeholder="bridge, borrow, look forward to"></textarea><button class="btn">${L("Ekle","Add")}</button></form>
  ${l.length?`<h2>${L("Son eklediklerin","Recently added")}</h2>${list(l.slice(0,60))}`:""}`},
ben(){const c={yes:0,mid:0,no:0};for(const i in words)c[status(i)]++;const D=Object.values(days),S=k=>D.reduce((a,d)=>a+(d[k]||0),0),q=S("q"),ok=S("ok");
  return `${head(L("İlerleme","Progress"))}<div class="nums">${[[c.yes,L("Biliyorsun","Known")],[c.mid+c.no,L("Öğreniyorsun","Learning")],[q?"%"+Math.round(ok/q*100):"0",L("Doğru cevap","Correct")],[streak(),L("Gün üst üste","Day streak")],[care(),"Days with "+esc(pet?.name||"Lili")],[Object.keys(tests).length,"Units passed"],[Object.keys(talks).length,"Conversations"],[S("g"),L("Oynanan oyun","Games played")],[Object.keys(diary).length,L("Günlük yazısı","Diary entries")]].map(([n,t])=>`<div><b>${!String(n).startsWith("%")?n:n.slice(1)+"%"}</b>${t}</div>`).join("")}</div>
  <h2>${L("Ünitelerin","Your units")}</h2><div class="set">${DECKS.map(d=>`<button class="row" style="width:100%" data-a="unit" data-id="${d.id}"><span style="width:7.5em" class="sm"><b>${uname(d)}</b></span><span class="g">${bar(pct(d.words))}</span><span class="sm mut" style="width:3em;text-align:right">${L("%"+pct(d.words),pct(d.words)+"%")}</span></button>`).join("")}</div>`},
ayarlar(){return `${sub(L("Ayarlar","Settings"))}
  <div class="set"><div class="row sp"><span>${L("Tema","Theme")}</span>${pick("tema",[["",L("Otomatik","Auto")],["light",L("Açık","Light")],["dark",L("Koyu","Dark")]])}</div></div>
  <h2>${L("Çalışma","Study")}</h2><div class="set">${levPick().replace(' class="mut"',"")}<div class="row sp"><span>${L("Günlük yeni kelime","New words per meal")}</span>${pick("nw",[[5,"5"],[10,"10"],[15,"15"]])}</div>${tts?`<div class="row sp"><span>${L("Okuma hızı","Voice speed")}</span>${pick("rate",[[.75,L("Yavaş","Slow")],[1,"Normal"]])}</div><div class="row sp"><span>${L("Kelimeyi kendisi okusun","Read words aloud")}</span>${pick("auto",[[true,L("Açık","On")],[false,L("Kapalı","Off")]])}</div>`:""}<div class="row sp"><span>${L("Ses efektleri","Sound effects")}</span>${pick("fx",[[true,L("Açık","On")],[false,L("Kapalı","Off")]])}</div></div>
  <h2>${L("Adın","Your name")}</h2><form data-f="name" class="row"><input class="g" id="sname" maxlength="40" autocomplete="given-name" aria-label="${L("Adın","Your name")}" placeholder="${L("Adın","Your name")}" value="${esc(opt.name)}"><button class="btn sml">${L("Kaydet","Save")}</button></form><p class="mut sm">${L("İsteğe bağlı. Yalnızca geliştirici görür.","Optional. Only the developer, Emirhan Cankurt, sees it, together with your device model and install date. Clear it and save to remove it.")}</p>
  <h2>Reminders</h2><div class="set"><div class="row sp"><span>Daily reminder</span><span class="pick"><button data-a="remon" aria-pressed="${!!opt.rem}" ${busy.has("rem")?"disabled":""}>On</button><button data-a="remoff" aria-pressed="${!opt.rem}">Off</button></span></div>${opt.rem?`<div class="row sp"><span>Time</span><select id="remh" aria-label="Reminder time">${Array.from({length:17},(_,i)=>i+7).map(h=>`<option value="${h}" ${h==(opt.remh??20)?"selected":""}>${h}:00</option>`).join("")}</select></div>`:""}</div><p class="mut sm">At most one message a day, and none if you have already studied. To send it, your notification address, time zone, chosen time and whether today is done are kept on our server. Turning it off deletes them.</p>
  <h2>Your axolotl</h2><form data-f="pet" class="row"><input class="g" id="pname" maxlength="16" autocomplete="off" aria-label="Your axolotl's name" value="${esc(pet?.name||"Lili")}"><button class="btn sml">Save</button></form>
  <h2>${L("Yardım","Help")}</h2>${row1("page","kilavuz",'<span class="num y">?</span>',L("Kullanım kılavuzu","User guide"),L("Her özellik kısaca","Every feature in short"))}${row1("shareapp","",`<span class="num v">${svg("send")}</span>`,L("Arkadaşlarına gönder","Share with friends"),L("Uygulamanın linkini paylaş","Send them the app link"))}${WEB.install()?`<button class="btn" data-a="showinst">${L("Uygulamayı yükle","Install the app")}</button>`:""}
  <h2>${L("Su sesi","Water sounds")}</h2><div class="snd">${Object.entries(SES).map(([k,n])=>`<button data-a="ses" data-k="${k}" aria-pressed="${SU.on==k}">${svg("wave")}<span>${L(...n)}</span></button>`).join("")}</div>
  <div class="set"><label class="row sp"><span>${L("Ses düzeyi","Volume")}</span><input type="range" id="vol" min="0.05" max="1" step="0.05" value="${opt.vol}"></label><div class="row sp"><span>${L("Kapanma süresi","Sleep timer")}</span>${pick("suT",[[15,L("15 dk","15 min")],[30,L("30 dk","30 min")],[0,L("Yok","Off")]])}</div></div>
  <h2>${L("Yedek","Backup")}</h2><p class="mut">${L("Kelimelerin ve günlüğün yalnızca bu cihazda durur. Telefon değiştirirken yedeği indir, yenisinde yükle.","Your words and diary stay on this device only. When you change phones, download a backup and load it on the new one.")}</p><div class="row"><button class="btn alt sml g" data-a="save">${L("Yedeği indir","Download")}</button><button class="btn alt sml g" data-a="load">${L("Yedeği yükle","Load")}</button></div>
  <h2>${L("Geliştirici","Developer")}</h2><a class="item" href="${LI}" target="_blank" rel="noopener"><span class="num in0">in</span><span class="g"><b>Emirhan Cankurt</b><span class="mut sm">${L("LinkedIn profilini aç","Open LinkedIn profile")}</span></span>${svg("go")}</a><p class="mut sm">${L("Güncellemeler kendiliğinden gelir, yeniden yüklemen gerekmez.","Updates arrive by themselves. You never need to install again.")}</p>`},
kilavuz(){const G=GUIDE;
  return `<div class="row sp"><button class="ico" data-a="back" aria-label="${L("Geri","Back")}">${svg("back")}</button></div><div class="gd"><h1>${G.h}</h1><p class="mut">${G.p}</p>${G.s.map(([t,p],i)=>`<details ${i?"":"open"}><summary>${t}${svg("go")}</summary>${p.map(x=>`<p>${x}</p>`).join("")}</details>`).join("")}</div>${credit()}`},
unite(id){const d=DECK[id],u=unseen(id).length,k=d.words.filter(w=>status(w.id)=="yes").length;
  return `${sub(uname(d))}<p class="mut">${utopic(d)}. ${L(`${d.words.length} kelimenin ${k} tanesini biliyorsun.`,`You know ${k} of ${d.words.length} words.`)}</p>${bar(pct(d.words))}
  <div class="row"><button class="btn g" data-a="learn" data-id="${id}">${u?L("Yeni öğren","Learn new"):L("Tekrar et","Review")}</button><button class="btn alt g" data-a="test" data-id="${id}">${L("Test çöz","Take a test")}</button></div>
  <button class="btn alt" data-a="ugame" data-id="${id}">${L("Bu üniteyle oyun oyna","Play games with this unit")}</button>
  ${opt.unit==id?"":`<button class="lnk" data-a="cur" data-id="${id}">${L("Günlük kelimelerim bu üniteden gelsin","Use this unit for my daily words")}</button>`}
  ${list(d.words.map(w=>get(w.id)))}<div class="key">${["","no","mid","yes"].map(s=>`<span><i class="dot ${s}"></i>${stn(s)}</span>`).join("")}</div>`}
};
function res(){const f=find.trim().toLocaleLowerCase("tr"),f2=find.trim().toLowerCase();
  if(!f)return row1("page","ekle",`<span class="num w0">${svg("plus")}</span>`,L("Kelime ekle","Add your own words"),L("Listende olmayan kelimeler için","For words that are not on the list"))+DECKS.filter(inLev).map(d=>{const p=pct(d.words);return ({u1:`<h2>${L("Ders kitabı","Coursebook")}</h2>`,ev:`<h2>${L("B1 kelime paketleri","B1 word packs")}</h2>`,b2:`<h2>${L("B2 kelime paketleri","B2 word packs")}</h2>`}[d.id]||"")+row1("unit",d.id,`<span class="num ${p==100?"full":""}">${short(d)}</span>`,uname(d),utopic(d),p?bar(p):"")}).join("");
  const ids=new Set([...Object.keys(words),...BANK.keys()]),l=[...ids].map(get).filter(w=>w.w.toLowerCase().includes(f2)||w.tr.toLocaleLowerCase("tr").includes(f)).slice(0,60);
  return l.length?list(l):`<p class="mut">${L(`“${esc(find)}” listende yok.`,`“${esc(find)}” is not on your list.`)}</p><button class="btn" data-a="addfind">${L("Kelimelerime ekle","Add to my words")}</button>`}

function sheet(id){const w=get(id),s=status(id),r=wr[id];if(!w)return "";
  return `<div class="in"><div class="row" style="align-items:flex-start"><div class="g"><p class="word" lang="en">${esc(w.w)}</p>${POS[w.pos]?`<p class="mut">${L(...POS[w.pos])}</p>`:""}</div>${hear(w.w)}<button class="ico" data-a="back" aria-label="${L("Kapat","Close")}">${svg("x")}</button></div>
  ${w.tr&&!r?.edit?`<p class="mean" lang="tr">${esc(w.tr)}</p>`:busy.has(id)?`<p class="mut">${L("Anlamı aranıyor…","Looking it up…")}</p>`:`<form data-f="tr" data-id="${id}" class="row"><input class="g" id="trin" lang="tr" aria-label="${L("Türkçesi","Turkish meaning")}" placeholder="${L("Türkçesini yaz","Type the Turkish meaning")}" value="${esc(w.tr)}"><button class="btn sml">${L("Kaydet","Save")}</button></form>`}
  ${synH(w)}${exs(w)}${w.tip?`<p class="mut">${esc(w.tip)}</p>`:""}
  <div class="st" role="group" aria-label="${L("Ne kadar biliyorsun?","How well do you know it?")}">${[["no",L("Bilmiyorum","Don't know")],["mid",L("Zorlandım","Not sure")],["yes",L("Biliyorum","I know it")]].map(([v,n])=>`<button class="${v}" data-a="mark" data-id="${id}" data-s="${v}" aria-pressed="${s==v}">${n}</button>`).join("")}</div>
  ${r?.open?`<form data-f="cum" data-id="${id}" style="display:grid;gap:10px"><label for="cum">${L("Bu kelimeyle bir cümle yaz","Write a sentence with this word")}</label><textarea id="cum" lang="en" style="min-height:90px">${esc(r.text)}</textarea><button class="btn" ${busy.has("c")?"disabled":""}>${busy.has("c")?L("Bakılıyor…","Checking…"):L("Kontrol et","Check")}</button><p class="mut sm">${L("Cümlen LanguageTool servisine gönderilir. Açıklamalar İngilizcedir.","Your sentence is sent to LanguageTool.")}</p></form>${r.res?`<div class="fixed" aria-live="polite"><b>${r.res.ok?L("Doğru görünüyor","Looks correct"):L("Şöyle olabilir","Try this")}</b><p lang="en">${esc(r.res.fixed)}</p><p class="sm">${esc(r.res.note)}</p></div>`:""}`
  :`<div class="row" style="flex-wrap:wrap"><button class="btn alt sml" data-a="write" data-id="${id}">${L("Cümle yaz","Write a sentence")}</button>${words[id]&&!w.src?`<button class="lnk" data-a="edit" data-id="${id}">${L("Düzenle","Edit")}</button><button class="lnk" data-a="again" data-id="${id}">${L("Yeniden ara","Look up again")}</button><button class="lnk del" data-a="del" data-id="${id}">${L("Sil","Delete")}</button>`:""}</div>`}</div>`}

/* ---- gezinme: telefonun geri tuşu da çalışır ---- */
const R=()=>history.state?.tab?history.state:{tab:"bugun"};
const to=(s,rep)=>{history[rep?"replaceState":"pushState"](s,"",(s.page?"#"+s.page:s.unit?"#unite-"+s.unit:s.gid?"#gunluk":"#"+s.tab));draw()};
const back=()=>history.length>1&&(R().unit||R().over||R().page||R().gid)?history.back():to({tab:R().tab},true);
let shown="";
function draw(){const r=R(),v=$("view"),a=document.activeElement,keep={};
  for(const i of document.querySelectorAll("#view textarea,#sheet input,#sheet textarea"))if(i.value!=i.defaultValue)keep[i.id]=i.value;const fid=a?.id;
  const g=diary[r.gid]?r.gid:"",k=r.page||r.unit||g||r.tab;v.innerHTML=r.page?V[r.page]():r.unit?V.unite(r.unit):g?entry(g):V[r.tab]();
  $("nav").innerHTML=NAV.map(([i,t,c])=>`<button data-a="tab" data-id="${i}" ${r.tab==i?'aria-current="page"':""}>${svg(c)}${L(...t)}</button>`).join("");
  v.classList.remove("enter");if(k!=shown){scrollTo(0,r.y||0);shown=k;void v.offsetWidth;v.classList.add("enter")}
  const sh=$("sheet");if(r.word&&get(r.word)){const y=sh.scrollTop;$("toast").parentNode==sh&&document.body.append($("toast"));sh.innerHTML=sheet(r.word);if(!sh.open)sh.showModal();sh.scrollTop=y}else if(sh.open){document.body.append($("toast"));sh.close();sh.innerHTML=""}
  for(const i in keep)if($(i))$(i).value=keep[i];if(fid&&$(fid)&&document.activeElement!=$(fid))$(fid).focus({preventScroll:true});
  if(r.over!="ses"&&ses)ses=null;$("ses").hidden=!ses;if(r.over!="oyun"&&KD_GAME.on)KD_GAME.stop();$("game").hidden=!KD_GAME.on;if(r.over!="talk"&&KD_TALK.on)KD_TALK.stop();$("talk").hidden=!KD_TALK.on;lockY();WEB.ready?.()}
const lockY=()=>{document.body.style.overflow=ses||KD_GAME.on||KD_TALK.on||!$("inst").hidden||!$("hos").hidden?"hidden":""};
addEventListener("popstate",draw);

/* ---- çalışma ---- */
const KIND=b=>b<1?["mean","gap","rev"]:b<2?["gap","rev",tts?"listen":"rev"]:["type","gap",tts?"listen":"rev","type"];
const ques=(w,i)=>{const l=KIND(w.box||0);let k=l[(i+(w.ok||0))%l.length];if(k=="gap"&&!w.ex.some(e=>/\*.+?\*/.test(e)))k="rev";return {id:w.id,w:w.w,tr:w.tr,pos:w.pos,ex:w.ex,ext:w.ext||[],syn:w.syn||"",src:w.src||"",k}};
function start(news,old,mode,x){const L=news.map(w=>({...ques(get(w.id),0),k:"learn"})),Q=shuffle([...news.map(w=>get(w.id)),...old]).map(ques);
  const st=[];for(let i=0;i<L.length;i+=5){st.push(...L.slice(i,i+5));if(L.length>5)st.push(...shuffle(L.slice(i,i+5)).map((x,j)=>ques(get(x.id),j)))}
  if(L.length>5){const s=new Set(L.map(x=>x.id));st.push(...Q.filter(x=>!s.has(x.id)))}else st.push(...Q);
  if(!st.length)return;ses={v:1,day:day(),at:Date.now(),unit:x||"",st,i:0,mode,right:0,asked:0,learned:0,bad:[],done:null};prep();to({...R(),over:"ses"},R().over=="ses");drawS()}
// yarıda kalan mama ve su aynı gün kaldığı yerden sürer
const SV=m=>m=="food"||m=="water";
const keepS=()=>{if(ses&&SV(ses.mode))try{localStorage.setItem("kd_ses_"+ses.mode,JSON.stringify(ses))}catch{}};
const dropS=m=>{try{localStorage.removeItem("kd_ses_"+m)}catch{}};
function saved(m){try{const q=JSON.parse(localStorage.getItem("kd_ses_"+m)||"null");if(!q)return null;
  if(q.v!==1||q.mode!=m||!Array.isArray(q.st)||!(q.i<q.st.length)||q.day!=day()&&!(q.day==day(-1)&&Date.now()-q.at<108e5)||!q.st.every(x=>get(x.id)&&(x.k!="learn"||q.st.indexOf(x)<q.i||!words[x.id]))){dropS(m);return null}return q}catch{dropS(m);return null}}
function resume(m){const q=saved(m);if(!q)return false;ses=q;if(!q.st[q.i].opts&&!q.done)prep();to({...R(),over:"ses"},R().over=="ses");drawS();return true}
function finS(){const q=ses;if(q.fin)return;q.fin=true;const a=PET.age(care());
  if(SV(q.mode)){dropS(q.mode);bump(d=>{const c=d.c;d[q.mode=="food"?"f":"s"]=1;if(d.f&&d.s){d.c=1;q.full=!c}});if(PET.age(care())>a)q.up=true;remSync()}
  if(q.mode=="exam"&&q.asked&&q.right/q.asked>=.8){q.pass=!tests[q.unit];tests[q.unit]=1;save()}}
const strip=s=>plain(s).toLowerCase();
function prep(){const q=ses,it=q.st[q.i];q.done=null;if(!it)return;if(it.k=="learn"){if(opt.auto)say(it.w);return}if(it.k=="type")return;
  const f=it.k=="mean"?"tr":"w",seen=new Set([it.w.toLowerCase(),it.tr]),o=[];
  for(const x of shuffle(ALL.filter(x=>x.src!=it.src||it.k!="gap")).sort((a,b)=>(b.pos==it.pos)-(a.pos==it.pos))){if(o.length==3)break;if(seen.has(x.w)||seen.has(x.tr)||same(x.tr,it.tr))continue;seen.add(x.tr);o.push(x[f])}
  it.opts=shuffle([it[f],...o]);it.a=it[f];const g=it.ex.map((e,i)=>[e,EXTR.get(e)||it.ext[i]||""]).filter(e=>/\*.+?\*/.test(e[0]));it.s=g.length?g[Math.floor(Math.random()*g.length)]:["",""];if(it.k=="listen")say(it.w)}
const norm=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/^to /,"").replace(/[.!?]/g,"").replace(/\s+/g," ").trim();
function near(a,b){if(Math.abs(a.length-b.length)>1||b.length<4)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;return a.slice(i+1)==b.slice(i+1)||a.slice(i)==b.slice(i+1)||a.slice(i+1)==b.slice(i)||(a[i]==b[i+1]&&a[i+1]==b[i]&&a.slice(i+2)==b.slice(i+2))}
function answer(v){const q=ses,it=q?.st[q.i];if(!it||q.done||it.k=="learn")return;let ok=v===it.a,close=false;
  if(it.k=="type"){const g=norm(v);ok=g==norm(it.w);close=!ok&&near(g,norm(it.w))}
  q.done={v,ok,close};
  if(!it.again){q.asked++;if(ok)q.right++;else if(!close)q.bad.push(it.id);const o=words[it.id];
    if(!o&&!ok&&!close){words[it.id]={...fresh(get(it.id)),bad:1,due:day(1)}}
    else if(o&&!o.known){const n={...o,ok:(o.ok||0)+(ok?1:0),bad:(o.bad||0)+(ok||close?0:1)};
      if(ok&&o.due<=day()){n.box=Math.min(5,o.box+1);n.due=day(STEP[n.box])}else if(close&&o.due<=day())n.due=day(1);else if(!ok&&!close){n.box=0;n.due=day(1)}words[it.id]=n}
    bump(d=>{d.q++;if(ok)d.ok++})}
  if(!ok&&(it.again||0)<2)q.st.push({...it,again:(it.again||0)+1,k:it.k=="type"?"type":"mean"});
  navigator.vibrate?.(ok?15:[30,40,30]);fx(ok?"ok":"no");drawS()}
const T={mean:["Türkçesi hangisi?","What does it mean?"],gap:["Boşluğa ne gelir?","What goes in the gap?"],rev:["İngilizcesi hangisi?","Which is the English word?"],listen:["Ne duydun?","What did you hear?"],type:["İngilizcesini yaz","Type it in English"]};
function drawS(){const q=ses,el=$("ses");if(!q)return;const it=q.st[q.i],d=q.done;el.scrollTop=0;
  if(!it){finS();const m=[...new Set(q.bad)].map(get).filter(Boolean),d=days[day()]||{},nm=esc(pet?.name||"Lili"),n=care(),ag=PET.age(n),nx=!SV(q.mode)?"":!d.f?"food":!d.s?"water":"";
    const H=q.up?`${nm} is ${["a baby","a child","a teen","an adult"][ag]} now!`:q.full?`${nm} is happy!`:q.mode=="food"?"Yum, thank you!":q.mode=="water"?"Ah, so fresh!":q.mode=="exam"?tests[q.unit]&&q.right/q.asked>=.8?"Unit complete!":"Almost there":q.bad.length?"Done, nice work":"All correct!";
    // bitiş sahnesi: yemek yeme, su tazeleme, büyüme; konfeti gün ya da ünite tamamlanınca
    const bad=q.mode=="exam"&&!(q.right/q.asked>=.8),gf=q.full&&PET.GIFTS.find(x=>x[0]==n);
    const scn=(q.full||q.pass?party():"")+(q.mode=="water"?'<div class="wash"></div>':"")+(q.up?`<div class="evo"><div class="o">${PET.draw(ag-1)}</div><div class="n">${PET.draw(ag,"joy")}</div></div>`:`<div class="sc">${q.mode=="food"?[0,1,2,3,4,5].map(i=>`<i class="pel" style="--i:${i}"></i>`).join(""):""}<div id="scp">${PET.draw(ag,q.mode=="food"?"eat":bad?"sad":"joy")}</div></div>`);
    fx("end");if(q.mode=="food"&&!q.up)setTimeout(()=>{if(ses===q&&$("scp"))$("scp").innerHTML=PET.draw(ag,"joy")},2300);
    el.innerHTML=`<div class="mid0"><div class="end">${scn}<h1>${H}</h1><p class="mut">${[q.learned?`${q.learned} new ${q.learned==1?"word":"words"} learned`:"",q.asked?`${q.right} of ${q.asked} correct`:""].filter(Boolean).join(", ")}${q.mode=="exam"&&!(q.right/q.asked>=.8)?". You need 80% to pass, try again any time":""}</p>${q.full||q.up?`<p class="fire">${BOLT}${streak()} day streak</p>`:""}${gf?`<p class="fire">New in the tank: ${gf[1]}!</p>`:""}</div>${m.length?`<div><h2 style="margin-bottom:10px">These come back tomorrow</h2><div class="list">${m.map(w=>`<div class="w"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut">${esc(w.tr)}</span></span>${hear(w.w)}</div>`).join("")}</div></div>`:""}</div><div class="foot"><div>${nx?`<button class="btn" data-a="${nx}">${nx=="water"?"Now change the water":`Now feed ${nm}`}</button><button class="btn alt" data-a="back">Later</button>`:'<button class="btn" data-a="back">Done</button>'}</div></div>`;return}
  keepS();
  const top=`<div class="top"><button class="ico" data-a="back" aria-label="${L("Çalışmadan çık","Stop studying")}">${svg("x")}</button>${bar(q.i/q.st.length*100)}${suBtn()}</div>`;
  if(it.k=="learn"){el.innerHTML=top+`<div class="mid0 ${d?"":"new"}"><div class="face"><p class="mut">${L("Yeni kelime","New word")}</p>${hear(it.w,"big")}<p class="word" lang="en">${esc(it.w)}</p><p class="mean">${esc(it.tr)}</p>${synH(it)}</div>${exs(it,2)}</div><div class="foot"><div><button class="btn" data-a="learned">${L("Öğrendim, devam","Got it, next")}</button><button class="btn alt" data-a="knew">${L("Bunu zaten biliyordum","I already knew this")}</button></div></div>`;return}
  const F={mean:()=>`<p class="word" lang="en">${esc(it.w)}</p>`,gap:()=>`<p class="word" lang="en">${d?hi(it.s[0]):gap(it.s[0])}</p>${it.s[1]?`<p class="mut">${esc(it.s[1])}</p>`:""}`,rev:()=>`<p class="word">${esc(it.tr)}</p>`,listen:()=>hear(it.w,"big")+(d?`<p class="word" lang="en">${esc(it.w)}</p>`:""),type:()=>`<p class="word">${esc(it.tr)}</p><p class="mut">${L("İlk harfi","Starts with")} <b lang="en">${esc(it.w[0])}</b>, ${it.w.replace(/[^a-z]/gi,"").length} ${L("harf","letters")}</p>`};
  el.innerHTML=top+`<div class="mid0 ${d?"":"new"}"><div class="face ${it.k=="gap"?"snt":""}"><p class="mut">${it.again?L("Bir daha deneyelim","Let's try again"):L(...T[it.k])}</p>${F[it.k]()}</div>${it.k=="type"?`<form data-f="type"><input id="tin" lang="en" aria-label="${L("Cevabın","Your answer")}" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(d?.v)}" ${d?"disabled":""}>${d?"":'<button class="btn" style="margin-top:12px">'+L("Kontrol et","Check")+'</button>'}</form>`:`<div class="opts">${it.opts.map((o,i)=>`<button data-a="ans" data-i="${i}" ${d?"disabled":""} class="${d?o===it.a?"r":o===d.v?"x":"":""}" ${it.k!="mean"?'lang="en"':""}>${esc(o)}</button>`).join("")}</div>`}</div>
  ${d?`<div class="foot ${d.ok?"ok":"no"}"><div class="fp">${PET.draw(PET.age(care()),d.ok?"joy":"sad")}</div><div aria-live="polite"><h2>${d.ok?L("Doğru!","Correct!"):d.close?L("Çok yakın, yazımına bak","So close, check the spelling"):L("Olmadı","Not quite")}</h2><p><b lang="en">${esc(it.w)}</b>: ${esc(it.tr)}</p>${!d.ok&&it.ex[0]&&it.k!="gap"?`<p lang="en">${hi(it.ex[0])}</p>`:""}<button class="btn" id="nx" data-a="next">${L("Devam","Next")}</button></div></div>`:""}`;
  if(d)$("nx").focus({preventScroll:true});else $("tin")?.focus()}

/* ---- kelime ekleme ---- */
function addList(text){const l=[...new Set(text.split(/[,;\n]+/).map(s=>s.trim().replace(/^to /i,"").slice(0,60)).filter(key))].slice(0,30);if(!l.length)return false;const need=[];let n=0;
  for(const s of l){const id=key(s),b=BANK.get(id);if(words[id]&&!words[id].known)continue;words[id]=fresh(b||{w:s.toLowerCase()});n++;if(!b)need.push(id)}
  bump(d=>d.added+=n);toast(n<l.length?L(`${n} eklendi, ${l.length-n} zaten vardı`,`${n} added, ${l.length-n} already there`):L(`${n} kelime eklendi`,`${n} ${n==1?"word":"words"} added`));if(need.length)look(need);draw();return true}
// internet yokken eklenen kelimeler ve günlükler bağlantı gelince tamamlanır
let syncing=false;
async function sync(){if(syncing||off())return;syncing=true;try{
  const w=Object.keys(words).filter(i=>{const x=words[i];return !x.known&&!x.tr&&!x.src&&!x.ex?.length&&(x.nf||0)<3&&!busy.has(i)}).slice(0,10);if(w.length)await look(w,true);
  for(const id of Object.keys(diary).filter(i=>diary[i].wait)){const l=await WEB.draft(diary[id].raw).catch(()=>[]),e=diary[id];if(!e||!l.some(x=>x.en))continue;
    const s=e.s.map(x=>x.en?x:{...x,en:l.find(y=>y.tr==x.tr)?.en||""});putG(id,{...e,s,wait:s.some(x=>!x.en)});toast(L("Günlüğünün İngilizcesi hazır","Your diary draft is ready"));if(!ses&&!KD_GAME.on)draw()}
}finally{syncing=false}}
addEventListener("online",()=>{if(!ses&&!KD_GAME.on)draw();setTimeout(sync,1500)});addEventListener("offline",()=>{if(!ses&&!KD_GAME.on)draw()});
async function look(ids,quiet){if(off()){toast(L("Kaydedildi. Anlamı internet gelince kendiliğinden eklenecek.","Saved. The meaning will be added when you are online."));return}ids.forEach(i=>busy.add(i));let miss=0;
  await Promise.all(ids.map(async i=>{const x=await WEB.lookup(words[i].w).catch(()=>null),o=words[i];busy.delete(i);if(!o)return;if(!x?.tr&&!o.tr){miss++;words[i].nf=(o.nf||0)+1;save()}if(x)put(i,{...o,tr:o.tr||x.tr,pos:o.pos||x.pos,syn:x.syn||o.syn||"",ex:o.ex.length?o.ex:x.ex,ext:o.ex.length?o.ext:x.ext});if(!ses)draw()}));
  if(miss&&!quiet)toast(L(miss+" kelimenin anlamı bulunamadı. Dokunup kendin yazabilirsin.","No meaning found for "+miss+(miss==1?" word":" words")+". Tap to type your own."))}

/* ---- yükleme ekranı ---- */
let skip=false;try{skip=!!sessionStorage.kd_skip}catch{}
let wait=true,state="";
// iPhone'da indirme düğmesi yapılamaz, yükleme Safari'nin Paylaş menüsünden olur. Telefonun dili Türkçeyse adımlar Türkçe yazılır
const IC={more:'<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',menu:'<path d="M5 7h14M5 12h14M5 17h14"/>',dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M8 10H5v11h14V10h-3"/>',plus:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',go:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',ok:'<path d="m5 12.5 4.5 4.5L19 7.5"/>'};
const howBox=(h,st)=>`<div class="how"><b>${h}</b>${st.map(([i,x],n)=>`<div><i>${n+1}</i><span>${x}</span><svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${IC[i]}</svg></div>`).join("")}</div>`;
// Android ve bilgisayar: yükleme düğmesi çıkmadıysa tarayıcıya göre adımlar
const UA=navigator.userAgent,TRK=/^tr/i.test(navigator.language||""),T2=(a,b)=>TRK?a:b,DROID=/Android/i.test(UA),INAPP=/FBAN|FBAV|Instagram|LinkedInApp|Snapchat|Twitter|musical_ly|Bytedance|; wv\)/i.test(UA);
const NOPWA=DROID&&(INAPP||/Firefox|MiuiBrowser|HuaweiBrowser|HeyTapBrowser|VivoBrowser|UCBrowser|DuckDuckGo/i.test(UA)); // yükleme düğmesi hiç gelmeyecek olanlar
const CHROME="intent://"+URL0.slice(8)+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(URL0)+";end";
function otherHow(){const T=T2,copy=`<button class="lnk" data-a="cplink">${T("Linki kopyala","Copy the link")}</button>`,ok=["ok",T("Açılan pencerede <b>Yükle</b> ya da <b>Ekle</b>'ye bas","Tap <b>Install</b> or <b>Add</b> in the window that opens")],had=T("Zaten yüklüyse ana ekranındaki Lilivolt simgesinden aç.","Already installed? Open it from the Lilivolt icon.");
  if(DROID){const sam=!INAPP&&/SamsungBrowser/.test(UA),ff=/Firefox/.test(UA),phone=T("Telefonuna yüklemek için","To install on your phone");
    if(!NOPWA&&!sam&&!/OPR\/|EdgA|YaBrowser/.test(UA))return howBox(phone,[["more",T("Sağ üstteki <b>⋮</b> menüsüne bas","Tap the <b>⋮</b> menu at the top right")],["plus",T("<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'yi seç","Choose <b>Add to Home screen</b> or <b>Install app</b>")],ok])+`<p class="sm">${had}</p>`;
    const st=sam?[["menu",T("Sağ alttaki <b>≡</b> menüsüne bas","Tap the <b>≡</b> menu at the bottom right")],["plus",T("<b>Sayfa ekle</b>, sonra <b>Ana ekran</b>'ı seç","Choose <b>Add page to</b>, then <b>Home screen</b>")],ok]:ff?[["more",T("<b>⋮</b> menüsüne bas","Tap the <b>⋮</b> menu")],["plus",T("<b>Ana ekrana ekle</b> ya da <b>Yükle</b>'yi seç","Choose <b>Add to Home screen</b> or <b>Install</b>")],ok]:[["go",T("Aşağıdaki düğmeyle sayfayı <b>Chrome</b>'da aç","Open the page in <b>Chrome</b> with the button below")],["plus",T("Chrome'da <b>Install the app</b> düğmesine bas","In Chrome, tap <b>Install the app</b>")]];
    return howBox(sam||ff?phone:T("Önce Chrome'da aç","Open it in Chrome first"),st)+`<a class="btn volt" href="${CHROME}">${T("Chrome'da aç","Open in Chrome")}</a>${copy}<p class="sm">${T("Düğme çalışmazsa linki kopyala, Chrome'a yapıştır.","If the button does not work, copy the link and paste it in Chrome.")} ${sam||ff?had:""}</p>`}
  const mac=/Macintosh/.test(UA)&&/Version\//.test(UA),chr=/Chrome\//.test(UA);
  return howBox(T("Bilgisayara yüklemek için","To install on your computer"),mac?[["share",T("Safari'de <b>Paylaş</b> düğmesine tıkla","In Safari, click <b>Share</b>")],["plus",T("<b>Dock'a Ekle</b>'yi seç","Choose <b>Add to Dock</b>")]]:[...(chr?[]:[["go",T("Bu sayfayı <b>Chrome</b> ya da <b>Edge</b>'de aç","Open this page in <b>Chrome</b> or <b>Edge</b>")]]),["plus",T("Adres çubuğunun sağındaki <b>yükle</b> simgesine tıkla","Click the <b>install</b> icon at the right of the address bar")],["ok",T("<b>Yükle</b>'ye tıkla","Click <b>Install</b>")]])+copy+`<p class="sm">${T("Telefonuna yüklemek için linki telefonunda aç.","To install on your phone, open the link there.")} ${had}</p>`}
function iosHow(){const u=navigator.userAgent,t=/^tr/i.test(navigator.language||""),v=+(u.match(/Version\/(\d+)/)||[])[1]||0,chrome=/CriOS|EdgiOS|FxiOS/.test(u),
  inapp=/FBAN|FBAV|Instagram|LinkedInApp|Snapchat|Twitter|musical_ly|Bytedance|GSA\//i.test(u)||!/Safari\//.test(u),T=(a,b)=>t?a:b,ad=T("Ana Ekrana Ekle","Add to Home Screen");
  const st=inapp?[["dots",T("Sağ üstteki ya da alttaki <b>•••</b> menüsüne bas","Tap the <b>•••</b> menu at the top or bottom")],["go",T("<b>Safari'de Aç</b>'ı seç. Yoksa aşağıdan linki kopyala, Safari'ye yapıştır","Choose <b>Open in Safari</b>. If you cannot find it, copy the link below and paste it in Safari")],["share",T("Safari'de yükleme adımları çıkacak","The next steps will appear in Safari")]]
    :[...(v>=26&&!chrome?[["dots",T("Adres çubuğunun yanındaki <b>•••</b> düğmesine bas","Tap <b>•••</b> next to the address bar")]]:[]),["share",chrome?T("Adres çubuğundaki <b>Paylaş</b> simgesine bas","Tap the <b>Share</b> icon in the address bar"):v>=26?T("<b>Paylaş</b>'a bas","Tap <b>Share</b>"):T("Ekranın altındaki <b>Paylaş</b> simgesine bas","Tap the <b>Share</b> icon at the bottom of the screen")],["plus",T(`Listeyi yukarı kaydır, <b>${ad}</b>'yi seç`,`Scroll through the list and choose <b>${ad}</b>`)],["ok",T("Sağ üstte <b>Ekle</b>'ye bas. Lili ana ekranında!","Tap <b>Add</b> at the top right. Lili is on your home screen!")]];
  return `${howBox(inapp?T("Önce Safari'de aç","Open it in Safari first"):T("iPhone'a yüklemek için","To install on iPhone"),st)}<button class="${inapp?"btn volt":"lnk"}" data-a="cplink">${T("Linki kopyala","Copy the link")}</button><p class="sm">${inapp?"":T(`${ad} görünmüyorsa linki kopyala, Safari'de aç. `,`Cannot see ${ad}? Copy the link and open it in Safari. `)+(Object.keys(words).length?T("Kelimelerin burada kayıtlı. Taşımak için önce Settings'ten yedek al, uygulamada geri yükle.","Your words are saved here. To move them, save a backup in Settings first and restore it in the app."):T("Önce yükle, sonra başla: burada yaptıkların yüklenen uygulamaya geçmez.","Install first, then start: progress made here does not move to the installed app."))}</p>`}
const instCard=()=>WEB.install()&&(WEB.install()!="menu"||DROID)?row1("showinst","",'<span class="num p">'+svg("send")+'</span>',`Install Lilivolt`,`Keep ${esc(pet?.name||"Lili")} on your home screen`):"";
function inst(show){const k=WEB.install(),el=$("inst");if(show!==undefined)skip=!show;
  el.hidden=!k&&state!="done"||skip;lockY();if(el.hidden){hos();return}
  el.classList.toggle("ios",(k=="ios"||k=="menu"&&(!wait||NOPWA))&&state!="done");
  el.innerHTML=`<img src="icon-512.png" alt="" width="128" height="128"><div><h1>Lilivolt</h1><p>${state=="done"?L("Yüklendi. Artık ana ekranındaki Lilivolt simgesinden aç.","Installed. Open it from the Lilivolt icon on your home screen."):L("İngilizce kelimeler, oyunlar ve günlük. Ücretsiz, üyelik yok.","Raise a baby axolotl while you learn English. Free, no account needed.")}</p></div>${state=="done"?"":`<ul class="feat"><li>${svg("book")}${L(`${ALL.length} kelime`,`${ALL.length} words`)}</li><li>${svg("play")}${L("6 oyun","6 games")}</li><li>${svg("pen")}${L("Günlük","Diary")}</li></ul>${k=="button"?`<button class="btn volt" data-a="inst">${L("Uygulamayı yükle","Install the app")}</button>`:k=="ios"?iosHow():wait&&!NOPWA?`<button class="btn volt" disabled>${L("Hazırlanıyor…","Getting ready…")}</button>`:otherHow()}`}<button class="lnk" data-a="skip">${L("Tarayıcıda devam et","Continue in the browser")}</button>${credit("w")}`}
WEB.change=e=>{if(e=="done")state="done";inst();if(!ses&&!KD_GAME.on)draw()};setTimeout(()=>{wait=false;inst()},4000);

// ilk açılış: seviye, ünite, günlük hedef
if(Object.keys(words).length)opt.seen=1;
const hosL=()=>opt.seen?4:0; // eski kullanıcı yalnızca Lili ile tanışır
let hi0=0,eggN=0;
function hos(){const el=$("hos");el.hidden=!!(opt.seen&&pet)||!$("inst").hidden;lockY();if(el.hidden)return;if(hi0<hosL())hi0=4;
  const F=[()=>`<img src="icon-512.png" alt="" width="88" height="88"><h1>${L("Seviyen ne?","What is your level?")}</h1><p class="mut">${L("Kelimeler ve oyunlar buna göre gelir. İstediğin zaman değiştirebilirsin.","Words and games follow your choice. You can change it any time.")}</p><div class="ug lv">${[["b1","B1",L("Günlük konuşma, okul, seyahat","Everyday talk, school, travel")],["b2","B2",L("İş, bilim, akademik İngilizce","Work, science, academic English")],["all","B1 + B2",L("Hepsi karışık","Everything together")]].map(([v,b,t])=>`<button data-a="opt" data-k="level" data-v='"${v}"' aria-pressed="${opt.level==v}"><b>${b}</b><span>${t}</span></button>`).join("")}</div>`,
   ()=>`<h1>${L("Nereden başlayalım?","Where do we start?")}</h1><p class="mut">${opt.level=="b2"?L("Seni en çok ilgilendiren konuyu seç.","Choose the topic that interests you most."):L("Derste olduğun üniteyi seç.","Choose the unit you are studying now.")}</p><div class="ug">${DECKS.filter(d=>inLev(d)&&(opt.level=="b2"||!pack(d)&&d.id!="b2")).map(d=>`<button data-a="opt" data-k="unit" data-v='"${d.id}"' aria-pressed="${opt.unit==d.id}"><b>${short(d)}</b><span>${pack(d)?uname(d):utopic(d)}</span></button>`).join("")}</div>`,
   ()=>`<h1>${L("Günde kaç yeni kelime?","How many new words a day?")}</h1><p class="mut">${L("5 kelime iyi bir başlangıç, birkaç dakika sürer.","5 is a good start and takes a few minutes.")}</p>${pick("nw",[[5,"5"],[10,"10"],[15,"15"]])}`];
  F.push(()=>`<h1>${L("Adın ne?","What is your name?")}</h1><input id="hname" maxlength="40" autocomplete="given-name" aria-label="${L("Adın","Your name")}" placeholder="${L("Adın","Your name")}" value="${esc(opt.name)}"><p class="mut sm">${L("İsteğe bağlı. Yalnızca geliştirici görür.","Optional. Only the developer, Emirhan Cankurt, sees it, together with your device model and install date. Leave it empty to stay anonymous.")}</p>`);
  F.push(()=>eggN<3?`<h1>There is something in the egg</h1><p class="mut">Tap it ${3-eggN} ${eggN==2?"more time":"times"} to help it hatch.</p><button class="egg k${eggN}" data-a="egg" aria-label="Tap the egg">${PET.egg(eggN)}</button>`:`${party()}<div class="meet">${PET.draw(0,"joy")}</div><h1>Meet your baby axolotl</h1><p class="mut">Learn new words to feed it. Review to keep its water fresh. It grows a little every day you do both.</p><label for="hpet"><b>Name</b></label><input id="hpet" maxlength="16" autocomplete="off" value="Lili">`);
  el.innerHTML=`<div class="mid0"><div class="face hs">${F[hi0]()}</div></div><div class="foot"><div>${hi0==4&&eggN<3?"":'<button class="btn" data-a="hos">'}${hi0==4&&eggN<3?"":hi0<4?L("Devam","Next"):L("Başlayalım","Let's go")+"</button>"}${hi0>hosL()?`<button class="lnk" data-a="hosb">${L("Geri","Back")}</button>`:""}</div></div>`}

/* ---- olaylar ---- */
const A={
  hos(){if(hi0==3){const n=$("hname").value.trim().slice(0,40);if(n!=opt.name){opt.name=n;WEB.name(n)}}if(hi0<4)hi0++;else{pet={name:$("hpet").value.trim().slice(0,16)||"Lili",born:day()};save();opt.seen=1;saveOpt();hi0=0}hos();draw()}, hosb(){hi0--;hos()},
  play(b){KD_GAME.start(b.dataset.id)}, gm(b){KD_GAME.act(b)}, ugame(b){opt.gsrc=b.dataset.id;if(!inLev(DECK[opt.gsrc]))opt.level="all";saveOpt();if(R().page!="oyunlar"){history.replaceState({...R(),y:scrollY},"");to({tab:R().tab,page:"oyunlar"})}},
  shareapp(){share(L("İngilizce kelime çalışmak için Lilivolt'u dene:","Try Lilivolt for learning English words:"))},
  page(b){if(b.dataset.id=="kilavuz"){opt.guide=1;saveOpt()}history.replaceState({...R(),y:scrollY},"");to({tab:R().tab,page:b.dataset.id})}, su(){sound(SU.on||opt.su)}, ses(b){sound(b.dataset.k)},
  tab(b){find="";to({tab:b.dataset.id},true);scrollTo(0,0)}, back,
  unit(b){history.replaceState({...R(),y:scrollY},"");to({tab:R().tab=="bugun"?"bugun":R().tab,unit:b.dataset.id})}, word(b){to({...R(),word:b.dataset.id,over:"word"});if(opt.auto)say(get(b.dataset.id).w)},
  cur(b){opt.unit=b.dataset.id;if(!inLev(DECK[opt.unit]))opt.level="all";saveOpt();draw();toast(L("Günlük kelimelerin artık "+DECK[opt.unit].name+" içinden","Your daily words now come from "+uname(DECK[opt.unit])))},
  opt(b){opt[b.dataset.k]=JSON.parse(b.dataset.v);saveOpt();if(b.dataset.k=="level"){fixLev();saveOpt()}if(b.dataset.k=="tema")theme();if(b.dataset.k=="suT")SU.time(opt.suT);draw();hos()}, say(b){say(b.dataset.t)},
  food(){if(resume("food"))return;const t=days[day()]||{},N=nextNew(t.f?5:newLeft());if(N.length)return start(N,[],"food");
    const l=wordsOK(),a=l.filter(w=>w.added==day());if(l.length)start([],shuffle(a.length?a:l).slice(0,10),"food");else start(nextNew(5),[],"food")},
  water(){if(resume("water"))return;const l=due().slice(0,15),h=new Set(l.map(w=>w.id));l.push(...shuffle(wordsOK().filter(w=>!h.has(w.id))).slice(0,Math.max(0,8-l.length)));if(l.length)start([],l,"water");else{toast("Feed first, then there will be words to review.");A.food()}},
  remon(){if(!opt.rem&&!busy.has("rem"))remOn()}, remno(){opt.remx=1;saveOpt();draw()}, remoff(){if(!opt.rem)return;opt.rem=false;opt.remx=1;saveOpt();draw();WEB.push.off();toast("Reminders are off")},
  egg(){eggN++;navigator.vibrate?.(20);fx(eggN<3?"tap":"end");hos();if(eggN==3)setTimeout(()=>lili("Hello!"),500)}, lili(b){lili(b.dataset.t)},
  talk(b){const w=R().over=="talk";if(!w)history.replaceState({...R(),y:scrollY},"");KD_TALK.start(+b.dataset.id);to({...R(),over:"talk"},w)}, tk(b){KD_TALK.act(b)},
  pat(b){tapN++;draw();navigator.vibrate?.(15);const p=document.querySelector(".pat");p?.classList.add("hop");lili(document.querySelector(".tank .say button")?.textContent||"")},
  pu(b){pathU=b.dataset.id;draw();scrollTo(0,0)},
  stop(b){const d=DECK[b.dataset.id],l=stops(d)[+b.dataset.i];if(seenAll(l)){start([],l.map(w=>get(w.id)).filter(w=>w.tr),"unit");return}opt.unit=d.id;saveOpt();if(!resume("food"))start(l.filter(w=>!words[w.id]),[],"food")},
  exam(b){const d=DECK[b.dataset.id];start([],shuffle(d.words).slice(0,20).map(w=>get(w.id)).filter(w=>w.tr),"exam",d.id)},
  learn(b){const u=unseen(b.dataset.id).slice(0,5);if(u.length){opt.unit=b.dataset.id;saveOpt();if(!resume("food"))start(u,[],"food")}else start([],shuffle(DECK[b.dataset.id].words).slice(0,10).map(w=>get(w.id)),"unit")},
  gview(b){gv=b.dataset.v;draw()},
  gopen(b){gv="metin";history.replaceState({...R(),y:scrollY},"");to({tab:"gunluk",gid:b.dataset.id})},
  async gfast(){if(!okG()||busy.has("gm"))return;const raw=gd.text.trim(),date=gd.date||day();busy.add("gm");draw();const s=off()?[]:await WEB.draft(raw).catch(()=>[]);busy.delete("gm");const n=s.filter(x=>!x.en).length;
    if(!s.length||n==s.length){const c=WEB.cut(raw);if(!c.length){draw();return}doneG(cleanG({date,raw,title:"My day",s:c.map(x=>({...x,en:"",note:""})),w:[],wait:true}),"dene");toast(off()?L("Kaydedildi. İngilizcesi internet gelince eklenecek. İstersen şimdi kendin yaz.","Saved. The English will be added when you are online. You can also write it now."):L("Çeviri servisi şu an dolu. Yazın kaydedildi, sonra yeniden denenecek. İstersen kendin yaz.","The translation service is busy. Your entry is saved and we will try again later. You can also write it now."));return}
    doneG(cleanG({date,raw,title:"My day",s,w:[]}));if(n)toast(L(n+" cümle çevrilemedi, Cümleler bölümünde kendin yaz.",n+" could not be translated. Write them in Sentences."))},
  gself(){if(!okG()||busy.has("gm"))return;const raw=gd.text.trim();doneG(cleanG({date:gd.date||day(),raw,title:"My day",s:WEB.cut(raw).map(x=>({...x,en:"",note:""})),w:[]}),"dene")},
  gcopy(){const e=diary[R().gid];clip(enDate(e.date)+"\n\n"+paras(e).join("\n\n"),L("Kopyalandı","Copied"))},
  gw(b){const w=b.dataset.w,i=key(w);if(!i)return;if(get(i))A.word({dataset:{id:i}});else addList(w)},
  gword(b){const e=diary[R().gid],w=e.w[+b.dataset.i],i=key(w.w),k=BANK.get(i);words[i]=fresh(k||w);if(!k){const s=e.s.find(x=>x.en.toLowerCase().includes(w.w.toLowerCase()));if(s){const j=s.en.toLowerCase().indexOf(w.w.toLowerCase());words[i].ex=[s.en.slice(0,j)+"*"+s.en.slice(j,j+w.w.length)+"*"+s.en.slice(j+w.w.length)];words[i].ext=[s.tr]}}bump(d=>d.added++);draw();toast(L("Kelimelerine eklendi","Added to your words"))},
  async gcheck(){const id=R().gid,e=diary[id],l=e.s.map((x,i)=>[i,(gt[id+"-"+i]??e.tries[i]?.t??"").trim()]).filter(x=>x[1]);if(!l.length){toast(L("Önce en az bir cümle yaz.","Write at least one sentence first."));return}
    busy.add("g");draw();const r=await WEB.grammar(l.map(x=>x[1])).catch(()=>null);busy.delete("g");const c=diary[id];if(!r)toast(off()?L("Kontrol için internet gerekiyor. Yazdıkların duruyor.","Checking needs internet. Your text is still here."):L("Kontrol edilemedi. Biraz sonra tekrar dene.","Could not check. Try again in a moment."));else if(c){const t={...c.tries};l.forEach(([i,v],j)=>{t[i]={t:v,...r[j]};delete gt[id+"-"+i]});putG(id,{...c,tries:t,s:c.s.map((x,i)=>!x.en&&t[i]?{...x,en:t[i].fixed}:x)})}if(!ses)draw()},
  gedit(){if(busy.has("gm"))return;const id=R().gid,e=diary[id];gd={text:e.raw,date:e.date,edit:id};keepG();to({tab:"gunluk"},true);scrollTo(0,0)},
  gcancel(){clearG();draw()},
  gdel(){const i=R().gid,o=diary[i];putG(i,null);to({tab:"gunluk"},true);toast(L("Yazı silindi","Entry deleted"),()=>putG(i,o))},
  test(b){start([],shuffle(DECK[b.dataset.id].words).slice(0,10).map(w=>get(w.id)),"test")}, missed(){start([],missed().slice(0,10),"missed")},
  learned(){const it=ses.st[ses.i];if(!words[it.id])words[it.id]=fresh(get(it.id));ses.learned++;bump(d=>{d.nw=(d.nw||0)+1;d.added++});A.next()},
  knew(){const it=ses.st[ses.i];mark(it.id,"yes");ses.st=ses.st.filter((x,i)=>i<=ses.i||x.id!=it.id);
    // bilinen kelimenin yerine yenisi gelir, mama boş geçilmez
    if(ses.mode=="food"&&(ses.sw||0)<15){const h=new Set(ses.st.map(x=>x.id)),w=nextNew(60).find(x=>!h.has(x.id));if(w){ses.sw=(ses.sw||0)+1;ses.st.splice(ses.i+1,0,{...ques(get(w.id),0),k:"learn"});ses.st.push(ques(get(w.id),ses.sw))}}
    A.next()},
  next(){ses.i++;prep();drawS()}, ans(b){answer(ses.st[ses.i].opts[+b.dataset.i])},
  mark(b){const i=b.dataset.id,o=words[i];if(status(i)==b.dataset.s&&BANK.has(i)){put(i,null);toast(L("İşaret kaldırıldı","Mark removed"),()=>put(i,o))}else mark(i,b.dataset.s);draw()},
  write(b){wr[b.dataset.id]={open:true,text:""};draw();$("cum").focus()}, edit(b){wr[b.dataset.id]={edit:true};draw();$("trin")?.focus()}, again(b){look([b.dataset.id]);draw()},
  del(b){const i=b.dataset.id,o=words[i];put(i,null);history.back();setTimeout(()=>toast(o.w+L(" silindi"," deleted"),()=>put(i,o)),120)},
  addfind(){const t=find;find="";addList(t);to({tab:"uniteler"},true)},
  save(){const u=URL.createObjectURL(new Blob([JSON.stringify({kd:1,words,days,diary,pet,tests,talks,best:opt.best})],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="lilivolt-backup-"+day()+".json";l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)},
  load(){$("bfile").click()}, inst(){WEB.go()}, showinst(){inst(true);$("inst").scrollTop=0}, cplink(){const b=WEB.install()=="ios"?"Safari":"Chrome";clip(URL0,/^tr/i.test(navigator.language||"")?`Link kopyalandı. ${b} uygulamasını aç, adres çubuğuna yapıştır.`:`Link copied. Open ${b} and paste it in the address bar.`)}, skip(){try{sessionStorage.kd_skip=1}catch{}state="";inst(false)}
};
document.addEventListener("click",e=>{if(e.target==$("sheet"))return back();const b=e.target.closest("[data-a]");if(b&&!b.disabled)A[b.dataset.a](b)});
$("sheet").addEventListener("cancel",e=>{e.preventDefault();back()});
document.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,id=f.dataset.id;
  if(f.id=="addform"){const t=$("draft").value;$("draft").value="";if(!addList(t))$("draft").focus();return}
  if(f.dataset.f=="type"){const v=$("tin").value;if(v.trim())answer(v);return}
  if(f.dataset.f=="name"){const n=$("sname").value.trim().slice(0,40);$("sname").value=$("sname").defaultValue;opt.name=n;saveOpt();WEB.name(n);draw();toast(n?L("Kaydedildi","Saved"):L("Adın silindi","Your name was removed"));return}
  if(f.dataset.f=="pet"){const n=$("pname").value.trim().slice(0,16)||"Lili";$("pname").value=$("pname").defaultValue;pet={born:day(),...pet,name:n};save();draw();toast("Saved");return}
  if(f.dataset.f=="tr"){const v=$("trin").value.trim();if(!v)return;$("trin").value=$("trin").defaultValue;put(id,{...fresh(get(id)),...words[id],tr:v});delete wr[id];draw();return}
  const v=$("cum").value.trim();if(!v)return;$("cum").value=$("cum").defaultValue;wr[id]={open:true,text:v};busy.add("c");draw();const r=await WEB.check(get(id).w,v).catch(()=>null);busy.delete("c");if(r&&wr[id])wr[id].res=r;else toast(off()?L("Kontrol için internet gerekiyor. Yazdıkların duruyor.","Checking needs internet. Your text is still here."):L("Kontrol edilemedi. Biraz sonra tekrar dene.","Could not check. Try again in a moment."));draw()});
document.addEventListener("input",e=>{const t=e.target,g={gtext:"text",gdate:"date"}[t.id];if(g){gd[g]=t.value;keepG()}if(t.id=="remh"){opt.remh=+t.value;saveOpt();remSync().then(ok=>toast(ok?`Reminder time: ${opt.remh}:00`:"Saved. It will be sent when you are online."))}if(t.id=="gsrc"){opt.gsrc=t.value;saveOpt()}if(t.dataset.gt)gt[t.dataset.gt]=t.value;
  if(t.dataset.ge){const id=R().gid,c=diary[id];if(c){putG(id,{...c,s:c.s.map((x,i)=>i==t.dataset.ge?{...x,en:t.value}:x)});t.defaultValue=t.value}}
  if(e.target.id=="vol"){opt.vol=+e.target.value;saveOpt();SU.volume(opt.vol)}if(e.target.id=="find"){find=e.target.value;$("res").innerHTML=res()}});
document.addEventListener("keydown",e=>{if(KD_TALK.on){if(e.key=="Escape")back();return}if(KD_GAME.on){if(e.key=="Escape")back();else if(!e.ctrlKey&&!e.metaKey)KD_GAME.key(e.key.toLowerCase());return}if(!ses)return;if(e.key=="Escape")return back();const it=ses.st[ses.i];if(it?.opts&&!ses.done&&it.opts[e.key-1])answer(it.opts[e.key-1])});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!ses&&!KD_GAME.on)draw()});
addEventListener("storage",e=>{if(e.key=="kd_data"){load();if(!ses&&!KD_GAME.on)draw()}});
// Yedek dosyası: yalnızca tanınan alanlar alınır
async function restore(f){try{const d=JSON.parse(await f.text());if(d?.kd!=1||!d.words||typeof d.words!="object")throw 0;const D=/^\d{4}-\d\d-\d\d$/,s=x=>typeof x=="string"?x.slice(0,600):"",l=x=>(Array.isArray(x)?x:[]).slice(0,6).map(s),n=x=>Math.max(0,Math.floor(+x)||0),old=[words,days,diary,pet,tests,talks],nw={...words},nd={...days},ng={...diary};let gn=0;
  for(const [i,x] of Object.entries(d.diary||{})){const e=/^[\w-]{1,40}$/.test(i)&&cleanG(x);if(e){ng[i]=e;gn++}}
  for(const [i,w] of Object.entries(d.words)){const id=key(i);if(!id||!w||typeof w!="object")continue;nw[id]={w:s(w.w)||id,tr:s(w.tr),pos:POS[w.pos]?w.pos:"",src:DECK[w.src]?w.src:"",ex:l(w.ex),ext:l(w.ext),syn:s(w.syn),tip:s(w.tip),mine:s(w.mine),box:Math.min(5,n(w.box)),due:D.test(w.due)?w.due:day(),added:D.test(w.added)?w.added:"",known:w.known===true,ok:n(w.ok),bad:n(w.bad),st:["no","mid","yes"].includes(w.st)?w.st:""}}
  for(const [i,x] of Object.entries(d.days||{}))if(D.test(i)&&x)nd[i]={q:n(x.q),ok:n(x.ok),added:n(x.added),nw:n(x.nw),g:n(x.g),...(x.f?{f:1}:{}),...(x.s?{s:1}:{}),...(x.c?{c:1}:{}),...(x.t?{t:1}:{})};
  talks={...talks};for(const c of KD_TALK.LIST)if(d.talks?.[c.id])talks[c.id]=1;
  if(d.pet&&D.test(d.pet.born))pet={name:s(d.pet.name).slice(0,16)||"Lili",born:pet&&pet.born<d.pet.born?pet.born:d.pet.born};tests={...tests};for(const i in d.tests||{})if(DECK[i])tests[i]=1;
  words=nw;days=nd;diary=ng;for(const [i,v] of Object.entries(d.best||{}))if(/^[a-z]+$/.test(i)&&Number.isFinite(v)&&v>0&&(opt.best[i]===undefined||(i=="match"?v<opt.best[i]:v>opt.best[i])))opt.best[i]=v;saveOpt();save();draw();toast(L(Object.keys(d.words).length+" kelime, "+gn+" günlük yazısı yüklendi",Object.keys(d.words).length+" words and "+gn+" diary entries loaded"),()=>{[words,days,diary,pet,tests,talks]=old;save()})}catch{toast(L("Bu dosya bir Lilivolt yedeği değil.","This file is not a Lilivolt backup."))}}
$("bfile").addEventListener("change",e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=""});

/* ---- oyunlar için ---- */
const needs=i=>!words[i]||words[i].known;
window.KD={lili,fx,party,age:()=>PET.age(care()),talked(id){talks[id]=1;bump(d=>d.t=1)},inLev,same,L,esc,plain,svg,BOLT,bar,hear,say,shuffle,get,mine,ALL,DECK,uname,opt,saveOpt,bump,toast,to,R,share,needs,EXTR:e=>EXTR.get(e),review(l){const a=l.filter(i=>get(i)&&needs(i));for(const i of a)words[i]={...fresh(get(i)),ex:words[i]?.ex||[...get(i).ex],bad:1};bump(d=>d.added+=a.length)}};

/* ---- açılış ---- */
// güncelleme yalnızca kullanıcı bir şeyin ortasında değilken uygulanır
WEB.idle=()=>!ses&&!KD_TALK.on&&!KD_GAME.on&&!$("sheet").open&&!busy.size&&$("hos").hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&!Object.keys(gt).length&&!SU.on&&!$("draft")?.value;
const h=location.hash.slice(1),u=h.startsWith("unite-")&&DECK[h.slice(6)]?h.slice(6):"";
history.replaceState({tab:u?"uniteler":NAV.some(n=>n[0]==h)?h:"bugun"},"");if(PAGES.includes(h))to({tab:"bugun",page:h});else if(u)to({tab:"uniteler",unit:u});else draw();
inst();navigator.storage?.persist?.().catch(()=>{});
let up=false;try{up=!!sessionStorage.kd_up;delete sessionStorage.kd_up}catch{}
if(up)toast(L("Uygulama güncellendi","App updated"));
setTimeout(sync,4000);
// izin telefondan kapatıldıysa ayar da kapanır
const remChk=()=>{if(document.hidden||busy.has("rem"))return;if(!opt.rem&&localStorage.kd_push){opt.rem=true;saveOpt()}if(opt.rem&&"Notification" in window&&Notification.permission!="granted"){opt.rem=false;saveOpt();WEB.push.off();if(!ses&&!KD_TALK.on&&!KD_GAME.on)draw()}remSync()};
setTimeout(remChk,1500);document.addEventListener("visibilitychange",remChk);addEventListener("online",remChk);
}
