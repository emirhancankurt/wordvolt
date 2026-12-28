// GitHub Pages sürümü: kelime arama, cümle kontrolü, ses ve kurulum. Anahtar ya da hesap gerekmez.
{
const get=async(u,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{...o,signal:c.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(t)}};
const tr=async t=>{const r=await get("https://api.mymemory.translated.net/get?langpair=en|tr&q="+encodeURIComponent(t)),x=r?.responseData?.translatedText;return typeof x=="string"&&r.responseStatus==200&&!/MYMEMORY|INVALID/.test(x)?x.trim():""};
const ent=t=>{const e=document.createElement("textarea");e.innerHTML=t;return e.value};
const en=async t=>{const r=await get("https://api.mymemory.translated.net/get?langpair=tr|en&q="+encodeURIComponent(t)),x=r?.responseData?.translatedText;return typeof x=="string"&&r.responseStatus==200&&!/MYMEMORY|INVALID|QUERY LENGTH/.test(x)?ent(x).trim():""};
// Türkçe günlüğü cümlelere böler; servis tek seferde en çok 500 bayt alır
const bytes=t=>new TextEncoder().encode(t).length;
function cut(raw){const o=[];raw.split(/\n+/).filter(x=>x.trim()).forEach((l,p)=>{for(let s of l.match(/[^.!?]+(?:[.!?]+(?!\s|$)[^.!?]+)*[.!?]*/g)||[]){s=s.trim();if(!s)continue;
  while(bytes(s)>420){let i=s.length;while(bytes(s.slice(0,i))>420)i--;const h=s.slice(0,i),k=Math.max(h.lastIndexOf(", "),h.lastIndexOf(" ve "),h.lastIndexOf(" ama ")),c=k>40?k+1:h.lastIndexOf(" ")>0?h.lastIndexOf(" "):i;o.push({p:p+1,tr:s.slice(0,c).trim()});s=s.slice(c).trim()}
  if(s)o.push({p:p+1,tr:s})}});return o}
const cap=t=>t.replace(/^\p{Ll}/u,c=>c.toUpperCase());
async function draft(raw){const l=cut(raw);for(let i=0;i<l.length;i+=4)await Promise.all(l.slice(i,i+4).map(async x=>{x.en=cap(await en(x.tr))}));return l.map(x=>({...x,note:""}))}
// birkaç cümleyi tek istekte kontrol eder
async function grammar(L){const text=L.join("\n\n"),r=await get("https://api.languagetool.org/v2/check",{method:"POST",body:new URLSearchParams({text,language:"en-US",motherTongue:"tr"})});if(!Array.isArray(r?.matches))return null;
  let at=0;return L.map(t=>{const a=at;at+=t.length+2;const m=r.matches.filter(x=>x.offset>=a&&x.offset<a+t.length&&!(x.rule?.issueType=="misspelling"&&x.offset>a&&/^\p{Lu}/u.test(text.slice(x.offset))));let f=t;
    for(const x of m.filter(x=>x.replacements?.length).sort((x,y)=>y.offset-x.offset))f=f.slice(0,x.offset-a)+x.replacements[0].value+f.slice(x.offset-a+x.length);
    return {ok:!m.length,fixed:f,note:m.slice(0,3).map(x=>x.message).join(" ")}})}
const PS={noun:"n",verb:"v",adjective:"a",adverb:"a"};
// bir kelimenin Türkçesi, türü ve örnek cümleleri
async function lookup(w){
  const [t,d]=await Promise.all([tr(w),get("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(w))]);
  const M=(Array.isArray(d)?d:[]).flatMap(x=>x?.meanings||[]),re=new RegExp("\\b("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\w*)","i");
  const ex=M.flatMap(m=>(m?.definitions||[]).map(x=>x?.example)).filter(e=>typeof e=="string"&&e.length<110&&re.test(e)).slice(0,2);
  const ext=await Promise.all(ex.map(tr));
  if(!t&&!M.length)return null;
  const syn=[...new Set(M.flatMap(m=>[...(m?.synonyms||[]),...(m?.definitions||[]).flatMap(x=>x?.synonyms||[])]))].filter(x=>typeof x=="string"&&x.toLowerCase()!=w.toLowerCase()).slice(0,3).join(", ");
  const same=t.toLowerCase()==w.toLowerCase();
  return {w,tr:same?"":t.replace(/[.]$/,"").toLocaleLowerCase("tr"),pos:/ /.test(w)?"p":PS[M[0]?.partOfSpeech]||"",ex:ex.map(e=>e.replace(/\*/g,"").replace(re,"*$1*")),ext,syn,tip:""}}
// dilbilgisi kontrolü
async function check(w,text){
  const r=await get("https://api.languagetool.org/v2/check",{method:"POST",body:new URLSearchParams({text,language:"en-US",motherTongue:"tr"})});
  if(!Array.isArray(r?.matches))return null;
  let fixed=text;const m=r.matches.filter(x=>x.replacements?.length).sort((a,b)=>b.offset-a.offset);
  for(const x of m)fixed=fixed.slice(0,x.offset)+x.replacements[0].value+fixed.slice(x.offset+x.length);
  const stem=w.toLowerCase().split(" ")[0].slice(0,4),used=text.toLowerCase().includes(stem);
  return {ok:!r.matches.length&&used,fixed,note:[used?"":KD.L(`Cümlende “${w}” geçmiyor gibi görünüyor.`,`Your sentence does not seem to use “${w}”.`),...r.matches.slice(0,3).map(x=>x.message)].filter(Boolean).join(" ")||KD.L("Dilbilgisi hatası bulunmadı.","No grammar mistakes found.")}}
const syn=window.speechSynthesis;
const tts=syn&&window.SpeechSynthesisUtterance?{speak:async(t,o={})=>{syn.cancel();const u=new SpeechSynthesisUtterance(t),v=syn.getVoices().filter(x=>/^en[-_]/i.test(x.lang));u.lang="en-US";u.voice=v.find(x=>/US/.test(x.lang)&&/natural|google|samantha/i.test(x.name))||v.find(x=>/US/.test(x.lang))||v[0]||null;u.rate=(o.rate||1)*.95;u.pitch=o.pitch||1;syn.speak(u)}}:null;
let ask=null;const app=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
window.KD_WEB={lookup,check,cut,draft,grammar,tts,change:null,
  install(){if(app())return "";if(ask)return "button";return /iphone|ipad/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)?"ios":"menu"},
  async go(){const a=ask;ask=null;await a?.prompt();KD_WEB.change?.()}};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;KD_WEB.change?.()});addEventListener("appinstalled",()=>{ask=null;KD_WEB.change?.("done")});
// Yeni sürüm: sw.js depodaki dosyaları karşılaştırır, değişen varsa haber verir; uygun anda sayfa yenilenir
let fresh0=false;
const apply=()=>{if(fresh0&&KD_WEB.idle?.()){fresh0=false;try{sessionStorage.kd_up=1}catch{}location.reload()}};
KD_WEB.ready=()=>{if(fresh0)setTimeout(apply,300)};
if("serviceWorker" in navigator&&location.protocol!="file:"){const N=navigator.serviceWorker;let at=Date.now();
  N.addEventListener("message",e=>{if(e.data=="kd-new"){fresh0=true;setTimeout(apply,300)}});
  N.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
  const full=()=>{at=Date.now();N.ready.then(r=>{r.active?.postMessage("kd-check");r.update().catch(()=>{})})};
  // GitHub her yayında bütün dosyaların tarihini yeniler: 30 saniyede bir yalnızca bu tarihe bakılır, değiştiyse dosyalar alınır
  let ver="",busy=false;const peek=async()=>{if(document.hidden||busy)return;busy=true;try{const r=await fetch("sw.js",{method:"HEAD",cache:"no-store"}),v=r.ok&&r.headers.get("last-modified")||"";if(v&&ver&&v!=ver)full();if(v)ver=v}catch{}busy=false};
  const look=()=>{if(document.hidden)return;apply();if(Date.now()-at>5000)full()};
  full();peek();setInterval(()=>{apply();peek()},30000);setInterval(look,600000);
  document.addEventListener("visibilitychange",look);addEventListener("online",look);
  // yüklü uygulamada (Android Chrome) telefon izin verirse kapalıyken de güncellenir
  N.ready.then(async r=>{if(r.periodicSync&&(await navigator.permissions.query({name:"periodic-background-sync"})).state=="granted")await r.periodicSync.register("kd-check",{minInterval:432e5})}).catch(()=>{})}
// Sayaç: günde bir kez rastgele cihaz numarası, cihaz türü, markası, modeli ve yüklü olup olmadığı gider.
// İsim yalnızca kullanıcı kendisi yazarsa gider. Kelime ve günlük gitmez.
const BR=[[/^SM-|samsung/i,"Samsung"],[/redmi/i,"Redmi"],[/poco/i,"POCO"],[/^(mi |xiaomi|m\d{4}|\d{4,}[a-z0-9]{3,})/i,"Xiaomi"],[/^CPH|oppo/i,"OPPO"],[/^RMX|realme/i,"realme"],[/^V\d{4}|vivo/i,"vivo"],[/tecno/i,"TECNO"],[/infinix/i,"Infinix"],[/pixel/i,"Google"],[/^moto|motorola/i,"Motorola"],[/oneplus/i,"OnePlus"],[/honor/i,"HONOR"],[/huawei|-(L|A|T)[XLN]\d/i,"Huawei"],[/^(GM|general)/i,"General Mobile"],[/reeder/i,"Reeder"],[/casper|^VIA/i,"Casper"],[/nokia/i,"Nokia"],[/^A0\d\d$|nothing/i,"Nothing"]];
async function dev(){const ua=navigator.userAgent;
  if(/ipad/i.test(ua)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1))return ["ios","iPad",""];if(/iphone/i.test(ua))return ["ios","iPhone",""];
  if(/android/i.test(ua)){let m="";try{m=(await navigator.userAgentData?.getHighEntropyValues(["model"]))?.model||""}catch{}
    m=m||(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build|[;)])/.exec(ua)||[])[1]||"";if(m=="K")m="";return ["android",BR.find(b=>b[0].test(m))?.[1]||(m?"Diğer Android":""),m]}
  return ["computer",/windows/i.test(ua)?"Windows":/cros/i.test(ua)?"Chromebook":/mac/i.test(ua)?"Mac":/linux/i.test(ua)?"Linux":"",""]}
KD_WEB.dev=dev;
const rpc=(f,b)=>fetch("https://ykrcupkyygqjzphgovki.supabase.co/rest/v1/rpc/"+f,{method:"POST",headers:{apikey:"sb_publishable_c6dIxkdyBtZwdhFT57ADCQ_4fDdmcln","Content-Type":"application/json"},body:JSON.stringify(b)});
let cnt=false;
async function count(){if(cnt||location.hostname!="emirhancankurt.github.io"||navigator.webdriver)return;cnt=true;
  try{const d="2 "+new Date().toDateString(),k=d+(app()?"+":""),id=localStorage.kd_id||=crypto.randomUUID();
    if(localStorage.kd_cnt!=k&&localStorage.kd_cnt!=d+"+"){const [t,b,m]=await dev(),r=await rpc("wordvolt_hello",{p_id:id,p_installed:app(),p_platform:t,p_brand:b,p_model:m});if(r.ok)localStorage.kd_cnt=k}
    if(localStorage.kd_cnt&&localStorage.kd_nm!==undefined){const n=localStorage.kd_nm,r=await rpc("wordvolt_name",{p_id:id,p_name:n});if(r.ok&&localStorage.kd_nm===n)delete localStorage.kd_nm}
  }catch{}cnt=false}
// Hatırlatma bildirimleri. Sunucuya adres, saat, saat dilimi ve bugün görev bitti mi gider; isim ve seri telefonda kalır (sw.js oradan okur).
const day0=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const PB="kd_push";let psy=null;
const PU=KD_WEB.push={
  can(){if(!("PushManager" in window)||!("Notification" in window)||!("serviceWorker" in navigator))return KD_WEB.install()=="ios"?"install":"no";return Notification.permission=="denied"?"denied":"ok"},
  async sub(){const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();if(s)return s;const q=await rpc("lilivolt_key",{}),k=q.ok&&await q.json();if(!k)throw 0;const g=()=>r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:un64(k)});try{return await g()}catch{await new Promise(f=>setTimeout(f,1500));return g()}},
  // o: {on,hour,done,name,s,last}. Değişiklik yoksa sunucuya günde bir kez gider
  async sync(o,first){
    try{const c=await caches.open("lv-me");await c.put(new URL("me",location.href.split(/[?#]/)[0]).href,new Response(JSON.stringify({name:o.name,s:o.s,last:o.last})))}catch{}
    if(!o.on||PU.can()!="ok"||Notification.permission!="granted")return false;
    if(first)localStorage.kd_hi=1; // karşılama gidene kadar bekler, yarıda kalırsa sonraki açılışta gider
    while(psy)await psy.catch(()=>{});
    return psy=(async()=>{try{const s=await PU.sub(),j=s.toJSON(),id=localStorage.kd_pid||=crypto.randomUUID(),b={p_id:id,p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_hour:o.hour,p_tz:Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Istanbul",p_done:o.done?day0():null},g=day0()+JSON.stringify(b);
      if(!first&&!localStorage.kd_hi&&localStorage[PB]==g)return true;const r=await rpc("lilivolt_sub",b),ok=r.ok&&await r.json()===true;if(ok)localStorage[PB]=g;
      if(ok&&localStorage.kd_hi)await fetch("https://ykrcupkyygqjzphgovki.supabase.co/functions/v1/lilivolt-push",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hi:id})}).then(r=>{if(r.ok)delete localStorage.kd_hi}).catch(()=>{});return ok}catch{return false}finally{psy=null}})()},
  async off(){while(psy)await psy.catch(()=>{});try{delete localStorage[PB];delete localStorage.kd_hi;const id=localStorage.kd_pid;const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();await s?.unsubscribe();if(id)await rpc("lilivolt_unsub",{p_id:id});delete localStorage.kd_pid}catch{}}};
KD_WEB.name=n=>{try{localStorage.kd_nm=n}catch{}count()};
setTimeout(count,3000);addEventListener("online",count);document.addEventListener("visibilitychange",()=>{if(!document.hidden)count()});
}
