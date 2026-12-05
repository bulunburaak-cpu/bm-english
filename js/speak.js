/* Konuşma (window.SPK): mikrofonla söyleneni tanıma ve kendi sesini kaydetme.
   - listen(): tarayıcının ses tanıması (Web Speech API). İnternet ve mikrofon izni gerekir.
   - compare(): söyleneni hedef cümleyle kelime kelime karşılaştırır; büyük/küçük harf,
     noktalama, kısaltmalar (I'm = I am) ve küçük telaffuz farkları sorun olmaz.
   - record(): MediaRecorder ile kısa bir kayıt.
   Desteklenmeyen tarayıcıda ya da izin verilmezse oyun durmaz; düğmeler sadece gizlenir. */
(function(){
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canListen=()=>!!SR;
const canRecord=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.AudioContext||window.webkitAudioContext));

/* ---------- Metni karşılaştırılabilir hâle getir ---------- */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function num(n){n=+n;if(!(n>=0&&n<10000))return String(n);
  if(n<20)return ONES[n];
  if(n<100)return TENS[Math.floor(n/10)]+(n%10?' '+ONES[n%10]:'');
  if(n<1000)return ONES[Math.floor(n/100)]+' hundred'+(n%100?' and '+num(n%100):'');
  return num(Math.floor(n/1000))+' thousand'+(n%1000?' '+num(n%1000):'')}
const WHOLE={"can't":'can not',"cannot":'can not',"won't":'will not',"shan't":'shall not',"let's":'let us',"i'm":'i am',"ok":'okay',"mr":'mister',"mrs":'missus',"ms":'miz',"dr":'doctor',"st":'street'};
// Amerikan yazımı da kabul (tanıyıcı bazen öyle yazar)
const SPELL={center:'centre',theater:'theatre',meter:'metre',liter:'litre',color:'colour',favorite:'favourite',flavor:'flavour',neighbor:'neighbour',organize:'organise',realize:'realise',apologize:'apologise',traveling:'travelling',traveled:'travelled',gray:'grey'};
function expand(w){
  if(WHOLE[w])return WHOLE[w];
  if(/^\d+$/.test(w))return num(w);
  let m;
  if((m=w.match(/^(.+)n't$/)))return m[1]+' not';
  if((m=w.match(/^(.+)'re$/)))return m[1]+' are';
  if((m=w.match(/^(.+)'ve$/)))return m[1]+' have';
  if((m=w.match(/^(.+)'ll$/)))return m[1]+' will';
  if((m=w.match(/^(.+)'d$/)))return m[1]+' would';
  if((m=w.match(/^(it|that|what|where|there|here|who|how|he|she)'s$/)))return m[1]+' is';
  w=w.replace(/'/g,'');
  return SPELL[w]||w}
// Bir parçayı (ör. "I'd" ya da "£5") karşılaştırma kelimelerine çevirir
function normTok(tok){
  let s=tok.toLowerCase().replace(/[’‘`´]/g,"'").replace(/£(\d+)/g,'$1 pounds').replace(/(\d+)%/g,'$1 percent').replace(/(\d)[:.](\d)/g,'$1 $2').replace(/&/g,' and ');
  s=s.replace(/[^a-z0-9' ]+/g,' ').replace(/(^|\s)'+|'+(\s|$)/g,' ');
  return s.split(/\s+/).filter(Boolean).flatMap(w=>expand(w).split(' ')).filter(Boolean)}
const norm=s=>String(s||'').split(/\s+/).flatMap(normTok);

/* ---------- Küçük telaffuz farkı: harf farkı sayısı ---------- */
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m+n;
  let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}
  return p[n]}
const near=(a,b)=>{if(a===b)return true;const L=Math.max(a.length,b.length);const tol=L<=4?0:L<=8?1:2;return tol>0&&lev(a,b)<=tol};

/* ---------- Hedef ile söyleneni hizala (en uzun ortak dizi) ---------- */
function align(T,H){const m=T.length,n=H.length,d=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=near(T[i],H[j])?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const hit=new Array(m).fill(false);let i=0,j=0;
  while(i<m&&j<n){if(near(T[i],H[j])&&d[i][j]===d[i+1][j+1]+1){hit[i]=true;i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}
  return hit}

/* Bir hedef cümle için sonuç: hangi kelime doğru söylendi */
function scoreOne(target,heard){
  const toks=String(target).split(/\s+/).filter(Boolean).map(t=>({t,n:normTok(t)}));
  const T=toks.flatMap(x=>x.n),H=norm(heard);
  if(!T.length)return {score:0,words:[]};
  const hit=align(T,H);let k=0;
  const words=toks.map(x=>{if(!x.n.length)return {t:x.t,ok:null};const ok=x.n.every(()=>hit[k++]);return {t:x.t,ok}});
  // Fazladan söylenen çok kelime puanı biraz düşürür
  const got=hit.filter(Boolean).length,extra=Math.max(0,H.length-got-1);
  return {score:Math.max(0,(got-Math.max(0,extra-1)*.25)/T.length),words}}

/* Hedef + kabul edilen diğer söyleyişler × tanıyıcının tahminleri: en iyisini seç */
function compare(targets,heardList){let best=null;
  targets.forEach((t,ti)=>heardList.forEach(h=>{const r=scoreOne(t,h);r.target=t;r.heard=h;r.main=ti===0;
    if(!best||r.score>best.score+1e-9)best=r}));
  return best||{score:0,words:[],target:targets[0],heard:''}}

/* ---------- iPhone ses oturumu ----------
   Mikrofon açılınca iPhone sesi kulaklık hoparlöründen (kulağa tutulan yerden) çok kısık verir.
   Mikrofon kapanınca normal hoparlöre geri dönülür (iOS 17+ Safari'de navigator.audioSession). */
function session(t){try{if(navigator.audioSession&&navigator.audioSession.type!==t)navigator.audioSession.type=t}catch(e){}}
// Oyunun efekt sesleri (zil vb.) açık kalırsa iPhone ikinci dinlemeyi kesebiliyor: önce sustur
function quiet(){try{const s=window.speechSynthesis;if(s&&(s.speaking||s.pending))s.cancel()}catch(e){}}

/* ---------- Dinle ----------
   iPhone notları:
   - Önceki dinleme tam kapanmadan (end olayı gelmeden) yenisi başlarsa iPhone yenisini "aborted" ile keser.
     Bu yüzden tek bir tanıyıcı kullanılır; sonuç ancak tanıyıcı gerçekten kapanınca verilir,
     kapanmamış bir oturum varsa yenisi onun kapanmasını bekler.
   - Dinleme sırasında başka ses (zil, okuma) çalmamalı. */
let R=null,active=false,cur=null,waiting=null;
function stopListen(){if(R&&active){try{R.stop()}catch(e){}}}
function makeR(){const r=new SR();
  r.lang='en-GB';r.interimResults=true;r.continuous=false;r.maxAlternatives=3;
  r.onstart=()=>{if(cur){cur.started=Date.now();cur.on('start')}};
  r.onaudiostart=()=>cur&&cur.on('audio');
  r.onspeechstart=()=>cur&&cur.on('speech');
  r.onresult=e=>{if(!cur)return;const res=e.results;if(!res||!res.length)return;
    const all=Array.from(res).map(x=>x[0]&&x[0].transcript||'').join(' ').replace(/\s+/g,' ').trim();
    const list=[all];const last=res[res.length-1];
    if(res.length===1)for(let j=1;j<last.length;j++)if(last[j]&&last[j].transcript)list.push(last[j].transcript);
    if(all)cur.heard=list;cur.on('partial',all);
    // Kesin sonuç geldi: kapat, sonucu end olayında ver
    if(last.isFinal&&Array.from(res).every(x=>x.isFinal)){try{r.stop()}catch(e){}}};
  r.onerror=e=>{if(cur&&!cur.err)cur.err=e.error||'error'};
  r.onend=()=>{active=false;const c=cur;cur=null;if(c)c.end();
    if(waiting){const w=waiting;waiting=null;setTimeout(w,150)}};
  return r}
// cb({heard:[...]} | {error:'...'}) bir kez çağrılır; on(durum, metin) ara bilgiler içindir
function listen(cb,on,tries){on=on||(()=>{});tries=tries||0;
  if(!SR){cb({error:'unsupported'});return}
  quiet();
  // Önceki oturum hâlâ açıksa kapat, kapanınca başla
  if(active){waiting=()=>listen(cb,on,tries);on('wait');try{R.abort()}catch(e){}
    setTimeout(()=>{if(waiting&&active){active=false;cur=null;const w=waiting;waiting=null;R=null;w()}},1200);return}
  let done=false,guard;
  const c={heard:[],err:null,started:0,on};
  const fin=x=>{if(done)return;done=true;clearTimeout(guard);cb(x)};
  c.end=()=>{clearTimeout(guard);
    if(c.heard.length)return fin({heard:c.heard});
    const er=c.err||'no-speech';
    // iPhone bazen hemen "aborted" diyor: tanıyıcıyı yenileyip iki kez daha dene
    if((er==='aborted'||er==='audio-capture')&&tries<2&&(!c.started||Date.now()-c.started<1500)){
      done=true;R=null;on('retry');setTimeout(()=>listen(cb,on,tries+1),400);return}
    fin({error:er})};
  try{
    if(!R)R=makeR();
    cur=c;active=true;R.start();
    // iPhone'da tanıma bazen kendiliğinden bitmez
    guard=setTimeout(()=>{try{R&&R.stop()}catch(e){}setTimeout(()=>{if(!done){if(cur===c){cur=null;active=false;R=null}c.end()}},1200)},10000);
  }catch(e){
    // "zaten çalışıyor" hatası: tanıyıcıyı yenile ve bir kez daha dene
    cur=null;active=false;R=null;
    if(tries<2){on('retry');setTimeout(()=>listen(cb,on,tries+1),300)}else fin({error:'start: '+(e&&e.name||'hata')})}}
const listening=()=>active;

/* ---------- Kendi sesini kaydet ----------
   MediaRecorder iPhone'da sürüme göre bozuk/boş dosya verebiliyor. Bu yüzden ses doğrudan
   mikrofondan alınıp basit bir WAV dosyasına çevrilir (her tarayıcıda çalar). */
let ctx=null,stream=null,proc=null,src=null,bufs=[],rate=44100,lastUrl=null,autoStop=null,t0=0,info='',onDone=null,isRec=false;
const recording=()=>isRec;
function record(onReady,onError,onStart){ // kayıt başlar; stopRecord() ya da 7 sn sonra biter, onReady(url) gelir
  const A=window.AudioContext||window.webkitAudioContext;
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||!A){onError('unsupported');return}
  quiet();
  // Ses motoru dokunuş anında açılmalı (iPhone kuralı)
  try{if(!ctx)ctx=new A();if(ctx.state==='suspended')ctx.resume()}catch(e){onError('unsupported');return}
  isRec=true;bufs=[];info='';t0=Date.now();onDone={onReady,onError};
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(s=>{
    if(!isRec){s.getTracks().forEach(t=>t.stop());return}
    stream=s;rate=ctx.sampleRate;
    try{ctx.resume()}catch(e){}
    src=ctx.createMediaStreamSource(s);proc=ctx.createScriptProcessor(4096,1,1);
    proc.onaudioprocess=e=>{if(isRec)bufs.push(new Float32Array(e.inputBuffer.getChannelData(0)))};
    const mute=ctx.createGain();mute.gain.value=0;src.connect(proc);proc.connect(mute);mute.connect(ctx.destination);
    t0=Date.now();onStart&&onStart();autoStop=setTimeout(stopRecord,7000);
  },err=>{isRec=false;onDone=null;onError(err&&(err.name==='NotAllowedError'||err.name==='SecurityError')?'not-allowed':'error: '+(err&&err.name||''))})}
function stopRecord(){if(!isRec)return;isRec=false;clearTimeout(autoStop);
  const cbs=onDone;onDone=null;
  try{proc&&proc.disconnect();src&&src.disconnect()}catch(e){}proc=null;src=null;release();
  if(!cbs)return;
  const n=bufs.reduce((a,b)=>a+b.length,0);
  info=`${((Date.now()-t0)/1000).toFixed(1)} sn · ${Math.round(n/rate*10)/10} sn ses · ${rate} Hz`;
  if(!n){cbs.onError('empty');return}
  if(lastUrl)URL.revokeObjectURL(lastUrl);
  lastUrl=URL.createObjectURL(wav(bufs,rate));cbs.onReady(lastUrl)}
// Mikrofonu bırak: açık kalırsa iPhone sesi kısık verir
function release(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
// Kayıt → 16 kHz, 16 bit WAV
function wav(chunks,inRate){const out=16000,ratio=inRate/out;
  const all=new Float32Array(chunks.reduce((a,b)=>a+b.length,0));let o=0;chunks.forEach(c=>{all.set(c,o);o+=c.length});
  const len=Math.floor(all.length/ratio),pcm=new Int16Array(len);let peak=0;
  for(let i=0;i<len;i++){const v=all[Math.floor(i*ratio)]||0;if(Math.abs(v)>peak)peak=Math.abs(v)}
  const gain=peak>0&&peak<.5?Math.min(4,.7/peak):1; // kısık kayıtları biraz yükselt
  for(let i=0;i<len;i++){const v=Math.max(-1,Math.min(1,(all[Math.floor(i*ratio)]||0)*gain));pcm[i]=v<0?v*0x8000:v*0x7fff}
  const b=new ArrayBuffer(44+pcm.length*2),d=new DataView(b),w=(p,s)=>[...s].forEach((c,i)=>d.setUint8(p+i,c.charCodeAt(0)));
  w(0,'RIFF');d.setUint32(4,36+pcm.length*2,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,out,true);d.setUint32(28,out*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,pcm.length*2,true);
  new Int16Array(b,44).set(pcm);return new Blob([b],{type:'audio/wav'})}

/* ---------- Çal ----------
   iPhone'da ses ancak bir dokunuşla başlatılabilir. Bu yüzden çalar dokunuş anında "uyandırılır"
   ve sonra hep aynı çalar kullanılır. */
let player=null;
function getPlayer(){if(!player){player=new Audio();player.setAttribute('playsinline','');player.preload='auto'}return player}
function silent(){const n=800,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
  w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
  for(let i=0;i<n;i++)v.setUint8(44+i,128);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
let SIL=null;
function unlock(){try{const p=getPlayer();if(!p.paused&&p.src&&p.src!==SIL)return;if(!SIL)SIL=silent();p.src=SIL;const q=p.play();if(q&&q.catch)q.catch(()=>{})}catch(e){}}
// onEnd(true) bitti, onEnd(false, neden) çalınamadı
function play(url,onEnd){let fired=false;const end=(ok,why)=>{if(!fired){fired=true;session('auto');onEnd&&onEnd(ok,why)}};
  try{session('playback');const p=getPlayer();p.onended=()=>end(true);p.onerror=()=>end(false,'dosya açılamadı');
    p.src=url;p.volume=1;try{p.load()}catch(e){}
    const q=p.play();if(q&&q.catch)q.catch(e=>end(false,e&&e.name||'engellendi'))}catch(e){end(false,e&&e.name||'hata')}}

window.SPK={canListen,canRecord,listen,stopListen,listening,compare,norm,record,stopRecord,recording,unlock,play,lastUrl:()=>lastUrl,info:()=>info};
})();
