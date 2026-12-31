(()=>{'use strict';
const $=id=>document.getElementById(id),M='https://assets.mixkit.co/videos/';
const film=(id,title,clip,font,c,at,tags)=>({id,title,font,c,at,tags:tags.split('|'),src:clip?[`videos/${id}.mp4`,`${M}${clip}/${clip}-720.mp4`,`${M}${clip}/${clip}-360.mp4`]:['wide.mp4'],tall:clip?null:'tall.mp4'});
const FILMS=[
film('love','عاشقانه',51644,1,'#ff9db5',2.5,'عشق|عاشق|دوستت|قلب|همسر|آغوش|love|heart'),
film('birthday','تولد و شادی',5109,2,'#ffd23f',2,'تولد|مبارک|تبریک|جشن|شادی|خوشحال|birthday|happy'),
film('missing','دلتنگی و خاطره',18308,3,'#bcd8ff',2.5,'دلتنگ|دلم تنگ|دوری|خاطره|یادته|قدیم|miss|remember'),
film('hope','امید و شروع تازه',25375,2,'#ffe0a0',2.5,'امید|شروع|آینده|آرزو|فردا|موفق|hope|future'),
film('thanks','قدردانی',18309,1,'#fff0a8',2.5,'ممنون|مرسی|سپاس|تشکر|زحمت|مادر|پدر|thank'),
film('calm','آرامش',18312,0,'#b7e8e0',2.5,'آرامش|آروم|سکوت|نفس|امنیت|calm|peace'),
film('courage','شجاعت و قدرت',47948,0,'#d8c4ff',2,'شجاعت|قوی|قدرت|سختی|مقاومت|پیروز|brave|strong'),
film('moon','شب مهتابی',0,0,'#ffd98a',5.75,'ماه|شب|رویا|عید|moon|night')];
const FONTS=[['رقعه','Ruqaa,Marcellus'],['خوشنویسی','"Great Vibes",Gulzar'],['جشن','Lalezar'],['کلاسیک','Amiri']];
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return typeof o.name==='string'?o:null}catch{return null}};
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ');
const byId=id=>FILMS.find(f=>f.id===id)||FILMS[0],fontOf=i=>(FONTS[i]||FONTS[0])[1]+',serif';
function load(v,list){if(v.dataset.src===list[0])return;v.dataset.src=list[0];let i=0;v.onerror=()=>{if(++i<list.length)v.src=list[i]};v.src=list[0]}
let current=byId('love'),manual=false,gift=null,timer,raf,AC;
const toast=m=>{const e=$('toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2600)};
const style=()=>document.querySelector('input[name=style]:checked').value;
function preview(){
 const name=$('recipient').value.trim()||'اسم عزیزت';
 $('previewName').textContent=name;$('previewName').style.fontFamily=fontOf(+$('font').value);
 $('previewMessage').textContent=$('feelingText').value.trim()||'هر احساسی، شایسته یک قاب ماندگار است.';
 $('previewCredit').textContent=$('sender').value.trim()?'از طرف '+$('sender').value.trim():'';
 const s=$('previewScreen');s.classList.remove('dreamy','retro');s.classList.add(style());s.style.setProperty('--c',current.c);
 load($('previewVideo'),current.src);$('previewVideo').play().catch(()=>{});$('filmName').textContent=current.title;
}
function choose(f){current=f;$('font').value=f.font;document.querySelectorAll('#moodChips button').forEach(b=>b.classList.toggle('active',b.dataset.mood===f.id));preview()}
const link=()=>location.href.split('#')[0]+'#gift='+enc(gift);
function create(e){
 e.preventDefault();const name=$('recipient').value.trim(),words=$('feelingText').value.trim();if(!name||!words)return toast('اسم و متن را وارد کنید.');
 gift={name,words,from:$('sender').value.trim(),style:style(),filmId:current.id,font:+$('font').value};
 $('matchPlaceholder').hidden=true;const r=$('matchResults');r.hidden=false;
 r.innerHTML='<div class="share-panel"><div><b>هدیه‌ات آماده است ✦</b><button type="button" id="copy" class="copy-gift">کپی لینک</button> <button type="button" id="see" class="copy-gift">تماشا</button></div><div id="qr" class="gift-qr" style="width:120px;background:#fff;padding:8px"></div></div>';
 const q=qrcode(0,'M');q.addData(link());q.make();$('qr').innerHTML=q.createSvgTag({cellSize:3,margin:0,scalable:true});
 $('copy').onclick=()=>navigator.clipboard.writeText(link()).then(()=>toast('لینک کپی شد.'),()=>prompt('لینک',link()));
 $('see').onclick=show;r.scrollIntoView({behavior:'smooth',block:'center'});
}
function reset(){cancelAnimationFrame(raf);clearTimeout(timer);const c=$('fx');c.getContext('2d').clearRect(0,0,c.width,c.height);document.querySelector('.viewer-content').classList.remove('show')}
function show(){
 const f=byId(gift.filmId),v=$('viewerVideo'),sc=$('viewerScene');reset();
 sc.className='viewer-scene '+gift.style;sc.style.setProperty('--c',f.c);
 $('viewerName').textContent=gift.name;$('viewerName').style.fontFamily=fontOf(gift.font??f.font);$('viewerWords').textContent=gift.words;$('viewerFrom').textContent=gift.from?'با عشق، '+gift.from:'';$('viewerEyebrow').textContent='برای تو';
 load(v,f.tall&&innerWidth<innerHeight?[f.tall]:f.src);$('giftViewer').hidden=false;$('openBtn').hidden=false;document.body.style.overflow='hidden';$('previewVideo').pause();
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
 reset();$('openBtn').hidden=true;const v=$('viewerVideo'),f=byId(gift.filmId);AC=AC||new AudioContext();AC.resume();v.currentTime=0;v.play().catch(()=>{});
 timer=setTimeout(()=>{document.querySelector('.viewer-content').classList.add('show');burst();chime()},f.at*1000);
}
function close(){reset();$('viewerVideo').pause();$('giftViewer').hidden=true;document.body.style.overflow='';$('previewVideo').play().catch(()=>{});if(location.hash.startsWith('#gift='))history.replaceState(null,'',location.pathname+location.search)}
FONTS.forEach((f,i)=>$('font').add(new Option(f[0],i)));
for(const f of FILMS){const b=document.createElement('button');b.type='button';b.dataset.mood=f.id;b.textContent=f.title;b.onclick=()=>{manual=true;choose(f)};$('moodChips').append(b)}
$('giftForm').oninput=e=>{$('matchResults').hidden=true;$('matchPlaceholder').hidden=false;
 if(e.target.id==='feelingText'&&!manual){const t=norm(e.target.value),top=FILMS.map(f=>[f.tags.filter(w=>t.includes(norm(w))).length,f]).sort((a,b)=>b[0]-a[0])[0];if(top[0]&&top[1]!==current)return choose(top[1])}preview()};
$('giftForm').onsubmit=create;
$('libraryToggle').onclick=()=>{const g=$('libraryGrid');if(!g.children.length)for(const f of FILMS){const d=document.createElement('button');d.type='button';d.className='library-item';d.innerHTML=`<div class="mood-swatch"><video muted loop playsinline preload="metadata"></video></div><b>${f.title}</b>`;const v=d.querySelector('video');load(v,f.src.map(u=>u+'#t=2'));d.onpointerenter=()=>v.play().catch(()=>{});d.onpointerleave=()=>v.pause();d.onclick=()=>{manual=true;choose(f);$('libraryDialog').close();$('create').scrollIntoView()};g.append(d)}$('libraryDialog').showModal()};
$('libraryClose').onclick=()=>$('libraryDialog').close();
$('openBtn').onclick=$('replayBtn').onclick=play;$('viewerClose').onclick=close;
$('shareBtn').onclick=()=>navigator.share?navigator.share({url:link()}).catch(()=>{}):navigator.clipboard.writeText(link()).then(()=>toast('لینک کپی شد.'));
$('menuBtn').onclick=()=>document.querySelector('.topbar nav').classList.toggle('open');
choose(current);
const m=location.hash.match(/^#gift=([\w-]+)$/);if(m&&(gift=dec(m[1])))show();
addEventListener('hashchange',()=>{if(location.hash.startsWith('#gift='))location.reload()});
})();
