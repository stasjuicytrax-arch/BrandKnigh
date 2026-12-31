import { goal } from './lib/metrika';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], rm=matchMedia('(prefers-reduced-motion: reduce)');
const portraits=$('.portrait'),split=$('#split'),player=$('#player'),meg=$('#meg'),dlg=$('#modal'),big=$('#big');
const clips=[["Moonstone · Маскарад 2.0", "/assets/videos/IzKDan8OnLU/poster.webp", "/assets/videos/IzKDan8OnLU/full.mp4"], ["Secrets · Ночь в музее", "/assets/videos/5mK4kTPKZ9k/poster.webp", "/assets/videos/5mK4kTPKZ9k/full.mp4"], ["Абстракция · 3D", "/assets/videos/Cjd1mTKGnKg/poster.webp", "/assets/videos/Cjd1mTKGnKg/full.mp4"], ["Platforma · 23 September", "/assets/videos/a4FOjA_2OZQ/poster.webp", "/assets/videos/a4FOjA_2OZQ/full.mp4"], ["Secrets · Cadillac Express", "/assets/videos/iSFW5vyqNzk/poster.webp", "/assets/videos/iSFW5vyqNzk/full.mp4"], ["Season Opening Party", "/assets/videos/hytYXIRvD9I/poster.webp", "/assets/videos/hytYXIRvD9I/full.mp4"], ["Glory Experience Concert", "/assets/videos/ksp6yT9WuCs/poster.webp", "/assets/videos/ksp6yT9WuCs/full.mp4"], ["Secrets · 14 October", "/assets/videos/I9l8yuseP5k/poster.webp", "/assets/videos/I9l8yuseP5k/full.mp4"], ["No Rules (KNVL Remix)", "/assets/videos/j7Ne1skQVOI/poster.webp", "/assets/videos/j7Ne1skQVOI/full.mp4"], ["Platforma · 20 August", "/assets/videos/UKuidKjLgM8/poster.webp", "/assets/videos/UKuidKjLgM8/full.mp4"], ["Mr. Khadyko · Birthday Party", "/assets/videos/TcWjYh5Beak/poster.webp", "/assets/videos/TcWjYh5Beak/full.mp4"], ["Funky Jungle", "/assets/videos/1OZbTFYGeYY/poster.webp", "/assets/videos/1OZbTFYGeYY/full.mp4"], ["Flamingo · Sunday Sunset", "/assets/videos/9_02SZ1zka8/poster.webp", "/assets/videos/9_02SZ1zka8/full.mp4"], ["360 · Finest Night", "/assets/videos/Otghkgddruw/poster.webp", "/assets/videos/Otghkgddruw/full.mp4"], ["Artsy Ladies Night", "/assets/videos/Kirhksw0rSU/poster.webp", "/assets/videos/Kirhksw0rSU/full.mp4"], ["Panic Chase · Wild Animals", "/assets/videos/Hbskw-7cKGk/poster.webp", "/assets/videos/Hbskw-7cKGk/full.mp4"], ["Gods of Olympus", "/assets/videos/9dz9F80Y7A4/poster.webp", "/assets/videos/9dz9F80Y7A4/full.mp4"], ["Agile · Itallika", "/assets/videos/M31fCLsxFPA/poster.webp", "/assets/videos/M31fCLsxFPA/full.mp4"], ["Black List · John Candy", "/assets/videos/vSQ7r3abWBU/poster.webp", "/assets/videos/vSQ7r3abWBU/full.mp4"], ["Black List · Gate13", "/assets/videos/GuzceAgOWbc/poster.webp", "/assets/videos/GuzceAgOWbc/full.mp4"], ["Tsinist · 3 Years", "/assets/videos/6D6m5GBEgL4/poster.webp", "/assets/videos/6D6m5GBEgL4/full.mp4"], ["MEG · 14 июня", "/assets/videos/meg-14june/poster.webp", "/assets/videos/meg-14june/full.mp4"]];
const posters=[["Ibiza · The Fifth Element", "/assets/old-site/posters-static/6132-3630-Story_1_2.jpg"], ["Smile", "/assets/old-site/posters-static/3032-3836-Smile_story.jpg"], ["Land of Fantasy", "/assets/old-site/posters-static/3966-3234-Story_3_1.jpg"], ["Anti Valentine Party", "/assets/old-site/posters-static/6466-3462-Story_2_2.jpg"], ["Gothic Carnival", "/assets/old-site/posters-static/3433-6661-Gothic_carnival_3.jpg"], ["Black List · Gate13", "/assets/old-site/posters-static/6231-6264-G13_April_21.jpg"], ["Red Moon Party", "/assets/old-site/posters-static/6539-6339-Story_4.jpg"], ["White Party", "/assets/old-site/posters-static/6463-6330-S11.jpg"], ["Ibiza · DJ MEG", "/assets/old-site/posters-static/6332-6132-DJ_Meg_-_24_May.jpg"], ["Moremi · Path to Goddess", "/assets/old-site/posters-static/3564-3261-Story_3_2.jpg"], ["Panic Chase · Wild Animals", "/assets/old-site/posters-static/3134-3266-Story_2.jpg"], ["Сон · Sam, Preer, Zorkin", "/assets/old-site/posters-static/3936-3339-_1.jpg"], ["Halloween Party", "/assets/old-site/posters-static/3232-3933-_1_1.jpg"], ["Ibiza · Cherocky", "/assets/old-site/posters-static/6464-3930-31_MAY_-_CHEROCKY.jpg"], ["Tsinist · 3 Years", "/assets/old-site/posters-static/3062-3039-_____.jpg"], ["Gods of Olympus", "/assets/old-site/posters-static/3533-6235-Story_1.jpg"], ["Moonstone · Империя 2.0", "/assets/old-site/hero/3361-6233-S1_1.jpg"], ["Love Jam", "/assets/old-site/posters-static/6165-3866-Story.jpg"], ["Agile · 28 June", "/assets/old-site/posters-static/6636-3331-Story_5.jpg"], ["Batumi · New Season", "/assets/old-site/posters-static/6361-3532-Batumi_new_season__9.jpg"]];
const art=[['DDX Fitness · Nero','/assets/identity/id-1.webp'],['Tsinist · Завтраки','/assets/identity/id-3.webp'],['No Rules · KNVL Remix','/assets/identity/id-4.webp'],['The Way We Started','/assets/identity/id-5.webp'],['Season Opening Party','/assets/identity/id-7.webp'],['Цифровой дизайн','/assets/identity/id-8.webp']];
const sites=[["DJ NAGOO", "Диджей и продюсер с 2005 года, резиденции в России и Бахрейне, «Лучший DJ Санкт-Петербурга 2018».", "https://djnagoo.site", "/assets/cases/djnagoo-full.webp", "/assets/cases/djnagoo-mobile.webp", true], ["Караоке Рейв", "Караоке с живым оркестром: афиша, покупка билетов, фотогалерея и заявки для организаторов.", "https://karaokerave.ru/", "/assets/cases/karaoke-rave-full.webp", "/assets/cases/karaoke-rave-mobile.webp", true], ["DIGITAL EVENTS", "Креативное агентство из Перми: цифровые аттракционы, AR, 3D-mapping для событий.", "https://stasjuicytrax-arch.github.io/DIGITAL-EVENTS/", "/assets/cases/digital-events-full.webp", "/assets/cases/digital-events-mobile.webp", true], ["Sunrise Republic", "Ночной клуб в Нячанге: галерея интерьеров, афиша и анимированный первый экран.", "https://sunriserepublicasia.com/", "/assets/cases/sunrise-republic-full.webp", "/assets/cases/sunrise-republic-mobile.webp", true], ["OPPAACHA", "Продюсер и DJ: релизы, лайвы, букинг, райдер.", "https://oppaacha.site/", "/assets/cases/oppaacha-full.webp", "/assets/cases/oppaacha-mobile.webp", true], ["LOLLY", "DJ и продюсер из Янгона, сеты в Мьянме и Таиланде: шоурил, туры, загрузки для промоутеров.", "https://djlolly.site/", "/assets/cases/djlolly-full.webp", "/assets/cases/djlolly-mobile.webp", true], ["39 KINGDOM", "Гибридный электронный дуэт: вокал, гитара, барабаны.", "https://stasjuicytrax-arch.github.io/39Kingdom/", "/assets/cases/39kingdom-full.webp", "/assets/cases/39kingdom-mobile.webp", true], ["Party Time", "Сеть караоке-лофтов в Санкт-Петербурге: 56 залов, 4 локации, бронь в 6 шагов.", "https://stasjuicytrax-arch.github.io/Partytime/", "/assets/cases/partytime-full.webp", "/assets/cases/partytime-mobile.webp", true], ["Случайности", "Сайт банкетной площадки в Перми с галереей, видеообзором территории и расчётом стоимости праздника.", "https://stasjuicytrax-arch.github.io/Banquet/", "/assets/cases/sluchainosti-full.webp", "/assets/cases/sluchainosti-mobile.webp", true], ["ST EVENT", "Event-агентство из Перми с 2008 года: корпоративы, юбилеи и деловые мероприятия.", "https://st-event.com/", "/assets/cases/st-event-desktop.webp", "/assets/cases/st-event-mobile.webp", false], ["Стас Торопов", "Ведущий мероприятий в Перми: свадьбы, корпоративы, юбилеи.", "https://stastoropov-site.vercel.app/", "/assets/cases/stastoropov-full.webp", "/assets/cases/stastoropov-mobile.webp", true], ["В титрах", "", "https://help-wedding.ru/", "/assets/old-site/sites/6464-6139-2026-06-26_18-52-34.png", null, false], ["School XYZ", "", "https://www.school-xyz.com", "/assets/old-site/sites/3331-3936-2022-10-31_14-50-21.png", null, false], ["Welldone", "", "https://welldone.green/", "/assets/old-site/sites/6330-6131-2022-10-31_15-17-42.png", null, false], ["Bimtara", "", "https://bimtara.ru/", "/assets/cases/bimtara-desktop.webp", "/assets/cases/bimtara-mobile.webp", false], ["Synergy", "", "https://lp.synergy.ru/unmanned-technology", "/assets/old-site/sites/6430-3032-2022-12-02_14-52-00.png", null, false], ["WAP Agency", "", "https://wapagency.ru/", "/assets/old-site/sites/6630-6330-2025-10-01_16-44-57.png", null, false], ["BRK Wood", "", "https://msk.brkwood.ru/", "/assets/old-site/sites/6361-3866-2023-12-12_13-49-09.png", null, false]];
function external(a,url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
function brief(a,item,example){external(a,'https://t.me/Stas_G13?text='+encodeURIComponent('Здравствуйте! Хочу обсудить '+item+'.'+(example?' Понравилась работа «'+example+'».':'')))}
all('a[href^="https:"]').forEach(a=>external(a,a.href));all('[data-brief]').forEach(a=>brief(a,a.dataset.brief));
function press(el,val){el.setAttribute('aria-pressed',String(val))}
// DIGITAL EVENTS: floating navigation, shrink on 80px down, expand on 40px up.
const head=$('header'), hamburger=$('#menu'), overlay=$('#overlay'), desktop=matchMedia('(min-width:1024px)');
if(/Chrome\/|Edg\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#de-liquid)')) document.documentElement.classList.add('glass-svg');
let lastY=scrollY, travel=0, compact=false, pending=false;
function navState(){
 const small=compact||!desktop.matches||!overlay.hidden;
 head.classList.toggle('small',small);
 $('#links').inert=$('.headcta').inert=small;
 hamburger.inert=!small;
}
function menu(open){
 if(open===!overlay.hidden)return;
 overlay.hidden=!open;
 document.body.classList.toggle('withMenu',open);
 $('main').inert=$('footer').inert=open;
 hamburger.setAttribute('aria-expanded',String(open));
 hamburger.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
 navState();
 if(open) $('#overlay a').focus({preventScroll:true});
 else (hamburger.inert?$('.brand'):hamburger).focus({preventScroll:true});
}
hamburger.onclick=()=>menu(overlay.hidden);
document.addEventListener('click',e=>{if(!overlay.hidden&&e.target.closest('a'))menu(false)});
desktop.addEventListener('change',()=>{menu(false);navState()});
function handleScroll(){
 pending=false;
 const y=Math.max(0,scrollY),dy=y-lastY;lastY=y;
 if(!dy||!overlay.hidden)return;
 travel=Math.sign(travel)===Math.sign(dy)?travel+dy:dy;
 if(y<80||travel<=-40)compact=false;
 else if(travel>=80)compact=true;
 navState();
}
navState();
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(handleScroll)}},{passive:true});
for(const track of all('.track')){
 const copy=track.firstElementChild.cloneNode(true);
 copy.setAttribute('aria-hidden','true');
 track.append(copy);
}
for(const button of all('.motion')){
 button.onclick=()=>{
  const stopped=button.closest('#clients').classList.toggle('paused');
  press(button,stopped);
  document.body.classList.toggle('motion-paused', !!document.querySelector('#clients.paused'));
  button.setAttribute('aria-label',stopped?'Продолжить движение':'Остановить движение');
 };
}
const point=$('.pointer'),ring=$('.halo'), fine=matchMedia('(hover:hover) and (pointer:fine)');
function resetMouse(){
 document.documentElement.classList.remove('has-cursor');
}
window.addEventListener('blur',resetMouse);
document.documentElement.addEventListener('pointerleave',resetMouse);
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!fine.matches||rm.matches||dlg.open||e.target.closest('input,video,.scrollSite'))return resetMouse();
 const hit=e.target.closest('a,button');
 point.style.transform=ring.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
 ring.classList.toggle('active',!!hit);
 document.documentElement.classList.add('has-cursor');
},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Tab')resetMouse()});
const pitch=$('.invitation');
let dotTimer;
function lightDots(point) {
 clearTimeout(dotTimer);
 pitch.classList.remove('dots-fade');
 const box = pitch.getBoundingClientRect();
 pitch.style.setProperty('--sx', (point.clientX - box.left) + 'px');
 pitch.style.setProperty('--sy', (point.clientY - box.top) + 'px');
}
pitch.addEventListener('pointermove', e => {
 if (e.pointerType !== 'mouse' || rm.matches) return;
 lightDots(e);
}, {passive:true});
// Passive touch events keep following the finger during native page scrolling.
function touchDots(e) {
 if (e.touches.length !== 1) return fadeDots();
 lightDots(e.touches[0]);
}
function fadeDots() {
 clearTimeout(dotTimer);
 dotTimer = setTimeout(() => pitch.classList.add('dots-fade'), 260);
}
pitch.addEventListener('touchstart', touchDots, {passive:true});
pitch.addEventListener('touchmove', touchDots, {passive:true});
pitch.addEventListener('touchend', fadeDots, {passive:true});
pitch.addEventListener('touchcancel', fadeDots, {passive:true});
let clearMsg;
$('#copyMail').onclick=async()=>{
 const email=$('.mail a').textContent;
 let ok=false;
 try{await navigator.clipboard.writeText(email);ok=true}catch{
  const range=document.createRange(),selection=getSelection();
  range.selectNodeContents($('.mail a'));selection.removeAllRanges();selection.addRange(range);
  try{ok=document.execCommand('copy')}catch{}
  if(ok)selection.removeAllRanges();
 }
 $('#notice').textContent=ok?'Адрес скопирован':'Адрес выделен для копирования';
 clearTimeout(clearMsg);clearMsg=setTimeout(()=>$('#notice').textContent='',2500);
};

let tick=0;
portraits.onpointermove=e=>{if(e.pointerType!=='mouse'||rm.matches)return;let r=portraits.getBoundingClientRect();cancelAnimationFrame(tick);tick=requestAnimationFrame(()=>{portraits.style.setProperty('--x',2*(e.clientX-r.left)/r.width-1);portraits.style.setProperty('--y',2*(e.clientY-r.top)/r.height-1)})};
portraits.onpointerleave=()=>{cancelAnimationFrame(tick);portraits.style.setProperty('--x',0);portraits.style.setProperty('--y',0)};
if(!rm.matches&&'IntersectionObserver' in window){
 let reveal=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:b})=>{if(!b)return;reveal.unobserve(t);if(!t.animate||rm.matches)return;let frames=t.matches('h2')?[{clipPath:'inset(0 0 46% 0)',transform:'translateY(12px)'},{clipPath:'inset(-12% -8% -10% -8%)',transform:'none'}]:[{opacity:.64,transform:'translateY(12px)'},{opacity:1,transform:'none'}];t.animate(frames,{duration:530,easing:'cubic-bezier(.16,1,.3,1)'})}),{threshold:.12});
 all('main h2,.wall,.prints,.viewer,.logos').forEach(t=>reveal.observe(t))
}
const media=[meg,player], toggles=[$('#pause'),$('#playFilm')],ratios=[0,0],auto=()=>!rm.matches&&!navigator.connection?.saveData;
let stopped=[!auto(),!auto()],activeClip=0,siteIndex=0,device='desk',modalKind='',modalIndex=0;
function run(exclusive=-1){
 let win=-1,score=0;
 if(!document.hidden&&!dlg.open)media.forEach((v,i)=>{if(stopped[i]||(i===0&&split.value==='100'))return;let s=i===exclusive?2:ratios[i];if(s>.12&&s>score){score=s;win=i}});
 media.forEach((v,i)=>{if(win!==i){v.pause();return}if(v.paused)v.play().catch(()=>{if(v.paused)toggles[i].textContent='Пуск'})})
}
media.forEach((v,i)=>{
 v.onplay=()=>toggles[i].textContent='Пауза';v.onpause=()=>toggles[i].textContent='Пуск';
 toggles[i].onclick=()=>{if(v.error)v.load();stopped[i]=!v.paused;if(!i&&split.value==='100')setSplit(50);run(i)};
 v.onerror=()=>{toggles[i].textContent='Повторить';stopped[i]=true}
});
if('IntersectionObserver' in window){const obs=new IntersectionObserver(es=>{es.forEach(e=>ratios[media.indexOf(e.target)]=e.intersectionRatio);run()},{threshold:[0,.12,.25,.5,.75,1]});media.forEach(v=>obs.observe(v))}
document.addEventListener('visibilitychange',()=>{run();if(document.hidden)big.querySelector('video')?.pause()});
rm.addEventListener?.('change',()=>{if(rm.matches){stopped=[true,true];run();portraits.onpointerleave()}});
function setSplit(n){
 n=Number(n);split.value=n;$('.screen').style.setProperty('--pct',n+'%');
 $('.divider').hidden=n===0||n===100;split.setAttribute('aria-valuetext','Стоп-кадр '+n+' процентов');
 all('[data-split]').forEach(b=>press(b,Number(b.dataset.split)===n));run()
}
split.oninput=()=>setSplit(split.value);all('[data-split]').forEach(b=>b.onclick=()=>{if(b.dataset.split==='0')stopped[0]=false;setSplit(b.dataset.split)});
function btn(parent,txt,fn){let b=document.createElement('button');b.type='button';b.setAttribute('aria-label',txt);b.onclick=fn;parent.append(b);return b}
function img(src,name){let el=new Image();el.alt=name;el.loading='lazy';el.src=src;return el}
function step(n,delta,len){return (n+delta+len)%len}
$('#sound').onclick=()=>{
 player.muted=!player.muted;
 press($('#sound'),!player.muted);
 $('#sound').setAttribute('aria-label',player.muted?'Включить звук':'Выключить звук');
 if(!player.muted){stopped[1]=false;run(1)}
};
function selectClip(i,manual=true){
 activeClip=i;let [name,poster,src]=clips[i];player.pause();player.poster=poster;player.src=src;player.setAttribute('aria-label',name);
 $('#filmName').textContent=name;$('#vcount').textContent=String(i+1).padStart(2,'0')+' / '+clips.length;brief($('#filmCTA'),'рекламный ролик',name);
 all('#reels button').forEach((b,j)=>press(b,i===j));const tray=$('#reels'), selected=tray.children[i];
 const x=selected.offsetLeft;
 if(x<tray.scrollLeft||x+selected.offsetWidth>tray.scrollLeft+tray.clientWidth)
   tray.scrollTo({left:Math.max(0,x-(tray.clientWidth-selected.offsetWidth)/2),behavior:rm.matches?'instant':'smooth'});
 if(manual){stopped[1]=false;run(1)}else run()
}
clips.forEach(([name,poster],i)=>btn($('#reels'),name,()=>selectClip(i)).append(img(poster,'')));
$('.controls .next').onclick=()=>selectClip(step(activeClip,1,clips.length));$('.controls .prev').onclick=()=>selectClip(step(activeClip,-1,clips.length));selectClip(0,false);
function swipe(el,cb){let start;el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});el.addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.6)cb(x<0?1:-1);start=null},{passive:true})}
swipe($('.playing'),d=>selectClip(step(activeClip,d,clips.length)));
$('#sitePicker').remove();
function selectSite(i){

 siteIndex=i;let [name,about,url,desk,mobile]=sites[i],isMob=device==='mobile'&&!!mobile;
 const full=sites[i][5];
 all('#siteList button').forEach((b,j)=>press(b,i===j));all('[data-device]').forEach(b=>press(b,b.dataset.device===(isMob?'mobile':'desk')));
 $('[data-device=mobile]').disabled=!mobile;$('#webName').textContent=name;$('#webAbout').hidden=!about;$('#webAbout').textContent=about;external($('#visit'),url);
 let photo=$('#siteImg'),pane=$('.scrollSite');pane.classList.toggle('mobile',isMob);
 photo.alt=name+(isMob?' — мобильный вид':full?' — полная страница':' — первый экран');photo.src=isMob?mobile:desk;pane.scrollTop=0;
 pane.setAttribute('aria-label',photo.alt);
 $('#tip').textContent=isMob?'Первый экран на телефоне':full?'Прокрутите макет внутри окна ↓':mobile?'Первый экран':'Доступен макет для компьютера';$('#toTop').hidden=isMob||!full
}
sites.forEach(([name],i)=>{let b=btn($('#siteList'),name,()=>selectSite(i)),n=document.createElement('span');n.textContent=String(i+1).padStart(2,'0');b.append(n,name);});
all('[data-device]').forEach(b=>b.onclick=()=>{device=b.dataset.device;selectSite(siteIndex)});$('#toTop').onclick=()=>$('.scrollSite').scrollTo({top:0,behavior:rm.matches?'auto':'smooth'});selectSite(0);
// Mobile portfolio: use lightweight first screens, load the full project on demand.
const compactSites = matchMedia('(max-width: 1100px)');
const siteSection = $('#sites');
const siteGallery = document.createElement('div');
siteGallery.className = 'siteGallery';
siteGallery.innerHTML = `
  <div id="siteCards"></div>
  <button type="button" class="cta black siteMore" aria-controls="siteCards" aria-expanded="false">
    <span></span><i aria-hidden="true"></i>
  </button>`;
siteSection.append(siteGallery);
const cards = $('#siteCards'), expandSites = $('.siteMore');
const initialCount = 6;
function addCards(end) {
  for (let i = cards.childElementCount; i < end; i++) {
    const [name, , , desk] = sites[i];
    const tile = btn(cards, 'Посмотреть сайт «' + name + '»', () => {
      device = 'desk';
      modalShow('sites', i);
    });
    tile.setAttribute('aria-haspopup','dialog');
    const thumbnail = img(desk.replace('-full.webp', '-desktop.webp'), '');
    thumbnail.decoding = 'async';
    thumbnail.onerror = () => {
      thumbnail.onerror = null;
      if (thumbnail.getAttribute('src') !== desk) thumbnail.src = desk;
    };
    const caption = document.createElement('span');
    caption.textContent = name;
    caption.append($('#visit .arrow').cloneNode(true));
    tile.append(thumbnail, caption);
  }
}
function expandGallery(expanded) {
  const count = sites.length - initialCount;
  if (expanded) addCards(sites.length);
  for (let i = initialCount; i < cards.childElementCount; i++) cards.children[i].hidden = !expanded;
  expandSites.hidden = count <= 0;
  expandSites.setAttribute('aria-expanded', String(expanded));
  expandSites.querySelector('span').textContent = expanded ? 'Свернуть' : 'Показать ещё ' + count + ' проектов';
}
function setupGallery() {
  if (compactSites.matches && !cards.childElementCount) {
    addCards(Math.min(initialCount, sites.length));
    expandGallery(false);
  }
}
setupGallery();
compactSites.addEventListener('change', setupGallery);
expandSites.onclick = () => {
  const show = expandSites.getAttribute('aria-expanded') === 'false';
  expandGallery(show);
  if (show) {
    cards.children[initialCount].focus({preventScroll:true});
  } else {
    expandSites.focus({preventScroll:true});
    siteSection.scrollIntoView({block:'start',behavior:rm.matches?'instant':'smooth'});
  }
};

// Keep the original site actions available inside the mobile lightbox.
const caseTools = document.createElement('div');
caseTools.className = 'caseTools';
caseTools.innerHTML = `
  <a class="visitSite">На сайт <svg class="arrow" aria-hidden="true"><use href="#arr"/></svg></a>
  <div class="seg" role="group" aria-label="Вид макета">
    <button type="button" value="desk">Компьютер</button>
    <button type="button" value="mobile">Телефон</button>
  </div>`;
const caseDescription = document.createElement('p');
caseDescription.className = 'caseDescription';
big.before(caseTools);
big.after(caseDescription);
const caseLink = caseTools.querySelector('a');
caseLink.addEventListener('click', () => goal('case_open',{slug:caseSlugs[modalIndex]}));
for (const control of caseTools.querySelectorAll('button')) {
  control.onclick = () => {
    device = control.value;
    if (!compactSites.matches) selectSite(modalIndex);
    modalShow('sites', modalIndex);
  };
}
function updateSiteTools(kind, item) {
  dlg.classList.toggle('caseView', kind === 'sites');
  if (kind !== 'sites') return;
  const [, about, url, , mobile] = item;
  external(caseLink, url);
  caseDescription.textContent = about;
  caseDescription.hidden = !about;
  caseTools.querySelector('.seg').hidden = !mobile;
  for (const control of caseTools.querySelectorAll('button')) press(control, control.value === device);
  dlg.scrollTop = 0;
}


let groups={posters,art,clips,sites},origin=null;
function modalShow(kind,i){
 if(kind==='clips')goal('video_open',{id:clips[i][2].split('/').at(-2)});
 modalKind=kind;modalIndex=i;const item=groups[kind][i],name=item[0];
 updateSiteTools(kind,item);
 $('#modalName').textContent=name;dlg.classList.toggle('wide',kind==='sites'&&(device==='desk'||!item[4]));
 brief($('#dialogCTA'),{posters:'дизайн афиши',art:'дизайн',clips:'ролик',sites:'сайт'}[kind],name);
 big.replaceChildren();let v;
 if(kind==='clips'){v=document.createElement('video');v.muted=player.muted;v.playsInline=true;v.loop=true;v.controls=true;v.poster=item[1];v.src=item[2];v.setAttribute('aria-label',name);big.append(v)}
 else if(kind==='sites'&&(device==='desk'||!item[4])){let pane=document.createElement('div');pane.className='largeSite';pane.tabIndex=0;pane.append(img(item[3],name));big.append(pane)}
 else big.append(img(kind==='sites'?item[4]:item[1],name));
 if(!dlg.open){origin=document.activeElement;dlg.showModal();run();if(!rm.matches&&dlg.animate)dlg.animate([{opacity:.55,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})}
 if(v&&activeClip===i&&player.currentTime>0)v.currentTime=player.currentTime;
 if(v&&!rm.matches)v.play().catch(()=>{})
}
$('.enlarge').onclick=()=>modalShow('clips',activeClip);$('#zoomSite').onclick=()=>modalShow('sites',siteIndex);
function cycle(d){if(!dlg.open)return;modalShow(modalKind,step(modalIndex,d,groups[modalKind].length))}
$('.modalBottom .prev').onclick=()=>cycle(-1);$('.modalBottom .next').onclick=()=>cycle(1);
swipe(big,d=>{if(modalKind!=='clips')cycle(d)});
$('.close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target!==dlg)return;let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()};
dlg.onclose=()=>{big.replaceChildren();if(modalKind==='sites'&&modalIndex!==siteIndex)selectSite(modalIndex);if(modalKind==='clips'&&activeClip!==modalIndex)selectClip(modalIndex,false);origin?.focus({preventScroll:true});run()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(!dlg.open||e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')cycle(1);if(e.key==='ArrowLeft')cycle(-1)});
function gallery(kind,root){groups[kind].forEach(([name,photo],i)=>{let b=btn($(root),'Открыть '+name,()=>modalShow(kind,i));b.append(img(photo,name));})}
gallery('posters','#wall');gallery('art','#prints');

function position(el,i){
 // Crop a 312 × 280 window around each face in the original 1000 × 706 sheet.
 el.style.setProperty('--bx',([27,344,660][i%3]/688*100)+'%');
 el.style.setProperty('--by',((i<3?32:337)/426*100)+'%');
}
function face(i){$('#face').hidden=i<0;$('#bodyCat').hidden=i>=0;$('#showCat').hidden=i<0;all('.mood').forEach((b,j)=>press(b,j===i));if(i>=0){position($('#face'),i);$('#face').setAttribute('role','img');$('#face').setAttribute('aria-label',all('.mood')[i].getAttribute('aria-label'))}}
;['В очках','Сосредоточенность','Сомнение','Хитрый взгляд','Улыбка','Удивление'].forEach((name,i)=>{let b=btn($('#moods'),name,()=>face(i));b.className='mood';position(b,i)});$('#showCat').onclick=()=>face(-1);face(-1);


// Contact illustration: glossy lime dialogue bubble and typing dots.
;(()=>{
 const canvas=$('#metal'), wrap=canvas.parentElement;
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true});
 if(!gl)return;
 const vs=`
 attribute vec3 position, normal;
 uniform mat3 rotation;
 attribute float isDot;
 uniform float elapsed;
 varying vec3 N, P;
 varying float shade,ink;
 void main(){
   vec3 pos=position,nor=normal;
   ink=isDot;
   if(ink>.5){
     float band=floor(pos.x/.322+.5);
     float pulse=pow(max(0.,sin(3.6*elapsed-band*.99-1.4)),4.);
     pos.y+=pulse*.055;
     pos.z+=pulse*.005;
   }
   P=rotation*pos;
   N=rotation*normalize(nor);
   shade=smoothstep(.33,.66,length(position.xy));
   float w=1.-P.z/3.8;
   gl_Position=vec4(P.xy/.99,-.65*P.z,w);
 }`;
 const fs=`
 precision highp float;
 varying vec3 N, P;
 varying float shade,ink;
 float panel(vec3 r,vec3 axis,vec3 u,float lengthX,float width){
   vec3 d=normalize(axis);
   vec3 v=normalize(cross(d,u));
   vec2 st=vec2(dot(r,cross(v,d))/lengthX,dot(r,v)/width);
   return smoothstep(.08,.64,dot(r,d))*(1.-smoothstep(.42,1.3,length(st)));
 }
 void main(){
   vec3 n=normalize(N);
   vec3 view=normalize(vec3(0.,0.,3.8)-P);
   vec3 r=reflect(-view,n);
   float rim=1.-clamp(dot(n,view),0.,1.);
   float key=max(0.,dot(n,normalize(vec3(-.5,.7,.74))));
   float fill=clamp(.5+.5*n.y,0.,1.);
   float cavity=mix(.78,1.,shade);
   float ao=mix(cavity,1.,smoothstep(.25,.95,n.z));
   vec3 lime=vec3(.807,1.,.092);
   vec3 col=lime*(.53+.10*fill+.385*key)+vec3(.074,.05,.22)*pow(key,5.);
   col+=vec3(.036,.024,.004)*smoothstep(-.4,.65,P.y-P.x*.42);
   col*=ao;
   if(ink>.5)col=vec3(.026+.026*fill+.032*key);
   // Long softboxes and a tighter glint on the clear coat.
   vec3 tilt=vec3(1.,.37,0.);
   float top=panel(r,vec3(-.46,.82,.39),tilt,.94,.18);
   float side=panel(r,vec3(.92,.10,.28),vec3(.13,1.,0.),.84,.105);
   float back=panel(r,vec3(-.9,-.26,-.33),vec3(.2,.94,.2),.93,.19);
   float bounce=panel(r,vec3(.18,-.93,-.33),tilt,.96,.22);
   float sheen=panel(r,vec3(-.36,.62,.7),tilt,1.,.58);
   float spec=.75*top+.44*side+.48*back+.19*bounce+.12*sheen;
   col=mix(col,vec3(1.,1.,.97),clamp(spec*(.88+.52*rim)*ao,0.,1.));
   col+=vec3(.17,.18,.10)*rim*rim+.028*pow(rim,5.);
   gl_FragColor=vec4(col,1.);
 }`;
 function shader(type,source){
   const s=gl.createShader(type);
   gl.shaderSource(s,source);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   return s;
 }
 function mesh(){
 const D=[],I=[],{cos,sin,PI,hypot,sqrt,exp,max,min}=Math;
 function surface(n,m,fn,black=false){
   const base=D.length/7;
   const E=.00001;
   for(let j=0;j<=m;j++)for(let i=0;i<n;i++){
     const a=i*PI*2/n,t=max(.00001,min(.99999,j/m));
     const p=fn(a,t),q=fn(a+E,t),r=fn(a-E,t),l=fn(a,t+E),h=fn(a,t-E);
     const [a1,b1,c1]=q.map((v,k)=>v-r[k]),[a2,b2,c2]=l.map((v,k)=>v-h[k]);
     const x=b1*c2-c1*b2,y=c1*a2-a1*c2,z=a1*b2-b1*a2,L=(hypot(x,y,z)||1);
     D.push(...p,x/L,y/L,z/L,black?1:0);
     if(j<m){
       const o=base+j*n+i,v=base+j*n+(i+1)%n;
       I.push(o,v,o+n,v,v+n,o+n);
     }
   }
 }
 function dot(x,z){
  surface(56,32,(a,t)=>{
    const b=(t-.5)*PI;
    return [x+.093*cos(a)*cos(b),.112+.093*sin(b),z-.048*sin(a)*cos(b)]
  },true)
 }
   surface(200,132,(a,t)=>{
     const v=(t-.5)*PI;
     let x=cos(v)*cos(a),y=sin(v),z=-cos(v)*sin(a);
     let k=1/sqrt(sqrt(.36*(x*x*x*x+y*y*y*y+z*z*z*z)+.64));
     const dist=(x+.502)**2+(y+.865)**2+.68*z*z;
     let tail=.295*exp(-dist/.03);
     return [.826*x*k-.52*tail,.102+.615*y*k-tail,.398*z*k]
   });
   for(let x of [-.322,0,.322]){
     const z=x===0 ? .391 : .371;
     dot(x,z);
   }
 if(D.length/7>=65536||!D.every(Number.isFinite))throw Error('Invalid mesh');
 return [new Float32Array(D),new Uint16Array(I)];
}
let elapsed,rotation,size,ready=false,active=false,id=0,last=0,phase=0,x=0,y=0,tx=0,ty=0;
 function init(){
   const program=gl.createProgram();
   gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));
   gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);
   rotation=gl.getUniformLocation(program,'rotation');
   elapsed=gl.getUniformLocation(program,'elapsed');
   const [vertices,indices]=mesh();
   size=indices.length;
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
   ['position','normal','isDot'].forEach((name,i)=>{
     const loc=gl.getAttribLocation(program,name);
     gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,i===2?1:3,gl.FLOAT,false,28,i*12);
   });
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
   gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
   ready=true;
 }
 function draw(now){
   if(!active||!ready||document.hidden)return;
   if(!rm.matches&&!document.body.classList.contains('motion-paused'))id=requestAnimationFrame(draw);
   if(last&&now-last<1000/60-1)return;
   const dt=last?Math.min(now-last,80)*.001:0;
   last=now;phase+=dt;
   const ease=1-Math.exp(-4.3*dt);
   x+=(tx-x)*ease;y+=(ty-y)*ease;
   const a=-.28+x*.29+.15*Math.sin(phase*1.14);
   const b=.19+y*.095+.13*Math.sin(phase*1.52);
   const c=.15+.072*Math.sin(phase*.94);
   gl.uniform1f(elapsed,phase);
   const A=Math.cos(a),B=Math.cos(b),C=Math.cos(c),u=Math.sin(a),v=Math.sin(b),w=Math.sin(c);
   gl.uniformMatrix3fv(rotation,false,[
     A*C-u*v*w,B*w,u*C+A*v*w,
     -A*w-u*v*C,B*C,-u*w+A*v*C,
     -u*B,-v,A*B
   ]);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.drawElements(gl.TRIANGLES,size,gl.UNSIGNED_SHORT,0);
   wrap.classList.add('ready');
 }
 function refresh(){
   cancelAnimationFrame(id);last=0;
   if(!active||!ready||document.hidden)return;
   const ratio=Math.max(2,window.devicePixelRatio||1);
   const pixels=Math.min(1536,Math.ceil(wrap.getBoundingClientRect().width*ratio));
   if(pixels<1)return;
   if(canvas.width!==pixels||canvas.height!==pixels){canvas.width=pixels;canvas.height=pixels;}
   gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
   id=requestAnimationFrame(draw);
 }
 new IntersectionObserver(([entry])=>{
   active=entry.isIntersecting;
   if(active&&!ready&&!gl.isContextLost())init();
   refresh();
 },{rootMargin:'120px'}).observe(wrap);
 new ResizeObserver(refresh).observe(wrap);
 window.addEventListener('resize',refresh);
 document.addEventListener('visibilitychange',refresh);
 rm.addEventListener('change',refresh);
 new MutationObserver(refresh).observe(document.body,{attributes:true,attributeFilter:['class']});
 pitch.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||rm.matches||document.body.classList.contains('motion-paused'))return;
   const box=pitch.getBoundingClientRect();
   tx=2*(e.clientX-box.left)/box.width-1;ty=2*(e.clientY-box.top)/box.height-1;
 });
 pitch.addEventListener('pointerleave',()=>{tx=ty=0});
 canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();ready=false;cancelAnimationFrame(id);wrap.classList.remove('ready');
 });
 canvas.addEventListener('webglcontextrestored',()=>{init();refresh()});
})();

// DIGITAL-EVENTS / Greeting: plain DOM bindings for the static preview.
;(() => {
const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺ0123456789/{}[]<>#%=+*'

// одна анимация на элемент: новый запуск отменяет прошлый, слово всегда собирается в исходный текст
const running = new WeakMap()

function scrambleTo(el, text, duration = 300) {
  running.get(el)?.()
  if (rm.matches) { el.textContent = text; return () => {} }
  const start = performance.now()
  let raf = 0
  // страховка: если rAF притормозил (фоновая вкладка, тяжёлый кадр), текст всё равно вернётся
  const guard = window.setTimeout(() => finish(), duration + 120)
  const finish = () => {
    cancelAnimationFrame(raf)
    clearTimeout(guard)
    el.textContent = text
    if (running.get(el) === finish) running.delete(el)
  }
  running.set(el, finish)
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration)
    const settled = Math.floor(p * text.length)
    let out = ''
    for (let i = 0; i < text.length; i++) {
      const ch = text[i]
      out += i < settled || ch === ' ' || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]
    }
    if (p >= 1) return finish()
    el.textContent = out
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return finish
}


const section = $('.greeting')
const els = all('.greeting-strip')
for (const el of els) {
  el.append(el.firstElementChild.cloneNode(true))
  for (const word of el.querySelectorAll('.greeting-word')) {
    const text = word.textContent
    word.addEventListener('pointerenter', () => scrambleTo(word, text, 300))
  }
}
let inView = false, stop = () => {}
function refreshGreeting() {
  stop()
  if (!inView || rm.matches || document.hidden || document.body.classList.contains('motion-paused')) return
  const speed = 60
  const offsets = els.map(() => 0)
  let velocity = 0, tilt = 0, raf = 0, last = performance.now()
  let prevY = scrollY, prevTime = last
  function measure() {
    const now = performance.now()
    velocity = (scrollY - prevY) * 1000 / Math.max(8, Math.min(50, now - prevTime))
    prevTime = now
    prevY = scrollY
  }
  window.addEventListener('scroll', measure, {passive: true})
    const skew = true
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      velocity *= 0.9
      const boost = Math.min(6, Math.abs(velocity) / 400)
      tilt += ((Math.max(-6, Math.min(6, velocity / 300))) - tilt) * 0.12
      els.forEach((el, i) => {
        const dir = i % 2 === 0 ? -1 : 1
        const half = el.scrollWidth / 2
        offsets[i] = (offsets[i] + dir * speed * (1 + boost) * dt) % half
        const x = dir < 0 ? offsets[i] : offsets[i] - half
        el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)${skew ? ` skewX(${(i % 2 ? -tilt : tilt).toFixed(2)}deg)` : ''}`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

  stop = () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('scroll', measure)
    els.forEach(el => el.style.removeProperty('transform'))
  }
}
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting
  refreshGreeting()
}).observe(section)
rm.addEventListener('change', refreshGreeting)
document.addEventListener('visibilitychange', refreshGreeting)
$('#clients .motion').addEventListener('click', refreshGreeting)
})()

// The SVG is the source of truth for both the orbit and the light's path.
;(() => {
  const box = document.querySelector('.portrait')
  const path = box.querySelector('.orbit.front path')
  const layers = ['front','back'].map(side => box.querySelector('.orbit.'+side+' canvas').getContext('2d'))
  if (!layers.every(Boolean)) return

  // Store arc-length samples once. The tangent also gives the local ribbon normal.
  const length = path.getTotalLength(), count = 2048
  const samples = Array.from({length:count}, (_,i) => path.getPointAtLength(i*length/count))
  const lut = samples.map(({x,y},i) => {
    const next = samples[(i+1)%count], prev = samples[(i+count-1)%count]
    const dx = next.x-prev.x, dy = next.y-prev.y, r = Math.hypot(dx,dy)
    return {x,y,nx:-dy/r,ny:dx/r}
  })
  const trail=184, nodes=Array.from({length:trail+1},()=>({}))
  function sample(s,v) {
    const t = (s/length+1)%1*count, i = Math.floor(t), f = t-i
    const a=lut[i], b=lut[(i+1)%count]
    const x=a.x+(b.x-a.x)*f, y=a.y+(b.y-a.y)*f
    v.x=x; v.y=y
    v.nx=a.nx+(b.nx-a.nx)*f; v.ny=a.ny+(b.ny-a.ny)*f
    v.layer=y>=226?0:1; v.depth=1+.16*(y-226)/76
  }

  // Pre-render the soft lobes so animation needs no full-frame blur filters.
  function sprite(stops) {
    const c=document.createElement('canvas')
    c.width=c.height=192
    const g=c.getContext('2d'), grad=g.createRadialGradient(96,96,0,96,96,96)
    for (const [pos,color] of stops) grad.addColorStop(pos,color)
    g.fillStyle=grad
    g.fillRect(0,0,192,192)
    return c
  }
  const halo=sprite([[0,'#eaff72'],[.15,'#cfff13b0'],[.42,'#baff0040'],[.74,'#baff000b'],[1,'#baff0000']])
  const fire=sprite([[0,'#fff'],[.18,'#fff'],[.34,'#ffffdf'],[.55,'#eeff85c0'],[.8,'#daff1f3a'],[1,'#d2ff1f00']])
  const shine=sprite([[0,'#fff'],[.18,'#fbffd5d0'],[.56,'#ecff7148'],[1,'#cfff0000']])
  function glow(g,img,x,y,w,h,alpha) {
    g.globalAlpha=alpha
    g.drawImage(img,x-w,y-h,w*2,h*2)
  }

  let frame=0, elapsed=0, last=0, visible=false
  function resize() {
    const w=box.clientWidth, h=box.clientHeight
    const ratio=Math.min(3,Math.max(2,window.devicePixelRatio || 1),1700/Math.max(w,h))
    for (const g of layers) {
      const c=g.canvas
      c.width=Math.round(w*ratio)
      c.height=Math.round(h*ratio)
      const scale=Math.min(c.width/540,c.height/500)
      g.translate(c.width/2,c.height/2)
      g.scale(scale,scale)
      g.translate(0,-20)
      g.rotate(-17*Math.PI/180)
      g.translate(-270,-230)
      g.globalCompositeOperation='lighter'
    }
    if (visible) draw()
  }

  function draw() {
    for(const g of layers) g.clearRect(-60,66,660,320)
    const phase=elapsed/4250, head=length*((phase+.195)%1), p=nodes[0]
    const pulse=1+.045*Math.sin(phase*Math.PI*6)
    // Soft light and a continuous tapered core. Split only where the ring goes behind the helmet.
    for(let i=0;i<=trail;i++) {
      const v=nodes[i], u=i/trail, k=1-u
      sample(head-i,v)
      v.drift=Math.sin(Math.PI*u)*(.75+.25*Math.cos(phase*12+u*5))
      v.radius=k*k*v.depth
      if(i%2===0) {
        const g=layers[v.layer], r=(6+14*k)*v.depth
        glow(g,halo,v.x,v.y,r,r,.155*k*k)
        glow(g,halo,v.x,v.y,6*v.depth,6*v.depth,.47*k*k*k)
      }
    }
    function ribbon(side,width,color,offset) {
      const g=layers[side]
      g.globalAlpha=1
      g.fillStyle=color
      g.beginPath()
      for(let i=0;i<=trail;i++) {
        const v=nodes[i]
        if(v.layer!==side && (!i || nodes[i-1].layer!==side)) continue
        const d=offset*v.drift+width*v.radius
        g.lineTo(v.x+v.nx*d,v.y+v.ny*d)
      }
      for(let i=trail;i>=0;i--) {
        const v=nodes[i]
        if(v.layer!==side && (!i || nodes[i-1].layer!==side)) continue
        const d=offset*v.drift-width*v.radius
        g.lineTo(v.x+v.nx*d,v.y+v.ny*d)
      }
      g.closePath()
      g.fill()
    }
    for (let side=0;side<2;side++) {
      if(p.layer!==side && nodes[trail].layer!==side) continue
      ribbon(side,2.25,'#ccff1bbd',0)
      ribbon(side,1.15,'#ffffe5',0)
      ribbon(side,.72,'#e1ff53bb',4.4)
      ribbon(side,.55,'#d5ff3e99',-6)
    }
    const g=layers[p.layer]
    g.save()
    g.translate(p.x,p.y)
    g.rotate(Math.atan2(-p.nx,p.ny))
    g.scale(p.depth*pulse,p.depth*pulse)
    glow(g,halo,0,0,51,43,.43)
    glow(g,halo,0,0,22,20,.96)
    glow(g,shine,-4,0,35,1.55,.93)
    glow(g,shine,0,0,1.1,13,.68)
    glow(g,fire,0,0,9,7.8,1)
    g.restore()
  }

  function tick(now) {
    if(last) elapsed+=Math.min(now-last,80)
    last=now
    draw()
    frame=requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    last=0
    if(!visible || document.hidden) return
    draw()
    if(!rm.matches && !document.body.classList.contains('motion-paused')) frame=requestAnimationFrame(tick)
  }
  resize()
  new ResizeObserver(resize).observe(box)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(box)
  document.addEventListener('visibilitychange',sync)
  rm.addEventListener('change',sync)
  document.querySelector('#clients .motion').addEventListener('click',sync)
})()

const caseSlugs=["djnagoo","karaoke-rave","digital-events","sunrise-republic","oppaacha","djlolly","39kingdom","partytime","sluchainosti","st-event","stastoropov","help-wedding","school-xyz","welldone","bimtara","synergy","wap","brkwood"];
$('#visit').addEventListener('click',()=>goal('case_open',{slug:caseSlugs[siteIndex]}));
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="https://t.me/"]');
  if(!link)return;
  const place=link.closest('header')?'header':link.closest('.hero')?'hero':link.closest('#overlay')?'menu':link.closest('footer')?'footer':link.closest('section,dialog')?.id||'unknown';
  goal('tg_click',{place});
});
function legacyAnchor(){
  const target=({'#identity':'#brand','#characters':'#mascot'})[location.hash];
  if(target) document.querySelector(target)?.scrollIntoView();
}
window.addEventListener('hashchange',legacyAnchor);
legacyAnchor();
