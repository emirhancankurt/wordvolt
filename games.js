// Oyunlar. Kelimeler app.js'ten gelir (window.KD), rekorlar opt.best içinde durur.
{
const $=i=>document.getElementById(i), I=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const G={
 match:[I('<rect x="3" y="4" width="8" height="7" rx="2"/><rect x="13" y="13" width="8" height="7" rx="2"/><path d="M15 6h3a2 2 0 0 1 2 2v1M9 18H6a2 2 0 0 1-2-2v-1"/>'),["Eşleştir","Word Match"],["Kelimeyi anlamıyla eşle, süreyi kır","Pair words and meanings, beat the clock"]],
 rush:[I('<path d="M14 2 5 13h6l-1 9 9-12h-6z"/>'),["Şimşek Turu","Lightning Round"],["60 saniye, doğru mu yanlış mı?","60 seconds, true or false?"]],
 rain:[I('<path d="M7 14a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.3 1.7A3.3 3.3 0 0 1 17.5 14M8 17l-1 3M12 16l-1 4M16 17l-1 3"/>'),["Kelime Yağmuru","Word Rain"],["Kelime yere düşmeden anlamını bul","Find the meaning before the word lands"]],
 spell:[I('<path d="M4 17 8 6l4 11M5.5 13h5M15 6h3a2.5 2.5 0 0 1 0 5h-3zM15 11h3.5a3 3 0 0 1 0 6H15z"/>'),["Harfleri Diz","Spell It"],["Karışık harflerden kelimeyi kur","Build the word from mixed letters"]],
 guess:[I('<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M22 11v3M7 11v3M11 11v3"/>'),["Kelimeyi Bul","Guess the Word"],["Pil bitmeden harfleri tahmin et","Guess the letters before the battery dies"]],
 order:[I('<path d="M4 7h7M14 7h6M4 12h4M11 12h9M4 17h10M17 17h3"/>'),["Cümle Kur","Sentence Builder"],["Kelimeleri doğru sıraya koy","Put the words in the right order"]]};
let S=null,raf=0,last=0,ac=null,lock=0;
const K=()=>window.KD, L=(...a)=>K().L(...a), esc=s=>K().esc(s), sh=a=>K().shuffle(a);
const info=id=>({id,icon:G[id][0],name:L(...G[id][1]),sub:L(...G[id][2])});
const fx=k=>{if(!K().opt.fx)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime;({ok:[[660,0],[990,.08]],no:[[220,0],[170,.1]],tap:[[520,0]],end:[[523,0],[659,.1],[784,.2],[1047,.32]]}[k]).forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=k=="no"?"sawtooth":"triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(k=="tap"?.05:.11,t+d+.01);g.gain.exponentialRampToValueAtTime(.001,t+d+.2);o.connect(g).connect(ac.destination);o.start(t+d);o.stop(t+d+.22)})}catch{}};
const buzz=k=>{fx(k);if(k!="tap"&&k!="end")navigator.vibrate?.(k=="ok"?15:[30,40,30])};
const pool=()=>{const k=K(),s=k.opt.gsrc,l=s=="mine"?k.mine():(k.DECK[s]?k.DECK[s].words:k.ALL.filter(w=>k.inLev(k.DECK[w.src]))).map(w=>k.get(w.id)),seen=new Set();return sh(l).filter(w=>w.tr&&!seen.has(w.tr)&&seen.add(w.tr))};
const one=l=>l.filter(w=>/^[a-z]{4,10}$/.test(w.w));
const wrong=(w,n,f)=>{const o=[],seen=new Set([w.tr,w.w]);for(const x of sh(K().ALL).sort((a,b)=>(b.pos==w.pos)-(a.pos==w.pos))){if(o.length==n)break;if(seen.has(x.tr)||seen.has(x.w)||K().same(x.tr,w.tr))continue;seen.add(x.tr);o.push(x[f])}return o};
const LOW=id=>id=="match";
const fmt=(id,v)=>LOW(id)?(v/10).toFixed(1)+L(" sn"," s"):id=="guess"?v+L(" kelime",v==1?" word":" words"):v+L(" puan"," points");
const top=(mid)=>`<div class="top"><button class="ico" data-a="back" aria-label="${L("Oyundan çık","Leave the game")}">${K().svg("x")}</button><div class="g gm">${mid}</div></div>`;
const wrap=(mid,body)=>{$("game").innerHTML=top(mid)+`<div class="mid0 gb">${body}</div>`};
const later=(f,ms)=>{const s=S;lock=1;setTimeout(()=>{lock=0;if(S===s&&!s.end)f()},ms)};
const miss=w=>S.bad.add(w.id);

/* her oyun: need (en az kelime), init, draw, act, tick */
const M={
match:{init(){const p=[];for(const w of pool()){if(!p.some(x=>K().same(x.tr,w.tr)))p.push(w);if(p.length==12)break}if(p.length<12)return false;S.all=p.slice(0,12);S.r=0;S.pen=0;this.deal();return true},
  deal(){S.cur=S.all.slice(S.r*6,S.r*6+6);S.A=sh(S.cur);S.B=sh(S.cur);S.done=new Set();S.sel=null;S.err=null},
  draw(){const c=(w,s)=>{const d=S.done.has(w.id),e=S.err&&S.err[s]==w.id,on=S.sel?.s==s&&S.sel.id==w.id;return `<button class="mt ${d?"dn":e?"x":on?"on":""}" ${d?"disabled":""} data-a="gm" data-s="${s}" data-id="${w.id}" lang="${s=="a"?"en":"tr"}">${esc(s=="a"?w.w:w.tr)}</button>`};
    wrap(`<b id="gt">0.0</b><span class="mut">${S.r+1} / 2</span>`,`<div class="mg"><div>${S.A.map(w=>c(w,"a")).join("")}</div><div>${S.B.map(w=>c(w,"b")).join("")}</div></div>`)},
  act(b){const s=b.dataset.s,id=b.dataset.id;if(!S.sel||S.sel.s==s){S.sel={s,id};fx("tap");return this.draw()}
    if(S.sel.id==id){S.done.add(id);S.sel=null;buzz("ok");if(S.done.size==6){if(S.r)return end(Math.round(S.t/100)+S.pen*10);S.r++;this.deal()}return this.draw()}
    S.err={[s]:id,[S.sel.s]:S.sel.id};S.pen+=2;S.bad.add(id);S.bad.add(S.sel.id);S.sel=null;buzz("no");this.draw();later(()=>{S.err=null;this.draw()},450)},
  tick(){if($("gt"))$("gt").textContent=((S.t/1000)+S.pen).toFixed(1)+L(" sn"," s")}},
rush:{init(){S.p=pool();if(S.p.length<10)return false;S.i=0;S.c=0;S.left=60000;this.next();return true},
  next(){const w=S.p[S.i++%S.p.length],t=Math.random()<.5;S.q={w,t,m:t?w.tr:wrong(w,1,"tr")[0]};S.v=null},
  draw(){const {w,m}=S.q,v=S.v;wrap(`<span class="bar"><i id="gb" style="width:${S.left/600}%"></i></span><b>${S.score}</b>`,`<div class="face"><p class="mut">${S.c>2?`<span class="fire">${K().BOLT}x${S.c}</span>`:L("Bu anlam doğru mu?","Is this the right meaning?")}</p><p class="word" lang="en">${esc(w.w)}</p><p class="mean" lang="tr">${esc(m)}</p><p class="gn ${v===false?"no":"ok"}" aria-live="polite">${v===false?esc(w.w)+" = "+esc(w.tr):v?L("Doğru!","Correct!"):"&nbsp;"}</p></div><div class="two"><button class="btn bad" data-a="gm" data-v="0">${L("Yanlış","False")}</button><button class="btn good" data-a="gm" data-v="1">${L("Doğru","True")}</button></div>`)},
  act(b){const ok=(b.dataset.v=="1")==S.q.t;S.v=ok;if(ok){S.c++;S.score+=10+Math.min(S.c-1,10)*2}else{S.c=0;miss(S.q.w)}buzz(ok?"ok":"no");this.draw();later(()=>{this.next();this.draw()},ok?260:1100)},
  tick(d){S.left-=d;if(S.left<=0)return end(S.score);if($("gb"))$("gb").style.width=S.left/600+"%"}},
rain:{init(){S.p=pool();if(S.p.length<10)return false;S.i=0;S.lf=3;S.sp=7500;this.next();return true},
  next(){const w=S.p[S.i++%S.p.length];S.w=w;S.y=0;S.x=12+Math.random()*30;S.o=sh([w.tr,...wrong(w,2,"tr")]);S.v=null},
  draw(){wrap(`<span class="lives" aria-label="${L("Kalan hak","Lives left")}: ${S.lf}">${[1,2,3].map(i=>`<i class="${i<=S.lf?"on":""}">${K().BOLT}</i>`).join("")}</span><b>${S.score}</b>`,`<div class="sky" id="sky"><span id="drop" lang="en" class="${S.v===false?"x":S.v?"r":""}" style="left:${S.x}%">${esc(S.w.w)}</span></div><div class="opts">${S.o.map((o,i)=>`<button data-a="gm" data-i="${i}" lang="tr" class="${S.v===null?"":o==S.w.tr?"r":i==S.pk?"x":""}">${esc(o)}</button>`).join("")}</div>`);this.pos()},
  pos(){const d=$("drop"),k=$("sky");if(!d)return;const mx=k.clientWidth-d.offsetWidth-8;d.style.left=Math.max(8,Math.min(mx,S.x/100*k.clientWidth))+"px";d.style.transform=`translateY(${S.y*(k.clientHeight-d.offsetHeight)}px)`},
  fin(ok){S.v=ok;if(ok){S.score+=5+Math.round((1-S.y)*15);S.sp=Math.max(2800,S.sp*.95)}else{S.lf--;miss(S.w)}buzz(ok?"ok":"no");this.draw();later(()=>{if(!S.lf)return end(S.score);this.next();this.draw()},ok?300:1200)},
  act(b){S.pk=+b.dataset.i;this.fin(S.o[S.pk]==S.w.tr)},
  tick(d){if(S.v!==null||lock)return;S.y+=d/S.sp;if(S.y>=1){S.y=1;S.pk=-1;return this.fin(false)}this.pos()}},
spell:{init(){S.l=one(pool()).slice(0,8);if(S.l.length<8)return false;S.i=0;this.next();return true},
  next(){const w=S.l[S.i].w;let t;do t=sh([...w]);while(t.join("")==w);S.t0=t;S.in=[];S.pt=10;S.v=null},
  draw(){const w=S.l[S.i],n=w.w.length;wrap(`${K().bar(S.i/8*100)}<b>${S.score}</b>`,`<div class="face"><p class="mut">${L("Harflere sırayla dokun","Tap the letters in order")}</p><p class="mean" lang="tr">${esc(w.tr)}</p><div class="slots ${S.v===false?"x":S.v?"r":""}" lang="en">${Array.from({length:n},(_,i)=>`<i>${esc(S.t0[S.in[i]]||"")}</i>`).join("")}</div></div><div class="tiles">${S.t0.map((c,i)=>`<button data-a="gm" data-i="${i}" lang="en" ${S.in.includes(i)?"disabled":""}>${c}</button>`).join("")}</div><div class="row"><button class="btn alt sml g" data-a="gm" data-k="del">${L("Geri al","Undo")}</button><button class="btn alt sml g" data-a="gm" data-k="hint">${L("İpucu","Hint")}</button><button class="btn alt sml g" data-a="gm" data-k="skip">${L("Geç","Skip")}</button></div>`)},
  go(ms){later(()=>{S.i++;if(S.i>=S.l.length)return end(S.score);this.next();this.draw()},ms)},
  act(b){const w=S.l[S.i].w,k=b.dataset.k;
    if(k=="del")S.in.pop();
    else if(k=="skip"){miss(S.l[S.i]);const u=[];S.in=[...w].map(c=>{const j=S.t0.findIndex((x,i)=>x==c&&!u.includes(i));u.push(j);return j});S.v=false;this.draw();return this.go(1300)}
    else{if(k=="hint"){let n=0;while(n<S.in.length&&S.t0[S.in[n]]==w[n])n++;S.in=S.in.slice(0,n);const j=S.t0.findIndex((c,i)=>c==w[n]&&!S.in.includes(i));if(j<0)return;S.in.push(j);S.pt=Math.max(2,S.pt-3)}else{S.in.push(+b.dataset.i);fx("tap")}
      if(S.in.length==w.length){if(S.in.map(i=>S.t0[i]).join("")==w){S.v=true;S.score+=S.pt;buzz("ok");if(K().opt.auto)K().say(w);this.draw();return this.go(900)}
        S.v=false;S.pt=Math.max(2,S.pt-3);miss(S.l[S.i]);buzz("no");this.draw();return later(()=>{S.in=[];S.v=null;this.draw()},700)}}
    this.draw()}},
guess:{init(){S.p=one(pool());if(S.p.length<5)return false;S.i=0;S.bt=7;this.next();return true},
  next(){S.w=S.p[S.i++%S.p.length];S.h=new Set();S.tr=false;S.v=null},
  draw(){const w=S.w.w,o=S.v!==null;wrap(`<span class="bat" aria-label="${L("Pil","Battery")}: ${S.bt} / 7">${Array.from({length:7},(_,i)=>`<i class="${i<S.bt?"on":""}"></i>`).join("")}</span><b>${S.score}</b>`,`<div class="face"><div class="slots ${S.v===false?"x":S.v?"r":""}" lang="en">${[...w].map(c=>`<i>${S.h.has(c)||o?c:""}</i>`).join("")}</div>${S.tr||o?`<p class="mean" lang="tr">${esc(S.w.tr)}</p>`:`<button class="btn alt sml" data-a="gm" data-k="tr" ${S.bt<2?"disabled":""}>${L("Anlamını göster (1 pil)","Show the meaning (1 bar)")}</button>`}</div><div class="keys" lang="en">${[..."abcdefghijklmnopqrstuvwxyz"].map(c=>`<button data-a="gm" data-c="${c}" class="${S.h.has(c)?w.includes(c)?"r":"x":""}" ${S.h.has(c)||o?"disabled":""}>${c}</button>`).join("")}</div>`)},
  act(b){if(b.dataset.k){S.tr=true;S.bt--;return this.draw()}this.key(b.dataset.c)},
  key(c){if(lock||S.v!==null||S.h.has(c))return;S.h.add(c);const w=S.w.w;
    if(!w.includes(c)){S.bt--;buzz("no");if(S.bt<=0){S.v=false;miss(S.w);this.draw();return later(()=>end(S.score),1500)}}
    else if([...w].every(x=>S.h.has(x))){S.v=true;S.score++;S.bt=Math.min(7,S.bt+2);buzz("ok");if(K().opt.auto)K().say(w);this.draw();return later(()=>{this.next();this.draw()},1300)}else fx("tap");
    this.draw()}},
order:{init(){const l=[];for(const w of pool()){const e=w.ex.map((e,i)=>[K().plain(e),K().EXTR(e)||w.ext?.[i]||""]).filter(([e])=>{const n=e.split(" ").length;return n>3&&n<10&&!/[;:"“]/.test(e)});if(e.length)l.push({w,e:sh(e)[0]});if(l.length==6)break}
    if(l.length<6)return false;S.l=l;S.i=0;this.next();return true},
  next(){const t=S.l[S.i].e[0].split(" ");let m;do m=sh(t);while(m.join(" ")==t.join(" "));S.m=m;S.in=[];S.v=null;S.pt=10},
  draw(){const q=S.l[S.i],full=S.in.length==S.m.length;wrap(`${K().bar(S.i/6*100)}<b>${S.score}</b>`,`<div class="face"><p class="mut">${L("Cümleyi İngilizce kur","Build the sentence in English")}</p><p class="mean" lang="tr">${esc(q.e[1])}</p></div><div class="line ${S.v===false?"x":S.v?"r":""}" lang="en">${S.in.map((j,i)=>`<button data-a="gm" data-r="${i}">${esc(S.m[j])}</button>`).join("")}</div>${S.v===null?`<div class="line src" lang="en">${S.m.map((t,j)=>`<button data-a="gm" data-i="${j}" ${S.in.includes(j)?"disabled":""}>${esc(t)}</button>`).join("")}</div><button class="btn" data-a="gm" data-k="ok" ${full?"":"disabled"}>${L("Kontrol et","Check")}</button>`:`<div class="gn ${S.v?"ok":"no"}" aria-live="polite">${S.v?L("Doğru!","Correct!"):L("Doğrusu: ","Answer: ")+`<b lang="en">${esc(q.e[0])}</b>`}</div><button class="btn" data-a="gm" data-k="nx">${L("Devam","Next")}</button>`}`)},
  act(b){const d=b.dataset;if(d.k=="nx"){S.i++;if(S.i>=S.l.length)return end(S.score);this.next()}
    else if(S.v!==null)return;
    else if(d.k=="ok"){S.v=S.in.map(j=>S.m[j]).join(" ")==S.l[S.i].e[0];if(S.v)S.score+=10;else miss(S.l[S.i].w);buzz(S.v?"ok":"no");if(K().opt.auto)K().say(S.l[S.i].e[0])}
    else if(d.r)S.in.splice(+d.r,1);else{S.in.push(+d.i);fx("tap")}
    this.draw()}}
};
const loop=t=>{if(!S||S.end)return;const d=Math.min(100,t-last);last=t;S.t+=d;M[S.id].tick?.(d);if(S&&!S.end)raf=requestAnimationFrame(loop)};
function end(v){const k=K(),o=k.opt.best[S.id],nb=v>0&&(o===undefined||(LOW(S.id)?v<o:v>o));if(nb){k.opt.best={...k.opt.best,[S.id]:v};k.saveOpt()}
  S.end=true;S.val=v;S.nb=nb;cancelAnimationFrame(raf);k.bump(d=>d.g=(d.g||0)+1);fx("end");fin()}
function fin(){const k=K(),m=[...S.bad].map(k.get).filter(Boolean),n=m.filter(w=>k.needs(w.id)),id=S.id;
  $("game").innerHTML=`<div class="mid0"><div class="end">${k.BOLT}<p class="mut">${info(id).name}</p><h1>${fmt(id,S.val)}</h1><p class="${S.nb?"fire":"mut"}">${S.nb?L("Yeni rekor!","New best!"):L("Rekorun: ","Your best: ")+(k.opt.best[id]===undefined?"-":fmt(id,k.opt.best[id]))}</p></div>
  ${m.length?`<div class="mw"><h2>${L("Bunlara bir daha bak","Look at these again")}</h2><div class="list">${m.slice(0,12).map(w=>`<div class="w"><span class="g"><b lang="en">${esc(w.w)}</b><span class="mut" lang="tr">${esc(w.tr)}</span></span>${k.hear(w.w)}</div>`).join("")}</div>${n.length?`<button class="btn alt" data-a="gm" data-k="add">${L("Tekrar listeme ekle","Add to my reviews")} (${n.length})</button>`:""}</div>`:""}</div>
  <div class="foot"><div><button class="btn" data-a="gm" data-k="re">${L("Yeniden oyna","Play again")}</button><div class="row"><button class="btn alt sml g" data-a="gm" data-k="sh">${L("Skoru paylaş","Share score")}</button><button class="btn alt sml g" data-a="back">${L("Oyunlar","All games")}</button></div></div></div>`;$("game").scrollTop=0}
function begin(id){cancelAnimationFrame(raf);lock=0;S={id,score:0,bad:new Set(),t:0};if(!M[id].init()){S=null;K().toast(L("Bu listede yeterince kelime yok. Başka bir liste seç.","This list has too few words. Choose another list."));return false}
  if(K().opt.gseen?.[id])go();else intro();return true}
const HOW={match:["Soldaki kelimeye, sonra sağdaki anlamına dokun. Her yanlış 2 saniye ekler.","Tap a word on the left, then its meaning on the right. Each mistake adds 2 seconds."],rush:["Anlam doğruysa Doğru'ya, değilse Yanlış'a bas. Üst üste bildikçe puan artar.","Press True if the meaning is right, False if it isn't. Correct answers in a row earn more."],rain:["Kelime yere değmeden doğru anlamı seç. Erken bilirsen daha çok puan. 3 hakkın var.","Choose the right meaning before the word lands. Earlier answers earn more. You have 3 lives."],spell:["Türkçesine bak, harflere sırayla dokun. İpucu ve yanlış puan düşürür.","Read the Turkish and tap the letters in order. Hints and mistakes cost points."],guess:["Harf tahmin et. Yanlış harf pilden bir çubuk götürür, bulduğun kelime iki çubuk doldurur.","Guess letters. A wrong letter costs one bar, a solved word gives two back."],order:["Kelimelere sırayla dokunup cümleyi kur. Geri almak için kurduğun cümledeki kelimeye dokun.","Tap the words in order to build the sentence. Tap a word in your sentence to take it back."]};
function intro(){const i=info(S.id);S.wait=true;$("game").innerHTML=top("")+`<div class="mid0"><div class="face"><span class="num v big">${i.icon}</span><h1>${i.name}</h1><p class="mean" style="font-weight:500">${L(...HOW[S.id])}</p></div></div><div class="foot"><div><button class="btn volt" data-a="gm" data-k="go">${L("Oyna","Play")}</button></div></div>`}
function go(){const k=K();S.wait=false;S.t=0;k.opt.gseen={...k.opt.gseen,[S.id]:1};k.saveOpt();M[S.id].draw();last=performance.now();raf=requestAnimationFrame(loop)}
window.KD_GAME={fx,get on(){return !!S},
  today(){const l=Object.keys(G),d=new Date();return info(l[(d.getDate()+d.getMonth()*3)%l.length])},
  view(){const k=K(),o=k.opt,s=o.gsrc;return `<label class="mut" for="gsrc">${L("Hangi kelimelerle oynayacaksın?","Which words do you want to play with?")}</label><select id="gsrc"><option value="all">${L("Seviyemdeki bütün kelimeler","All words in my level")}</option><option value="mine" ${s=="mine"?"selected":""}>${L("Benim kelimelerim","My words")}</option>${Object.values(k.DECK).filter(k.inLev).map(d=>`<option value="${d.id}" ${s==d.id?"selected":""}>${esc(k.uname(d))}</option>`).join("")}</select>
   <div class="gl">${Object.keys(G).map((id,n)=>{const i=info(id),b=o.best[id];return `<button class="gc0 c${n}" data-a="play" data-id="${id}">${i.icon}<b>${i.name}</b><span>${i.sub}</span><em>${b===undefined?L("Henüz oynamadın","Not played yet"):L("Rekor: ","Best: ")+fmt(id,b)}</em></button>`}).join("")}</div>`},
  start(id){if(begin(id))K().to({...K().R(),over:"oyun"})},
  stop(){cancelAnimationFrame(raf);S=null;lock=0;$("game").innerHTML=""},
  act(b){if(!S)return;const k=b.dataset.k;if(S.wait)return go();
    if(S.end){if(k=="re"){const id=S.id;begin(id)}else if(k=="add"){K().review([...S.bad]);K().toast(L("Tekrar listene eklendi","Added to your reviews"));fin()}else if(k=="sh"){const n=info(S.id).name,v=fmt(S.id,S.val);K().share(L(`Lilivolt'ta ${n} oyununda ${v} yaptım. Geçebilir misin?`,`I got ${v} in ${n} on Lilivolt. Can you beat me?`))}return}
    if(!lock)M[S.id].act(b)},
  key(c){if(S?.id=="guess"&&!S.end&&!S.wait&&/^[a-z]$/.test(c))M.guess.key(c)}};
}
