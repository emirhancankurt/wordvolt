{
const $=i=>document.getElementById(i), esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const hi=s=>esc(s).replace(/\*(.+?)\*/g,"<mark>$1</mark>"), plain=s=>String(s||"").replace(/\*/g,""), gap=s=>esc(s).replace(/\*(.+?)\*/g,"_____");
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const key=w=>w.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STEP=[0,1,3,7,16,35], BANK=new Map(), DECK={}, ALL=[], WEB=window.KD_WEB, tts=WEB.tts;
for(const d of DECKS){DECK[d.id]=d;for(const w of d.words){w.id=key(w.w);BANK.set(w.id,w);ALL.push(w)}}
const POS={n:"isim",v:"fiil",a:"sıfat / zarf",p:"kalıp"};
const P={home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',book:'<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',me:'<path d="M5 20V11M12 20V4M19 20v-6"/>',pen:'<path d="m4 20 1-5L16 4l4 4L9 19zM13 20h7"/>',say:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',go:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ok:'<path d="m5 12 5 5 9-10"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',wave:'<path d="M2 8c2.5-3 4.5-3 7 0s4.5 3 7 0 4-3 6-1M2 16c2.5-3 4.5-3 7 0s4.5 3 7 0 4-3 6-1"/>',find:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`, BOLT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 1 4 14h7l-2 9L20 9h-7z"/></svg>';
const NAV=[["bugun","Bugün","home"],["uniteler","Üniteler","book"],["gunluk","Günlük","pen"],["ekle","Ekle","plus"],["ben","İlerleme","me"]];

/* ---- kayıt ---- */
let words={},days={},diary={},opt={nw:5,rate:1,auto:true,unit:"u1",su:"dere",vol:.5,suT:30,tema:"",dil:"tr"},find="",ses=null,busy=new Set(),wr={},toastT;
const load=()=>{try{const d=JSON.parse(localStorage.kd_data||"{}");words=d.words||{};days=d.days||{};diary=d.diary||{}}catch{}};load();
try{opt={...opt,...JSON.parse(localStorage.kd_set||"{}")};if(!localStorage.kd_set&&DECK[localStorage.kd_unit])opt.unit=localStorage.kd_unit}catch{}
if(!DECK[opt.unit])opt.unit="u1";
const save=()=>{try{localStorage.kd_data=JSON.stringify({words,days,diary})}catch{toast("Bu cihaza kaydedilemedi.")}}, saveOpt=()=>{try{localStorage.kd_set=JSON.stringify(opt)}catch{}};
const put=(id,v)=>{if(v)words[id]=v;else delete words[id];save()};
const bump=f=>{const d={q:0,ok:0,added:0,nw:0,...days[day()]};f(d);days[day()]=d;save()};
const fresh=w=>({w:w.w,tr:w.tr||"",pos:w.pos||"",src:w.src||"",ex:[...(w.ex||[])],ext:[],tip:"",mine:"",box:0,due:day(),added:day(),known:false,ok:0,bad:0});
const get=id=>{const m=words[id],b=BANK.get(id);return m||b?{...b,...m,id,tr:m?.tr||b?.tr||"",ex:m?.ex?.length?m.ex:b?.ex||[],ext:m?.ext||[],pos:m?.pos||b?.pos||""}:null};
const mine=()=>Object.keys(words).filter(i=>!words[i].known).map(get);
const due=()=>mine().filter(w=>w.tr&&w.due<=day()).sort((a,b)=>a.box-b.box||(a.due<b.due?-1:1));
const status=id=>{const w=words[id];return !w?"":w.known||w.box>=4?"yes":w.st=="mid"||w.box>=2?"mid":"no"};
const missed=()=>mine().filter(w=>w.bad>0&&w.box<3&&w.tr).sort((a,b)=>b.bad-a.bad);
function mark(id,s){const o=words[id],n={...fresh(get(id)),...o};n.known=s=="yes";n.st=s;if(s=="no"){n.box=0;n.due=day()}if(s=="mid"){n.box=1;n.due=day(1)}put(id,n)}
const unseen=u=>DECK[u].words.filter(w=>!words[w.id]);
const nextNew=n=>{const o=DECKS.map(d=>d.id),i=o.indexOf(opt.unit);return [...o.slice(i),...o.slice(0,i)].flatMap(unseen).slice(0,n)};
const newLeft=()=>Math.min(Math.max(0,opt.nw-(days[day()]?.nw||0)),nextNew(99).length);
const streak=()=>{let s=0;for(let i=days[day()]?.q?0:-1;days[day(i)]?.q;i--)s++;return s};
const pct=l=>Math.round(l.filter(w=>status(w.id)=="yes").length/l.length*100);

/* ---- parçalar ---- */
function toast(m,undo){clearTimeout(toastT);$("toast").innerHTML=`<div><span>${esc(m)}</span>${undo?'<button id="undo">Geri al</button>':""}</div>`;if($("sheet").open)$("sheet").append($("toast"));else document.body.append($("toast"));
  if(undo)$("undo").onclick=()=>{undo();$("toast").innerHTML="";draw()};toastT=setTimeout(()=>$("toast").innerHTML="",undo?6000:3000)}
const say=t=>tts?.speak(plain(t),{rate:opt.rate}).catch(()=>{});
const hear=(t,c="")=>tts?`<button class="ico ${c}" data-a="say" data-t="${esc(plain(t))}" aria-label="Dinle">${svg("say")}</button>`:"";
const bar=p=>`<span class="bar"><i style="width:${p}%"></i></span>`;
const STN={yes:"Biliyorsun",mid:"Pekişiyor",no:"Öğreniyorsun","":"Yeni"};
const rowW=w=>`<button class="w" data-a="word" data-id="${w.id}"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut">${busy.has(w.id)?"Anlamı aranıyor…":esc(w.tr)||"Anlamı yok, dokunup yaz"}</span></span><i class="dot ${status(w.id)}" role="img" aria-label="${STN[status(w.id)]}"></i></button>`;
const list=l=>`<div class="list">${l.map(rowW).join("")}</div>`;
const exs=(w,n=6)=>w.ex?.length?`<div class="ex">${w.ex.slice(0,n).map((e,i)=>{const t=EXTR.get(e)||w.ext?.[i];return `<button data-a="say" data-t="${esc(plain(e))}"><p lang="en">${hi(e)}</p>${t?`<p>${esc(t)}</p>`:""}</button>`}).join("")}</div>`:"";
const short=d=>({sup:"Ek",b2:"B2"}[d.id]||d.id.slice(1));

const SU=window.KD_SU,SES={dere:"Dere",yagmur:"Yağmur",dalga:"Deniz",meditasyon:"Meditasyon"},PAGES=["ayarlar","kilavuz"];if(!SES[opt.su])opt.su="dere";
const gear=()=>`<button class="ico" data-a="page" data-id="ayarlar" aria-label="Ayarlar">${svg("gear")}</button>`;
const pick=(k,l)=>`<span class="pick">${l.map(([v,t])=>`<button data-a="opt" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${opt[k]===v}">${t}</button>`).join("")}</span>`;
const suBtn=()=>`<button class="ico su" data-a="su" aria-pressed="${!!SU.on}" aria-label="Su sesi">${svg("wave")}</button>`;
const theme=()=>{document.documentElement.style.colorScheme=opt.tema||"light dark";document.querySelectorAll("meta[name=theme-color]").forEach((m,i)=>m.content=["#f8f6ef","#121a16"][opt.tema?+(opt.tema=="dark"):i])};theme();
function sound(k){if(k&&k!=SU.on){opt.su=k;saveOpt();try{SU.play(k,opt.vol,opt.suT)}catch{toast("Bu cihazda ses çalınamadı.")}}else SU.stop(true);paint()}
const paint=()=>{if(ses)document.querySelectorAll(".su").forEach(b=>b.setAttribute("aria-pressed",!!SU.on));else draw()};SU.change=paint;

/* ---- günlük ---- */
let gd={text:"",date:"",edit:"",ai:false,paste:""},gv="metin",gt={};try{gd={...gd,...JSON.parse(localStorage.kd_gun||"{}")}}catch{}
const LEV={"A2":"A2: çok kısa ve basit cümleler, en sık kullanılan kelimeler, çoğunlukla simple past ve simple present","A2-B1":"A2-B1: kısa, doğal cümleler; and, but, so, because gibi basit bağlaçlar","B1+":"B1+: biraz daha uzun cümleler, relative clause, when/while/although gibi bağlaçlar, ama hâlâ doğal ve anlaşılır"};if(!LEV[opt.lev])opt.lev="A2-B1";
const keepG=()=>{try{localStorage.kd_gun=JSON.stringify(gd)}catch{}};
const enDate=d=>{const [y,m,g]=d.split("-").map(Number);return new Date(y,m-1,g).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const paras=e=>{const o=new Map();for(const x of e.s)if(x.en)o.set(x.p,[...(o.get(x.p)||[]),x.en]);return [...o.values()].map(l=>l.join(" "))};
const tap=t=>t.split(/([\p{L}][\p{L}'’-]*)/u).map((x,i)=>i%2?`<button class="tw" data-a="gw" data-w="${esc(x)}">${esc(x)}</button>`:esc(x)).join("");
const prompt0=()=>"Bir Türk üniversite öğrencisi İngilizce writing çalışmak için günlük tutuyor. Aşağıda gününü Türkçe anlatıyor (konuşma dili, eksik noktalama olabilir). Bunu birinci ağızdan, akıcı bir İngilizce günlük yazısına çevir.\nSeviye: "+LEV[opt.lev]+".\nKurallar: Anlattığı her şeyi koru, anlatmadığı hiçbir şey ekleme. Kişi ve takım adlarını koru. Konu değiştikçe yeni paragraf aç.\nYalnızca bir kod bloğu içinde şu JSON'u ver, başka bir şey yazma: {\"title\":\"2-5 kelimelik İngilizce başlık\",\"s\":[her cümle için {\"p\":paragraf numarası,\"en\":\"İngilizce cümle\",\"tr\":\"doğal Türkçesi\",\"note\":\"bu cümledeki kalıp ya da dilbilgisi, Türkçe tek kısa cümle\"}],\"w\":[metinde geçen, öğrenmeye değer 5-8 kelime ya da kalıp: {\"w\":\"yalın hali\",\"tr\":\"Türkçesi\",\"pos\":\"n, v, a ya da p (isim, fiil, sıfat/zarf, kalıp)\"}]}\n\nGünü:\n"+gd.text.trim();
const cleanG=(e,at)=>{const D=/^\d{4}-\d\d-\d\d$/,z=(x,n)=>typeof x=="string"?x.trim().slice(0,n):"",A0=x=>Array.isArray(x)?x:[];if(!e||typeof e!="object")return null;
  const s=A0(e.s).slice(0,150).filter(x=>x&&(z(x.en,9)||z(x.tr,9))).map(x=>({p:Math.max(0,Math.floor(+x.p)||0),en:z(x.en,900),tr:z(x.tr,900),note:z(x.note,500)}));if(!s.length)return null;
  const tries={};for(const [i,t] of Object.entries(e.tries||{}))if(s[i]&&t)tries[i]={t:z(t.t,900),ok:t.ok===true,fixed:z(t.fixed,900),note:z(t.note,900)};
  return {date:D.test(e.date)?e.date:day(),raw:z(e.raw,6000),title:z(e.title,80)||"My day",s,w:A0(e.w).slice(0,12).filter(x=>x&&key(z(x.w,60))&&z(x.tr,200)).map(x=>({w:z(x.w,60),tr:z(x.tr,200),pos:POS[x.pos]?x.pos:""})),tries,at:+e.at||at||Date.now()}};
function putG(id,v){if(v)diary[id]=v;else delete diary[id];save()}
function doneG(e){const id=gd.edit&&diary[gd.edit]?gd.edit:Date.now().toString(36);putG(id,{...e,at:diary[id]?.at||e.at});for(const i of ["gtext","gpaste"])if($(i))$(i).value=$(i).defaultValue;gd={text:"",date:"",edit:"",ai:false,paste:""};keepG();gt={};gv="metin";if(R().tab=="gunluk"&&!R().gid&&!R().over&&!R().page)to({tab:"gunluk",gid:id});else{toast("Günlük taslağın hazır");if(!ses)draw()}}
const okG=()=>{if(gd.text.trim().length>9)return true;toast("Önce gününü birkaç cümleyle anlat.");$("gtext")?.focus();return false};
function entry(id){const e=diary[id],b=busy.has("g");
  const X={
  metin:()=>`<div class="set gt0">${paras(e).map(p=>`<div class="row" style="align-items:flex-start"><p class="g" lang="en">${tap(p)}</p>${hear(p)}</div>`).join("")}</div><p class="mut sm">Bilmediğin kelimeye dokun, anlamı kelimelerine eklensin.</p><button class="btn alt" data-a="gcopy">Metni kopyala</button>
   ${e.w.length?`<h2>Yeni kelimeler</h2><div class="list">${e.w.map((w,i)=>`<div class="w"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut">${esc(w.tr)}</span></span>${words[key(w.w)]?'<span class="mut sm">Eklendi</span>':`<button class="btn alt sml" data-a="gword" data-i="${i}">Ekle</button>`}</div>`).join("")}</div>`:""}`,
  cumle:()=>`<p class="mut">Hoşuna gitmeyen İngilizce cümleyi değiştir, kendiliğinden kaydedilir.</p>${e.s.map((x,i)=>`<div class="set gc"><div class="row"><label class="g" for="ge-${id}-${i}">${esc(x.tr)}</label>${x.en?hear(x.en):""}</div><textarea id="ge-${id}-${i}" data-ge="${i}" lang="en" rows="2">${esc(x.en)}</textarea>${x.note?`<p class="mut sm">${esc(x.note)}</p>`:""}</div>`).join("")}`,
  dene:()=>`<p class="mut">Türkçesine bak, İngilizcesini kendin yaz. Hepsini yazman şart değil.</p>${e.s.map((x,i)=>{const t=e.tries[i];return `<div class="set gc"><label for="gt-${id}-${i}">${esc(x.tr)}</label><textarea id="gt-${id}-${i}" data-gt="${id}-${i}" lang="en" rows="2" ${b?"disabled":""}>${esc(gt[id+"-"+i]??t?.t??"")}</textarea>${t?`<div class="fixed" aria-live="polite"><b>${t.ok?"Dilbilgisi hatası bulunmadı":"Şöyle olabilir"}</b>${t.ok?"":`<p lang="en">${esc(t.fixed)}</p><p class="sm">${esc(t.note)}</p>`}${x.en?`<p class="sm">Örnek: <span lang="en">${esc(x.en)}</span></p>`:""}</div>`:""}</div>`}).join("")}<button class="btn" data-a="gcheck" ${b?"disabled":""}>${b?"Bakılıyor…":"Cümlelerimi kontrol et"}</button><p class="mut sm">Cümlelerin LanguageTool servisine gönderilir. Açıklamalar İngilizcedir, anlam hatalarını yakalayamaz.</p>`};
  return `<div class="row"><button class="ico" data-a="back" aria-label="Geri">${svg("back")}</button><div class="g" lang="en"><h1>${esc(e.title)}</h1></div></div><p class="mut" lang="en">${enDate(e.date)}</p>
  <span class="pick w3">${[["metin","Metin"],["cumle","Cümleler"],["dene","Kendin yaz"]].map(([v,t])=>`<button data-a="gview" data-v="${v}" aria-pressed="${gv==v}">${t}</button>`).join("")}</span>${X[gv]()}
  ${e.raw?`<div class="gd"><details><summary>Türkçe anlattığın${svg("go")}</summary><p class="mut" style="white-space:pre-wrap">${esc(e.raw)}</p></details></div>`:""}<div class="row"><button class="lnk" data-a="gedit">Yeniden yaz</button><button class="lnk del" data-a="gdel">Sil</button></div>`}

/* ---- ekranlar ---- */
const V={
bugun(){const n=due().length,nw=newLeft(),t=n+nw,D=DECK[opt.unit],s=streak(),m=missed().length;
  return `<div class="row sp"><h1>Bugün</h1><span class="row">${s?`<span class="fire">${BOLT}${s} gün</span>`:""}${gear()}</span></div>
  <section class="hero">${BOLT}<h2>${t?`${t} kelime hazır`:"Bugünlük tamam"}</h2><p>${t?[nw?nw+" yeni":"",n?n+" tekrar":""].filter(Boolean).join(", "):"Tekrarların bitti. İstersen biraz daha öğren."}</p><button class="btn volt" data-a="${t?"daily":"extra"}">${t?"Başla":"5 kelime daha"}</button></section>
  <div class="week" aria-label="Bu haftaki çalışman">${[-6,-5,-4,-3,-2,-1,0].map(i=>{const d=new Date();d.setDate(d.getDate()+i);const on=days[day(i)]?.q;return `<span class="${on?"on":""} ${i?"":"now"}"><i>${on?svg("ok"):""}</i>${["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"][d.getDay()]}</span>`}).join("")}</div>
  <button class="item" data-a="unit" data-id="${D.id}"><span class="num">${short(D)}</span><span class="g"><b>${D.name}</b><span class="mut sm">${D.topic}</span>${bar(pct(D.words))}</span>${svg("go")}</button>
  ${m?`<button class="item" data-a="missed"><span class="num r">${m}</span><span class="g"><b>Yanıldıklarını çalış</b><span class="mut sm">Testlerde kaçırdığın kelimeler</span></span>${svg("go")}</button>`:""}
  <button class="item" data-a="su" aria-pressed="${!!SU.on}"><span class="num w0 ${SU.on?"on":""}">${svg("wave")}</span><span class="g"><b>Su sesi</b><span class="mut sm">${SU.on?SES[SU.on]+" çalıyor, kapatmak için dokun":"Çalışırken rahatlatıcı bir ses"}</span></span></button>`},
uniteler(){
  return `<h1>Üniteler</h1><div class="srch">${svg("find")}<input id="find" type="search" placeholder="Kelime ara" aria-label="İngilizce ya da Türkçe ara" autocomplete="off" value="${esc(find)}"></div><div id="res" style="display:grid;gap:12px">${res()}</div>`},
gunluk(){const b=busy.has("gm"),l=Object.entries(diary).sort(([,a],[,c])=>a.date<c.date?1:a.date>c.date?-1:c.at-a.at);
  return `<h1>Bugün neler yaptın?</h1><p class="mut">Türkçe anlat, İngilizce günlük taslağın çıksın. Klavyendeki mikrofonla konuşarak da anlatabilirsin.</p>
  <label class="mut" for="gdate">Hangi gün?</label><input type="date" id="gdate" value="${esc(gd.date||day())}" ${b?"disabled":""}>
  <textarea id="gtext" aria-label="Günün" maxlength="6000" style="min-height:180px" placeholder="Sabah derse gittim. Sonra takım toplantısına katıldım." ${b?"disabled":""}>${esc(gd.text)}</textarea>
  <button class="btn" data-a="gfast" ${b?"disabled":""}>${b?"Hazırlanıyor…":"İngilizce taslağı çıkar"}</button><p class="mut sm">Cümlelerini noktayla ayır, taslak daha iyi çıkar. Metnin MyMemory çeviri servisine gönderilir.</p>
  <button class="btn alt" data-a="gai" aria-expanded="${gd.ai}">Claude'a yazdır</button>
  ${gd.ai?`<div class="set gc"><p class="mut sm">Daha doğal, senin seviyende ve dilbilgisi notlu bir taslak için. Kendi Claude hesabını kullanır.</p><p>Seviyen</p>${`<span class="pick w3">${Object.keys(LEV).map(v=>`<button data-a="glev" data-v="${v}" aria-pressed="${opt.lev==v}">${v}</button>`).join("")}</span>`}<button class="btn alt" data-a="gprompt">1. Komutu kopyala</button><a class="btn alt" href="https://claude.ai/new" target="_blank" rel="noopener">2. Claude'u aç, yapıştır, gönder</a><label for="gpaste">3. Claude'un cevabını kopyalayıp buraya yapıştır</label><textarea id="gpaste" rows="3">${esc(gd.paste)}</textarea><button class="btn" data-a="gtake">Taslağı al</button></div>`:""}
  ${gd.edit?'<button class="lnk" data-a="gcancel">Düzenlemekten vazgeç</button>':""}
  ${l.length?`<h2>Günlüğüm</h2>${l.map(([i,x])=>`<button class="item" data-a="gopen" data-id="${i}"><span class="num">${+x.date.slice(8)}</span><span class="g" lang="en"><b>${esc(x.title)}</b><span class="mut sm">${enDate(x.date)}</span></span>${svg("go")}</button>`).join("")}`:""}`},
ekle(){const l=mine().reverse().filter(w=>!w.src||w.added==day()).sort((a,b)=>a.added<b.added?1:a.added>b.added?-1:0);
  return `<h1>Kelime ekle</h1><form id="addform" style="display:grid;gap:12px"><label class="mut" for="draft">Bugün karşına çıkan, bilmediğin kelimeleri yaz. Araya virgül koy.</label><textarea id="draft" lang="en" autocapitalize="none" placeholder="bridge, borrow, look forward to"></textarea><button class="btn">Ekle</button></form>
  ${l.length?`<h2>Son eklediklerin</h2>${list(l.slice(0,60))}`:""}`},
ben(){const c={yes:0,mid:0,no:0};for(const i in words)c[status(i)]++;const D=Object.values(days),q=D.reduce((a,d)=>a+(d.q||0),0),ok=D.reduce((a,d)=>a+(d.ok||0),0);
  return `<div class="row sp"><h1>İlerleme</h1>${gear()}</div><div class="nums"><div><b>${c.yes}</b>Biliyorsun</div><div><b>${c.mid+c.no}</b>Öğreniyorsun</div><div><b>${q?"%"+Math.round(ok/q*100):"0"}</b>Doğru cevap</div></div>
  <h2>Ünitelerin</h2><div class="set">${DECKS.map(d=>`<button class="row" style="width:100%" data-a="unit" data-id="${d.id}"><span style="width:7.5em" class="sm"><b>${d.name}</b></span><span class="g">${bar(pct(d.words))}</span><span class="sm mut" style="width:3em;text-align:right">%${pct(d.words)}</span></button>`).join("")}</div>`},
ayarlar(){const h=t=>`<div class="row"><button class="ico" data-a="back" aria-label="Geri">${svg("back")}</button><h1>${t}</h1></div>`;
  return `${h("Ayarlar")}
  <h2>Çalışma</h2><div class="set"><div class="row sp"><span>Günlük yeni kelime</span>${pick("nw",[[5,"5"],[10,"10"],[15,"15"]])}</div>${tts?`<div class="row sp"><span>Okuma hızı</span>${pick("rate",[[.75,"Yavaş"],[1,"Normal"]])}</div><div class="row sp"><span>Kelimeyi kendisi okusun</span>${pick("auto",[[true,"Açık"],[false,"Kapalı"]])}</div>`:""}</div>
  <h2>Su sesi</h2><div class="snd">${Object.entries(SES).map(([k,n])=>`<button data-a="ses" data-k="${k}" aria-pressed="${SU.on==k}">${svg("wave")}<span>${n}</span></button>`).join("")}</div><p class="mut sm">${SU.on?"Kapatmak için çalan sese yeniden dokun.":"Dinlemek için birine dokun."}</p>
  <div class="set"><label class="row sp"><span>Ses düzeyi</span><input type="range" id="vol" min="0.05" max="1" step="0.05" value="${opt.vol}"></label><div class="row sp"><span>Kapanma süresi</span>${pick("suT",[[15,"15 dk"],[30,"30 dk"],[0,"Yok"]])}</div></div>
  <h2>Görünüm</h2><div class="set"><div class="row sp"><span>Tema</span>${pick("tema",[["","Otomatik"],["light","Açık"],["dark","Koyu"]])}</div></div>
  <h2>Yardım</h2><button class="item" data-a="page" data-id="kilavuz"><span class="num">?</span><span class="g"><b>Kullanım kılavuzu</b><span class="mut sm">Türkçe ve İngilizce</span></span>${svg("go")}</button>${WEB.install()?'<button class="btn" data-a="showinst">Uygulamayı yükle</button>':""}
  <h2>Yedek</h2><p class="mut">Kelimelerin ve günlüğün yalnızca bu cihazda durur. Telefon değiştirirken yedeği indir, yenisinde yükle.</p><div class="row"><button class="btn alt sml g" data-a="save">Yedeği indir</button><button class="btn alt sml g" data-a="load">Yedeği yükle</button></div>
  <h2>Geliştirici</h2><a class="item" href="https://www.linkedin.com/in/emirhan-cankurt-73559a333" target="_blank" rel="noopener"><span class="num in0">in</span><span class="g"><b>Emirhan Cankurt</b><span class="mut sm">LinkedIn profilini aç</span></span>${svg("go")}</a>`},
kilavuz(){const l=opt.dil=="en"?"en":"tr",G=GUIDE[l];
  return `<div class="row sp"><button class="ico" data-a="back" aria-label="${l=="en"?"Back":"Geri"}">${svg("back")}</button>${pick("dil",[["tr","Türkçe"],["en","English"]])}</div><div lang="${l}" class="gd"><h1>${G.h}</h1><p class="mut">${G.p}</p>${G.s.map(([t,p],i)=>`<details ${i?"":"open"}><summary>${t}${svg("go")}</summary>${p.map(x=>`<p>${x}</p>`).join("")}</details>`).join("")}</div>`},
unite(id){const d=DECK[id],u=unseen(id).length,cur=opt.unit==id;
  return `<div class="row"><button class="ico" data-a="back" aria-label="Geri">${svg("back")}</button><div class="g"><h1>${d.name}</h1></div></div><p class="mut">${d.topic}. ${d.words.length} kelimenin ${d.words.filter(w=>status(w.id)=="yes").length} tanesini biliyorsun.</p>${bar(pct(d.words))}
  <div class="row"><button class="btn g" data-a="learn" data-id="${id}">${u?"Yeni öğren":"Tekrar et"}</button><button class="btn alt g" data-a="test" data-id="${id}">Test çöz</button></div>
  ${cur?"":`<button class="lnk" data-a="cur" data-id="${id}">Günlük kelimelerim bu üniteden gelsin</button>`}
  ${list(d.words.map(w=>get(w.id)))}<div class="key"><span><i class="dot"></i>Yeni</span><span><i class="dot no"></i>Öğreniyorsun</span><span><i class="dot mid"></i>Pekişiyor</span><span><i class="dot yes"></i>Biliyorsun</span></div>`}
};
function res(){const f=find.trim().toLocaleLowerCase("tr"),f2=find.trim().toLowerCase();
  if(!f)return DECKS.map(d=>{const p=pct(d.words);return `<button class="item" data-a="unit" data-id="${d.id}"><span class="num ${p==100?"full":""}">${short(d)}</span><span class="g"><b>${d.name}</b><span class="mut sm">${d.topic}</span>${p?bar(p):""}</span>${svg("go")}</button>`}).join("");
  const ids=new Set([...Object.keys(words),...BANK.keys()]),l=[...ids].map(get).filter(w=>w.w.toLowerCase().includes(f2)||w.tr.toLocaleLowerCase("tr").includes(f)).slice(0,60);
  return l.length?list(l):`<p class="mut">“${esc(find)}” listende yok.</p><button class="btn" data-a="addfind">Kelimelerime ekle</button>`}

function sheet(id){const w=get(id),s=status(id),r=wr[id];if(!w)return "";
  return `<div class="in"><div class="row" style="align-items:flex-start"><div class="g"><p class="word" lang="en">${esc(w.w)}</p>${w.pos?`<p class="mut">${POS[w.pos]}</p>`:""}</div>${hear(w.w)}<button class="ico" data-a="back" aria-label="Kapat">${svg("x")}</button></div>
  ${w.tr&&!r?.edit?`<p class="mean">${esc(w.tr)}</p>`:busy.has(id)?'<p class="mut">Anlamı aranıyor…</p>':`<form data-f="tr" data-id="${id}" class="row"><input class="g" id="trin" aria-label="Türkçesi" placeholder="Türkçesini yaz" value="${esc(w.tr)}"><button class="btn sml">Kaydet</button></form>`}
  ${exs(w)}${w.tip?`<p class="mut">${esc(w.tip)}</p>`:""}
  <div class="st" role="group" aria-label="Ne kadar biliyorsun?">${[["no","Bilmiyorum"],["mid","Zorlandım"],["yes","Biliyorum"]].map(([v,n])=>`<button class="${v}" data-a="mark" data-id="${id}" data-s="${v}" aria-pressed="${s==v}">${n}</button>`).join("")}</div>
  ${r?.open?`<form data-f="cum" data-id="${id}" style="display:grid;gap:10px"><label for="cum">Bu kelimeyle bir cümle yaz</label><textarea id="cum" lang="en" style="min-height:90px">${esc(r.text)}</textarea><button class="btn" ${busy.has("c")?"disabled":""}>${busy.has("c")?"Bakılıyor…":"Kontrol et"}</button><p class="mut sm">Cümlen LanguageTool servisine gönderilir. Açıklamalar İngilizcedir.</p></form>${r.res?`<div class="fixed" aria-live="polite"><b>${r.res.ok?"Doğru görünüyor":"Şöyle olabilir"}</b><p lang="en">${esc(r.res.fixed)}</p><p class="sm">${esc(r.res.note)}</p></div>`:""}`
  :`<div class="row" style="flex-wrap:wrap"><button class="btn alt sml" data-a="write" data-id="${id}">Cümle yaz</button>${words[id]&&!w.src?`<button class="lnk" data-a="edit" data-id="${id}">Düzenle</button><button class="lnk" data-a="again" data-id="${id}">Yeniden ara</button><button class="lnk del" data-a="del" data-id="${id}">Sil</button>`:""}</div>`}</div>`}

/* ---- gezinme: telefonun geri tuşu da çalışır ---- */
const R=()=>history.state?.tab?history.state:{tab:"bugun"};
const to=(s,rep)=>{history[rep?"replaceState":"pushState"](s,"",(s.page?"#"+s.page:s.unit?"#unite-"+s.unit:s.gid?"#gunluk":"#"+s.tab));draw()};
const back=()=>history.length>1&&(R().unit||R().over||R().page||R().gid)?history.back():to({tab:R().tab},true);
let shown="";
function draw(){const r=R(),v=$("view"),a=document.activeElement,keep={};
  for(const i of document.querySelectorAll("#view textarea,#sheet input,#sheet textarea"))if(i.value!=i.defaultValue)keep[i.id]=i.value;const fid=a?.id;
  const g=diary[r.gid]?r.gid:"",k=r.page||r.unit||g||r.tab;v.innerHTML=r.page?V[r.page]():r.unit?V.unite(r.unit):g?entry(g):V[r.tab]();
  $("nav").innerHTML=NAV.map(([i,t,c])=>`<button data-a="tab" data-id="${i}" ${r.tab==i?'aria-current="page"':""}>${svg(c)}${t}</button>`).join("");
  if(k!=shown){scrollTo(0,r.y||0);shown=k}
  const sh=$("sheet");if(r.word&&get(r.word)){const y=sh.scrollTop;$("toast").parentNode==sh&&document.body.append($("toast"));sh.innerHTML=sheet(r.word);if(!sh.open)sh.showModal();sh.scrollTop=y}else if(sh.open){document.body.append($("toast"));sh.close();sh.innerHTML=""}
  for(const i in keep)if($(i))$(i).value=keep[i];if(fid&&$(fid)&&document.activeElement!=$(fid))$(fid).focus({preventScroll:true});
  if(r.over!="ses"&&ses)ses=null;$("ses").hidden=!ses;document.body.style.overflow=ses||!$("inst").hidden?"hidden":""}
addEventListener("popstate",draw);

/* ---- çalışma ---- */
const KIND=b=>b<1?["mean","gap","rev"]:b<2?["gap","rev",tts?"listen":"rev"]:["type","gap",tts?"listen":"rev","type"];
const ques=(w,i)=>{const l=KIND(w.box||0);let k=l[(i+(w.ok||0))%l.length];if(k=="gap"&&!w.ex.some(e=>/\*.+?\*/.test(e)))k="rev";return {id:w.id,w:w.w,tr:w.tr,pos:w.pos,ex:w.ex,ext:w.ext||[],src:w.src||"",k}};
function start(news,old,mode){const L=news.map(w=>({...ques(get(w.id),0),k:"learn"})),Q=shuffle([...news.map(w=>get(w.id)),...old]).map(ques);
  const st=[];for(let i=0;i<L.length;i+=5){st.push(...L.slice(i,i+5));if(L.length>5)st.push(...shuffle(L.slice(i,i+5)).map((x,j)=>ques(get(x.id),j)))}
  if(L.length>5){const s=new Set(L.map(x=>x.id));st.push(...Q.filter(x=>!s.has(x.id)))}else st.push(...Q);
  if(!st.length)return;ses={st,i:0,mode,right:0,asked:0,learned:0,bad:[],done:null};prep();to({...R(),over:"ses"});drawS()}
const strip=s=>plain(s).toLowerCase();
function prep(){const q=ses,it=q.st[q.i];q.done=null;if(!it)return;if(it.k=="learn"){if(opt.auto)say(it.w);return}if(it.k=="type")return;
  const f=it.k=="mean"?"tr":"w",seen=new Set([it.w.toLowerCase(),it.tr]),o=[];
  for(const x of shuffle(ALL.filter(x=>x.src!=it.src||it.k!="gap")).sort((a,b)=>(b.pos==it.pos)-(a.pos==it.pos))){if(o.length==3)break;if(seen.has(x.w)||seen.has(x.tr))continue;seen.add(x.tr);o.push(x[f])}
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
  navigator.vibrate?.(ok?15:[30,40,30]);drawS()}
const T={mean:"Türkçesi hangisi?",gap:"Boşluğa ne gelir?",rev:"İngilizcesi hangisi?",listen:"Ne duydun?",type:"İngilizcesini yaz"};
function drawS(){const q=ses,el=$("ses");if(!q)return;const it=q.st[q.i],d=q.done;el.scrollTop=0;
  if(!it){const m=[...new Set(q.bad)].map(get);el.innerHTML=`<div class="mid0"><div class="end">${BOLT}<h1>${q.bad.length?"Bitti, eline sağlık":"Hepsi doğru!"}</h1><p class="mut">${[q.learned?`${q.learned} yeni kelime öğrendin`:"",q.asked?`${q.asked} sorudan ${q.right} doğru`:""].filter(Boolean).join(", ")}. ${streak()>1?streak()+" gündür aralıksız çalışıyorsun.":""}</p></div>${m.length?`<div><h2 style="margin-bottom:10px">Bunlar yarın yine gelecek</h2><div class="list">${m.map(w=>`<div class="w"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut">${esc(w.tr)}</span></span>${hear(w.w)}</div>`).join("")}</div></div>`:""}</div><div class="foot"><div><button class="btn" data-a="back">Tamam</button></div></div>`;return}
  const top=`<div class="top"><button class="ico" data-a="back" aria-label="Çalışmadan çık">${svg("x")}</button>${bar(q.i/q.st.length*100)}${suBtn()}</div>`;
  if(it.k=="learn"){el.innerHTML=top+`<div class="mid0"><div class="face"><p class="mut">Yeni kelime</p>${hear(it.w,"big")}<p class="word" lang="en">${esc(it.w)}</p><p class="mean">${esc(it.tr)}</p></div>${exs(it,2)}</div><div class="foot"><div><button class="btn" data-a="learned">Öğrendim, devam</button><button class="btn alt" data-a="knew">Bunu zaten biliyordum</button></div></div>`;return}
  const F={mean:()=>`<p class="word" lang="en">${esc(it.w)}</p>`,gap:()=>`<p class="word" lang="en">${d?hi(it.s[0]):gap(it.s[0])}</p>${it.s[1]?`<p class="mut">${esc(it.s[1])}</p>`:""}`,rev:()=>`<p class="word">${esc(it.tr)}</p>`,listen:()=>hear(it.w,"big")+(d?`<p class="word" lang="en">${esc(it.w)}</p>`:""),type:()=>`<p class="word">${esc(it.tr)}</p><p class="mut">İlk harfi <b lang="en">${esc(it.w[0])}</b>, ${it.w.replace(/[^a-z]/gi,"").length} harf</p>`};
  el.innerHTML=top+`<div class="mid0"><div class="face ${it.k=="gap"?"snt":""}"><p class="mut">${it.again?"Bir daha deneyelim":T[it.k]}</p>${F[it.k]()}</div>${it.k=="type"?`<form data-f="type"><input id="tin" lang="en" aria-label="Cevabın" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(d?.v)}" ${d?"disabled":""}>${d?"":'<button class="btn" style="margin-top:12px">Kontrol et</button>'}</form>`:`<div class="opts">${it.opts.map((o,i)=>`<button data-a="ans" data-i="${i}" ${d?"disabled":""} class="${d?o===it.a?"r":o===d.v?"x":"":""}" ${it.k!="mean"?'lang="en"':""}>${esc(o)}</button>`).join("")}</div>`}</div>
  ${d?`<div class="foot ${d.ok?"ok":"no"}"><div aria-live="polite"><h2>${d.ok?"Doğru!":d.close?"Çok yakın, yazımına bak":"Olmadı"}</h2><p><b lang="en">${esc(it.w)}</b>: ${esc(it.tr)}</p>${!d.ok&&it.ex[0]&&it.k!="gap"?`<p lang="en">${hi(it.ex[0])}</p>`:""}<button class="btn" id="nx" data-a="next">Devam</button></div></div>`:""}`;
  if(d)$("nx").focus({preventScroll:true});else $("tin")?.focus()}

/* ---- kelime ekleme ---- */
function addList(text){const l=[...new Set(text.split(/[,;\n]+/).map(s=>s.trim().replace(/^to /i,"").slice(0,60)).filter(key))].slice(0,30);if(!l.length)return false;const need=[];let n=0;
  for(const s of l){const id=key(s),b=BANK.get(id);if(words[id]&&!words[id].known)continue;words[id]=fresh(b||{w:s.toLowerCase()});n++;if(!b)need.push(id)}
  bump(d=>d.added+=n);toast(n<l.length?`${n} eklendi, ${l.length-n} zaten vardı`:`${n} kelime eklendi`);if(need.length)look(need);draw();return true}
async function look(ids){ids.forEach(i=>busy.add(i));let miss=0;
  await Promise.all(ids.map(async i=>{const x=await WEB.lookup(words[i].w).catch(()=>null),o=words[i];busy.delete(i);if(!o)return;if(!x?.tr&&!o.tr)miss++;if(x)put(i,{...o,tr:o.tr||x.tr,pos:o.pos||x.pos,ex:o.ex.length?o.ex:x.ex,ext:o.ex.length?o.ext:x.ext});if(!ses)draw()}));
  if(miss)toast(miss+" kelimenin anlamı bulunamadı. Dokunup kendin yazabilirsin.")}

/* ---- yükleme ekranı ---- */
let skip=false;try{skip=!!sessionStorage.kd_skip}catch{}
let wait=true,state="";
function inst(show){const k=WEB.install(),el=$("inst");if(show!==undefined)skip=!show;
  el.hidden=!k&&state!="done"||skip;document.body.style.overflow=el.hidden&&!ses?"":"hidden";if(el.hidden)return;
  const inapp=/FBAN|FBAV|Instagram|; wv\)/i.test(navigator.userAgent);
  el.innerHTML=`<img src="icon-512.png" alt="" width="128" height="128"><h1>Wordvolt</h1>${state=="done"?"<p>Yüklendi. Artık ana ekranındaki Wordvolt simgesinden aç.</p>":`<p>Her gün birkaç dakikada B1-B2 İngilizce kelimeler.</p>${k=="button"?'<button class="btn volt" data-a="inst">Uygulamayı yükle</button>':k=="ios"?"<ol><li>Safari'de <b>Paylaş</b> simgesine bas.</li><li>Aşağı kaydır, <b>Ana Ekrana Ekle</b>'yi seç.</li><li><b>Ekle</b>'ye bas, sonra simgesinden aç.</li></ol>":wait?'<button class="btn volt" disabled>Hazırlanıyor…</button>':inapp?"<ol><li>Bu sayfayı <b>Chrome</b>'da aç.</li><li><b>Uygulamayı yükle</b> düğmesine bas.</li></ol>":"<ol><li>Zaten yüklüyse simgesinden aç.</li><li>Değilse Chrome'da sağ üstteki <b>⋮</b> menüsüne bas.</li><li><b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>'yi seç.</li></ol>"}`}<button class="lnk" data-a="skip">Tarayıcıda devam et</button>`}
WEB.change=e=>{if(e=="done")state="done";inst();if(!ses)draw()};setTimeout(()=>{wait=false;inst()},4000);

/* ---- olaylar ---- */
const A={
  page(b){history.replaceState({...R(),y:scrollY},"");to({tab:R().tab,page:b.dataset.id})}, su(){sound(SU.on||opt.su)}, ses(b){sound(b.dataset.k)},
  tab(b){find="";to({tab:b.dataset.id},true);scrollTo(0,0)}, back,
  unit(b){history.replaceState({...R(),y:scrollY},"");to({tab:R().tab=="bugun"?"bugun":R().tab,unit:b.dataset.id})}, word(b){to({...R(),word:b.dataset.id,over:"word"});if(opt.auto)say(get(b.dataset.id).w)},
  cur(b){opt.unit=b.dataset.id;saveOpt();draw();toast("Günlük kelimelerin artık "+DECK[opt.unit].name+" içinden")},
  opt(b){opt[b.dataset.k]=JSON.parse(b.dataset.v);saveOpt();if(b.dataset.k=="tema")theme();if(b.dataset.k=="suT")SU.time(opt.suT);draw()}, say(b){say(b.dataset.t)},
  daily(){start(nextNew(newLeft()),due().slice(0,15),"daily")}, extra(){start(nextNew(5),nextNew(1).length?[]:shuffle(mine().filter(w=>w.tr)).slice(0,10),"daily")},
  learn(b){const u=unseen(b.dataset.id).slice(0,5);start(u,u.length?[]:shuffle(DECK[b.dataset.id].words).slice(0,10).map(w=>get(w.id)),"unit")},
  gai(){gd.ai=!gd.ai;keepG();draw()}, glev(b){opt.lev=b.dataset.v;saveOpt();draw()}, gview(b){gv=b.dataset.v;draw()},
  gopen(b){gv="metin";history.replaceState({...R(),y:scrollY},"");to({tab:"gunluk",gid:b.dataset.id})},
  gprompt(){if(okG())clip(prompt0(),"Komut kopyalandı. Şimdi Claude'u aç.")},
  gtake(){if(!okG())return;const t=gd.paste,a=t.indexOf("{"),z=t.lastIndexOf("}");let e=null;try{e=cleanG({...JSON.parse(t.slice(a,z+1)),raw:gd.text,date:gd.date||day(),tries:{},at:0})}catch{}if(e?.s.some(x=>x.en))doneG(e);else toast("Cevap okunamadı. Claude'un cevabının tamamını kopyala.")},
  async gfast(){if(!okG()||busy.has("gm"))return;const raw=gd.text.trim(),date=gd.date||day();busy.add("gm");draw();const s=await WEB.draft(raw).catch(()=>[]);busy.delete("gm");const n=s.filter(x=>!x.en).length;
    if(!s.length||n==s.length){toast("Çevrilemedi. İnternetini kontrol et ya da Claude'a yazdır.");if(!ses)draw();return}
    doneG(cleanG({date,raw,title:"My day",s,w:[]}));if(n)toast(n+" cümle çevrilemedi, Cümleler bölümünde kendin yaz.")},
  gcopy(){const e=diary[R().gid];clip(enDate(e.date)+"\n\n"+paras(e).join("\n\n"),"Kopyalandı")},
  gw(b){const w=b.dataset.w,i=key(w);if(!i)return;if(get(i))A.word({dataset:{id:i}});else addList(w)},
  gword(b){const e=diary[R().gid],w=e.w[+b.dataset.i],i=key(w.w),k=BANK.get(i);words[i]=fresh(k||w);if(!k){const s=e.s.find(x=>x.en.toLowerCase().includes(w.w.toLowerCase()));if(s){const j=s.en.toLowerCase().indexOf(w.w.toLowerCase());words[i].ex=[s.en.slice(0,j)+"*"+s.en.slice(j,j+w.w.length)+"*"+s.en.slice(j+w.w.length)];words[i].ext=[s.tr]}}bump(d=>d.added++);draw();toast("Kelimelerine eklendi")},
  async gcheck(){const id=R().gid,e=diary[id],l=e.s.map((x,i)=>[i,(gt[id+"-"+i]??e.tries[i]?.t??"").trim()]).filter(x=>x[1]);if(!l.length){toast("Önce en az bir cümle yaz.");return}
    busy.add("g");draw();const r=await WEB.grammar(l.map(x=>x[1])).catch(()=>null);busy.delete("g");const c=diary[id];if(!r)toast("Kontrol edilemedi. İnternetini kontrol et.");else if(c){const t={...c.tries};l.forEach(([i,v],j)=>t[i]={t:v,...r[j]});putG(id,{...c,tries:t})}if(!ses)draw()},
  gedit(){if(busy.has("gm"))return;const id=R().gid,e=diary[id];gd={text:e.raw,date:e.date,edit:id,ai:false,paste:""};keepG();to({tab:"gunluk"},true);scrollTo(0,0)},
  gcancel(){for(const i of ["gtext","gpaste"])if($(i))$(i).value=$(i).defaultValue;gd={text:"",date:"",edit:"",ai:false,paste:""};keepG();draw()},
  gdel(){const i=R().gid,o=diary[i];putG(i,null);to({tab:"gunluk"},true);toast("Yazı silindi",()=>putG(i,o))},
  test(b){start([],shuffle(DECK[b.dataset.id].words).slice(0,10).map(w=>get(w.id)),"test")}, missed(){start([],missed().slice(0,10),"missed")},
  learned(){const it=ses.st[ses.i];if(!words[it.id])words[it.id]=fresh(get(it.id));ses.learned++;bump(d=>{d.nw=(d.nw||0)+1;d.added++});A.next()},
  knew(){const it=ses.st[ses.i];mark(it.id,"yes");ses.st=ses.st.filter((x,i)=>i<=ses.i||x.id!=it.id);A.next()},
  next(){ses.i++;prep();drawS()}, ans(b){answer(ses.st[ses.i].opts[+b.dataset.i])},
  mark(b){const i=b.dataset.id,o=words[i];if(status(i)==b.dataset.s&&BANK.has(i)){put(i,null);toast("İşaret kaldırıldı",()=>put(i,o))}else mark(i,b.dataset.s);draw()},
  write(b){wr[b.dataset.id]={open:true,text:""};draw();$("cum").focus()}, edit(b){wr[b.dataset.id]={edit:true};draw();$("trin")?.focus()}, again(b){look([b.dataset.id]);draw()},
  del(b){const i=b.dataset.id,o=words[i];put(i,null);history.back();setTimeout(()=>toast(o.w+" silindi",()=>put(i,o)),120)},
  addfind(){const t=find;find="";addList(t);to({tab:"ekle"},true)},
  save(){const u=URL.createObjectURL(new Blob([JSON.stringify({kd:1,words,days,diary})],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="wordvolt-yedek-"+day()+".json";l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)},
  load(){$("bfile").click()}, inst(){WEB.go()}, showinst(){inst(true)}, skip(){try{sessionStorage.kd_skip=1}catch{}state="";inst(false)}
};
const clip=(t,m)=>navigator.clipboard.writeText(t).then(()=>toast(m),()=>toast("Kopyalanamadı."));
document.addEventListener("click",e=>{if(e.target==$("sheet"))return back();const b=e.target.closest("[data-a]");if(b&&!b.disabled)A[b.dataset.a](b)});
$("sheet").addEventListener("cancel",e=>{e.preventDefault();back()});
document.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,id=f.dataset.id;
  if(f.id=="addform"){const t=$("draft").value;$("draft").value="";if(!addList(t))$("draft").focus();return}
  if(f.dataset.f=="type"){const v=$("tin").value;if(v.trim())answer(v);return}
  if(f.dataset.f=="tr"){const v=$("trin").value.trim();if(!v)return;$("trin").value=$("trin").defaultValue;put(id,{...fresh(get(id)),...words[id],tr:v});delete wr[id];draw();return}
  const v=$("cum").value.trim();if(!v)return;$("cum").value=$("cum").defaultValue;wr[id]={open:true,text:v};busy.add("c");draw();const r=await WEB.check(get(id).w,v).catch(()=>null);busy.delete("c");if(r&&wr[id])wr[id].res=r;else toast("Kontrol edilemedi. İnternetini kontrol et.");draw()});
document.addEventListener("input",e=>{const t=e.target,g={gtext:"text",gpaste:"paste",gdate:"date"}[t.id];if(g){gd[g]=t.value;keepG()}if(t.dataset.gt)gt[t.dataset.gt]=t.value;
  if(t.dataset.ge){const id=R().gid,c=diary[id];if(c){putG(id,{...c,s:c.s.map((x,i)=>i==t.dataset.ge?{...x,en:t.value}:x)});t.defaultValue=t.value}}
  if(e.target.id=="vol"){opt.vol=+e.target.value;saveOpt();SU.volume(opt.vol)}if(e.target.id=="find"){find=e.target.value;$("res").innerHTML=res()}});
document.addEventListener("keydown",e=>{if(!ses)return;if(e.key=="Escape")return back();const it=ses.st[ses.i];if(it?.opts&&!ses.done&&it.opts[e.key-1])answer(it.opts[e.key-1])});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!ses)draw()});
addEventListener("storage",e=>{if(e.key=="kd_data"&&!ses){load();draw()}});
// Yedek dosyası: yalnızca tanınan alanlar alınır
async function restore(f){try{const d=JSON.parse(await f.text());if(d?.kd!=1||!d.words||typeof d.words!="object")throw 0;const D=/^\d{4}-\d\d-\d\d$/,s=x=>typeof x=="string"?x.slice(0,600):"",l=x=>(Array.isArray(x)?x:[]).slice(0,6).map(s),n=x=>Math.max(0,Math.floor(+x)||0),old=[words,days,diary],nw={...words},nd={...days},ng={...diary};let gn=0;
  for(const [i,x] of Object.entries(d.diary||{})){const e=/^[\w-]{1,40}$/.test(i)&&cleanG(x);if(e){ng[i]=e;gn++}}
  for(const [i,w] of Object.entries(d.words)){const id=key(i);if(!id||!w||typeof w!="object")continue;nw[id]={w:s(w.w)||id,tr:s(w.tr),pos:POS[w.pos]?w.pos:"",src:DECK[w.src]?w.src:"",ex:l(w.ex),ext:l(w.ext),tip:s(w.tip),mine:s(w.mine),box:Math.min(5,n(w.box)),due:D.test(w.due)?w.due:day(),added:D.test(w.added)?w.added:"",known:w.known===true,ok:n(w.ok),bad:n(w.bad),st:["no","mid","yes"].includes(w.st)?w.st:""}}
  for(const [i,x] of Object.entries(d.days||{}))if(D.test(i)&&x)nd[i]={q:n(x.q),ok:n(x.ok),added:n(x.added),nw:n(x.nw)};
  words=nw;days=nd;diary=ng;save();draw();toast(Object.keys(d.words).length+" kelime, "+gn+" günlük yazısı yüklendi",()=>{[words,days,diary]=old;save()})}catch{toast("Bu dosya bir Wordvolt yedeği değil.")}}
$("bfile").addEventListener("change",e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=""});

/* ---- açılış ---- */
const h=location.hash.slice(1),u=h.startsWith("unite-")&&DECK[h.slice(6)]?h.slice(6):"";
history.replaceState({tab:u?"uniteler":NAV.some(n=>n[0]==h)?h:"bugun"},"");if(PAGES.includes(h))to({tab:"bugun",page:h});else if(u)to({tab:"uniteler",unit:u});else draw();
inst();navigator.storage?.persist?.().catch(()=>{});
}
