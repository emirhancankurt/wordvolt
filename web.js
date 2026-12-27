// GitHub Pages sürümü: kelime arama, cümle kontrolü, ses ve kurulum. Anahtar ya da hesap gerekmez.
{
const get=async(u,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{...o,signal:c.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(t)}};
const tr=async t=>{const r=await get("https://api.mymemory.translated.net/get?langpair=en|tr&q="+encodeURIComponent(t)),x=r?.responseData?.translatedText;return typeof x=="string"&&r.responseStatus==200&&!/MYMEMORY|INVALID/.test(x)?x.trim():""};
const PS={noun:"n",verb:"v",adjective:"a",adverb:"a"};
// bir kelimenin Türkçesi, türü ve örnek cümleleri
async function lookup(w){
  const [t,d]=await Promise.all([tr(w),get("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(w))]);
  const M=(Array.isArray(d)?d:[]).flatMap(x=>x?.meanings||[]),re=new RegExp("\\b("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\w*)","i");
  const ex=M.flatMap(m=>(m?.definitions||[]).map(x=>x?.example)).filter(e=>typeof e=="string"&&e.length<110&&re.test(e)).slice(0,2);
  const ext=await Promise.all(ex.map(tr));
  if(!t&&!M.length)return null;
  const same=t.toLowerCase()==w.toLowerCase();
  return {w,tr:same?"":t.replace(/[.]$/,"").toLocaleLowerCase("tr"),pos:/ /.test(w)?"p":PS[M[0]?.partOfSpeech]||"",ex:ex.map(e=>e.replace(/\*/g,"").replace(re,"*$1*")),ext,tip:""}}
// dilbilgisi kontrolü
async function check(w,text){
  const r=await get("https://api.languagetool.org/v2/check",{method:"POST",body:new URLSearchParams({text,language:"en-US",motherTongue:"tr"})});
  if(!Array.isArray(r?.matches))return null;
  let fixed=text;const m=r.matches.filter(x=>x.replacements?.length).sort((a,b)=>b.offset-a.offset);
  for(const x of m)fixed=fixed.slice(0,x.offset)+x.replacements[0].value+fixed.slice(x.offset+x.length);
  const stem=w.toLowerCase().split(" ")[0].slice(0,4),used=text.toLowerCase().includes(stem);
  return {ok:!r.matches.length&&used,fixed,note:[used?"":`Cümlende “${w}” geçmiyor gibi görünüyor.`,...r.matches.slice(0,3).map(x=>x.message)].filter(Boolean).join(" ")||"Dilbilgisi hatası bulunmadı."}}
const syn=window.speechSynthesis;
const tts=syn&&window.SpeechSynthesisUtterance?{speak:async(t,o={})=>{syn.cancel();const u=new SpeechSynthesisUtterance(t),v=syn.getVoices().filter(x=>/^en[-_]/i.test(x.lang));u.lang="en-US";u.voice=v.find(x=>/US/.test(x.lang)&&/natural|google|samantha/i.test(x.name))||v.find(x=>/US/.test(x.lang))||v[0]||null;u.rate=(o.rate||1)*.95;syn.speak(u)}}:null;
let ask=null;const app=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
window.KD_WEB={lookup,check,tts,change:null,
  install(){if(app())return "";if(ask)return "button";return /iphone|ipad/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)?"ios":"menu"},
  async go(){const a=ask;ask=null;await a?.prompt();KD_WEB.change?.()}};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;KD_WEB.change?.()});addEventListener("appinstalled",()=>{ask=null;KD_WEB.change?.("done")});
if("serviceWorker" in navigator&&location.protocol!="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
