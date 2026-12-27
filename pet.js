// Hayvan: çizimler, yaşlar ve sözler. Kayıt ve görevler app.js içindedir.
{
const KINDS={kedi:["Volt","Kitten"],penguen:["Buz","Penguin"],kapibara:["Mango","Capybara"],aksolotl:["Lili","Axolotl"]};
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
// k: hayvan. body, head ve kuyruk ayrı durur, yaş büyüdükçe gövde uzar
const D={
kedi:{top:78,neck:258,side:88,hy:170,w:50,defs:u=>rg(u+"a","#ffd2a0","#f8ad68")+rg(u+"b","#ffc68d","#f3a35c"),
 tail:()=>ln("M242 334q70 6 70-44 0-20 12-28","#f3a35c",24)+bolt(330,246,2.1,14),
 body:u=>`<path d="M150 236q-18 124 50 124t50-124z" fill="url(#${u}b)"/>${el(200,318,32,36,"#fff5e6")}${el(172,352,24,15,"#fff5e6")}${el(228,352,24,15,"#fff5e6")}${ln("M166 348v8M176 348v8M224 348v8M234 348v8","#eec9a0",2.6)}`,
 head:(u,m)=>`<path d="M104 128Q92 66 104 50q8-8 54 30zM296 128q12-62 0-78-8-8-54 30z" fill="#f8ad68" stroke="#f8ad68" stroke-width="12" stroke-linejoin="round"/><path d="M117 100q-4-26 0-32 8 2 26 18zM283 100q4-26 0-32-8 2-26 18z" fill="#ffb5bd"/><path d="M200 74c72 0 116 38 116 98 0 58-48 90-116 90S84 230 84 172c0-60 44-98 116-98z" fill="url(#${u}a)"/><path d="M200 262c-40 0-62-14-62-36 0-20 26-30 44-30 10 0 12-6 18-6s8 6 18 6c18 0 44 10 44 30 0 22-22 36-62 36z" fill="#fff5e6"/>${ln("M200 78v20M176 80l5 16M224 80l-5 16","#e58f45",8)}${eyes(140,260,182,m)}${blush(112,288,214)}<path d="M192 200q8-5 16 0 0 7-8 11-8-4-8-11z" fill="#ff7d90"/>${mouth(200,213,m)}${ln("M66 196l26 4M64 218l28-3M334 196l-26 4M336 218l-28-3","#e8a56a",3)}`},
penguen:{top:62,neck:252,side:84,hy:160,w:84,defs:u=>rg(u+"a","#8ea6c8","#627da5"),
 tail:()=>"",
 body:u=>`${el(164,350,32,14,"#ffb347")}${el(236,350,32,14,"#ffb347")}<path d="M104 226q-54 22-48 66 36 2 60-36zM296 226q54 22 48 66-36 2-60-36z" fill="#5a749b"/><path d="M84 190c-4 104 38 158 116 158s120-54 116-158z" fill="#6b86ae"/><path d="M114 210c0 80 34 128 86 128s86-48 86-128z" fill="#fff"/>`,
 head:(u,m)=>`<path d="M186 58q-4-30 10-38 0 14 6 18 6-12 18-10-8 10-8 30z" fill="#627da5"/><path d="M200 48c76 0 118 48 118 116 0 62-46 96-118 96S82 226 82 164C82 96 124 48 200 48z" fill="url(#${u}a)"/><path d="M200 118c18-34 96-28 96 46 0 56-38 90-96 90s-96-34-96-90c0-74 78-80 96-46z" fill="#fff"/>${eyes(146,254,168,m)}${blush(122,278,204)}<path d="M180 190q20-14 40 0 2 6-20 20-22-14-20-20z" fill="#ffb347"/>${m=="eat"?'<ellipse class="mo" cx="200" cy="212" rx="12" ry="9" fill="#8c2f3f"/>':ln("M182 193q18 8 36 0","#e8922a",2.6)}`},
kapibara:{top:86,neck:254,side:92,hy:172,w:96,defs:u=>rg(u+"a","#d9ae85","#b98659")+rg(u+"b","#c99a6e","#a87449"),
 tail:()=>"",
 body:u=>`<path d="M96 296c0-60 40-94 104-94s104 34 104 94c0 48-40 62-104 62S96 344 96 296z" fill="url(#${u}b)"/>${bolt(200,308,1.7)}${el(144,350,28,14,"#94643c")}${el(256,350,28,14,"#94643c")}`,
 head:(u,m,a)=>`<circle cx="112" cy="102" r="24" fill="#a87449"/><circle cx="288" cy="102" r="24" fill="#a87449"/><circle cx="112" cy="104" r="12" fill="#e9b7a0"/><circle cx="288" cy="104" r="12" fill="#e9b7a0"/><path d="M200 84c70 0 108 30 108 92 0 58-44 90-108 90S92 234 92 176c0-62 38-92 108-92z" fill="url(#${u}a)"/><path d="M200 178c46 0 66 16 66 42 0 30-28 44-66 44s-66-14-66-44c0-26 20-42 66-42z" fill="#a87449" opacity=".75"/>${eyes(134,266,170,m)}${blush(112,288,208)}${el(182,202,8,6,"#4a2f1c")}${el(218,202,8,6,"#4a2f1c")}${mouth(200,222,m,"#4a2f1c")}${a==3?"":`<g class="t" style="transform-origin:200px 88px"><circle cx="200" cy="60" r="30" fill="#ffa63d"/>${el(190,50,9,6,"#ffc37a")}<path d="M200 32q10-24 36-16-8 22-36 16z" fill="#6fbf73"/></g>`}`},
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
function draw(kind,a=0,m="",label=""){const d=D[kind]||D.kedi,u="p"+(++uid),[s,h,bw,bh]=Z[a];
  // gövde ayaktan, kafa boyundan ölçeklenir; kafa kısalan ya da uzayan gövdenin üstüne oturur
  const dy=(358-d.neck)*(1-bh);
  return `<svg class="pet ${m}" viewBox="0 -30 400 410" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}><defs>${d.defs(u)}</defs>${el(200,362,100*s,11,"#000",'opacity=".1"')}<g transform="translate(200 358) scale(${s}) translate(-200 -358)"><g class="b"><g transform="translate(200 358) scale(${bw} ${bh}) translate(-200 -358)"><g class="t" style="transform-origin:250px 330px">${d.tail()}</g>${d.body(u)}</g><g transform="translate(0 ${dy}) translate(200 ${d.neck}) scale(${h}) translate(-200 -${d.neck})">${a==0?bib(d):a==1?scarf(d):""}${a==2?"":""}${d.head(u,m,a)}${a==2?phones(d):a==3?crown(d):""}</g></g></g>${m=="sleep"?'<g class="zz" fill="#7d8fb3" font-family="inherit" font-weight="800"><text x="300" y="60" font-size="34">z</text><text x="326" y="30" font-size="46">Z</text></g>':""}${m=="joy"?'<g class="hh" fill="#ff7d90"><path d="M60 70c-16-11-10-23-3-20 2 1 3 3 3 4 0-1 1-3 3-4 7-3 13 9-3 20z"/><path d="M344 96c-20-14-13-29-4-25 3 1 4 4 4 5 0-1 1-4 4-5 9-4 16 11-4 25z"/></g>':""}</svg>`}
// yaşa göre sözler: bebek tek kelimeyle, yetişkin tam cümleyle konuşur
const SAY={
 food:[["Hungry!","Yum yum?"],["I'm hungry!","Can I have some food?"],["I'm starving. What's for lunch?","I could eat a whole pizza!"],["I've been looking forward to this meal all day.","Shall we have something to eat together?"]],
 water:[["Water!","Thirsty…"],["I'm thirsty!","Can I have some water?"],["I need a drink. It's hot today.","Could you get me some water?"],["A glass of water would be lovely.","Would you mind bringing me some water?"]],
 joy:[["Happy!","Love you!"],["You are my best friend!","That was fun!"],["You did a great job today!","We make a good team."],["I'm proud of how much you've learnt.","I couldn't ask for a better friend."]],
 sad:[["Missed you!"],["I missed you! Where were you?"],["You're back! I was a bit lonely."],["I've missed you. Let's catch up!"]],
 sleep:[["Sleepy…"],["I'm sleepy, but I waited for you."],["I'm tired. Can we do a quick one?"],["It's getting late. Shall we finish before bed?"]]};
const line=(k,a,n)=>{const l=SAY[k][a];return l[n%l.length]};
window.KD_PET={KINDS,AGES,age,draw,line};
}
