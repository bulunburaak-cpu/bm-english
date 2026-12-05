/* Burak & Merve English: oyun motoru.
   İçerik window.C'de (content.js ya da content-v2.js). Motor v1 (diziler) ve v2 (nesneler) biçimini okur.
   Kayıt: localStorage 'bm-eng-v1' (kalpler, bölümler, tekrar kutuları, hata defteri), 'bm-eng-photos'. */
{
const app=document.getElementById('app');
const C=window.C;
const KEY='bm-eng-v1',PKEY='bm-eng-photos';
const INT=[0,1,2,4,7,14,30];
const N={b:'Burak',m:'Merve',biz:'İkimiz'};
const TREE=[[0,"🌱","Filiz"],[15,"🌿","Fidan"],[40,"🪴","Genç ağaç"],[80,"🌳","Ağaç"],[150,"🌸","Çiçek açtı"],[300,"💐","Bahçe oldu"],[500,"🏡","Aşk bahçesi"]];

/* Hata etiketleri: docs/HATA_KATALOGU.md'deki Türkçe adlar ve ilgili ders.
   İçerik C.TAGS verirse ({etiket:["Ad","g1"]}) o kullanılır; yoksa bu kopya. */
const TAGS_DEFAULT={
 zaman:["Yanlış zaman seçimi","g1"],
 "durum-fiili":["Durum fiiline -ing eklemek","g2"],
 article:["a / an / the eksik ya da yanlış","g5"],
 edat:["in / on / at, to, for hatası","g3"],
 "soru-yapisi":["Soru cümlesinde sıra ya da do/does hatası","g7"],
 "kelime-sirasi":["Türkçe sırayla kurulmuş cümle","g7"],
 "ozne-eksik":["Öznesiz cümle","g5"],
 "fiil-kalibi":["to / -ing / yalın hâl karışıklığı","g4"],
 sayilamaz:["Sayılamaz isme çoğul eki","g5"],
 "tekil-cogul":["Tekil / çoğul ya da özne-fiil uyumu","g5"],
 ceviri:["Türkçeden kelimesi kelimesine çeviri",""],
 "kelime-secimi":["Yanlış kelime seçimi",""],
 kibarlik:["Doğru ama kaba ya da yersiz",""],
 telaffuz:["Sık yapılan okuma hatası",""],
 kelime:["Kelimeyi görselle eşleştirememek",""],
 icerik:["Dil doğru ama durum için yanlış cevap",""],
 diger:["Diğer",""]};
const TAGL={},TAGLESSON={};
const TSRC=Object.assign({},TAGS_DEFAULT,C&&C.TAGS||{});
for(const k in TSRC){const v=TSRC[k];const a=Array.isArray(v)?v:[v,''];TAGL[k]=a[0];if(a[1])TAGLESSON[k]=a[1]}
const tagName=t=>TAGL[t]||t||'Diğer';

/* v1 (diziler) ve v2 (nesneler) içeriği aynı iç biçime çevir */
const nw=w=>Array.isArray(w)?{e:w[0],w:w[1],tr:w[2],ex:w[3],note:w[4]||''}:w;
const ns=s=>Array.isArray(s)?{npc:s[0],npcTr:s[1],who:s[2],opts:[{t:s[3][0],ok:true,tr:s[4],why:s[5]},{t:s[3][1],fb:s[5]},{t:s[3][2],fb:s[5]}],alt:[]}:s;
const nq=q=>Array.isArray(q)?{s:q[0],opts:[{t:q[1][0],ok:true,why:q[2]},{t:q[1][1],fb:q[2]},{t:q[1][2],fb:q[2]}]}:q;
const LV={},GR={};
if(C){for(const id in C.LV){const l=C.LV[id];LV[id]=Object.assign({},l,{words:l.words.map(nw),scene:l.scene.map(ns)})}
for(const id in C.GR){const g=C.GR[id];GR[id]=Object.assign({},g,{q:g.q.map(nq)})}}

let S,P={},V={n:'who'},SAY=[];
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>Array.from({length:n},(_,i)=>i);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const hh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)};
const bestOf=opts=>opts.find(o=>o.ok===true)||opts[0];
const fmtH=h=>{const i=Math.floor(h);return h-i>=.5?(i?i:'')+'½':String(i)};

/* Tekrar edilecek şeyler: kelimeler (id: "cafe0"), sahne cümleleri ("s:cafe:…"), gramer soruları ("g:g1:…") */
const ALL=[],IT={};
for(const id in LV){
 LV[id].words.forEach((w,i)=>{const x=Object.assign({k:'w',id:id+i,lid:id},w);ALL.push(x);IT[x.id]=x});
 LV[id].scene.forEach(sc=>{const x={k:'s',id:'s:'+id+':'+hh(sc.npc),lid:id,sc};IT[x.id]=x});}
for(const id in GR)GR[id].q.forEach(q=>{const x={k:'g',id:'g:'+id+':'+hh(q.s),gid:id,q};IT[x.id]=x});
const W=id=>IT[id]&&IT[id].k==='w'?IT[id]:null;
const sid=(lid,sc)=>'s:'+lid+':'+hh(sc.npc);
const gid=(g,q)=>'g:'+g+':'+hh(q.s);

// Karakter ve ses modülleri yüklenemezse oyun yine çalışsın
const NOOP=()=>{};
const CH=window.CH||{el:(w,s,b,f)=>f||'',mount:NOOP,talk:NOOP,stopAll:NOOP,react:NOOP,has:()=>false,cift:()=>null,onChange:NOOP};
const SND=window.SND||{ok:NOOP,no:NOOP,win:NOOP,setMuted:NOOP,muted:()=>true};

// Sesli okuma; who verilirse o karakter konuşurken ağzını oynatır
// iPhone notları: cancel()'dan hemen sonra speak() bazen sessizce düşer, bu yüzden araya kısa bir bekleme konur.
// Ses hiç başlamazsa (sessiz düğmesi, destek yok) bir kez kısa bir uyarı gösterilir.
let sayId=0,spokeOnce=false,hinted=false,sayFails=0,VOICES=[];
const loadVoices=()=>{try{VOICES=window.speechSynthesis.getVoices()||[]}catch(e){}};
try{if(window.speechSynthesis){loadVoices();window.speechSynthesis.onvoiceschanged=loadVoices}}catch(e){}
function toast(html,ms){const old=document.querySelector('.toast');if(old)old.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML='<span>'+html+'</span><button aria-label="Kapat">✕</button>';d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),ms||7000)}
function sayHint(none){if(hinted)return;hinted=true;toast(none?'🔈 Bu tarayıcı sesli okumayı desteklemiyor. Kelimeyi kartta okuyup sesli söyleyin.':'🔈 Ses gelmiyor mu? iPhone\'un yanındaki <b>sessiz düğmesini kapatın</b> ve sesi açın.',9000)}
function say(t,rate,who,done){let fired=false;const end=()=>{if(!fired&&done){fired=true;done()}};try{const s=window.speechSynthesis;if(!s||typeof SpeechSynthesisUtterance==='undefined'){sayHint(true);end();return}
const id=++sayId;CH.stopAll();
const u=new SpeechSynthesisUtterance(t.replace(/…/g,'').replace(/^[📍📢]\s*/u,'').trim());u.lang='en-GB';u.rate=rate||.92;
if(!VOICES.length)loadVoices();const v=VOICES.find(v=>v.lang==='en-GB')||VOICES.find(v=>/^en[-_]GB/i.test(v.lang))||VOICES.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;
let started=false;
const stop=()=>{if(who&&id===sayId)CH.talk(who,false)};
u.onstart=()=>{started=true;spokeOnce=true;if(who&&id===sayId)CH.talk(who,true)};u.onend=()=>{stop();end()};u.onerror=()=>{stop();end()};
if(who)setTimeout(stop,1500+t.length*90/u.rate);
const go=()=>{if(id!==sayId)return;try{s.resume()}catch(e){}s.speak(u);if(done)setTimeout(end,2500+t.length*110/u.rate);setTimeout(()=>{if(!started)end();if(id===sayId&&!started&&!spokeOnce&&++sayFails>=2)sayHint()},2500)};
if(s.speaking||s.pending){s.cancel();setTimeout(go,120)}else go()}catch(e){end()}}
const sb=(t,r,who)=>{SAY.push([t,r,who]);return SAY.length-1};

/* Konuşma paneli (Aşama 4): 🎤 Söyle = ses tanıma ile kontrol, 🎧 Kendini dinle = kayıt + karşılaştırma.
   Desteklenmezse ya da izin verilmezse sadece bir not görünür; oyun hiç durmaz. */
const SPK=window.SPK||{canListen:()=>false,canRecord:()=>false};
let SPKT=[],SPKG=0,micOff=false,recOff=false;
function spk(target,alts,who){if(!target)return '';
 const i=SPKT.push({t:target,alts:(alts||[]).filter(Boolean),who})-1;
 const L=SPK.canListen()&&!micOff,R=SPK.canRecord()&&!recOff;
 if(!L&&!R)return `<p class="hint spknone">🎤 Bu tarayıcı sesinizi dinleyemiyor. Sorun değil: sesli söyleyip devam edin.</p>`;
 const old=V.spk&&V.spk.t===target?V.spk.html:'';
 return `<div class="spk" data-i="${i}"><div class="spkbtns">${L?`<button class="btn soft" data-a="mic" data-v="${i}">🎤 Söyle</button>`:''}${R?`<button class="btn soft" data-a="rec" data-v="${i}">🎧 Kendini dinle</button>`:''}</div><div class="spkout" aria-live="polite">${old}</div></div>`}
const esc=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const spkOut=i=>document.querySelector(`.spk[data-i="${i}"] .spkout`);
const spkBtn=(i,a)=>document.querySelector(`.spk[data-i="${i}"] [data-a="${a}"]`);
function spkSet(i,html){if(!SPKT[i])return;const o=spkOut(i);if(o)o.innerHTML=html;V.spk={t:SPKT[i].t,html}}
const SPKERR={'not-allowed':'Mikrofon izni verilmedi. Sorun değil: sesli söyleyip devam edin. İzni iPhone\'da <b>Ayarlar › Safari › Mikrofon</b>\'dan açabilirsiniz.','service-not-allowed':'Bu telefonda ses tanıma kapalı. Sorun değil: sesli söyleyip devam edin.','unsupported':'Bu tarayıcı ses tanımayı desteklemiyor. Sesli söyleyip devam edin.','no-speech':'Sesinizi duyamadım. Telefona biraz yaklaşıp tekrar deneyin.','audio-capture':'Mikrofona ulaşamadım. Başka bir uygulama kullanıyor olabilir.','network':'Ses tanıma için internet gerekiyor. Bağlantı gelince tekrar deneyin.','aborted':'Dinleme durduruldu.','empty':'Kayıt boş geldi. Tekrar deneyin.'};
function spkResult(i,r){const T=SPKT[i],pct=Math.round(r.score*100);
 const words=r.words.map(w=>`<span class="${w.ok===false?'sw-no':'sw-ok'}">${w.t}</span>`).join(' ');
 const msg=pct>=80?'Çok iyi! 💗':pct>=50?'Az kaldı! Pembe kelimelere dikkat 🙂':'Bir daha deneyelim, önce 🔊 ile dinleyin 🙂';
 spkSet(i,`<div class="spkres ${pct>=80?'good':''}"><b>${msg}</b><p class="spkw">${words}</p>${r.target!==T.t?'<small>Bu söyleyiş de doğru kabul edildi.</small>':''}<small>Duyduğum: “${esc(r.heard)}”</small><button class="chip" data-a="spksay" data-v="${i}">🔊 Doğrusu</button></div>`);
 const ws=(T.who||[]);if(pct>=80){ws.forEach(w=>CH.react(w,'happy'));SND.ok()}else if(pct<50)ws.forEach(w=>CH.react(w,'oops'))}
const bg=w=>P[w]?`background-image:url(${P[w]})`:'';
const av=(w,c)=>`<span class="av ${w} ${c||''}" style="${bg(w)}">${P[w]?'':N[w][0]}</span>`;
const chr=(w,size,base)=>CH.el(w,size,base,av(w,size==='sm'?'sm':''));
const npc=l=>CH.el('n','np','idle',`<span class="av n sm">${l.npc[1]}</span>`);
const fig=(html,name)=>`<div class="fig">${html}<span>${name}</span></div>`;
// Bölümde kimler var: Burak'ın bölümünde sadece Burak, Merve'ninkinde sadece Merve
const PL=l=>!l?['m','b']:l.who==='Burak'?['b']:l.who==='Merve'?['m']:['m','b'];
const muteBtn=()=>`<button class="ico snd" data-a="mute" aria-label="${S.mute?'Efekt seslerini aç':'Efekt seslerini kapat'}" aria-pressed="${!S.mute}">${S.mute?'🔕':'🔔'}</button>`;
const suf=w=>w==='b'?"'ta":"'de";

function tree(){let k=0;TREE.forEach((t,i)=>{if(S.hearts>=t[0])k=i});const cur=TREE[k],nx=TREE[k+1];const pct=nx?Math.round((S.hearts-cur[0])/(nx[0]-cur[0])*100):100;return{e:cur[1],n:cur[2],pct,nx}}
function srsSeen(id){if(!S.srs[id]){S.srs[id]={b:0,d:day()};save()}}
function srs(id,ok){const r=S.srs[id]||{b:0,d:day()};r.b=ok?Math.min(r.b+1,INT.length-1):0;r.d=day()+INT[r.b];S.srs[id]=r;save()}
const due=()=>Object.keys(S.srs).filter(id=>S.srs[id].d<=day()).map(id=>IT[id]).filter(Boolean);

/* Kim oynuyor? İkimiz seçiliyse sahne hatası sırası gelen kişiye yazılır */
const actor=turnWho=>S.who==='biz'?(turnWho||'biz'):S.who;
// Gramer dersi kimin: Merve'nin dersleri who:"m"; İkimiz seçiliyse hata dersin sahibine yazılır
const gramWho=gid=>{const g=GR[gid||V.id];return S.who==='biz'?((g&&g.who)||'b'):S.who};
// Ders önerisi: Merve'nin hatasına kendi (A1–A2) dersi, diğerlerine Burak'ın dersleri
const lessonFor=(who,tag)=>who==='m'&&C.TAGSM?C.TAGSM[tag]:TAGLESSON[tag];
function stat(who,ok){const s=S.stat[who]||(S.stat[who]={ok:0,no:0});ok?s.ok++:s.no++}

/* Hata defteri: her yanlış seçim kişi, etiket ve düzeltmesiyle kaydedilir.
   Aynı kişi aynı etiketten 3, 6, 9… hata yapınca ilgili ders önerilir. */
function logErr(who,tag,where,said,fix){tag=tag||'diger';
 S.err.push({who,tag,where,said,fix:fix||'',d:day()});if(S.err.length>400)S.err=S.err.slice(-400);
 // Ayrıntılar son 400 kayıtta kalır; kişi + etiket toplamları hiç silinmez
 const sm=S.errSum[who]||(S.errSum[who]={});sm[tag]=(sm[tag]||0)+1;
 stat(who,false);
 const les=lessonFor(who,tag);
 if(les&&GR[les]&&!(V.n==='gram'&&V.id===les)){const n=sm[tag];
  if(n>=3&&n%3===0){V.sugNow={who,tag,lesson:les,n};if(!S.sug.some(x=>x.lesson===les&&x.who===who))S.sug.push({who,tag,lesson:les})}}
 save()}

function sky(){let sp='';for(let i=0;i<8;i++){const a=i*Math.PI/4;sp+=`<line x1="318" y1="96" x2="${(318+38*Math.cos(a)).toFixed(1)}" y2="${(96+38*Math.sin(a)).toFixed(1)}"/>`}
let far='';[[0,108,40],[38,96,30],[150,104,46],[194,90,28],[226,112,40],[360,100,40]].forEach(b=>far+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${160-b[1]}" rx="3"/>`);
return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="250" cy="74" r="24" fill="#ffe0ec" opacity=".9"/><g fill="var(--far)">${far}</g><g fill="none" stroke="var(--near)" stroke-width="3">${sp}<circle cx="318" cy="96" r="38"/></g><g fill="var(--near)"><rect x="82" y="44" width="24" height="100"/><path d="M79 46 L94 14 L109 46Z"/><rect x="108" y="98" width="70" height="46"/><rect x="0" y="122" width="400" height="20"/></g><circle cx="94" cy="62" r="7" fill="#fff2f7"/><rect y="138" width="400" height="22" fill="var(--river)"/></svg>`}

// Sıradaki bölüm, bir önceki bitince açılır; bitirilmiş bölüm (araya yeni bölüm girse bile) açık kalır
const isOpen=(list,i)=>i===0||!!S.done[list[i-1]]||!!S.done[list[i]];
function stopBtn(id,open,prev){const g=GR[id],l=g||LV[id];if(!l)return '';const done=S.done[id];
const p=prev&&(GR[prev]||LV[prev]);
const sub=open?(g?g.sub:`${l.en} · ${l.who}`):`Önce “${p?p.t:'önceki durak'}” bitmeli`;
return `<button class="stop ${open?'':'lock'} ${done?'done':''}" ${open?`data-a="${g?'gram':'open'}" data-v="${id}"`:'disabled'}><span class="dot">${l.e}</span><span class="st"><b>${l.t}</b><small>${sub}</small></span><span class="badge">${done?'✓ Tamam':open?'Başla':'🔒'}</span></button>`}
// Uzun rotalar: bitmiş duraklar katlanır, kilitlilerden sadece sıradaki 3'ü görünür
const UNF={};
function route(list,key,noun){key=key||'r';noun=noun||'durak';
 const rows=list.map((id,i)=>({id,i,done:!!S.done[id],open:isOpen(list,i)})).filter(r=>GR[r.id]||LV[r.id]);
 const nd=rows.filter(r=>r.done).length,fold=nd>=3;
 let h=fold?`<button class="fold" data-a="unf" data-v="${key}">✓ ${nd} ${noun} tamamlandı <span>${UNF[key]?'gizle ▾':'göster ▸'}</span></button>`:'';
 const vis=fold&&!UNF[key]?rows.filter(r=>!r.done):rows;let lk=0,hid=0;
 vis.forEach(r=>{const locked=!r.done&&!r.open;if(locked&&lk>=3&&!UNF[key+'L']){hid++;return}if(locked)lk++;h+=stopBtn(r.id,r.open,list[r.i-1])});
 if(hid)h+=`<button class="fold" data-a="unf" data-v="${key}L">🔒 ${hid} ${noun} daha <span>göster ▸</span></button>`;
 else if(UNF[key+'L']&&lk>3)h+=`<button class="fold" data-a="unf" data-v="${key}L">Kilitlileri gizle <span>▴</span></button>`;
 return h}
const soon=s=>`<div class="stop lock"><span class="dot">${s[0]}</span><span class="st"><b>${s[1]}</b><small>${s[2]} · yakında</small></span><span class="badge">🔒</span></div>`;

function sugCard(){const s=S.sug[0];if(!s||!GR[s.lesson])return '';const g=GR[s.lesson];
return `<div class="sug"><b>💡 Mini ders önerisi</b><p>${N[s.who]||''} “${tagName(s.tag)}” türünde 3 hata yaptı. <b>${g.e} ${g.t}: ${g.sub}</b> dersi tam bunun için.</p><div class="row" style="justify-content:flex-start"><button class="btn" data-a="gram" data-v="${s.lesson}">Derse git</button><button class="btn soft" data-a="sugx">Sonra</button></div></div>`}

function home(){
const t=tree(),d=due().length,ne=errTotal('all');
const cift=CH.cift(),art=CH.has('b')&&CH.has('m');
const couple=cift?`<img class="cift" src="${cift}" alt="Burak ve Merve Londra'da">`
:art?`<div class="couple art">${CH.el('b','hero')}<span class="hh">💗</span>${CH.el('m','hero')}</div>`
:`<div class="couple"><button class="av b" data-a="photo" data-v="b" aria-label="Burak'ın fotoğrafı" style="${bg('b')}">${P.b?'':'B'}</button><span class="hh">💗</span><button class="av m" data-a="photo" data-v="m" aria-label="Merve'nin fotoğrafı" style="${bg('m')}">${P.m?'':'M'}</button></div>`;
app.innerHTML=`<header class="top"><h1>Burak &amp; Merve<small>Birlikte Londra yolculuğu</small></h1><div class="tools">${muteBtn()}<div class="hearts">💗 ${fmtH(S.hearts)}</div></div></header>
<section class="hero${cift?' has-cift':''}">${sky()}${couple}<div class="treebox"><span class="tr-e">${t.e}</span><div style="flex:1"><b>Aşk ağacınız: ${t.n}</b><div class="bar"><i style="width:${t.pct}%"></i></div></div><small>${t.nx?`${fmtH(t.nx[0]-S.hearts)} 💗 kaldı`:'Tam çiçek'}</small></div></section>
<div class="playing"><span>Oynayan:</span><button class="whochip" data-a="who">${S.who==='biz'?'👫':'👤'} ${N[S.who]} <small>değiştir</small></button></div>
<button class="guidebtn" data-a="guide">💞 Nasıl birlikte oynarız?</button>
<div class="phs"><span>💗 Merve ${fmtH(S.ph.m||0)}</span><span>💜 Burak ${fmtH(S.ph.b||0)}</span></div>
${cift||art?'':'<p class="hint">Fotoğrafınızı eklemek için yuvarlaklara dokunun.</p>'}
<div class="row2"><button class="btn" data-a="rev">🔁 Tekrar · ${d}</button><button class="btn soft" data-a="errs">📒 Hata defteri · ${ne}</button></div>
${sugCard()}
<h2 class="sec">Seyahat rotası</h2><p class="hint" style="margin-top:-4px">Duraklar sırayla açılır: bir durağı bitirince (Birlikte görevi dahil) sıradaki açılır.</p>${route(C.TRIP,'t','durak')}${(C.SOON||[]).map(soon).join('')}
${C.MGR&&C.MGR.length?`<h2 class="sec">Merve'nin yolu</h2><p class="hint" style="margin-top:-4px">Kısa dersler ve günlük hayat sahneleri (A1–A2).</p>${route(C.MGR,'m','adım')}${(C.SOONM||[]).map(soon).join('')}`:''}
<h2 class="sec">Burak'ın kariyer yolu</h2>${route(C.CAREER,'c','adım')}${(C.SOONJ||[]).map(soon).join('')}
<div class="date"><h3>Bu akşamın görevi 💞</h3><p>${C.DATES[day()%C.DATES.length]}</p></div>`}

/* Nasıl birlikte oynarız? Kısa rehber */
function guide(){
const card=(e,t,b)=>`<div class="gcard"><span class="ge">${e}</span><div><b>${t}</b><p>${b}</p></div></div>`;
app.innerHTML=`<div class="lhead"><button class="back" data-a="home">‹ Ana sayfa</button><h2>Nasıl oynarız? 💞</h2></div>
<div class="ghero"><div class="pair">${chr('m','md')}${chr('b','md')}</div><p>Tek telefon, yan yana iki kişi.<br>“Kim oynuyor?” ekranında <b>İkimiz</b>'i seçin.</p></div>
<h3 class="gh">Kim neyi çözüyor?</h3>
<div class="glevel"><div class="gm">${chr('m','sm')}<div><b>Merve</b><small>A1–A2</small><p>Kısa, hemen işe yarayan cümleler: <i>Can I have…? Where is…?</i></p></div></div>
<div class="gb">${chr('b','sm')}<div><b>Burak</b><small>B1–B2</small><p>İçinde gramer tuzağı olan uzun cümleler: zamanlar, <i>in/on/at</i>, article'lar.</p></div></div></div>
<p class="hint">Sahnede sıra kimdeyse soru onun seviyesinde gelir. Kelimeler ikinizin ortak kelimeleri (A2); Burak için ısınma turu sayılır.</p>
<h3 class="gh">Bir bölüm 5 adım</h3>
${card('📖','1. Kelimeler','Görsele bakın, 🔊 ile dinleyin, birlikte sesli söyleyin. Biliyorsanız <b>Biliyoruz, teste geç</b>.')}
${card('🧠','2. Hatırla','Sırayla: bir kelime Merve\'ye, bir kelime Burak\'a. Kalp, bilen kişiye yazılır.')}
${card('🎬','3. Sahne','Sırası gelen cevabı seçer, sonra 🎤 ile sesli söyler. Son turda soruyu garson değil eşiniz sorar 😉')}
${card('🧩','4. Kur','Doğru cevabı kelime kartlarından kurun. Burak\'ın kartlarında tuzak kelimeler var!')}
${card('💞','5. Birlikte','Rol kartları: sırası gelen kendi satırının Türkçesine bakıp İngilizcesini söyler. Sonra telefonsuz mini görev.')}
<h3 class="gh">Küçük kurallar</h3>
${card('📱','Telefonu verin','“Sıra Merve\'de 💗” kartı çıkınca telefonu ona uzatın. Kartı “Kim oynuyor?” ekranından kapatabilirsiniz.')}
${card('💡','İpucu verin, cevabı değil','Eşiniz yanılınca <b>Eşinden ipucu</b>\'na dokunun ve sadece size gösterileni okuyun. Merve\'ye cümlenin Türkçesi, Burak\'a tuzağın adı çıkar.')}
${card('🏆','Takım bonusu','Sahnede ikiniz de kendi turlarınızın hepsini ilk denemede bilirseniz <b>+3 💗</b>.')}
${card('🌳','Ağaç ortak','Kalpleriniz ayrı sayılır ama ağaç ikinizin. Her bölüm bitince büyür.')}
${card('📒','Hata ayıp değil','Her yanlış, doğrusuyla Hata defterine yazılır ve birkaç gün sonra Tekrar\'da yeniden sorulur.')}
<div class="date"><h3>Bu akşam için öneri 🌙</h3><p>Günde bir durak yeter. Kahvenizi alın, yan yana oturun, Tekrar ile başlayın, sonra sıradaki durağa geçin.</p></div>
<button class="btn wide" data-a="home" style="margin-top:16px">Hadi oynayalım ›</button>`}

function whoPick(){
app.innerHTML=`<div class="whohead"><h1>Kim oynuyor?</h1><p>Hataları ve ilerlemeyi kişiye göre tutuyoruz. Aynı telefonda birlikte oynuyorsanız <b>İkimiz</b>'i seçin: sahnede sırası gelenin hatası ona yazılır.</p></div>
<div class="whos">${[['b','Burak'],['m','Merve'],['biz','İkimiz']].map(([w,n])=>`<button class="whob ${S.who===w?'on':''}" data-a="setwho" data-v="${w}">${w==='biz'?`<span class="duo2">${chr('m','sm')}${chr('b','sm')}</span>`:chr(w,'sm')}<b>${n}</b>${S.who===w?'<small>son seçim</small>':''}</button>`).join('')}</div>
<button class="hotog" data-a="hotog" aria-pressed="${S.ho!==false}">📱 Telefon el değiştirme kartı: <b>${S.ho!==false?'Açık':'Kapalı'}</b></button><p class="hint">İkimiz modunda sıra kişi değiştirince “Sıra Merve'de 💗” kartı çıkar; telefonu ona verirsiniz.</p>`}

/* Gramer cümlesini seçenekle doldur: "have … been" iki boşluğa, "— (article yok)" boşa */
function fillS(s,t){if(!/___/.test(s))return s;const parts=t.startsWith('—')?['']:t.split(' … ');let i=0;let r=s.replace(/___/g,()=>parts[Math.min(i++,parts.length-1)]);r=r.replace(/ {2,}/g,' ').replace(/ ([.,!?])/g,'$1').replace(/^ /,'');return r.charAt(0).toUpperCase()+r.slice(1)}

const STEPS=['Kelimeler','Hatırla','Sahne','Kur','Birlikte'];
// Bitmiş bölümde adım etiketlerine dokunup istenen adıma gidilebilir
function lhead(title,k){const jump=V.n==='lv'&&S.done[V.id];
return `<div class="lhead"><button class="back" data-a="home">‹ Rota</button><h2>${title}</h2>${muteBtn()}</div>${k>=0?`<div class="steps${jump?' jump':''}">${STEPS.map((s,i)=>jump?`<button class="${i===k?'on':''}" data-a="step" data-v="${i}">${s}</button>`:`<span class="${i===k?'on':''}">${s}</span>`).join('')}</div>${jump?'<p class="hint" style="margin:-4px 4px 12px">Bu bölümü bitirdiniz: istediğiniz adıma dokunun.</p>':''}`:''}`}

/* Geri bildirim kutuları */
const tagChip=t=>t?`<span class="tagc">${tagName(t)}</span>`:'';
const sugNote=()=>{const s=V.sugNow;if(!s)return '';const g=GR[s.lesson];return `<div class="sugnote">💡 “${tagName(s.tag)}” hatası ${s.n}. kez oldu. <b>${g.t}: ${g.sub}</b> dersini ana sayfada öneriyoruz.</div>`};
const fbBox=(o,fix)=>`<div class="fbx"><b>Bu olmadı: “${o.t}”</b>${o.fb?`<p>${o.fb}</p>`:''}${fix?`<div class="fix"><span>Doğrusu</span>${fix}</div>`:''}${tagChip(o.tag)}</div>${sugNote()}`;
const kabBox=(o,best)=>`<div class="kab"><b>Doğru, ama daha doğalı var 🙂 (½ 💗)</b>${o.fb?`<p>${o.fb}</p>`:''}<div class="fix"><span>En doğal</span>${best.t}</div></div>`;
const reactors=()=>{if(V.n==='gram')return [gramWho()==='m'?'m':'b'];if(S.who!=='biz')return [S.who];return V.n==='lv'?PL(LV[V.id]):['m','b']};
const reactRow=inner=>`<div class="why react-row"><div class="react">${reactors().map(w=>chr(w,'sm')).join('')}</div><div>${inner}</div></div>`;

// Hatırla: İkimiz modunda kelimeler sırayla Merve ve Burak'a sorulur; kalp ve hata o kişiye yazılır
const quizWho=()=>{if(V.n!=='lv')return S.who;if(S.who!=='biz')return S.who;const pl=PL(LV[V.id]);return pl.length===1?pl[0]:(V.k%2?'b':'m')};
function quizBlock(){
const it=V.items[V.k],ans=V.ans,qw=quizWho();
const opts=V.opts.map((o,i)=>{let c='';if(ans!=null){if(o.id===it.id)c='ok';else if(i===ans)c='no'}return `<button class="opt ${c}" data-a="qa" data-v="${i}" ${ans!=null?'disabled':''}>${o.w}</button>`}).join('');
return `${V.n==='lv'&&S.who==='biz'?`<p class="turn" style="text-align:center">Sıra ${N[qw]}${suf(qw)} ${qw==='m'?'💗':'💜'}</p>`:''}<p class="q">Bu ne? Önce sesli söyleyin, sonra seçin.</p><div class="wcard"><div class="emo">${it.e}</div><div class="trw">${ans!=null?it.tr:'&nbsp;'}</div></div>${opts}
${ans!=null?reactRow(`<b>${V.opts[ans].id===it.id?'Bildiniz! 💗':'Doğrusu: '+it.w}</b>${it.ex} <button class="chip" data-a="say" data-v="${sb(it.ex)}">🔊</button>${it.exTr?`<span class="extr">${it.exTr}</span>`:''}`)+`<button class="btn wide" data-a="qn">Devam</button>`:''}
<p class="count">${V.k+1} / ${V.items.length}</p>`}
function setOpts(pool){const it=V.items[V.k];V.opts=shuf([it,...shuf(pool.filter(x=>x.id!==it.id&&x.w!==it.w)).slice(0,3)]);V.ans=null}

/* Seçenekli soru (gramer ve tekrardaki cümleler): seçimden sonra açıklama */
function choiceBlock(opts,order,act,fillFn){
const ans=V.ans,o=ans!=null?opts[ans]:null,best=bestOf(opts),f=fillFn||(x=>x);
const btns=order.map(i=>{let c='';if(ans!=null){if(opts[i].ok===true)c='ok';else if(i===ans)c=opts[i].ok?'kab':'no'}return `<button class="opt ${c}" data-a="${act}" data-v="${i}" ${ans!=null?'disabled':''}>${opts[i].t}</button>`}).join('');
let fb='';
if(o){if(o.ok===true)fb=reactRow(`<b>Doğru! 💗</b>${o.why||''}`);
 else if(o.ok==='kabul')fb=kabBox(o,best);
 else fb=fbBox(o,o.fix||f(best.t))+(best.why?`<div class="why"><b>Neden: ${best.t}</b>${best.why}</div>`:'');
 fb+=`<button class="btn wide" data-a="${act==='ga'?'gn':'qn'}">Devam</button>`}
return btns+fb}

/* ---------- Ortak mod (İkimiz) yardımcıları ---------- */
// Kalpler: ağaç ortak (S.hearts), ayrıca kişi başı (S.ph)
function addH(who,n){S.hearts+=n;if(who==='m'||who==='b')S.ph[who]=(S.ph[who]||0)+n}
// Telefon el değiştirme kartı: İkimiz modunda sıra kişi değiştirince
const HON=()=>S.who==='biz'&&S.ho!==false;
const TOW={m:"Merve'ye",b:"Burak'a"};
function hoCard(w){return `<div class="ho"><div class="hoch">${chr(w,'hero')}</div><h2>Sıra ${N[w]}${suf(w)} ${w==='m'?'💗':'💜'}</h2><p>Telefonu ${TOW[w]} verin. Hazır olunca dokunun.</p><button class="btn wide" data-a="hok">Hazırım ›</button><button class="skip" data-a="hooff">Bu geçiş kartını kapat</button></div>`}
// Yeni sıraya geç: kişi değiştiyse önce geçiş kartı, sonra (varsa) cümleyi oku
function turnTo(w,sayArgs){
 if(HON()&&(w==='m'||w==='b')&&V.lastWho&&V.lastWho!==w){V.ho=w;V.hoSay=sayArgs||null;render();top();setTimeout(()=>CH.react(w,'wave',2600),60);return}
 if(w)V.lastWho=w;render();if(V.n==='lv'&&V.s===2)focusEl('.bub.cur',true);else top();if(sayArgs)say(...sayArgs)}
// Eşinden ipucu: cevabı vermez, eşin okuyacağı bir yardım
function hintBox(sc,me){const p=me==='m'?'b':'m',best=bestOf(sc.opts);let msg;
 if(me==='m')msg=best.tr?`<b>“${best.tr}”</b><br><span>${N[me]} bunu İngilizce söylesin, sonra seçsin.</span>`:(best.why||'Kısa ve kibar bir cevap arayın 🙂');
 else{const c={};sc.opts.filter(o=>!o.ok&&o.tag).forEach(o=>c[o.tag]=(c[o.tag]||0)+1);const tg=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
  msg=tg?`Dikkat: <b>${tagName(tg)}</b><br><span>${N[me]} bu tuzağa düşmesin.</span>`:'Seçenekleri sesli okuyun; kulağa en doğal geleni seçin.'}
 return `<div class="hintbox">${chr(p,'sm')}<div><small>💡 ${N[p]} okusun, cevabı söylemesin</small><p>${msg}</p></div></div>`}
function sceneEnd(l,pl){
 const rows=['m','b','biz'].filter(w=>V.sum[w]&&V.sum[w].n).map(w=>{const s=V.sum[w],pc=Math.round(s.ok/s.n*100);
  return `<div class="srow">${w==='biz'?'':chr(w,'sm')}<div class="sn"><b>${N[w]}</b><span>${s.ok} / ${s.n} ilk denemede</span></div><em>%${pc}</em></div>`}).join('');
 return `<div class="duo"><div class="pair">${pl.map(w=>chr(w,'md')).join('')}</div><h3 style="font-size:22px">Sahne tamam! 🎬</h3>${rows?`<div class="srows">${rows}</div>`:''}${V.bonus?'<p class="bonus">🏆 Takım bonusu +3 💗<br><small>İkiniz de kendi turlarınızın hepsini ilk denemede bildiniz!</small></p>':''}</div><button class="btn wide" data-a="step" data-v="3">Devam: Cümleyi kur ›</button>`}

/* ---------- Cümleyi kur (Aşama 5): sahnedeki en iyi cevabı kelime kartlarıyla kur ----------
   Merve'ye kısa cümleler ve en fazla 1 tuzak kelime; Burak'a uzun cümleler ve yanlış seçeneklerden 2 tuzak kelime. */
const kn=t=>String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'£]/g,'');
function kurItems(l){const pl=PL(l);
 const pick=w=>shuf(l.scene.filter(sc=>sc.who===w&&!/^[📍📢]/u.test(sc.npc)).map(sc=>({sc,best:bestOf(sc.opts)})).filter(x=>{const n=x.best.t.split(/\s+/).length;return n>=3&&n<=(w==='m'?9:16)}));
 const lists=pl.map(w=>pick(w).slice(0,pl.length>1?2:4)),out=[].concat(...lists);
 return out.slice(0,4).map(x=>{const w=x.sc.who,words=x.best.t.split(/\s+/).filter(Boolean),set=new Set(words.map(kn)),ex=[];
  x.sc.opts.filter(o=>!o.ok).forEach(o=>o.t.split(/\s+/).forEach(t=>{const k=kn(t);if(k&&!set.has(k)&&!ex.some(e=>kn(e)===k))ex.push(t.replace(/[.,!?;:]+$/,''))}));
  const extra=shuf(ex).slice(0,w==='m'?1:2);
  return {who:w,npc:x.sc.npc,npcTr:x.sc.npcTr,by:x.sc.by,t:x.best.t,tr:x.best.tr||'',alt:x.sc.alt||[],tiles:shuf([...words.map(t=>({t,x:false})),...extra.map(t=>({t,x:true}))])}})}
// Kart yazısı: sondaki noktalama ve baştaki büyük harf ipucu vermesin
const tileTxt=t=>{let s=t.replace(/[.,!?;:]+$/,'');if(!/^I($|')/.test(s))s=s.charAt(0).toLowerCase()+s.slice(1);return s};
function kurReset(){V.ka=[];V.kres=null;V.ktried=false;V.spk=null}
function kurOk(it){const a=V.ka.map(i=>kn(it.tiles[i].t)).filter(Boolean).join(' ');
 return [it.t,...it.alt].some(s=>s.split(/\s+/).map(kn).filter(Boolean).join(' ')===a)}
function kurBlock(l){const it=V.kl[V.ki],me=it.who,used=new Set(V.ka),done=!!V.kres;
 const tile=(i,inA)=>`<button class="tile${done&&inA?(V.kres==='ok'?' ok':' no'):''}" data-a="${inA?'kout':'kin'}" data-v="${i}" ${done?'disabled':''}>${tileTxt(it.tiles[i].t)}</button>`;
 const next=`<button class="btn wide" data-a="knext">${V.ki<V.kl.length-1?'Devam':'Birlikte adımına geç ›'}</button>`;
 return `<p class="q">🧩 ${N[me]}${suf(me)} sıra: cevabı kelimelerle kurun</p>
<div class="bub ${it.by?it.by+' pq':'n'}"><small>${it.by?N[it.by]+' 💬':l.npc[0]}</small>${it.npc}${it.npcTr?`<div class="t2">${it.npcTr}</div>`:''}</div>
${it.tr?`<p class="hint" style="margin:6px 4px 10px">Söylemek istediğiniz: <b>${it.tr}</b></p>`:''}
<div class="kans">${V.ka.length?V.ka.map(i=>tile(i,true)).join(''):'<span class="kph">Kelimelere sırayla dokunun</span>'}</div>
<div class="kpool">${it.tiles.map((_,i)=>used.has(i)?'':tile(i,false)).join('')}</div>
${me==='b'&&!done?'<p class="hint">Dikkat: aralarında kullanılmayacak tuzak kelimeler var.</p>':''}
${V.kres==='ok'?reactRow(`<b>Harika! 💗</b> ${it.t}`)+`<p class="spkq">Şimdi ${N[me]} sesli söylesin:</p>`+spk(it.t,it.alt,[me])+next
:V.kres==='no'?`<div class="fbx"><b>Sıra biraz karıştı</b><div class="fix"><span>Doğrusu</span>${it.t}</div></div><div class="row"><button class="btn soft" data-a="kretry">Bir daha dene</button><button class="btn" data-a="knext">Devam</button></div>`
:`<div class="row"><button class="btn soft" data-a="kclr" ${V.ka.length?'':'disabled'}>Temizle</button><button class="btn" data-a="kchk" ${V.ka.length?'':'disabled'}>Kontrol et</button></div>`}
<p class="count">${V.ki+1} / ${V.kl.length}</p>`}

/* ---------- Rol kartları: Birlikte adımında 6 satırlık mini senaryo ---------- */
function scriptCard(l){const k=V.sk,x=l.script[k],pv=k>0?l.script[k-1]:null;
 return `<div class="rk"><h3>💞 Rol kartları</h3><p class="hint" style="margin:2px 0 10px">Kısa bir sahne oynuyorsunuz. Sırası gelen, Türkçesine bakıp İngilizcesini söylesin.</p>
${pv?`<div class="rkprev"><small>${N[pv.who]} az önce:</small> “${pv.en}”</div>`:''}
<div class="rkline">${chr(x.who,'md',V.rv?'idle':'think')}<div><small>${N[x.who]} söylüyor</small><b>${x.tr}</b></div></div>
${V.rv?`<div class="sent sm">${x.en} <button class="chip" data-a="say" data-v="${sb(x.en,0,x.who)}">🔊</button></div>`:`<button class="btn soft wide" data-a="rv">İngilizcesini göster</button>`}
${spk(x.en,[],[x.who])}
<div class="dots">${l.script.map((_,i)=>`<i class="${i===k?'on':i<k?'done':''}"></i>`).join('')}</div></div>
<button class="btn wide" data-a="sk">${k<l.script.length-1?'Söyledim, sıradaki ›':'Senaryo bitti ›'}</button>`}

function level(){
const l=LV[V.id],pl=PL(l);let h='';
if(V.ho){app.innerHTML=lhead(`${l.e} ${l.t}`,Math.min(V.s,4))+hoCard(V.ho);return}
if(V.s===0){const w=W(V.id+V.i);srsSeen(w.id);
h=`${V.i===0?`<div class="greet">${pl.map(x=>chr(x,'sm')).join('')}<p><b>Let's go!</b> Hadi başlayalım 💞</p></div>`:''}${l.intro&&V.i===0?`<div class="trap">${l.intro}</div>`:''}<p class="q">Görsele bakın, 🔊 ile dinleyin ve kelimeyi birlikte sesli söyleyin.</p>${V.i===0?`<p class="hint" style="text-align:center;margin-top:0">Burada seçim yok, söyleyince <b>Sesli söyledik</b>'e dokunun. Şıklar <b>Hatırla</b> adımında; kelimeleri biliyorsanız alttaki <b>Biliyoruz, teste geç</b> ile hemen başlayın.</p>`:''}<div class="wcard"><div class="emo">${w.e}</div><div class="word">${w.w}</div><div class="trw">${w.tr}${w.lvl?` <span class="lvl">${w.lvl}</span>`:''}</div>${w.oku?`<div class="oku">Okunuşu: ${w.oku}</div>`:''}
<div class="row"><button class="ico" data-a="say" data-v="${sb(w.w)}" aria-label="Dinle">🔊</button><button class="ico" data-a="say" data-v="${sb(w.w,.6)}" aria-label="Yavaş dinle">🐢</button></div>
<div class="ex" style="margin-top:14px"><span>${w.ex}${w.exTr?`<span class="extr">${w.exTr}</span>`:''}</span><button class="ico" data-a="say" data-v="${sb(w.ex)}" aria-label="Cümleyi dinle">🔊</button></div>${w.note?`<div class="note">${w.note}</div>`:''}</div>
${spk(w.w,[],reactors())}
<div class="row">${V.i>0?`<button class="btn soft" data-a="wp">‹</button>`:''}<button class="btn" data-a="wn">Sesli söyledik ›</button></div><button class="skip" data-a="wskip">Biliyoruz, teste geç ›</button><p class="count">${V.i+1} / ${l.words.length}</p>`}
else if(V.s===1)h=quizBlock();
else if(V.s===2&&V.send)h=sceneEnd(l,pl);
else if(V.s===2){const sc=l.scene[V.t],me=sc.who,by=sc.by;
const bub=(c,who,t,tr,tools)=>`<div class="bub ${c}"><small>${who}</small>${t}${tr?`<div class="t2">${tr}</div>`:''}${tools||''}</div>`;
// Eşin sorduğu turlar (by): NPC yerine eşin balonu; geçmişte de öyle kalır
const lb=x=>x[0]==='n'?bub('n',l.npc[0],x[1]):x[0].length===2?bub(x[0][0]+' pq',N[x[0][0]]+' 💬',x[1]):bub(x[0],N[x[0]],x[1]);
// Uzun konuşmada sadece son karşılıklı konuşma görünür; öncesi bir dokunuşla açılır
const keep=2,old=V.log.length>keep&&!V.logAll?V.log.length-keep:0;
const lg=(old?`<button class="fold" data-a="logall">💬 Önceki konuşma (${old/2} tur) <span>göster ▸</span></button>`:'')+V.log.slice(old).map(lb).join('');
const showTr=V.tr||me==='m';
const cur=bub((by?by+' pq':'n')+' cur',by?N[by]+' 💬':l.npc[0],sc.npc,showTr?sc.npcTr:'',`<div class="bubtools"><button class="chip" data-a="say" data-v="${sb(sc.npc,0,by||'n')}">🔊 Dinle</button>${me==='b'?`<button class="chip" data-a="trt">TR</button>`:''}</div>`);
const best=bestOf(sc.opts),pick=V.got!=null?sc.opts[V.got]:null;
const mine=pick?bub(me+' mine',N[me],pick.t,pick.ok===true?(pick.tr||''):''):'';
const lastWrong=V.wr.length?sc.opts[V.wr[V.wr.length-1]]:null;
const base=w=>!pick&&me===w?'think':'idle';
const opts=V.so.map(i=>`<button class="opt ${V.wr.includes(i)?'no':''}" data-a="sa" data-v="${i}" ${V.wr.includes(i)?'disabled':''}>${sc.opts[i].t}</button>`).join('');
const hint=S.who==='biz'&&V.wr.length?(V.hint?hintBox(sc,me):`<button class="btn soft wide hintbtn" data-a="hint">💡 Eşinden ipucu</button>`):'';
let after='';
if(pick){after=pick.ok===true?`<div class="why"><b>${V.wr.length?'Şimdi oldu! 💗':'Harika! 💗'}</b>${pick.why||''}</div>`:kabBox(pick,best);
 if(lastWrong&&lastWrong.fix)after+=`<div class="fix wasfix"><span>Az önceki “${lastWrong.t}” yerine</span>${lastWrong.fix}</div>`;
 after+=`<p class="spkq">Şimdi ${N[me]} sesli söylesin:</p>${pick.ok===true?'':`<div class="sent sm">${best.t}</div>`}`+spk(best.t,sc.alt,[me]);
 after+=`<button class="btn wide" data-a="sn">${V.t<l.scene.length-1?'Devam':'Sahneyi bitir'}</button>`}
h=`<div class="stage">${fig(npc(l),l.npc[0])}${pl.map(w=>fig(chr(w,'md',base(w)),N[w])).join('')}</div>
<div class="log">${lg}${cur}${mine}</div>
${pick?after:`<p class="turn">Sıra ${N[me]}${suf(me)} ${me==='m'?'💗':'💜'}</p>${opts}${lastWrong?fbBox(lastWrong,''):''}${hint}${V.wr.length?'<p class="hint">Başka bir şıkkı deneyin. Bu cümle tekrar listenize eklendi.</p>':''}`}
<p class="count">${V.t+1} / ${l.scene.length}</p>`}
else if(V.s===3)h=kurBlock(l);
else if(V.s===4&&l.script&&V.sk<l.script.length)h=scriptCard(l);
else if(V.s===4)h=`<div class="duo"><div class="pair">${pl.map(w=>chr(w,'md')).join('')}</div><h3 style="font-size:22px">Birlikte görevi 💞</h3><p>${l.duo}</p></div><button class="btn wide" data-a="fin">Yaptık! +5 💗</button>`;
else h=`<div class="duo"><div class="pair">${pl.map(w=>chr(w,'md')).join('')}</div><div class="emo sm">${l.e}</div><h3 style="font-size:26px">${l.t} tamam!</h3><p>Ağacınız büyüdü. ${V.mist?`Bu bölümde ${V.mist} hata yaptınız; hepsi doğrularıyla Hata defterinde.`:'Hiç hata yapmadınız! 🌟'} Kelimeler birkaç gün sonra Tekrar'da karşınıza çıkacak.</p></div>${sugCard()}<button class="btn wide" data-a="home">Rotaya dön</button>`;
app.innerHTML=lhead(`${l.e} ${l.t}`,Math.min(V.s,4))+h}

function tl(){return `<div class="tl"><svg viewBox="0 0 340 170" role="img" aria-label="Zaman çizgisi"><line x1="16" y1="104" x2="318" y2="104" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/><path d="M312 98 L322 104 L312 110" fill="none" stroke="var(--mute)" stroke-width="3"/><line x1="290" y1="30" x2="290" y2="128" stroke="var(--plum)" stroke-width="2" stroke-dasharray="4 4"/><text x="290" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="var(--plum)">ŞİMDİ</text><text x="16" y="128" font-size="13" font-weight="700" fill="var(--mute)">Geçmiş</text>
<circle cx="70" cy="104" r="9" fill="#8f6bb8"/><text x="70" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Past Simple</text><text x="70" y="94" text-anchor="middle" font-size="11" fill="var(--mute)">bitti, zamanı belli</text>
<path d="M150 104 Q220 34 290 104" fill="none" stroke="var(--plum)" stroke-width="4"/><circle cx="150" cy="104" r="6" fill="var(--plum)"/><text x="214" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Present Perfect</text><text x="214" y="68" text-anchor="middle" font-size="11" fill="var(--mute)">geçmişten şimdiye uzanır</text><text x="170" y="160" text-anchor="middle" font-size="11" fill="var(--mute)">I started 6 years ago · I have worked here for 6 years</text></svg></div>`}

function gram(){const g=GR[V.id];let h;
if(V.k<0)h=`${g.tl?tl():''}<div class="rules">${g.rules.map((r,i)=>`<div class="rule r${i%3}"><h3>${r[0]}</h3><p>${r[1]}</p><p><b>${r[2]}</b></p><p>${r[3]}</p></div>`).join('')}</div>
<div class="trap">${g.trap}</div><button class="btn wide" data-a="gs">Alıştırmaya başla</button>`;
else if(V.k>=g.q.length)h=`<div class="duo"><div class="pair">${chr(gramWho()==='m'?'m':'b','md')}</div><div class="emo sm">${g.e}</div><h3 style="font-size:24px">${g.t} tamam!</h3><p>${fmtH(V.ok)} / ${g.q.length} doğru. ${V.ok<g.q.length?'Yanlışlar doğrularıyla Hata defterinde ve tekrar listesinde.':'Hepsi doğru! 🌟'}</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else{const q=g.q[V.k];
h=`<div class="sent">${q.s}</div>${choiceBlock(q.opts,V.go,'ga',t=>fillS(q.s,t))}<p class="count">${V.k+1} / ${g.q.length}</p>`}
app.innerHTML=lhead(`${g.e} ${g.t}`,-1)+(V.k<0?`<p class="q">${g.sub}</p>`:'')+h}

/* Tekrar: kelimeler + yanlış yapılan sahne cümleleri + gramer soruları */
function revItem(){const it=V.items[V.k];
if(it.k==='w')return quizBlock();
if(it.k==='s'){const l=LV[it.lid],sc=it.sc;
 return `<p class="q">${l.e} ${l.t} · ${N[sc.who]} ne demeli?</p><div class="bub ${sc.by?sc.by+' pq':'n'}"><small>${sc.by?N[sc.by]+' 💬':l.npc[0]}</small>${sc.npc}${sc.npcTr?`<div class="t2">${sc.npcTr}</div>`:''}<div class="bubtools"><button class="chip" data-a="say" data-v="${sb(sc.npc,0)}">🔊 Dinle</button></div></div>${choiceBlock(sc.opts,V.ro,'ra')}<p class="count">${V.k+1} / ${V.items.length}</p>`}
const g=GR[it.gid];
return `<p class="q">${g.e} ${g.t}</p><div class="sent">${it.q.s}</div>${choiceBlock(it.q.opts,V.ro,'ra',t=>fillS(it.q.s,t))}<p class="count">${V.k+1} / ${V.items.length}</p>`}
function rev(){let h;
if(!V.items.length)h=`<div class="duo"><div class="emo">🌿</div><h3 style="font-size:22px">Bugün tekrar edecek bir şey yok</h3><p>Yeni bir durağa geçin; öğrendiğiniz kelimeler ve yanlış yaptığınız cümleler doğru zamanda buraya geri gelir.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else if(V.k>=V.items.length)h=`<div class="duo"><div class="emo">💗</div><h3 style="font-size:22px">Tekrar bitti!</h3><p>Bildikleriniz daha uzun aralıklarla, unuttuklarınız yarın yine gelecek.</p></div><button class="btn wide" data-a="home">Rotaya dön</button>`;
else h=revItem();
app.innerHTML=lhead('🔁 Tekrar',-1)+h}
function prepRev(){const it=V.items[V.k];if(!it)return;V.ans=null;if(it.k==='w')setOpts(ALL);else V.ro=shuf(range((it.k==='s'?it.sc.opts:it.q.opts).length))}

/* Hata defteri */
// Kişinin (ya da herkesin) etiket toplamları, en sıktan aza
function errStats(who){const tally={};for(const w in S.errSum){if(who!=='all'&&w!==who)continue;for(const t in S.errSum[w])tally[t]=(tally[t]||0)+S.errSum[w][t]}return Object.entries(tally).sort((a,b)=>b[1]-a[1])}
const errTotal=who=>errStats(who).reduce((a,x)=>a+x[1],0);
function errs(){
const who=V.who||'all';const list=S.err.filter(e=>who==='all'||e.who===who);
const top=errStats(who),mx=top.length?top[0][1]:1;
const lw=top.length?lessonFor(who,top[0][0]):null;const lesson=lw&&top[0][1]>=3&&GR[lw]?lw:null;
const cnt=w=>errTotal(w);
const seg=[['all','Hepsi'],['b','Burak'],['m','Merve'],['biz','İkimiz']].map(x=>`<button class="${who===x[0]?'on':''}" data-a="ew" data-v="${x[0]}">${x[1]} <small>${cnt(x[0])}</small></button>`).join('');
const rows=list.slice(-20).reverse().map(e=>`<div class="err-row"><s>${e.said}</s>${e.fix?`<div class="fix"><span>Doğrusu</span>${e.fix}</div>`:''}<div class="meta">${tagChip(e.tag)}<small>${N[e.who]||''} · ${e.where}</small></div></div>`).join('');
app.innerHTML=lhead('📒 Hata defteri',-1)+`<div class="seg">${seg}</div>
${top.length?`<h3 class="h3">En sık hata türleri <small class="mute">(bugüne kadar)</small></h3><div class="tally">${top.slice(0,6).map(t=>`<div><span>${tagName(t[0])}</span><i style="--w:${Math.round(t[1]/mx*100)}%"></i><b>${t[1]}</b></div>`).join('')}</div>
${lesson?`<div class="sug"><b>💡 Öneri</b><p>En sık hata: “${tagName(top[0][0])}”. <b>${GR[lesson].e} ${GR[lesson].t}: ${GR[lesson].sub}</b> dersini tekrar etmek iyi gelir.</p><button class="btn" data-a="gram" data-v="${lesson}">Derse git</button></div>`:''}
<h3 class="h3">Son hatalar ve doğruları</h3>${rows}`:`<div class="duo"><div class="emo">🌷</div><p>${who==='all'?'Henüz hata yok.':N[who]+' için henüz hata yok.'} Yanlış yaptığınız her cevap burada doğrusuyla birlikte birikecek.</p></div>`}
${S.err.length?`<button class="btn soft wide" data-a="ecopy">📋 Hata raporunu kopyala</button><p class="hint" id="cpmsg">Raporu sohbetteki Claude'a yapıştırırsanız size özel alıştırmalar hazırlar.</p>`:''}`}

function report(){const by=['b','m','biz'].map(w=>{const n=errTotal(w);if(!n)return '';const t=errStats(w).slice(0,3).map(x=>`${tagName(x[0])} ${x[1]}`).join(', ');return `${N[w]}: toplam ${n} hata (en sık: ${t})`}).filter(Boolean);
return `Burak & Merve English hata raporu (${new Date().toLocaleDateString('tr-TR')})\n${by.join('\n')}\n\nSon hatalar:\n`+S.err.slice(-60).map(e=>`[${N[e.who]||e.who}] [${tagName(e.tag)}] ${e.where}: "${e.said}"${e.fix?` → "${e.fix}"`:''}`).join('\n')}
function copyText(txt,done){const fallback=()=>{try{const t=document.createElement('textarea');t.value=txt;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();t.setSelectionRange(0,txt.length);const ok=document.execCommand('copy');t.remove();done(ok)}catch(e){done(false)}};
try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(()=>done(true),fallback);else fallback()}catch(e){fallback()}}

function render(){SAY=[];SPKT=[];SPKG++;try{if(SPK.listening&&SPK.listening())SPK.stopListen();if(SPK.recording&&SPK.recording())SPK.stopRecord()}catch(e){}
if(V.n==='who')whoPick();else if(V.n==='home')home();else if(V.n==='lv')level();else if(V.n==='gram')gram();else if(V.n==='errs')errs();else if(V.n==='guide')guide();else rev();
CH.mount();save()}
const cheer=(ws,ok)=>{ws.forEach(w=>CH.react(w,ok?'happy':'oops'));ok?SND.ok():SND.no()};
const top=()=>window.scrollTo({top:0});
// Bir öğeyi ekranda göster: start=true ise üstte (karakterler hemen üstünde kalsın diye biraz boşluk), değilse görünür olacak kadar
function focusEl(sel,start){const el=document.querySelector(sel);if(!el)return;
 const r=el.getBoundingClientRect(),y=window.scrollY;
 if(start){window.scrollTo({top:Math.max(0,y+r.top-90)});return}
 if(r.bottom>innerHeight-20||r.top<0)window.scrollTo({top:Math.max(0,y+r.top-Math.max(80,innerHeight*.25)),behavior:'smooth'})}
function newTurn(){V.logAll=false;V.got=null;V.wr=[];V.tr=false;V.sugNow=null;V.hint=false;V.first=false;V.so=shuf(range(LV[V.id].scene[V.t].opts.length))}

const A={
home(){if(V.n==='lv'&&V.s>=1&&V.s<=4&&!S.done[V.id]&&!confirm('Bölümden çıkılsın mı? Bu bölümde kaldığınız yer kaydedilmez (kalpler ve hatalar kayıtlı kalır).'))return;
 if(V.n==='gram'&&V.k>=0&&V.k<(GR[V.id]?GR[V.id].q.length:0)&&!confirm('Dersten çıkılsın mı? Kaldığınız soru kaydedilmez.'))return;
 V={n:'home'};render();top()},
who(){V={n:'who'};render();top()},
setwho(w){S.who=w;if(w==='biz'&&!S.seenGuide){S.seenGuide=true;V={n:'guide'};render();top();return}V={n:'home'};render();top();(w==='biz'?['m','b']:[w]).forEach(x=>CH.react(x,'wave'))},
open(id){V={n:'lv',id,s:0,i:0,mist:0};render();top();PL(LV[id]).forEach(w=>CH.react(w,'wave'))},
photo(w){document.getElementById('f'+w).click()},
say(i){const s=SAY[+i];if(s)say(s[0],s[1],s[2])},
mic(i){const T=SPKT[+i];if(!T)return;const b=spkBtn(i,'mic'),g=SPKG;
 if(SPK.listening()){SPK.stopListen();return}
 if(SPK.recording())SPK.stopRecord();
 if(b){b.textContent='👂 Dinliyorum… bitince dokunun';b.classList.add('on')}
 spkSet(+i,'<p class="hint">Mikrofon açılıyor…</p>');
 const live=(h,d)=>{if(g!==SPKG)return;const o=spkOut(i);if(o)o.innerHTML=`<p class="hint">${h}</p>${d?`<small class="spkdbg">${esc(d)}</small>`:''}`};
 SPK.listen(res=>{if(g!==SPKG)return;const b2=spkBtn(i,'mic');if(b2){b2.textContent='🎤 Tekrar söyle';b2.classList.remove('on')}
  if(res.error){if(res.error==='not-allowed'||res.error==='service-not-allowed'||res.error==='unsupported'){micOff=true;if(b2)b2.remove()}
   spkSet(+i,`<p class="hint">🎤 ${SPKERR[res.error]||'Ses tanınamadı. Tekrar deneyin ya da sesli söyleyip devam edin.'}</p><small class="spkdbg">Durum: ${esc(res.error)}</small>`);return}
  spkResult(+i,SPK.compare([T.t,...T.alts],res.heard))},
 (st,txt)=>{if(st==='start')live('Şimdi İngilizce söyleyin 🎤','Durum: dinleme başladı');
  else if(st==='audio')live('Şimdi İngilizce söyleyin 🎤','Durum: mikrofon açık');
  else if(st==='speech')live('Sizi duyuyorum… 👂','Durum: ses algılandı');
  else if(st==='wait')live('Bir saniye, önceki dinleme kapanıyor…','Durum: bekleniyor');
  else if(st==='retry')live('Bir saniye, mikrofonu yeniden açıyorum…','Durum: yeniden deneniyor');
  else if(st==='partial')live('Sizi duyuyorum… bitince düğmeye dokunun 👂','Duyduğum: “'+txt+'”')})},
rec(i){const T=SPKT[+i];if(!T)return;SPK.unlock();const g=SPKG;
 if(SPK.recording()){SPK.stopRecord();return}
 if(SPK.listening())SPK.stopListen();
 const b=spkBtn(i,'rec');
 const resBox=(msg)=>`<div class="spkres"><b>${msg}</b><div class="spkbtns"><button class="chip" data-a="spksay" data-v="${i}">🔊 Doğrusu</button><button class="chip" data-a="spkme" data-v="${i}">▶️ Benim sesim</button></div><small class="spkdbg">Kayıt: ${esc(SPK.info())}</small></div>`;
 SPK.record(url=>{if(g!==SPKG)return;const b2=spkBtn(i,'rec');if(b2){b2.textContent='🎧 Tekrar kaydet';b2.classList.remove('on')}
   spkSet(+i,resBox('Önce doğrusu, sonra siz 👂'));
   say(T.t,.92,(T.who||[])[0],()=>setTimeout(()=>{if(g!==SPKG)return;SPK.play(url,(ok,why)=>{if(g!==SPKG||ok)return;
     spkSet(+i,resBox('Kaydınız hazır: dinlemek için ▶️ Benim sesim\'e dokunun')+`<small class="spkdbg">Otomatik çalmadı: ${esc(why||'')}</small>`)})},300))},
  err=>{if(g!==SPKG)return;const b2=spkBtn(i,'rec');if(b2){b2.textContent='🎧 Kendini dinle';b2.classList.remove('on')}
   if(err==='not-allowed'||err==='unsupported'){recOff=true;if(b2)b2.remove()}
   spkSet(+i,`<p class="hint">🎧 ${SPKERR[err]||'Kayıt yapılamadı. Sesli söyleyip devam edin.'}</p><small class="spkdbg">Durum: ${esc(err)}${SPK.info()?' · '+esc(SPK.info()):''}</small>`)},
  ()=>{if(g!==SPKG)return;const b2=spkBtn(i,'rec');if(b2){b2.textContent='⏹ Bitir (kaydediliyor…)';b2.classList.add('on')}
   const o=spkOut(i);if(o)o.innerHTML='<p class="hint">Kaydediyorum: söyleyin, bitince ⏹ dokunun 🎙️</p>'});
 if(b)b.textContent='⏳ Mikrofon açılıyor…';
 spkSet(+i,'<p class="hint">Mikrofon açılıyor…</p>')},
spksay(i){const T=SPKT[+i];if(T)say(T.t,.92,(T.who||[])[0])},
spkme(i){const u=SPK.lastUrl();if(!u)return;SPK.play(u,(ok,why)=>{if(ok)return;const o=spkOut(i);if(o)o.insertAdjacentHTML('beforeend',`<small class="spkdbg">Çalınamadı: ${esc(why||'')}</small>`)})},
mute(){S.mute=!S.mute;SND.setMuted(S.mute);render();if(!S.mute)SND.ok()},
wn(){const l=LV[V.id];if(V.i<l.words.length-1){V.i++;render();top()}else A.step(1)},
// Kelimeleri atla: hepsi tekrar listesine girsin, Hatırla adımı başlasın
wskip(){LV[V.id].words.forEach((w,i)=>srsSeen(V.id+i));A.step(1)},
step(k){k=+k;const l=LV[V.id];V.sugNow=null;V.ho=null;V.lastWho=null;V.spk=null;
 if(k===0){V.s=0;V.i=0;render();top()}
 else if(k===1){V.s=1;V.k=0;const pool=ALL.filter(x=>x.lid===V.id);V.items=shuf(pool);setOpts(pool);render();top()}
 else if(k===2){V.s=2;V.t=0;V.log=[];V.sum={};V.send=false;V.bonus=false;newTurn();const s0=l.scene[0];V.lastWho=s0.who;render();top();PL(l).forEach(w=>CH.react(w,'wave'));say(s0.npc,0,s0.by||'n')}
 else if(k===3){V.s=3;V.kl=kurItems(l);V.ki=0;kurReset();if(!V.kl.length){A.step(4);return}V.lastWho=V.kl[0].who;render();top()}
 else{V.s=4;V.sk=0;V.rv=false;V.lastWho=l.script&&l.script[0]?l.script[0].who:null;render();top()}},
wp(){V.i--;render()},
qa(i){i=+i;if(V.ans!=null)return;const it=V.items[V.k],ok=V.opts[i].id===it.id,who=quizWho();V.ans=i;srs(it.id,ok);
 if(ok){addH(who,1);stat(who,true)}else{V.mist=(V.mist||0)+1;logErr(who,'kelime',`${LV[it.lid].t} · kelime`,`${it.e} → ${V.opts[i].w}`,`${it.e} = ${it.w} (${it.tr})`)}
 say(it.w);render();cheer(V.n==='lv'&&S.who==='biz'?[who]:reactors(),ok)},
qn(){V.k++;V.sugNow=null;
 if(V.n==='rev'){prepRev();render();top();return}
 if(V.k<V.items.length){setOpts(ALL.filter(x=>x.lid===V.id));render();top()}
 else A.step(2)},
sa(i){i=+i;const l=LV[V.id],sc=l.scene[V.t],o=sc.opts[i],me=sc.who,who=actor(me);
 if(o.ok){V.got=i;const first=!V.wr.length;V.first=first;if(first){addH(who,o.ok===true?1:.5);stat(who,true)}render();focusEl('.bub.mine');cheer([me],true);say(o.t,0,me)}
 else{V.wr.push(i);V.mist++;logErr(who,o.tag,`${l.t} · tur ${V.t+1}`,o.t,o.fix||bestOf(sc.opts).t);srs(sid(V.id,sc),false);render();focusEl('.fbx');cheer([me],false)}},
sn(){const l=LV[V.id],sc=l.scene[V.t],who=actor(sc.who);
 const sm=V.sum[who]||(V.sum[who]={n:0,ok:0});sm.n++;if(V.first)sm.ok++;
 V.log.push([sc.by?sc.by+'q':'n',sc.npc],[sc.who,sc.opts[V.got].t]);V.spk=null;
 if(V.t<l.scene.length-1){V.t++;newTurn();const nx=l.scene[V.t];turnTo(nx.who,[nx.npc,0,nx.by||'n'])}
 else{V.send=true;const ws=Object.keys(V.sum);
  // Takım bonusu: İkimiz modunda ikiniz de kendi turlarınızın hepsini ilk denemede bildiyseniz
  if(S.who==='biz'&&ws.includes('m')&&ws.includes('b')&&ws.every(w=>V.sum[w].ok===V.sum[w].n)&&!V.bonus){V.bonus=true;S.hearts+=3}
  render();top();setTimeout(()=>{PL(l).forEach(w=>CH.react(w,'happy',1800));SND.win()},200)}},
hint(){V.hint=true;render();focusEl('.hintbox')},
logall(){V.logAll=true;render()},
hok(){const w=V.ho;V.ho=null;if(w)V.lastWho=w;const sa=V.hoSay;V.hoSay=null;render();if(V.s===2)focusEl('.bub.cur',true);else top();if(sa)say(...sa)},
hooff(){S.ho=false;A.hok()},
hotog(){S.ho=S.ho===false;render()},
unf(k){UNF[k]=!UNF[k];render()},
kin(i){if(V.kres)return;V.ka.push(+i);render()},
kout(i){if(V.kres)return;V.ka=V.ka.filter(x=>x!==+i);render()},
kclr(){V.ka=[];render()},
kchk(){const l=LV[V.id],it=V.kl[V.ki],who=actor(it.who),ok=kurOk(it);V.kres=ok?'ok':'no';
 if(ok){if(!V.ktried){addH(who,1);stat(who,true)}render();cheer([it.who],true);say(it.t,0,it.who)}
 else{if(!V.ktried){V.mist++;logErr(who,'kelime-sirasi',`${l.t} · cümle kur`,V.ka.map(i=>it.tiles[i].t).join(' '),it.t)}V.ktried=true;render();cheer([it.who],false)}},
kretry(){V.ka=[];V.kres=null;V.spk=null;render()},
knext(){V.ki++;const t=V.ktried;kurReset();V.ktried=false;if(V.ki<V.kl.length)turnTo(V.kl[V.ki].who);else A.step(4)},
rv(){V.rv=true;const x=LV[V.id].script[V.sk];render();say(x.en,0,x.who)},
sk(){const l=LV[V.id];V.sk++;V.rv=false;V.spk=null;if(V.sk<l.script.length)V.lastWho=l.script[V.sk].who;render();top()},
trt(){V.tr=!V.tr;render()},
fin(){S.done[V.id]=true;S.hearts+=5;V.s=5;render();top();const l=LV[V.id];setTimeout(()=>{PL(l).forEach(w=>CH.react(w,'happy'));SND.win()},250)},
gram(id){S.sug=S.sug.filter(x=>x.lesson!==id);V={n:'gram',id,k:-1,ok:0};render();top()},
gs(){V.k=0;V.go=shuf(range(GR[V.id].q[0].opts.length));V.ans=null;V.sugNow=null;render();top()},
ga(i){i=+i;if(V.ans!=null)return;const g=GR[V.id],q=g.q[V.k],o=q.opts[i],who=gramWho();V.ans=i;
 if(o.ok===true){addH(who,1);V.ok++;stat(who,true)}
 else if(o.ok==='kabul'){addH(who,.5);V.ok+=.5;stat(who,true)}
 else{logErr(who,o.tag,`${g.t} · soru ${V.k+1}`,fillS(q.s,o.t),fillS(q.s,bestOf(q.opts).t));srs(gid(V.id,q),false)}
 render();cheer([who==='m'?'m':'b'],!!o.ok)},
gn(){const g=GR[V.id];V.k++;V.ans=null;V.sugNow=null;const end=V.k>=g.q.length;
 if(!end)V.go=shuf(range(g.q[V.k].opts.length));else if(!S.done[V.id]){S.done[V.id]=true;S.hearts+=5}
 render();top();if(end)setTimeout(()=>{CH.react(gramWho()==='m'?'m':'b','happy');SND.win()},250)},
rev(){V={n:'rev',k:0,items:shuf(due()).slice(0,15)};prepRev();render();top()},
ra(i){i=+i;if(V.ans!=null)return;const it=V.items[V.k],sc=it.k==='s'?it.sc:null,opts=sc?sc.opts:it.q.opts,o=opts[i];V.ans=i;
 const who=sc?actor(sc.who):gramWho(it.gid);
 srs(it.id,o.ok===true);
 if(o.ok){addH(who,o.ok===true?1:.5);stat(who,true)}
 else{const best=bestOf(opts);if(sc)logErr(who,o.tag,`Tekrar · ${LV[it.lid].t}`,o.t,o.fix||best.t);else logErr(who,o.tag,`Tekrar · ${GR[it.gid].t}`,fillS(it.q.s,o.t),fillS(it.q.s,best.t))}
 render();cheer(reactors(),!!o.ok)},
guide(){V={n:'guide'};render();top()},
errs(){V={n:'errs',who:S.who==='biz'?'all':S.who};render();top()},
ew(w){V.who=w;render()},
sugx(){S.sug.shift();render()},
ecopy(){const txt=report();copyText(txt,ok=>{const m=document.getElementById('cpmsg');if(!m)return;
 if(ok){m.textContent='Kopyalandı! Sohbetteki Claude\'a yapıştırabilirsiniz.';return}
 // Kopyalanamazsa rapor elle seçilebilen bir kutuda görünsün
 m.innerHTML='Otomatik kopyalanamadı. Kutuya basılı tutup <b>Tümünü Seç → Kopyala</b> yapın:<textarea class="rep" readonly rows="8"></textarea>';
 const t=m.querySelector('textarea');t.value=txt;t.focus();t.select()})}
};

app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(f)f(b.dataset.v)});
['b','m'].forEach(w=>document.getElementById('f'+w).addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),z=240,m=Math.min(img.width,img.height);c.width=c.height=z;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,z,z);P[w]=c.toDataURL('image/jpeg',.82);try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(err){}render()};img.src=r.result};r.readAsDataURL(f);e.target.value=''}));

/* Kayıtlı veriyi yükle ve yeni şemaya taşı (hiçbir şey silinmez, sadece eksik alanlar eklenir) */
function start(d){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
try{P=JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){P={}}
const base=(d&&d.hearts!=null)?d:(s||{});
S=Object.assign({hearts:0,done:{},srs:{},mute:false,err:[],stat:{},sug:[],who:'biz',ph:{b:0,m:0},ho:true},base);
if(!S.ph||typeof S.ph!=='object')S.ph={b:0,m:0};
if(S.done.gram){S.done.g1=true;delete S.done.gram}
if(!Array.isArray(S.err))S.err=[];
S.err=S.err.filter(e=>e&&typeof e==='object').map(e=>Object.assign({who:'biz',tag:'diger',where:'',said:'',fix:'',d:day()},e));
// Toplamlar yoksa mevcut kayıtlardan oluştur
if(!S.errSum||typeof S.errSum!=='object'){S.errSum={};S.err.forEach(e=>{const m=S.errSum[e.who]||(S.errSum[e.who]={});m[e.tag]=(m[e.tag]||0)+1})}
if(!Array.isArray(S.sug))S.sug=[];
if(!S.stat||typeof S.stat!=='object')S.stat={};
if(!N[S.who])S.who='biz';
if(typeof S.hearts!=='number'||isNaN(S.hearts))S.hearts=+S.hearts||0;
S.v=2;
SND.setMuted(S.mute);
CH.onChange(()=>{if(S)render()});
V={n:'who'};render()}
try{window.speechSynthesis&&window.speechSynthesis.getVoices()}catch(e){}
if(!C){app.innerHTML='<p>İçerik dosyası yüklenemedi. Sayfayı yenileyin.</p>'}
else{window.claude?.hot?.snapshot?.(()=>S);
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{})}
}
