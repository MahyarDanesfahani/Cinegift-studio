(()=>{'use strict';
const $=id=>document.getElementById(id),M='https://assets.mixkit.co/videos/';
const film=(id,title,clip,font,c,at,tags)=>({id,title,font,c,at,tags:tags.split('|'),src:clip?[`videos/${id}.mp4`,`${M}${clip}/${clip}-720.mp4`,`${M}${clip}/${clip}-360.mp4`]:['wide.mp4'],tall:clip?null:'tall.mp4'});
const FILMS=[
film('love','عاشقانه',51644,1,'#ff9db5',2.5,'عشق|عاشق|دوستت|قلب|همسر|آغوش|love|heart|حب|احبك|قلبي|aşk|seviyorum|kalp'),
film('birthday','تولد و شادی',5109,2,'#ffd23f',2,'تولد|مبارک|تبریک|جشن|شادی|خوشحال|birthday|happy|ميلاد|مبروك|فرح|doğum|kutlu|mutlu'),
film('missing','دلتنگی و خاطره',18308,3,'#bcd8ff',2.5,'دلتنگ|دلم تنگ|دوری|خاطره|یادته|قدیم|miss|remember|اشتقت|غياب|ذكرى|özledim|hasret'),
film('hope','امید و شروع تازه',25375,2,'#ffe0a0',2.5,'امید|شروع|آینده|آرزو|فردا|موفق|hope|future|امل|مستقبل|نجاح|umut|gelecek|başarı'),
film('thanks','قدردانی',18309,1,'#fff0a8',2.5,'ممنون|مرسی|سپاس|تشکر|زحمت|مادر|پدر|thank|شكرا|امي|ابي|teşekkür|anne|baba'),
film('calm','آرامش',18312,0,'#b7e8e0',2.5,'آرامش|آروم|سکوت|نفس|امنیت|calm|peace|هدوء|سلام|huzur|sakin'),
film('courage','شجاعت و قدرت',47948,0,'#d8c4ff',2,'شجاعت|قوی|قدرت|سختی|مقاومت|پیروز|brave|strong|شجاع|قوة|صمود|cesaret|güçlü'),
film('moon','شب مهتابی',0,0,'#ffd98a',5.75,'ماه|شب|رویا|عید|moon|night|قمر|ليل|حلم|ay ışığı|gece|rüya')];
const EN={'love': 'Love~حب~Aşk', 'birthday': 'Birthday & joy~عيد ميلاد وفرح~Doğum günü', 'missing': 'Missing you~اشتياق وذكريات~Özlem', 'hope': 'Hope~أمل وبداية جديدة~Umut', 'thanks': 'Gratitude~امتنان~Teşekkür', 'calm': 'Calm~هدوء~Huzur', 'courage': 'Courage~شجاعة وقوة~Cesaret', 'moon': 'Moonlit night~ليلة مقمرة~Mehtaplı gece'};
const title=f=>{const i=['en','ar','tr'].indexOf(I18N.lang);return i<0?f.title:EN[f.id].split('~')[i]};
for(const [id,clip,font,c,fa,names,tags] of [
['friendship',5891,2,'#ffc98b','رفاقت','Friendship~صداقة~Dostluk','رفیق|دوست صمیمی|رفاقت|friend|صديق|dost|arkadaş'],
['oldtimes',33969,3,'#f0c9a0','رفاقت قدیمی','Old times~أيام زمان~Eski günler','سالها|قدیمی|years|زمان|yıllar'],
['freedom',36992,2,'#ffb36b','رهایی و هیجان','Freedom~حرية وانطلاق~Özgürlük','آزاد|هیجان|سفر|free|adventure|حرية|özgür|macera'],
['support',15822,0,'#cfe6ff','کنارتم','I am with you~أنا معك~Yanındayım','کنارتم|پشتتم|همراهتم|with you|معك|yanında'],
['gathering',42716,1,'#ffd9a0','دورهمی و جشن','Celebration~احتفال~Kutlama','دورهمی|مهمونی|party|cheers|حفلة|parti'],
['home',12134,1,'#ffc2a8','خانواده و خانه','Home & family~البيت والعائلة~Ev ve aile','خانواده|خونه|خواهر|برادر|family|home|عائلة|aile'],
['sorry',12132,3,'#d6c8ff','دلجویی','Sorry~اعتذار~Özür','ببخش|متاسفم|شرمنده|sorry|forgive|آسف|سامحني|özür|affet'],
['journey',32616,0,'#d9e8a8','هم‌قدم','Side by side~خطوة بخطوة~Yan yana','هم‌قدم|همسفر|مسیر|together|journey|طريق|birlikte|yol']]){FILMS.push(film(id,fa,clip,font,c,2.5,tags));EN[id]=names}
const thumb=u=>u?u.replace(/-720\.mp4$/,'-thumb-360-0.jpg'):'';
const FONTS=[['رقعه','Ruqaa,Marcellus'],['خوشنویسی','"Great Vibes",Gulzar'],['جشن','Lalezar'],['کلاسیک','Amiri']];
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return typeof o.name==='string'?o:null}catch{return null}};
const BG={gold:'radial-gradient(circle at 50% 35%,#8a6a35,#2b1e14 45%,#0b0809 80%)',dream:'radial-gradient(circle at 50% 35%,#b18da9,#5d526f 42%,#151b2a 80%)',retro:'radial-gradient(circle at 50% 35%,#a87b4d,#614a3d 42%,#171a1a 80%)'};
function scene(box,v,style,list){const photo=style==='photo',bg=photo?`linear-gradient(#0005,#0008),url(${thumb(list[1])}) center/cover,${BG.gold}`:BG[style];v.hidden=!!bg;box.style.background=bg||'#000';if(v.hidden)v.pause();else load(v,list)}
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ');
const byId=id=>FILMS.find(f=>f.id===id)||FILMS[0],fontOf=i=>(FONTS[i]||FONTS[0])[1]+',serif';
function load(v,list){if(v.dataset.src===list[0])return;v.dataset.src=list[0];let i=0;v.onerror=()=>{if(++i<list.length)v.src=list[i]};v.src=list[0]}
let current=byId('love'),manual=false,gift=null,timer,raf,AC;
const toast=m=>{const e=$('toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2600)};
const style=()=>document.querySelector('input[name=style]:checked').value;
let strokes=[],points=0,drawing=null;
const packSig=()=>strokes.map(s=>btoa(String.fromCharCode(...s))).join('.');
function drawSig(el,data){let h='';try{for(const part of String(data||'').split('.').slice(0,80)){if(!part)continue;const b=[...atob(part)].map(c=>c.charCodeAt(0));let d='M'+b[0]+' '+b[1]+'l0 .1L';for(let i=0;i+1<b.length;i+=2)d+=b[i]+' '+b[i+1]+' ';h+=`<path d="${d}" pathLength="1"/>`}}catch{}el.innerHTML=h;el.style.display=h?'':'none'}
function signature(){const c=$('sigPad'),x=c.getContext('2d');x.strokeStyle='#f3dca0';x.lineWidth=4;x.lineCap=x.lineJoin='round';
 const at=e=>{const r=c.getBoundingClientRect(),k=(v,m)=>Math.round(Math.min(m,Math.max(0,v*m)));return[k((e.clientX-r.left)/r.width,255),k((e.clientY-r.top)/r.height,100)]};
 c.onpointerdown=e=>{if(points>=320)return;c.setPointerCapture(e.pointerId);const p=at(e);drawing=[...p];strokes.push(drawing);points++;x.beginPath();x.moveTo(p[0]*2,p[1]*2);x.lineTo(p[0]*2,p[1]*2+.1);x.stroke()};
 c.onpointermove=e=>{if(!drawing||points>=320)return;const p=at(e),n=drawing.length;if(Math.hypot(p[0]-drawing[n-2],p[1]-drawing[n-1])<3)return;x.beginPath();x.moveTo(drawing[n-2]*2,drawing[n-1]*2);x.lineTo(p[0]*2,p[1]*2);x.stroke();drawing.push(...p);points++};
 const end=()=>{if(!drawing)return;drawing=null;$('matchResults').hidden=true;$('matchPlaceholder').hidden=false;preview()};c.onpointerup=c.onpointercancel=end;
 $('sigClear').onclick=()=>{strokes=[];points=0;x.clearRect(0,0,c.width,c.height);$('matchResults').hidden=true;$('matchPlaceholder').hidden=false;preview()}}
function preview(){
 drawSig($('previewMessageSig'),packSig());
 const name=$('recipient').value.trim()||I18N.t('name');
 $('previewName').textContent=name;$('previewName').style.fontFamily=fontOf(+$('font').value);
 $('previewMessage').textContent=$('feelingText').value.trim()||I18N.t('msg');
 $('previewCredit').textContent=$('sender').value.trim()?I18N.t('from')+$('sender').value.trim():'';
 const s=$('previewScreen');s.style.setProperty('--c',current.c);
 const pv=$('previewVideo');scene(s,pv,style(),current.src);if(!pv.hidden)pv.play().catch(()=>{});$('filmName').textContent=pv.hidden?'':title(current);
 document.querySelectorAll('.style-option').forEach(o=>o.classList.toggle('selected',o.firstElementChild.checked));
}
function choose(f){current=f;$('font').value=f.font;document.querySelectorAll('#moodChips button').forEach(b=>b.classList.toggle('active',b.dataset.mood===f.id));preview()}
const link=()=>location.href.split('#')[0]+'#gift='+enc(gift);
function create(e){
 e.preventDefault();const name=$('recipient').value.trim(),words=$('feelingText').value.trim();if(!name||!words)return toast(I18N.t('need'));
 gift={name,words,from:$('sender').value.trim(),style:style(),filmId:current.id,font:+$('font').value,lang:I18N.lang,sig:packSig()};
 $('matchPlaceholder').hidden=true;const r=$('matchResults');r.hidden=false;
 r.innerHTML=`<div class="share-panel"><div><b>${I18N.t('ready')}</b><button type="button" id="copy" class="copy-gift">${I18N.t('copy')}</button> <button type="button" id="see" class="copy-gift">${I18N.t('see')}</button></div><div id="qr" class="gift-qr" style="width:120px;background:#fff;padding:8px"></div></div>`;
 const q=qrcode(0,'L');q.addData(link());q.make();$('qr').innerHTML=q.createSvgTag({cellSize:3,margin:0,scalable:true});
 $('copy').onclick=()=>navigator.clipboard.writeText(link()).then(()=>toast(I18N.t('copied')),()=>prompt('لینک',link()));
 $('see').onclick=show;r.scrollIntoView({behavior:'smooth',block:'center'});
}
function reset(){cancelAnimationFrame(raf);clearTimeout(timer);const c=$('fx');c.getContext('2d').clearRect(0,0,c.width,c.height);document.querySelector('.viewer-content').classList.remove('show')}
function show(){
 const f=byId(gift.filmId),v=$('viewerVideo'),sc=$('viewerScene');reset();
 sc.style.setProperty('--c',f.c);
 $('viewerName').textContent=gift.name;$('viewerName').style.fontFamily=fontOf(gift.font??f.font);$('viewerWords').textContent=gift.words;drawSig($('viewerWordsSig'),gift.sig);$('viewerFrom').textContent=gift.from?I18N.t('from')+gift.from:'';$('viewerEyebrow').textContent=I18N.t('foryou');
 scene(sc,v,gift.style,f.tall&&innerWidth<innerHeight?[f.tall]:f.src);$('giftViewer').hidden=false;$('openBtn').hidden=false;document.body.style.overflow='hidden';$('previewVideo').pause();
}
function burst(){
 const c=$('fx'),x=c.getContext('2d'),n=$('viewerName');c.width=c.clientWidth;c.height=c.clientHeight;
 const max=c.width*.85;n.style.fontSize='';if(n.offsetWidth>max)n.style.fontSize=parseFloat(getComputedStyle(n).fontSize)*max/n.offsetWidth+'px';
 const r=n.getBoundingClientRect(),o=c.getBoundingClientRect(),t0=performance.now(),col=byId(gift.filmId).c;
 const P=Array.from({length:240},()=>({x:r.left-o.left+Math.random()*r.width,y:r.top-o.top+Math.random()*r.height,a:Math.random()*6.3,d:80+Math.random()*420,s:.8+Math.random()*2.4}));
 (function draw(now){const t=Math.max(0,(now-t0)/1000),u=Math.min(1,t/1.8),b=(1-u)**3;x.clearRect(0,0,c.width,c.height);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=8;for(const p of P){x.globalAlpha=Math.max(0,Math.min(1,3.2-t))*u;x.beginPath();x.arc(p.x+Math.cos(p.a+u*3)*p.d*b,p.y+Math.sin(p.a+u*3)*p.d*b,p.s,0,7);x.fill()}if(t<3.2)raf=requestAnimationFrame(draw)})(t0);
}
function chime(){[523,659,784,988,1047].forEach((hz,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.28;o.frequency.value=hz;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+2)})}
function play(){
 reset();$('openBtn').hidden=true;const v=$('viewerVideo'),f=byId(gift.filmId);AC=AC||new AudioContext();AC.resume();if(!v.hidden){v.currentTime=0;v.play().catch(()=>{})}
 timer=setTimeout(()=>{document.querySelector('.viewer-content').classList.add('show');burst();chime()},v.hidden?600:f.at*1000);
}
function close(){reset();$('viewerVideo').pause();$('giftViewer').hidden=true;document.body.style.overflow='';if(!$('previewVideo').hidden)$('previewVideo').play().catch(()=>{});if(location.hash.startsWith('#gift='))history.replaceState(null,'',location.pathname+location.search)}
FONTS.forEach((f,i)=>$('font').add(new Option(f[0],i)));
for(const f of FILMS){const b=document.createElement('button');b.type='button';b.dataset.mood=f.id;b.textContent=title(f);b.onclick=()=>{manual=true;choose(f)};$('moodChips').append(b)}
$('giftForm').oninput=e=>{$('matchResults').hidden=true;$('matchPlaceholder').hidden=false;
 if(e.target.id==='feelingText'&&!manual){const t=norm(e.target.value),top=FILMS.map(f=>[f.tags.filter(w=>t.includes(norm(w))).length,f]).sort((a,b)=>b[0]-a[0])[0];if(top[0]&&top[1]!==current)return choose(top[1])}preview()};
$('giftForm').onsubmit=create;
$('libraryToggle').onclick=()=>{const g=$('libraryGrid');if(!g.children.length)for(const f of FILMS){const d=document.createElement('button');d.type='button';d.className='library-item';d.innerHTML=`<div class="mood-swatch"><video muted loop playsinline preload="metadata"></video></div><b>${title(f)}</b>`;const v=d.querySelector('video');v.poster=thumb(f.src[1]);v.preload=f.src[1]?'none':'metadata';load(v,f.src);d.onpointerenter=()=>v.play().catch(()=>{});d.onpointerleave=()=>v.pause();d.onclick=()=>{manual=true;choose(f);$('libraryDialog').close();$('create').scrollIntoView()};g.append(d)}$('libraryDialog').showModal()};
$('libraryClose').onclick=()=>$('libraryDialog').close();
$('openBtn').onclick=$('replayBtn').onclick=play;$('viewerClose').onclick=close;
$('shareBtn').onclick=()=>navigator.share?navigator.share({url:link()}).catch(()=>{}):navigator.clipboard.writeText(link()).then(()=>toast(I18N.t('copied')));
$('menuBtn').onclick=()=>document.querySelector('.topbar nav').classList.toggle('open');
function language(l,save){I18N.apply(l,save);$('lang').value=I18N.lang;
 [...$('font').options].forEach((o,i)=>o.text=[['رقعه','Ruqaa','رقعة','Rika'],['خوشنویسی','Script','خط يدوي','El yazısı'],['جشن','Festive','احتفالي','Şenlikli'],['کلاسیک','Classic','كلاسيكي','Klasik']][i][['fa','en','ar','tr'].indexOf(I18N.lang)]);
 [...$('moodChips').children].forEach(b=>b.textContent=title(byId(b.dataset.mood)));$('libraryGrid').innerHTML='';$('matchResults').hidden=true;$('matchPlaceholder').hidden=false;preview()}
$('lang').onchange=e=>language(e.target.value,true);
signature();choose(current);
const m=location.hash.match(/^#gift=([\w-]+)$/);if(m&&(gift=dec(m[1]))){language(gift.lang||'fa');show()}else language(I18N.lang);
addEventListener('hashchange',()=>{if(location.hash.startsWith('#gift='))location.reload()});
})();
