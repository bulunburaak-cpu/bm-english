/* Ses efektleri (window.SND): kodla üretilir, ses dosyası yok.
   Doğru: yumuşak zil. Yanlış: hafif "tık". Bitiş: küçük bir melodi.
   Not: iPhone'un yan tarafındaki sessiz düğmesi açıksa bu sesler duyulmaz. */
(function(){
let ctx=null,master=null,muted=false;
function ac(){
  if(!ctx){
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
    try{ctx=new A();master=ctx.createGain();master.gain.value=.7;master.connect(ctx.destination)}catch(e){ctx=null;return null}
  }
  if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
  return ctx;
}
// iPhone sesi ancak bir dokunuştan sonra açar
// Mikrofon düğmelerinde uyandırma: iPhone ses oturumunu değiştirip dinlemeyi kesebiliyor
['pointerdown','touchend','keydown'].forEach(ev=>window.addEventListener(ev,e=>{if(muted)return;const t=e.target;if(t&&t.closest&&t.closest('[data-a=mic],[data-a=rec]'))return;ac()},{passive:true}));

function tone(c,f,t,dur,vol,type){
  const o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);
  g.gain.exponentialRampToValueAtTime(vol,t+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);
}
function play(fn){if(muted)return;const c=ac();if(!c)return;try{fn(c,c.currentTime+.01)}catch(e){}}

const ok=()=>play((c,t)=>{
  tone(c,1046.5,t,.9,.16);tone(c,2093,t,.45,.025);
  tone(c,1568,t+.1,1.0,.12);tone(c,3136,t+.1,.45,.02);
});
const no=()=>play((c,t)=>{
  const o=c.createOscillator(),g=c.createGain();
  o.type='triangle';o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(170,t+.07);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.09);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+.12);
});
const win=()=>play((c,t)=>{
  [1046.5,1318.5,1568,2093].forEach((f,i)=>tone(c,f,t+i*.11,.8,.11));
});

// Mikrofon açılmadan önce efekt motorunu sustur (iPhone ikisini birden sevmiyor); sonraki dokunuşta kendiliğinden açılır
const pause=()=>{try{if(ctx&&ctx.state==='running')ctx.suspend()}catch(e){}};
window.SND={ok,no,win,pause,setMuted:b=>{muted=!!b},muted:()=>muted};
})();
