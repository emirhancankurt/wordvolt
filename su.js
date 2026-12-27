// Rahatlatıcı su sesleri. Kayıt dosyası yoktur: sesler cihazda üretilir, internetsiz de çalar.
{
const LEN=24;let ctx,gain,node,timer,kind="",cache={};
// kusursuz döngü: sondaki fazlalık başa karıştırılır, damla sesleri baştan devam eder
function make(type,sr){
  const N=LEN*sr,X=2*sr,ch=[new Float32Array(N),new Float32Array(N)],T=2*Math.PI;
  ch.forEach((o,c)=>{
    const n=new Float32Array(N+X);let a=0,b=0,lp=0,hp=0;
    for(let i=0;i<n.length;i++){const w=Math.random()*2-1;a=.985*a+.015*w;b=.9*b+.1*w;
      if(type=="yagmur"){lp+=.35*(w-lp);hp+=.03*(lp-hp);n[i]=(lp-hp)*.22+a*.5}
      else if(type=="dalga")n[i]=a*2.2+b*.22;
      else n[i]=a*(type=="dere"?1.1:.7)+b*(type=="dere"?.07:.03)}
    for(let i=0;i<N;i++){const k=i<X?i/X:1;let v=i<X?n[i]*Math.sqrt(k)+n[N+i]*Math.sqrt(1-k):n[i];
      if(type=="dalga"){const p=i/N,s=.5-.5*Math.cos(T*(p*3+c*.03)),s2=.5-.5*Math.cos(T*(p*2+.3));v*=.16+.7*s*s+.25*s2}
      o[i]=v}});
  const drop=(f,up,d,amp)=>{const s=Math.floor(Math.random()*N),L=Math.floor(d*5*sr),pan=.2+.6*Math.random();let ph=0;
    for(let i=0;i<L;i++){const t=i/sr;ph+=T*f*(1+up*t)/sr;const v=Math.sin(ph)*Math.exp(-t/d)*Math.min(1,t/.003)*amp,j=(s+i)%N;ch[0][j]+=v*(1-pan);ch[1][j]+=v*pan}};
  if(type=="dere")for(let i=0;i<LEN*38;i++)drop(300+Math.random()**2*1300,3+Math.random()*9,.012+Math.random()*.03,.02+Math.random()**3*.13);
  if(type=="yagmur")for(let i=0;i<LEN*45;i++)drop(1400+Math.random()*2600,0,.002+Math.random()*.005,.01+Math.random()**3*.09);
  if(type=="meditasyon"){
    for(let i=0;i<LEN*7;i++)drop(350+Math.random()*700,4+Math.random()*5,.02+Math.random()*.03,.01+Math.random()**2*.05);
    [[110,.09],[164.8,.06],[220,.05],[277.2,.028],[329.6,.022]].forEach(([f,amp],k)=>ch.forEach((o,c)=>{const F=Math.round((f+c*.12)*LEN)/LEN,m=1+k%3;for(let i=0;i<N;i++){const t=i/sr;o[i]+=Math.sin(T*F*t)*amp*(.6+.4*Math.sin(T*(m*t/LEN+k*.21)))}}));
  }
  let e=0,p=0;for(const o of ch)for(const v of o){e+=v*v;p=Math.max(p,Math.abs(v))}
  const g=Math.min(.11/Math.sqrt(e/(2*N)),.9/p);for(const o of ch)for(let i=0;i<N;i++)o[i]*=g;
  return ch}
const fade=(n,g)=>{g.gain.cancelScheduledValues(ctx.currentTime);g.gain.setTargetAtTime(0,ctx.currentTime,.25);setTimeout(()=>{try{n.stop()}catch{}g.disconnect()},1500)};
const level=v=>v*v*2.2;
window.KD_SU={make,change:null,get on(){return kind},
  play(type,vol,min){this.stop(true);ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
    if(!cache[type]){const c=make(type,ctx.sampleRate),b=ctx.createBuffer(2,c[0].length,ctx.sampleRate);b.getChannelData(0).set(c[0]);b.getChannelData(1).set(c[1]);cache={[type]:b}}
    node=ctx.createBufferSource();gain=ctx.createGain();node.buffer=cache[type];node.loop=true;gain.gain.value=0;gain.gain.setTargetAtTime(level(vol),ctx.currentTime,.5);node.connect(gain).connect(ctx.destination);node.start();kind=type;this.time(min)},
  stop(quiet){clearTimeout(timer);if(node)fade(node,gain);node=null;kind="";if(!quiet)this.change?.()},
  volume(v){if(node)gain.gain.setTargetAtTime(level(v),ctx.currentTime,.05)},
  time(min){clearTimeout(timer);if(min&&kind)timer=setTimeout(()=>this.stop(),min*60000)}};
}
