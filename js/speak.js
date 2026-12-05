/* Konuşma (window.SPK): mikrofonla söyleneni tanıma ve kendi sesini kaydetme.
   - listen(): tarayıcının ses tanıması (Web Speech API). İnternet ve mikrofon izni gerekir.
   - compare(): söyleneni hedef cümleyle kelime kelime karşılaştırır; büyük/küçük harf,
     noktalama, kısaltmalar (I'm = I am) ve küçük telaffuz farkları sorun olmaz.
   - record(): MediaRecorder ile kısa bir kayıt.
   Desteklenmeyen tarayıcıda ya da izin verilmezse oyun durmaz; düğmeler sadece gizlenir. */
(function(){
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canListen=()=>!!SR;
const canRecord=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);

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

/* ---------- Dinle ---------- */
let rec=null;
function stopListen(){if(rec){try{rec.stop()}catch(e){}}}
function listen(cb){ // cb({heard:[...]} | {error:'...'}) bir kez çağrılır
  if(!SR){cb({error:'unsupported'});return}
  if(rec){try{rec.abort()}catch(e){}rec=null}
  try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}
  let done=false,heard=[],guard;
  const fin=x=>{if(done)return;done=true;clearTimeout(guard);rec=null;cb(x)};
  try{
    const r=new SR();rec=r;
    r.lang='en-GB';r.interimResults=false;r.continuous=false;r.maxAlternatives=5;
    r.onresult=e=>{const res=e.results;heard=[];
      if(res.length){const first=res[0];for(let j=0;j<first.length;j++)heard.push(first[j].transcript);
        if(res.length>1)heard.unshift(Array.from(res).map(x=>x[0].transcript).join(' '))}
      if(res.length&&res[res.length-1].isFinal)fin({heard})};
    r.onerror=e=>fin({error:e.error||'error'});
    r.onend=()=>fin(heard.length?{heard}:{error:'no-speech'});
    r.start();
    // iPhone'da tanıma bazen kendiliğinden bitmez
    guard=setTimeout(()=>{try{r.stop()}catch(e){}setTimeout(()=>fin(heard.length?{heard}:{error:'no-speech'}),800)},9000);
  }catch(e){fin({error:'unsupported'})}}

/* ---------- Kendi sesini kaydet ---------- */
let mr=null,stream=null,chunks=[],lastUrl=null,autoStop=null;
const recording=()=>!!(mr&&mr.state==='recording');
function record(onReady,onError){ // kayıt başlar; stopRecord() ya da 7 sn sonra biter, onReady(url) gelir
  if(!canRecord()){onError('unsupported');return}
  try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}
  navigator.mediaDevices.getUserMedia({audio:true}).then(s=>{
    stream=s;chunks=[];
    let type='';['audio/mp4','audio/webm;codecs=opus','audio/webm'].some(t=>{try{if(MediaRecorder.isTypeSupported(t)){type=t;return true}}catch(e){}return false});
    try{mr=type?new MediaRecorder(s,{mimeType:type}):new MediaRecorder(s)}catch(e){mr=new MediaRecorder(s)}
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{clearTimeout(autoStop);release();
      if(!chunks.length){onError('empty');return}
      if(lastUrl)URL.revokeObjectURL(lastUrl);
      lastUrl=URL.createObjectURL(new Blob(chunks,{type:(mr&&mr.mimeType)||type||'audio/mp4'}));mr=null;onReady(lastUrl)};
    mr.start();autoStop=setTimeout(stopRecord,7000);
  },err=>onError(err&&(err.name==='NotAllowedError'||err.name==='SecurityError')?'not-allowed':'error'))}
function stopRecord(){if(recording()){try{mr.stop()}catch(e){release()}}}
// Mikrofonu bırak: açık kalırsa iPhone sesi kulaklıktan kısık verir
function release(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}

/* iPhone'da ses ancak dokunuşla başlatılabilir: dokunuş anında çaları "uyandır" */
let player=null;
function silent(){const n=800,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
  w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
  for(let i=0;i<n;i++)v.setUint8(44+i,128);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
let SIL=null;
function unlock(){try{if(!player)player=new Audio();if(!SIL)SIL=silent();player.src=SIL;const p=player.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function play(url,onEnd){try{if(!player)player=new Audio();player.onended=()=>onEnd&&onEnd(true);player.src=url;
  const p=player.play();if(p&&p.catch)p.catch(()=>onEnd&&onEnd(false))}catch(e){onEnd&&onEnd(false)}}

window.SPK={canListen,canRecord,listen,stopListen,listening:()=>!!rec,compare,norm,record,stopRecord,recording,unlock,play,lastUrl:()=>lastUrl};
})();
