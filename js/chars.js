/* Karakter animasyonları (window.CH).
   Görseller assets/karakterler/ altında: burak_{neutral,blink,talk,happy,think,oops,wave}.png, merve_… aynı.
   Görsel yoksa harfli (ya da fotoğraflı) avatar kullanılır; eksik bir kare yerine neutral gösterilir.
   Kullanım: CH.el(kim, boyut, temel durum, yedek HTML) → HTML; her çizimden sonra CH.mount().
   Kim: "b" Burak, "m" Merve, "n" karşı taraf (sadece emoji, görsel yok). */
(function(){
const FRAMES=['neutral','blink','talk','happy','think','oops','wave'];
const FILE={b:'burak',m:'merve'};
const DIR='assets/karakterler/';
const mq=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
const calm=()=>!!(mq&&mq.matches);
const ST={};
['b','m','n'].forEach(w=>ST[w]={fr:{},tmp:null,tmpT:0,talk:false,flap:false,flapT:0,blink:false});
let onChange=function(){};
let cift=null;

function preload(w){
  FRAMES.forEach(f=>{
    const i=new Image();
    i.onload=()=>{ST[w].fr[f]=i.src;if(f==='neutral')onChange()};
    i.src=DIR+FILE[w]+'_'+f+'.png';
  });
}
function preloadCift(){
  const i=new Image();
  i.onload=()=>{cift=i.src;onChange()};
  i.src=DIR+'cift_londra.png';
}

// Hangi kare gösterilmeli?
function frameOf(s,base){
  if(s.talk&&s.flap)return 'talk';
  if(s.tmp)return s.tmp;
  if(s.talk)return 'neutral';
  if(base==='think')return 'think';
  if(s.blink)return 'blink';
  return 'neutral';
}
// Hangi hareket (CSS) uygulanmalı?
function moodOf(s,base){
  if(s.tmp)return s.tmp;
  if(s.talk)return 'talk';
  if(base==='think')return 'think';
  return 'idle';
}

function apply(el){
  const w=el.dataset.ch,s=ST[w];if(!s)return;
  const base=el.dataset.base||'idle';
  const img=el.querySelector('.ch-img');
  const has=!!s.fr.neutral;
  if(img){
    if(has){
      const f=frameOf(s,base);
      const src=s.fr[f]||s.fr.neutral;
      if(img.getAttribute('src')!==src)img.setAttribute('src',src);
      img.hidden=false;
      el.classList.add('has-img');
      // Kare henüz yoksa (ör. wave), rozetle göster
      const want=moodOf(s,base);
      if((want==='think'||want==='wave')&&!s.fr[want])el.dataset.miss='1';else delete el.dataset.miss;
    }else{img.hidden=true;el.classList.remove('has-img')}
  }
  const mood=moodOf(s,base);
  if(el.dataset.mood!==mood)el.dataset.mood=mood;
  el.classList.toggle('is-talk',s.talk);
}
function applyAll(w){document.querySelectorAll('.ch[data-ch="'+w+'"]').forEach(apply)}
function mount(){document.querySelectorAll('.ch').forEach(apply)}

function el(w,size,base,fallback){
  return '<span class="ch ch-'+(size||'md')+'" data-ch="'+w+'" data-base="'+(base||'idle')+'" aria-hidden="true">'+
    (w==='n'?'':'<img class="ch-img" alt="" hidden>')+
    '<span class="ch-fb">'+(fallback||'')+'</span><i class="ch-badge"></i></span>';
}

// Konuşma: ses çalarken talk ve neutral 140 ms arayla değişir
function talk(w,on){
  const s=ST[w];if(!s||s.talk===on)return;
  s.talk=on;clearInterval(s.flapT);s.flap=false;
  if(on&&!calm()){s.flap=true;s.flapT=setInterval(()=>{s.flap=!s.flap;applyAll(w)},140)}
  applyAll(w);
}
function stopAll(){Object.keys(ST).forEach(w=>talk(w,false))}

// Kısa tepki: happy, oops, wave
const DUR={happy:1500,oops:1000,wave:1800};
function react(w,kind,ms){
  const s=ST[w];if(!s)return;
  clearTimeout(s.tmpT);s.tmp=kind;applyAll(w);
  if(kind==='happy')hearts(w);
  s.tmpT=setTimeout(()=>{s.tmp=null;applyAll(w)},ms||DUR[kind]||1200);
}

// Uçan kalpler
function hearts(w){
  if(calm())return;
  document.querySelectorAll('.ch[data-ch="'+w+'"]').forEach(el=>{
    const r=el.getBoundingClientRect();if(!r.width)return;
    for(let k=0;k<5;k++){
      const h=document.createElement('span');
      h.className='fly';h.textContent=k%2?'💕':'💗';h.setAttribute('aria-hidden','true');
      h.style.left=(r.left+r.width*(.2+.6*Math.random()))+'px';
      h.style.top=(r.top+r.height*.35)+'px';
      h.style.animationDelay=(k*90)+'ms';
      h.style.setProperty('--dx',(Math.random()*44-22).toFixed(0)+'px');
      document.body.appendChild(h);
      setTimeout(()=>h.remove(),1700);
    }
  });
}

// Göz kırpma: 3–6 saniyede bir, 120 ms
function blinkLoop(w){
  setTimeout(()=>{
    const s=ST[w];
    if(!calm()&&!s.talk&&!s.tmp&&s.fr.blink&&document.visibilityState!=='hidden'){
      s.blink=true;applyAll(w);
      setTimeout(()=>{s.blink=false;applyAll(w)},120);
    }
    blinkLoop(w);
  },3000+Math.random()*3000);
}

preload('b');preload('m');preloadCift();
blinkLoop('b');blinkLoop('m');

window.CH={el,mount,talk,stopAll,react,
  has:w=>!!(ST[w]&&ST[w].fr.neutral),
  cift:()=>cift,
  onChange:f=>{onChange=f}};
})();
