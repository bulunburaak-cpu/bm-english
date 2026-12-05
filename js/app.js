/* Burak & Merve English: oyun motoru. İçerik content.js'te (window.C). */
{
const app=document.getElementById('app');
const C=window.C;
const KEY='bm-eng-v1',PKEY='bm-eng-photos';
const INT=[0,1,2,4,7,14,30];
const N={b:'Burak',m:'Merve'};
const LV=C.LV,GR=C.GR;
const TREE=[[0,"🌱","Filiz"],[15,"🌿","Fidan"],[40,"🪴","Genç ağaç"],[80,"🌳","Ağaç"],[150,"🌸","Çiçek açtı"],[300,"💐","Bahçe oldu"]];

let S,P={},V={n:'home'},SAY=[];
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ALL=[];
for(const id in LV)LV[id].words.forEach((w,i)=>ALL.push({id:id+i,lid:id,e:w[0],w:w[1],tr:w[2],ex:w[3],note:w[4]}));
const W=id=>ALL.find(x=>x.id===id);

// Karakter ve ses modülleri yüklenemezse oyun yine çalışsın
const NOOP=()=>{};
const CH=window.CH||{el:(w,s,b,f)=>f||'',mount:NOOP,talk:NOOP,stopAll:NOOP,react:NOOP,has:()=>false,cift:()=>null,onChange:NOOP};
const SND=window.SND||{ok:NOOP,no:NOOP,win:NOOP,setMuted:NOOP,muted:()=>true};

// Sesli okuma; who verilirse o karakter konuşurken ağzını oynatır
let sayId=0;
function say(t,rate,who){try{const s=window.speechSynthesis;if(!s)return;s.cancel();CH.stopAll();const id=++sayId;const u=new SpeechSynthesisUtterance(t.replace(/…/g,'').trim());u.lang='en-GB';u.rate=rate||.92;const vs=s.getVoices();const v=vs.find(v=>v.lang==='en-GB')||vs.find(v=>/^en/.test(v.lang));if(v)u.voice=v;
if(who){const stop=()=>{if(id===sayId)CH.talk(who,false)};u.onstart=()=>{if(id===sayId)CH.talk(who,true)};u.onend=stop;u.onerror=stop;setTimeout(stop,1500+t.length*90/u.rate)}
s.speak(u)}catch(e){}}
const sb=(t,r,who)=>{SAY.push([t,r,who]);return SAY.length-1};
const bg=w=>P[w]?`background-image:url(${P[w]})`:'';
const av=(w,c)=>`<span class="av ${w} ${c||''}" style="${bg(w)}">${P[w]?'':N[w][0]}</span>`;
// Karakter: görsel varsa görsel, yoksa fotoğraf ya da harf
const chr=(w,size,base)=>CH.el(w,size,base,av(w,size==='sm'?'sm':''));
const npc=(l,base)=>CH.el('n','np',base,`<span class="av n sm">${l.npc[1]}</span>`);
const fig=(html,name)=>`<div class="fig">${html}<span>${name}</span></div>`;
const both=l=>!l||l.who!=='Burak';
const muteBtn=()=>`<button class="ico snd" data-a="mute" aria-label="${S.mute?'Efekt seslerini aç':'Efekt seslerini kapat'}" aria-pressed="${!S.mute}">${S.mute?'🔕':'🔔'}</button>`;
function tree(){let k=0;TREE.forEach((t,i)=>{if(S.hearts>=t[0])k=i});const cur=TREE[k],nx=TREE[k+1];const pct=nx?Math.round((S.hearts-cur[0])/(nx[0]-cur[0])*100):100;return{e:cur[1],n:cur[2],pct,nx}}
function srsSeen(id){if(!S.srs[id]){S.srs[id]={b:0,d:day()};save()}}
function srs(id,ok){const r=S.srs[id]||{b:0,d:day()};r.b=ok?Math.min(r.b+1,INT.length-1):0;r.d=day()+INT[r.b];S.srs[id]=r;save()}
const due=()=>Object.keys(S.srs).filter(id=>S.srs[id].d<=day()).map(W).filter(Boolean);

function sky(){let sp='';for(let i=0;i<8;i++){const a=i*Math.PI/4;sp+=`<line x1="318" y1="96" x2="${(318+38*Math.cos(a)).toFixed(1)}" y2="${(96+38*Math.sin(a)).toFixed(1)}"/>`}
let far='';[[0,108,40],[38,96,30],[150,104,46],[194,90,28],[226,112,40],[360,100,40]].forEach(b=>far+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${160-b[1]}" rx="3"/>`);
return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="250" cy="74" r="24" fill="#ffe0ec" opacity=".9"/><g fill="var(--far)">${far}</g><g fill="none" stroke="var(--near)" stroke-width="3">${sp}<circle cx="318" cy="96" r="38"/></g><g fill="var(--near)"><rect x="82" y="44" width="24" height="100"/><path d="M79 46 L94 14 L109 46Z"/><rect x="108" y="98" width="70" height="46"/><rect x="0" y="122" width="400" height="20"/></g><circle cx="94" cy="62" r="7" fill="#fff2f7"/><rect y="138" width="400" height="22" fill="var(--river)"/></svg>`}

const isOpen=(list,i)=>i===0||!!S.done[list[i-1]];
function stopBtn(id,open){const g=GR[id],l=g||LV[id],done=S.done[id];
const sub=g?g.sub:`${l.en} · ${l.who}`;
return `<button class="stop ${open?'':'lock'} ${done?'done':''}" ${open?`data-a="${g?'gram':'open'}" data-v="${id}"`:'disabled'}><span class="dot">${l.e}</span><span class="st"><b>${l.t}</b><small>${sub}</small></span><span class="badge">${done?'✓ Tamam':open?'Başla':'🔒'}</span></button>`}
const soon=s=>`<div class="stop lock"><span class="dot">${s[0]}</span><span class="st"><b>${s[1]}</b><small>${s[2]} · yakında</small></span><span class="badge">🔒</span></div>`;

function home(){
const t=tree(),d=due().length;
const cift=CH.cift(),art=CH.has('b')&&CH.has('m');
const couple=cift?`<img class="cift" src="${cift}" alt="Burak ve Merve Londra'da">`
:art?`<div class="couple art">${CH.el('b','hero')}<span class="hh">💗</span>${CH.el('m','hero')}</div>`
:`<div class="couple"><button class="av b" data-a="photo" data-v="b" aria-label="Burak'ın fotoğrafı" style="${bg('b')}">${P.b?'':'B'}</button><span class="hh">💗</span><button class="av m" data-a="photo" data-v="m" aria-label="Merve'nin fotoğrafı" style="${bg('m')}">${P.m?'':'M'}</button></div>`;
app.innerHTML=`<header class="top"><h1>Burak &amp; Merve<small>Birlikte Londra yolculuğu</small></h1><div class="tools">${muteBtn()}<div class="hearts">💗 ${S.hearts}</div></div></header>
<section class="hero${cift?' has-cift':''}">${sky()}${couple}<div class="treebox"><span class="tr-e">${t.e}</span><div style="flex:1"><b>Aşk ağacınız: ${t.n}</b><div class="bar"><i style="width:${t.pct}%"></i></div></div><small>${t.nx?`${t.nx[0]-S.hearts} 💗 kaldı`:'Tam çiçek'}</small></div></section>
<p class="hint">${cift||art?'':'Fotoğrafınızı eklemek için yuvarlaklara dokunun. '}Her doğru cevap ağacınıza bir 💗 ekler.</p>
<h2 class="sec">Seyahat rotası</h2>${C.TRIP.map((id,i)=>stopBtn(id,isOpen(C.TRIP,i))).join('')}${C.SOON.map(soon).join('')}
<h2 class="sec">Burak'ın kariyer yolu</h2>${C.CAREER.map((id,i)=>stopBtn(id,isOpen(C.CAREER,i))).join('')}${C.SOONJ.map(soon).join('')}
<div class="date"><h3>Bu akşamın görevi 💞</h3><p>${C.DATES[day()%C.DATES.length]}</p></div>
<button class="btn wide" data-a="rev">Tekrar zamanı · ${d} kelime</button>`}

const STEPS=['Kelimeler','Hatırla','Sahne','Birlikte'];
function lhead(title,k){return `<div class="lhead"><button class="back" data-a="home">‹ Rota</button><h2>${title}</h2>${muteBtn()}</div>${k>=0?`<div class="steps">${STEPS.map((s,i)=>`<span class="${i===k?'on':''}">${s}</span>`).join('')}</div>`:''}`}

function quizBlock(){
const it=V.items[V.k],ans=V.ans;
const opts=V.opts.map((o,i)=>{let c='';if(ans!=null){if(o.id===it.id)c='ok';else if(i===ans)c='no'}return `<button class="opt ${c}" data-a="qa" data-v="${i}" ${ans!=null?'disabled':''}>${o.w}</button>`}).join('');
return `<p class="q">Bu ne? Önce sesli söyleyin, sonra seçin.</p><div class="wcard"><div class="emo">${it.e}</div><div class="trw">${ans!=null?it.tr:'&nbsp;'}</div></div>${opts}
${ans!=null?`<div class="why react-row"><div class="react">${reactors().map(w=>chr(w,'sm')).join('')}</div><div><b>${V.opts[ans].id===it.id?'Bildiniz! 💗':'Doğrusu: '+it.w}</b>${it.ex} <button class="chip" data-a="say" data-v="${sb(it.ex)}">🔊</button></div></div><button class="btn wide" data-a="qn">Devam</button>`:''}
<p class="count">${V.k+1} / ${V.items.length}</p>`}
// Kelime testinde tepki veren karakterler: bölümün oyuncuları, tekrar ekranında ikisi
const reactors=()=>V.n==='lv'&&!both(LV[V.id])?['b']:['m','b'];
function setOpts(pool){const it=V.items[V.k];V.opts=shuf([it,...shuf(pool.filter(x=>x.id!==it.id&&x.w!==it.w)).slice(0,3)]);V.ans=null}

function level(){
const l=LV[V.id];let h='';
if(V.s===0){const w=W(V.id+V.i);srsSeen(w.id);
h=`${V.i===0?`<div class="greet">${both(l)?chr('m','sm'):''}${chr('b','sm')}<p><b>Let's go!</b> Hadi başlayalım 💞</p></div>`:''}${l.intro&&V.i===0?`<div class="trap">${l.intro}</div>`:''}<p class="q">Görsele bakın, 🔊 ile dinleyin ve kelimeyi birlikte sesli söyleyin.</p>${V.i===0?`<p class="hint" style="text-align:center;margin-top:0">Burada seçim yok, söyleyince <b>Sesli söyledik</b>'e dokunun. ${l.words.length} kelimeden sonra <b>Hatırla</b> adımında şıklardan seçeceksiniz.</p>`:''}<div class="wcard"><div class="emo">${w.e}</div><div class="word">${w.w}</div><div class="trw">${w.tr}</div>
<div class="row"><button class="ico" data-a="say" data-v="${sb(w.w)}" aria-label="Dinle">🔊</button><button class="ico" data-a="say" data-v="${sb(w.w,.6)}" aria-label="Yavaş dinle">🐢</button></div>
<div class="ex" style="margin-top:14px"><span>${w.ex}</span><button class="ico" data-a="say" data-v="${sb(w.ex)}" aria-label="Cümleyi dinle">🔊</button></div>${w.note?`<div class="note">${w.note}</div>`:''}</div>
<div class="row">${V.i>0?`<button class="btn soft" data-a="wp">‹</button>`:''}<button class="btn" data-a="wn">Sesli söyledik ›</button></div><p class="count">${V.i+1} / ${l.words.length}</p>`}
else if(V.s===1)h=quizBlock();
else if(V.s===2){const sc=l.scene[V.t],me=sc[2];
const bub=(c,who,t,tr,tools)=>`<div class="bub ${c}"><small>${who}</small>${t}${tr?`<div class="t2">${tr}</div>`:''}${tools||''}</div>`;
const lg=V.log.map(x=>x[0]==='n'?bub('n',l.npc[0],x[1]):bub(x[0],N[x[0]],x[1])).join('');
const showTr=V.tr||me==='m';
const cur=bub('n',l.npc[0],sc[0],showTr?sc[1]:'',`<div class="bubtools"><button class="chip" data-a="say" data-v="${sb(sc[0],0,'n')}">🔊 Dinle</button>${me==='b'?`<button class="chip" data-a="trt">TR</button>`:''}</div>`);
const mine=V.got?bub(me,N[me],sc[3][0],sc[4]):'';
const opts=V.so.map(i=>`<button class="opt ${V.wr.includes(i)?'no':''}" data-a="sa" data-v="${i}" ${V.wr.includes(i)?'disabled':''}>${sc[3][i]}</button>`).join('');
const base=w=>!V.got&&me===w?'think':'idle';
h=`<div class="stage">${fig(npc(l),l.npc[0])}${both(l)?fig(chr('m','md',base('m')),'Merve'):''}${fig(chr('b','md',base('b')),'Burak')}</div>
<div class="log">${lg}${cur}${mine}</div>
${V.got?`<div class="why"><b>Neden doğru?</b>${sc[5]}</div><button class="btn wide" data-a="sn">${V.t<l.scene.length-1?'Devam':'Sahneyi bitir'}</button>`:`<p class="turn">Sıra ${N[me]}'${me==='b'?'ta':'de'} ${me==='m'?'💗':'💜'}</p>${opts}${V.wr.length?`<p class="hint">Tekrar deneyin. İpucu: ${sc[5]}</p>`:''}`}
<p class="count">${V.t+1} / ${l.scene.length}</p>`}
else if(V.s===3)h=`<div class="duo"><div class="pair">${both(l)?chr('m','md'):''}${chr('b','md')}</div><h3 style="font-size:22px">Birlikte görevi 💞</h3><p>${l.duo}</p></div><button class="btn wide" data-a="fin">Yaptık! +5 💗</button>`;
else h=`<div class="duo"><div class="pair">${both(l)?chr('m','md'):''}${chr('b','md')}</div><div class="emo sm">${l.e}</div><h3 style="font-size:26px">${l.t} tamam!</h3><p>Ağacınız büyüdü. Bu kelimeler birkaç gün sonra Tekrar bölümünde karşınıza çıkacak.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
app.innerHTML=lhead(`${l.e} ${l.t}`,Math.min(V.s,3))+h}

function tl(){return `<div class="tl"><svg viewBox="0 0 340 170" role="img" aria-label="Zaman çizgisi"><line x1="16" y1="104" x2="318" y2="104" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/><path d="M312 98 L322 104 L312 110" fill="none" stroke="var(--mute)" stroke-width="3"/><line x1="290" y1="30" x2="290" y2="128" stroke="var(--plum)" stroke-width="2" stroke-dasharray="4 4"/><text x="290" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="var(--plum)">ŞİMDİ</text><text x="16" y="128" font-size="13" font-weight="700" fill="var(--mute)">Geçmiş</text>
<circle cx="70" cy="104" r="9" fill="#8f6bb8"/><text x="70" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Past Simple</text><text x="70" y="94" text-anchor="middle" font-size="11" fill="var(--mute)">bitti, zamanı belli</text>
<path d="M150 104 Q220 34 290 104" fill="none" stroke="var(--plum)" stroke-width="4"/><circle cx="150" cy="104" r="6" fill="var(--plum)"/><text x="214" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Present Perfect</text><text x="214" y="68" text-anchor="middle" font-size="11" fill="var(--mute)">geçmişten şimdiye uzanır</text><text x="170" y="160" text-anchor="middle" font-size="11" fill="var(--mute)">I started 6 years ago · I have worked here for 6 years</text></svg></div>`}

function gram(){const g=GR[V.id];let h;
if(V.k<0)h=`${g.tl?tl():''}<div class="rules">${g.rules.map((r,i)=>`<div class="rule r${i%3}"><h3>${r[0]}</h3><p>${r[1]}</p><p><b>${r[2]}</b></p><p>${r[3]}</p></div>`).join('')}</div>
<div class="trap">${g.trap}</div><button class="btn wide" data-a="gs">Alıştırmaya başla</button>`;
else if(V.k>=g.q.length)h=`<div class="duo"><div class="pair">${chr('b','md')}</div><div class="emo sm">${g.e}</div><h3 style="font-size:24px">${g.t} tamam!</h3><p>${V.ok} / ${g.q.length} doğru. Mülakatta en çok işine yarayacak kalıpları çalıştın.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else{const q=g.q[V.k],ans=V.ans;
h=`<div class="sent">${q[0]}</div>${V.go.map(i=>{let c='';if(ans!=null){if(i===0)c='ok';else if(i===ans)c='no'}return `<button class="opt ${c}" data-a="ga" data-v="${i}" ${ans!=null?'disabled':''}>${q[1][i]}</button>`}).join('')}
${ans!=null?`<div class="why react-row"><div class="react">${chr('b','sm')}</div><div><b>${ans===0?'Doğru! 💗':'Doğrusu: '+q[1][0]}</b>${q[2]}</div></div><button class="btn wide" data-a="gn">Devam</button>`:''}<p class="count">${V.k+1} / ${g.q.length}</p>`}
app.innerHTML=lhead(`${g.e} ${g.t}`,-1)+(V.k<0?`<p class="q">${g.sub}</p>`:'')+h}

function rev(){let h;
if(!V.items.length)h=`<div class="duo"><div class="emo">🌿</div><h3 style="font-size:22px">Bugün tekrar edecek kelime yok</h3><p>Yeni bir durağa geçin; öğrendiğiniz kelimeler doğru zamanda buraya geri gelir.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else if(V.k>=V.items.length)h=`<div class="duo"><div class="emo">💗</div><h3 style="font-size:22px">Tekrar bitti!</h3><p>Bildikleriniz daha uzun aralıklarla, unuttuklarınız yarın yine gelecek.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else h=quizBlock();
app.innerHTML=lhead('🔁 Tekrar',-1)+h}

function render(){SAY=[];if(V.n==='home')home();else if(V.n==='lv')level();else if(V.n==='gram')gram();else rev();CH.mount();save()}
// Doğru/yanlış tepkisi: karakter + ses
const cheer=(ws,ok)=>{ws.forEach(w=>CH.react(w,ok?'happy':'oops'));ok?SND.ok():SND.no()};
const top=()=>window.scrollTo({top:0});
function newTurn(){V.got=false;V.wr=[];V.tr=false;V.so=shuf([0,1,2])}

const A={
home(){V={n:'home'};render();top()},
open(id){V={n:'lv',id,s:0,i:0};render();top();CH.react('m','wave');CH.react('b','wave')},
photo(w){document.getElementById('f'+w).click()},
say(i){const s=SAY[+i];if(s)say(s[0],s[1],s[2])},
mute(){S.mute=!S.mute;SND.setMuted(S.mute);render();if(!S.mute)SND.ok()},
wn(){const l=LV[V.id];if(V.i<l.words.length-1)V.i++;else{V.s=1;V.k=0;const pool=ALL.filter(x=>x.lid===V.id);V.items=shuf(pool);setOpts(pool)}render();top()},
wp(){V.i--;render()},
qa(i){i=+i;const it=V.items[V.k],ok=V.opts[i].id===it.id;V.ans=i;srs(it.id,ok);if(ok)S.hearts++;say(it.w);render();cheer(reactors(),ok)},
qn(){V.k++;if(V.n==='rev'){if(V.k<V.items.length)setOpts(ALL);render();top();return}
if(V.k<V.items.length){setOpts(ALL.filter(x=>x.lid===V.id));render();top()}
else{V.s=2;V.t=0;V.log=[];newTurn();render();top();const l=LV[V.id];if(both(l))CH.react('m','wave');CH.react('b','wave');say(l.scene[0][0],0,'n')}},
sa(i){i=+i;const sc=LV[V.id].scene[V.t],me=sc[2];if(i===0){V.got=true;if(!V.wr.length)S.hearts++;render();cheer([me],true);say(sc[3][0],0,me)}else{V.wr.push(i);render();cheer([me],false)}},
sn(){const l=LV[V.id],sc=l.scene[V.t];V.log.push(['n',sc[0]],[sc[2],sc[3][0]]);if(V.t<l.scene.length-1){V.t++;newTurn();render();say(l.scene[V.t][0],0,'n')}else{V.s=3;render()}},
trt(){V.tr=!V.tr;render()},
fin(){S.done[V.id]=true;S.hearts+=5;V.s=4;render();top();const l=LV[V.id];setTimeout(()=>{if(both(l))CH.react('m','happy');CH.react('b','happy');SND.win()},250)},
gram(id){V={n:'gram',id,k:-1,ok:0};render();top()},
gs(){V.k=0;V.go=shuf([0,1,2]);V.ans=null;render();top()},
ga(i){V.ans=+i;const ok=+i===0;if(ok){S.hearts++;V.ok++}render();cheer(['b'],ok)},
gn(){const g=GR[V.id];V.k++;V.go=shuf([0,1,2]);V.ans=null;const end=V.k>=g.q.length;if(end&&!S.done[V.id]){S.done[V.id]=true;S.hearts+=5}render();top();if(end)setTimeout(()=>{CH.react('b','happy');SND.win()},250)},
rev(){V={n:'rev',k:0,items:shuf(due()).slice(0,12)};if(V.items.length)setOpts(ALL);render();top()}
};

app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(f)f(b.dataset.v)});
['b','m'].forEach(w=>document.getElementById('f'+w).addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),z=240,m=Math.min(img.width,img.height);c.width=c.height=z;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,z,z);P[w]=c.toDataURL('image/jpeg',.82);try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(err){}render()};img.src=r.result};r.readAsDataURL(f);e.target.value=''}));

function start(d){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
try{P=JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){P={}}
const base=(d&&d.hearts!=null)?d:(s||{});S=Object.assign({hearts:0,done:{},srs:{},mute:false},base);
if(S.done.gram){S.done.g1=true;delete S.done.gram}
SND.setMuted(S.mute);
// Karakter görselleri sonradan yüklenince ekranı yenile
CH.onChange(()=>{if(S)render()});
render()}
try{window.speechSynthesis&&window.speechSynthesis.getVoices()}catch(e){}
if(!C){app.innerHTML='<p>İçerik dosyası yüklenemedi. Sayfayı yenileyin.</p>'}
else{window.claude?.hot?.snapshot?.(()=>S);
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{})}
}
