// Aksolotl: çizimler, yaşlar ve sözler. Kayıt ve görevler app.js içindedir.
{
// yaşa geçmek için gereken tamamlanmış gün sayısı
const AGES=[[0,"Baby"],[7,"Child"],[21,"Teen"],[45,"Adult"]];
const age=n=>{let a=0;AGES.forEach(([d],i)=>{if(n>=d)a=i});return a};
let uid=0;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const el=(x,y,rx,ry,f,o="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const ln=(d,c,w,o="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const bolt=(x,y,s,r=0)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M4-15-9 3h7l-3 13L9-4H2z" fill="#ffd23f" stroke="#efb400" stroke-width="2.4" stroke-linejoin="round"/>`;
const INK="#2b1d16";
const eyes=(l,r,y,m)=>[l,r].map((x,i)=>m=="sleep"?ln(`M${x-17} ${y+2}q17 15 34 0`,INK,5):m=="joy"?ln(`M${x-17} ${y+8}q17-24 34 0`,INK,6):`<g transform="translate(${x} ${y})"><g class="e">${el(0,0,21,25,INK)}${el(0,12,13,9,"#fff",'opacity=".18"')}<circle cx="7" cy="-9" r="8.5" fill="#fff"/><circle cx="-8" cy="8" r="4" fill="#fff"/><circle cx="8" cy="11" r="2" fill="#fff"/></g></g>${m=="sad"?ln(i?`M${x-14} ${y-42}l28 10`:`M${x-14} ${y-32}l28-10`,INK,5):""}`).join("")+(m=="sad"?`<path class="tear" d="M${r+16} ${y+22}q-9 14 0 18 9-4 0-18z" fill="#6cc3f5"/>`:"");
const blush=(l,r,y,c="#ff8fa3")=>[l,r].map(x=>el(x,y,17,10,c,'opacity=".5"')).join("");
const mouth=(x,y,m,c=INK)=>m=="eat"?`<ellipse class="mo" cx="${x}" cy="${y+7}" rx="10" ry="9" fill="#8c2f3f"/>`:m=="sad"?ln(`M${x-9} ${y+9}q9-9 18 0`,c,3.6):ln(`M${x-13} ${y}q0 9 7 9t6-8q0 8 7 8t6-9`,c,3.6);
// body, head ve kuyruk ayrı durur, yaş büyüdükçe gövde uzar
const D={
aksolotl:{top:80,neck:258,side:86,hy:172,w:48,defs:u=>rg(u+"a","#ffdce7","#ffb3ca")+rg(u+"b","#ffd0de","#ffa9c3"),
 tail:()=>`<path d="M232 290q88-16 100 46-48 34-108 6z" fill="#ff9dbb"/>${ln("M252 312q38-4 60 20","#ff7fa6",5)}`,
 body:u=>`<path d="M152 240q-18 120 48 120t48-120z" fill="url(#${u}b)"/>${el(200,316,31,36,"#fff0f5")}${ln("M160 292q-14 10-6 26M240 292q14 10 6 26","#ff9dbb",13)}${el(174,352,22,13,"#ff9dbb")}${el(226,352,22,13,"#ff9dbb")}`,
 head:(u,m)=>`${ln("M100 124Q70 108 58 74M88 164Q56 160 34 138M94 204q-34 10-54 0M300 124q30-16 42-50M312 164q32-4 54-26M306 204q34 10 54 0","#ff7fa6",20)}${ln("M96 122Q74 106 64 82M84 162Q60 158 44 144M90 204q-26 6-42 0M304 122q22-16 32-40M316 162q24-4 40-18M310 204q26 6 42 0","#ffb3ca",6)}<path d="M200 76c78 0 118 36 118 94 0 60-48 94-118 94S82 230 82 170c0-58 40-94 118-94z" fill="url(#${u}a)"/>${eyes(136,264,176,m)}${blush(112,288,212,"#ff6f95")}${m=="sad"||m=="eat"?mouth(200,204,m):`<path d="M178 200q22 22 44 0" fill="#ff7f9f" stroke="#5a2438" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`}<circle cx="172" cy="104" r="5" fill="#ff9dbb"/><circle cx="188" cy="94" r="3.5" fill="#ff9dbb"/><circle cx="232" cy="104" r="5" fill="#ff9dbb"/>`}};
// yaşa göre [genel boy, kafa, gövde eni, gövde boyu]
const Z=[[.74,1.04,.9,.72],[.85,1,.96,.88],[.95,.95,1,1.06],[1,.94,1.12,1.18]];
const bib=(d)=>`<path d="M${200-d.w*.72} ${d.neck-12}q${d.w*.72} 26 ${d.w*1.44} 0 4 48-${d.w*.72} 52-${d.w*.72+4}-4-${d.w*.72}-52z" fill="#fff" stroke="#8cc4f2" stroke-width="5" stroke-linejoin="round"/>`;
const scarf=d=>{const w=d.w;return `<path d="M${200+w*.3} ${d.neck+4}l26-4 8 54-28 5z" fill="#e8a911" stroke="#e8a911" stroke-width="6" stroke-linejoin="round"/><path d="M${200-w-6} ${d.neck-14}q${w+6} 34 ${2*w+12} 0 7 6 5 24-${w+6} 34-${2*w+22} 0-2-18 5-24z" fill="#ffd23f"/>`};
const phones=d=>ln(`M${d.side-2} ${d.hy}Q${d.side-6} ${d.top-22} 200 ${d.top-22}T${402-d.side} ${d.hy}`,"#5b3f8c",13)+[d.side-2,402-d.side].map(x=>`<rect x="${x-17}" y="${d.hy-32}" width="34" height="62" rx="16" fill="#7a5bb5"/><rect x="${x-8}" y="${d.hy-20}" width="16" height="38" rx="8" fill="#b9a1e6"/>`).join("");
const crown=d=>`<g transform="translate(200 ${d.top+10})"><path d="M-46 0l-8-48 28 22L0-60l26 34 28-22-8 48q-46 12-92 0z" fill="#ffd23f" stroke="#efb400" stroke-width="5" stroke-linejoin="round"/><circle cy="-14" r="7" fill="#ff7d90"/><circle cx="-26" cy="-11" r="5" fill="#8cc4f2"/><circle cx="26" cy="-11" r="5" fill="#8cc4f2"/></g>`;
// a: yaş 0-3, m: "" | joy | sad | sleep | eat
function draw(a=0,m="",label=""){const d=D.aksolotl,u="p"+(++uid),[s,h,bw,bh]=Z[a];
  // gövde ayaktan, kafa boyundan ölçeklenir; kafa kısalan ya da uzayan gövdenin üstüne oturur
  const dy=(358-d.neck)*(1-bh);
  return `<svg class="pet ${m}" viewBox="${["55 78 290 302","25 32 350 348"][a]||"0 -30 400 410"}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}><defs>${d.defs(u)}</defs>${el(200,362,100*s,11,"#000",'opacity=".1"')}<g transform="translate(200 358) scale(${s}) translate(-200 -358)"><g class="b"><g transform="translate(200 358) scale(${bw} ${bh}) translate(-200 -358)"><g class="t" style="transform-origin:250px 330px">${d.tail()}</g>${d.body(u)}</g><g transform="translate(0 ${dy}) translate(200 ${d.neck}) scale(${h}) translate(-200 -${d.neck})">${a==0?bib(d):a==1?scarf(d):""}${d.head(u,m,a)}${a==2?phones(d):a==3?crown(d):""}</g></g></g>${m=="sleep"?'<g class="zz" fill="#7d8fb3" font-family="inherit" font-weight="800"><text x="300" y="60" font-size="34">z</text><text x="326" y="30" font-size="46">Z</text></g>':""}${m=="joy"?'<g class="hh" fill="#ff7d90"><path d="M60 70c-16-11-10-23-3-20 2 1 3 3 3 4 0-1 1-3 3-4 7-3 13 9-3 20z"/><path d="M344 96c-20-14-13-29-4-25 3 1 4 4 4 5 0-1 1-4 4-5 9-4 16 11-4 25z"/></g>':""}</svg>`}
// yaşa göre sözler: bebek tek kelimeyle, yetişkin tam cümleyle konuşur
const SAY={
 food:[["Hungry!","Yum yum?"],["I'm hungry!","Can I have some food?"],["I'm starving. What's for lunch?","I could eat a whole pizza!"],["I've been looking forward to this meal all day.","Shall we have something to eat together?"]],
 water:[["Water!","Bubbles?"],["Can I have some fresh water?","I love bubbles!"],["My water needs changing. Can you help?","Fresh water makes me so happy!"],["Would you mind changing my water?","There's nothing better than clean, fresh water."]],
 joy:[["Happy!","Love you!"],["You are my best friend!","That was fun!"],["You did a great job today!","We make a good team."],["I'm proud of how much you've learnt.","I couldn't ask for a better friend."]],
 sad:[["Missed you!"],["I missed you! Where were you?"],["You're back! I was a bit lonely."],["I've missed you. Let's catch up!"]],
 sleep:[["Sleepy…"],["I'm sleepy, but I waited for you."],["I'm tired. Can we do a quick one?"],["It's getting late. Shall we finish before bed?"]]};
const line=(k,a,n)=>{const l=SAY[k][a];return l[n%l.length]};
// akvaryum. n: tamamlanan gün, süsler buna göre gelir
const GIFTS=[[2,"a pink shell"],[4,"a starfish"],[10,"a treasure chest"],[15,"a little castle"],[30,"a school of fish"]];
const weed=(x,h,c,b)=>`<path class="wd ${b?"b":""}" d="M${x} 330q-16-${h*.3} 0-${h*.5}t0-${h*.5}q14 ${h*.3} 4 ${h*.5}t6 ${h*.5}z" fill="${c}"/>`;
const fish=(y,c,d)=>`<g class="fish" style="animation-delay:${d}s"><path d="M0 ${y}q14-12 28 0-14 12-28 0zM2 ${y}l-11-7v14z" fill="${c}"/><circle cx="21" cy="${y-2}" r="1.8" fill="#12292e"/></g>`;
function scene(n,night){const h=i=>n>=GIFTS[i][0];return `<svg class="scn" viewBox="0 0 390 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${night?[[40,40],[110,24],[300,52],[350,20],[70,96],[330,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#ffe9a8" class="ray"/>`).join(""):`<path class="ray" d="M60 0h50L40 260H-30z" fill="#fff" opacity=".3"/><path class="ray b" d="M230 0h70l-40 260h-90z" fill="#fff" opacity=".26"/>`}
 ${fish(120,"#ffb35c",-4)}${h(4)?fish(92,"#ffd23f",-11)+fish(150,"#8f7ae0",-8)+fish(66,"#ff8fb3",-15):""}<path d="M0 292q90-34 200-12t190-8v58H0z" fill="${night?"#2c4a5c":"#e9cf98"}"/>${weed(26,130,night?"#1f6a62":"#3fa58a")}${weed(48,90,night?"#2b7f70":"#5cc0a0",1)}${weed(356,110,night?"#1f6a62":"#3fa58a",1)}${weed(336,70,night?"#2b7f70":"#5cc0a0")}
 ${h(3)?`<g transform="translate(262 206)"><path d="M0 84V26h12v10h10V26h14v10h10V26h12v58z" fill="#b9a1e6"/><path d="M14 26V6h28v20z" fill="#a389d8"/><path d="M28-14l18 20H10z" fill="#ff8fb3"/><path d="M20 84V66q9-14 18 0v18z" fill="#5b3f8c"/></g>`:""}${h(2)?`<g transform="translate(66 266)"><path d="M0 14h48v24H0z" fill="#a86a35"/><path d="M0 14q0-18 24-18t24 18z" fill="#c4834a"/><path d="M5 13h38" stroke="#ffd23f" stroke-width="6"/><rect x="19" y="14" width="10" height="11" rx="2" fill="#ffd23f"/></g>`:""}${h(0)?`<path d="M344 314q-24-6-20-26 20-20 40 0 4 20-20 26zm0 0v-32m-7 30l-7-25m21 25l7-25" fill="#ff9dbb" stroke="#e0688f" stroke-width="2.5" stroke-linejoin="round"/>`:""}${h(1)?`<path transform="translate(140 308) rotate(12)" d="M0-17l5 11 12 1-9 8 3 12L0 9l-11 6 3-12-9-8 12-1z" fill="#ff9a56" stroke="#ff9a56" stroke-width="5" stroke-linejoin="round"/>`:""}</svg>`}
// axolotl yumurtası, k: çatlak sayısı
const egg=k=>`<svg viewBox="0 0 220 230" aria-hidden="true"><defs><radialGradient id="eg" cx=".4" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#ffe1ec"/><stop offset="1" stop-color="#ffb3ca"/></radialGradient></defs><ellipse cx="110" cy="216" rx="66" ry="9" opacity=".1"/><path d="M110 14c46 0 78 66 78 116 0 48-32 82-78 82s-78-34-78-82C32 80 64 14 110 14z" fill="url(#eg)" stroke="#ff9dbb" stroke-width="4"/><circle cx="76" cy="88" r="12" fill="#ff9dbb" opacity=".6"/><circle cx="140" cy="70" r="8" fill="#ff9dbb" opacity=".6"/><circle cx="150" cy="150" r="14" fill="#ff9dbb" opacity=".6"/><circle cx="82" cy="164" r="8" fill="#ff9dbb" opacity=".6"/>${k?'<path d="M34 122l24-14 18 20 22-24 20 22" fill="none" stroke="#a8496b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>':""}${k>1?'<path d="M118 126l20-20 20 22 28-14M98 104l-6-26 16-14" fill="none" stroke="#a8496b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>':""}</svg>`;
// simge için yalnızca kafa
const face=()=>{const d=D.aksolotl,u="p"+(++uid);return `<svg class="pet" viewBox="14 48 372 240"><defs>${d.defs(u)}</defs>${d.head(u,"")}</svg>`};
window.KD_PET={AGES,age,draw,line,face,scene,egg,GIFTS};
}
