if (window.GIFT_CONFIG?.id === 'sama') document.documentElement.classList.add('gift-sama');

// Personalize these two values when the real details are ready.
const FRIENDSHIP_START_DATE = window.GIFT_CONFIG?.friendshipStartDate || '2024-03-05';
const PLACES = []; // { name: 'Cafe name', detail: 'Our first coffee', x: 35, y: 48, future: false }
const VIDEO_FILES = window.GIFT_CONFIG?.media?.videos || [];
// Keep each photo in one visual section only: hero, pile, timeline, then scrapbook album.
const heroPhotoFile = window.GIFT_CONFIG?.media?.heroPhoto || '';

let pilePhotos = []; let timelinePhotos = []; let albumPhotos = [];
function allocateUniquePhotoSections() {
  const pool = photos.filter(file => file !== heroPhotoFile);
  pilePhotos = pool.slice(0, 12);
  timelinePhotos = pool.slice(12, 52);
  albumPhotos = pool.slice(52);
}
const captions=['A moment worth keeping \u2661','One for the memory book','The little things \u2727','A favorite kind of day','Us, being us \u2661','A memory to keep close'];
const $=id=>document.getElementById(id); let photos=[]; let currentPage=0;
// Graceful media fallback: mark broken images/videos so CSS can show a placeholder.
document.addEventListener('error',function(e){var t=e.target;if(t&&(t.tagName==='IMG'||t.tagName==='VIDEO')){t.classList.add('media-error');}},true);
fetch('photos.json').then(r=>r.json()).then(list=>{photos=Array.isArray(list)?list:[];allocateUniquePhotoSections();const hero=window.GIFT_CONFIG?.media?.heroPhoto;const heroFile=hero&&photos.includes(hero)?hero:photos[0];if(heroFile)$('heroPhoto').src=photoUrl(heroFile);renderBook();renderPile();renderTimeline();}).catch(error=>console.error('Could not load photos.json:',error));
function photoUrl(file){return (window.GIFT_CONFIG?.media?.photoDirectory||'assets/photos/')+encodeURIComponent(file)}
$('openGift').addEventListener('click',()=>{$('letter').scrollIntoView({behavior:'smooth'});document.querySelector('.intro-card').animate([{transform:'scale(.97)'},{transform:'scale(1.015)'},{transform:'scale(1)'}],{duration:650});});
// Flipbook: paired pages, with click controls and touch-friendly corner navigation.
function pageMarkup(index){if(index>=albumPhotos.length)return `<p>And the story<br>keeps going...</p><small>THE NEXT CHAPTER IS OURS</small>`;return `<img src="${photoUrl(albumPhotos[index])}" alt="Memory ${index+1}" loading="lazy" decoding="async"><p>${captions[index%captions.length]}</p><small>OUR LITTLE MEMORY \u00b7 ${String(index+1).padStart(2,'0')}</small>`;}
function renderBook(){const m=albumPhotos.length;const maxSpread=Math.max(0,Math.floor(m/2));const s=currentPage;let leftHtml,rightHtml;if(s===0){leftHtml='<p>Our little<br><em>memory book.</em></p><small>TURN THE PAGE \u2661</small>';rightHtml=pageMarkup(0);}else{const li=2*s-1,ri=2*s;leftHtml=pageMarkup(li);rightHtml=(ri<m)?pageMarkup(ri):'<p>And the story<br>keeps going...</p><small>THE NEXT CHAPTER IS OURS</small>';}$('leftContent').innerHTML=leftHtml;$('rightContent').innerHTML=rightHtml;$('leftNumber').textContent=String(s===0?1:s*2).padStart(2,'0');$('rightNumber').textContent=String(s===0?2:s*2+1).padStart(2,'0');$('prevPage').disabled=(s===0);$('nextPage').disabled=(s>=maxSpread);}
function turnPage(dir){const maxSpread=Math.floor(albumPhotos.length/2);const next=currentPage+dir;if(next<0||next>maxSpread)return;const page=document.querySelector('.right-page');page.classList.add('turning');setTimeout(()=>{currentPage=next;page.classList.remove('turning');renderBook();},300);}
$('nextPage').addEventListener('click',()=>turnPage(1));$('prevPage').addEventListener('click',()=>turnPage(-1));$('book').addEventListener('click',e=>{if(e.target.closest('.page-corner'))turnPage(1);});
// Draggable polaroid pile; pointer events work with mouse and touch.
function renderPile(){const host=$('photoPile');host.innerHTML='';const chosen=pilePhotos;chosen.forEach((file,i)=>{const card=document.createElement('div');card.className='pile-photo';card.style.left=`${5+(i*17)%78}%`;card.style.top=`${5+(i*29)%62}%`;card.style.transform=`rotate(${(i%2?1:-1)*(2+i%5)}deg)`;card.style.zIndex=i+1;card.innerHTML=`<img src="${photoUrl(file)}" alt="Draggable memory" loading="lazy" decoding="async"><small>${captions[i%captions.length]}</small>`;host.append(card);makeDraggable(card,host);});}
function makeDraggable(card,host){let startX=0,startY=0,origX=0,origY=0,drag=false;card.addEventListener('pointerdown',e=>{drag=true;card.setPointerCapture(e.pointerId);const r=card.getBoundingClientRect(),p=host.getBoundingClientRect();startX=e.clientX;startY=e.clientY;origX=r.left-p.left;origY=r.top-p.top;card.style.zIndex=++pileZ;card.style.transition='none';});card.addEventListener('pointermove',e=>{if(!drag)return;const p=host.getBoundingClientRect();card.style.left=`${Math.max(0,Math.min(p.width-card.offsetWidth,origX+e.clientX-startX))}px`;card.style.top=`${Math.max(0,Math.min(p.height-card.offsetHeight,origY+e.clientY-startY))}px`;});const end=()=>{drag=false;card.style.transition='box-shadow .2s';};card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end);}let pileZ=20;
// Build a visual timeline from the complete photo collection, preserving the supplied order.
// The photos are grouped into small chapters; no event dates or locations are invented.
function renderTimeline(){
 const host=$('timeline'); if(!host||!timelinePhotos.length)return;
 host.innerHTML='<div class="timeline-line"></div>';
 const chapters=[
  ['The little moments','A handful of snapshots that deserve a place in the memory book.'],
  ['A day to remember','Four frames, one little chapter in the story.'],
  ['Same smiles, new memories','A few moments from this friendship story.'],
  ['The photo-dump chapter','Because some memories are too good to leave in the camera roll.'],
  ['A collection of us','Different frames, familiar happiness.'],
  ['The good-day gallery','A few more snapshots to keep close.'],
  ['Little things, big memories','The details that make the days special.'],
  ['More moments together','Another page in the memory book.'],
  ['Snapshots to keep','A small collection worth looking back on.'],
  ['Still adding to the story','This timeline is only getting started.']
 ];
 const size=4;
 chapters.forEach((chapter,i)=>{
  const group=timelinePhotos.slice(i*size,Math.min((i+1)*size,timelinePhotos.length)); if(!group.length)return;
  const item=document.createElement('article'); item.className='timeline-item';
  const dot=document.createElement('span'); dot.className='timeline-dot'; dot.textContent='\u2665';
  const content=document.createElement('div');
  const label=document.createElement('small'); label.textContent='MEMORY CHAPTER '+String(i+1).padStart(2,'0');
  const title=document.createElement('h3'); title.textContent=chapter[0];
  const desc=document.createElement('p'); desc.textContent=chapter[1];
  const gallery=document.createElement('div'); gallery.className='timeline-gallery';
  group.forEach((file,j)=>{const img=document.createElement('img');img.src=photoUrl(file);img.alt='Friendship memory '+(i*size+j+1);img.loading='lazy';gallery.append(img);});
  content.append(label,title,desc,gallery); item.append(dot,content); host.append(item);
 });
}
// Live friendship duration, using the configured start date.
function updateFriendshipCounter(){
 const start=new Date(FRIENDSHIP_START_DATE+'T00:00:00'); const now=new Date();
 if(Number.isNaN(start.getTime()))return;
 const days=Math.max(0,Math.floor((now-start)/86400000));
 let years=now.getFullYear()-start.getFullYear(); let months=now.getMonth()-start.getMonth();
 if(now.getDate()<start.getDate())months--;
 if(months<0){years--;months+=12;}
 const anniversary=new Date(start); anniversary.setFullYear(start.getFullYear()+years); anniversary.setMonth(start.getMonth()+months);
 const extra=Math.max(0,Math.floor((now-anniversary)/86400000));
 $('friendshipDays').textContent=days.toLocaleString();$('friendshipYears').textContent=years;$('friendshipMonths').textContent=months;$('friendshipExtraDays').textContent=extra;
}
updateFriendshipCounter(); setInterval(updateFriendshipCounter,60000);
// Local videos: load and play only the active memory while its section is visible.
const videoGrid = $('videoGrid');
if (videoGrid && Array.isArray(VIDEO_FILES) && VIDEO_FILES.length) {
  const videoSlides = VIDEO_FILES.map((file, index) => {
    const card = document.createElement('article');
    card.className = 'video-card embla__slide';
    card.dataset.slide = String(index);
    const media = document.createElement('div');
    media.className = 'video-parallax';
    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'none';
    video.playsInline = true;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.dataset.src = 'assets/videos/' + encodeURIComponent(file);
    video.setAttribute('aria-label', 'Memory video ' + (index + 1));
    video.addEventListener('error', () => { card.classList.add('media-error'); video.pause(); });
    media.append(video);
    const caption = document.createElement('p');
    caption.textContent = 'A little moment to replay';
    card.append(media, caption);
    return card;
  });
  videoGrid.replaceChildren(...videoSlides);
  const shell = document.createElement('div');
  shell.className = 'video-carousel-shell';
  videoGrid.parentNode.insertBefore(shell, videoGrid);
  shell.append(videoGrid);
  const track = document.createElement('div');
  track.className = 'video-grid-track embla__container';
  track.setAttribute('dir', 'ltr');
  track.append(...videoSlides);
  videoGrid.append(track);
  videoGrid.tabIndex = 0;
  videoGrid.setAttribute('role', 'region');
  videoGrid.setAttribute('aria-roledescription', 'carousel');
  videoGrid.setAttribute('aria-label', 'Video memories');
  videoGrid.setAttribute('dir', 'ltr');
  const controls = document.createElement('div');
  controls.className = 'video-carousel-controls';
  const previous = document.createElement('button');
  previous.type = 'button'; previous.className = 'video-carousel-arrow';
  const progress = document.createElement('div');
  progress.className = 'video-carousel-progress'; progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-valuemin', '1'); progress.setAttribute('aria-valuemax', String(videoSlides.length));
  const progressTrack = document.createElement('span');
  const progressFill = document.createElement('i');
  progressTrack.append(progressFill);
  const count = document.createElement('small'); count.className = 'video-carousel-count';
  progress.append(progressTrack, count);
  const next = document.createElement('button');
  next.type = 'button'; next.className = 'video-carousel-arrow';
  controls.append(previous, progress, next); shell.append(controls);

  let activeSlide = 0;
  let sectionIsVisible = false;
  let embla = null;
  const language = () => document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const updateLabels = () => {
    const ar = language() === 'ar';
    previous.textContent = ar ? '\u203a' : '\u2039';
    next.textContent = ar ? '\u2039' : '\u203a';
    previous.setAttribute('aria-label', ar ? '\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0642' : 'Previous video');
    next.setAttribute('aria-label', ar ? '\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u062a\u0627\u0644\u064a' : 'Next video');
  };
  const releaseVideo = video => {
    if (!video) return;
    try {
      video.pause();
      if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
    } catch (error) { console.warn('Could not release inactive memory video:', error); }
  };
  const activateVideo = index => {
    videoSlides.forEach((slide, slideIndex) => {
      const video = slide.querySelector('video');
      if (!video) return;
      if (slideIndex !== index || !sectionIsVisible || document.hidden) { releaseVideo(video); return; }
      if (!video.getAttribute('src')) {
        video.src = video.dataset.src;
        try { video.load(); } catch (error) { console.warn('Could not load memory video:', error); }
      }
      try {
        const attempt = video.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => video.classList.add('autoplay-blocked'));
      } catch (error) {
        video.classList.add('autoplay-blocked');
        console.warn('Memory video autoplay is unavailable:', error);
      }
    });
  };
  const updateParallax = () => {
    if (!embla) return;
    const progressValue = embla.scrollProgress();
    const snaps = embla.scrollSnapList();
    videoSlides.forEach((slide, index) => {
      const layer = slide.querySelector('.video-parallax');
      if (!layer) return;
      const snap = snaps[Math.min(index, snaps.length - 1)] || 0;
      layer.style.transform = 'translate3d(' + (-(progressValue - snap) * 34) + '%, 0, 0)';
    });
  };
  const updateControls = () => {
    if (embla) activeSlide = embla.selectedScrollSnap();
    progressFill.style.transform = 'scaleX(' + ((activeSlide + 1) / videoSlides.length) + ')';
    progress.setAttribute('aria-valuenow', String(activeSlide + 1));
    count.textContent = String(activeSlide + 1).padStart(2, '0') + ' / ' + String(videoSlides.length).padStart(2, '0');
    previous.disabled = activeSlide === 0;
    next.disabled = activeSlide === videoSlides.length - 1;
    activateVideo(activeSlide); updateParallax();
  };
  const goTo = index => {
    const safe = Math.max(0, Math.min(videoSlides.length - 1, index));
    if (embla) embla.scrollTo(safe);
    else videoSlides[safe]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };
  previous.addEventListener('click', () => goTo(activeSlide - 1));
  next.addEventListener('click', () => goTo(activeSlide + 1));
  videoGrid.addEventListener('keydown', event => {
    if (event.target !== videoGrid) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activeSlide + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activeSlide - 1); }
  });
  try {
    if (typeof window.EmblaCarousel === 'function') {
      embla = window.EmblaCarousel(videoGrid, { align: 'center', containScroll: 'trimSnaps', loop: false, dragFree: false });
      embla.on('select', updateControls); embla.on('scroll', updateParallax); embla.on('reInit', updateControls);
    } else {
      videoGrid.classList.add('embla-fallback');
      videoGrid.addEventListener('scroll', () => {
        const center = videoGrid.getBoundingClientRect().left + videoGrid.clientWidth / 2;
        let closest = 0, distance = Infinity;
        videoSlides.forEach((slide, index) => {
          const rect = slide.getBoundingClientRect();
          const d = Math.abs(rect.left + rect.width / 2 - center);
          if (d < distance) { distance = d; closest = index; }
        });
        if (closest !== activeSlide) { activeSlide = closest; updateControls(); }
      }, { passive: true });
    }
  } catch (error) { console.warn('Embla unavailable; using native scrolling:', error); embla = null; videoGrid.classList.add('embla-fallback'); }

  const section = videoGrid.closest('.videos-section');
  if ('IntersectionObserver' in window && section) {
    try {
      const observer = new IntersectionObserver(entries => {
        sectionIsVisible = Boolean(entries[0]?.isIntersecting);
        activateVideo(activeSlide);
      }, { threshold: 0.2 });
      observer.observe(section);
    } catch (error) { console.warn('Video visibility observer unavailable:', error); sectionIsVisible = true; }
  } else sectionIsVisible = true;
  document.addEventListener('visibilitychange', () => activateVideo(activeSlide));
  window.addEventListener('gift:languagechange', updateLabels);
  window.addEventListener('pagehide', () => videoSlides.forEach(slide => releaseVideo(slide.querySelector('video'))));
  updateLabels(); updateControls();
}
// Sama video-call memories: accessible responsive coverflow carousel.
const callMemoryFiles=window.GIFT_CONFIG?.media?.videoCallMemories||[];
const callHost=$('videoCallGrid');
if(callHost){
 const callSection=document.getElementById('videoCallSection');
 if(callMemoryFiles.length){
  if(callSection){callSection.style.display='';callSection.classList.add('visible');}
  callHost.classList.add('video-call-carousel','video-call-coverflow');
  const track=document.createElement('div');track.className='video-call-track';track.tabIndex=0;track.setAttribute('role','region');
  const slides=callMemoryFiles.map((file,i)=>{
   const card=document.createElement('button');card.type='button';card.className='video-call-slide';card.setAttribute('aria-label','Show memory '+(i+1));
   const img=document.createElement('img');img.src=photoUrl(file);img.alt='Video-call memory '+(i+1);img.loading=i<2?'eager':'lazy';img.decoding='async';card.append(img);track.append(card);card.addEventListener('click',()=>go(i));return card;
  });
  const controls=document.createElement('div');controls.className='video-call-controls';
  const prev=document.createElement('button');prev.type='button';prev.className='video-call-arrow';
  const status=document.createElement('span');status.className='video-call-status';status.setAttribute('aria-live','polite');
  const next=document.createElement('button');next.type='button';next.className='video-call-arrow';
  const dots=document.createElement('div');dots.className='video-call-dots';let active=0;
  const indicators=slides.map((_,i)=>{const d=document.createElement('button');d.type='button';d.className='video-call-dot';d.addEventListener('click',()=>go(i));dots.append(d);return d;});
  function rtl(){return document.documentElement.dir==='rtl'||document.documentElement.classList.contains('arabic-mode');}
  function updateLabels(){
   prev.textContent=rtl()?'\u203a':'\u2039';next.textContent=rtl()?'\u2039':'\u203a';
   prev.setAttribute('aria-label',rtl()?'\u0627\u0644\u0630\u0643\u0631\u0649 \u0627\u0644\u0633\u0627\u0628\u0642\u0629':'Previous memory');
   next.setAttribute('aria-label',rtl()?'\u0627\u0644\u0630\u0643\u0631\u0649 \u0627\u0644\u062a\u0627\u0644\u064a\u0629':'Next memory');
   indicators.forEach((d,i)=>d.setAttribute('aria-label',(rtl()?'\u0627\u0639\u0631\u0636\u064a \u0627\u0644\u0630\u0643\u0631\u0649 ':'Show memory ')+(i+1)));
   controls.dir=rtl()?'rtl':'ltr';
  }
  function render(){
   slides.forEach((card,i)=>{
    let offset=i-active;if(offset>slides.length/2)offset-=slides.length;if(offset< -slides.length/2)offset+=slides.length;
    const visualOffset=offset*(rtl()?-1:1);
    card.style.setProperty('--cover-x',(visualOffset*(window.innerWidth<=600?72:78))+'%');
    card.style.setProperty('--cover-z',(-Math.abs(offset)*145)+'px');
    card.style.setProperty('--cover-rotate',(visualOffset*-13)+'deg');
    card.style.setProperty('--cover-scale',String(1-Math.abs(offset)*.13));
    card.style.setProperty('--cover-opacity',String(Math.max(.28,1-Math.abs(offset)*.27)));
    card.style.zIndex=String(20-Math.abs(offset));card.classList.toggle('is-active',i===active);
    card.tabIndex=Math.abs(offset)<=2?0:-1;card.setAttribute('aria-hidden',Math.abs(offset)>2?'true':'false');
   });
   status.textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
   indicators.forEach((d,i)=>{d.classList.toggle('is-active',i===active);d.setAttribute('aria-current',i===active?'true':'false');});updateLabels();
  }
  function go(i){active=(i+slides.length)%slides.length;render();}
  prev.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));
  track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(active+(rtl()?1:-1));}if(e.key==='ArrowRight'){e.preventDefault();go(active+(rtl()?-1:1));}});
  let pointerStart=null;track.addEventListener('pointerdown',e=>{pointerStart=e.clientX;});
  track.addEventListener('pointerup',e=>{if(pointerStart===null)return;const delta=e.clientX-pointerStart;pointerStart=null;if(Math.abs(delta)>45)go(active+(delta<0?(rtl()?-1:1):(rtl()?1:-1)));});
  track.addEventListener('pointercancel',()=>{pointerStart=null;});
  callHost.append(track,controls,dots);controls.append(prev,status,next);
  window.addEventListener('gift:languagechange',render);window.addEventListener('resize',render);render();
 }else if(callSection)callSection.style.display='none';
}
// Interactive map intentionally omitted, as requested.
// Scratch card canvas with pointer support.
function setupScratch(){const canvas=$('scratchCanvas'),ctx=canvas.getContext('2d');const draw=()=>{const r=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='source-over';const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#d9c9c5');g.addColorStop(.5,'#f5e8e2');g.addColorStop(1,'#cdb9b7');ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle='#9c7f80';ctx.font='600 12px DM Sans';ctx.textAlign='center';ctx.fillText(document.documentElement.lang==='ar'?'\u0627\u062e\u0631\u0628\u0634 \u0647\u0646\u0627':'\u2727  SCRATCH HERE  \u2727',r.width/2,r.height/2+4);};draw();let scratching=false;function rub(e){if(!scratching)return;const r=canvas.getBoundingClientRect();ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(e.clientX-r.left,e.clientY-r.top,19,0,Math.PI*2);ctx.fill();}canvas.addEventListener('pointerdown',e=>{scratching=true;canvas.setPointerCapture(e.pointerId);rub(e);});canvas.addEventListener('pointermove',rub);['pointerup','pointercancel'].forEach(n=>canvas.addEventListener(n,()=>scratching=false));$('resetScratch').addEventListener('click',draw);window.addEventListener('resize',draw);}setupScratch();
$('waxSeal').addEventListener('click',()=>{$('envelope').classList.toggle('open');});$('openEnvelope').addEventListener('click',()=>{document.querySelector('.envelope-card').scrollIntoView({behavior:'smooth',block:'center'});$('envelope').classList.add('open');});
const defaultLetters = [
  ['\u2601', 'Open when you miss me', 'Even from far away, you have a place in my thoughts. Sending you the biggest hug. \u2661'],
  ['\u2615', 'Open after a long day', 'Take a breath. You did enough today. Rest, reset, and remember how amazing you are.'],
  ['\u2726', 'Open when you need a smile', 'Reminder: your laugh is contagious and your existence makes ordinary days better.'],
  ['\u2661', 'Open when you doubt yourself', 'You are capable, kind, and stronger than you think. I hope you see yourself the way your friends do.']
];
function localizedMessage(value, lang) {
  return typeof value === 'string' ? value : (value?.[lang] || value?.en || '');
}
function renderOpenWhenLetters(lang = document.documentElement.lang || 'en') {
  const host = $('letterGrid');
  if (!host) return;
  const configured = window.GIFT_CONFIG?.id === 'sama' ? window.GIFT_CONFIG?.messages?.openWhen : null;
  const letters = configured || defaultLetters.map(([icon, title, body]) => ({ icon, title, body }));
  host.replaceChildren();
  letters.forEach(letter => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'letter-choice';
    const icon = document.createElement('span');
    icon.textContent = letter.icon || '\u2661';
    const title = document.createElement('small');
    title.textContent = localizedMessage(letter.title, lang);
    button.append(icon, title);
    button.addEventListener('click', () => {
      host.querySelectorAll('.letter-choice').forEach(item => item.classList.remove('selected'));
      button.classList.add('selected');
      $('openNote').textContent = localizedMessage(letter.body, lang);
    });
    host.append(button);
  });
  $('openNote').textContent = lang === 'ar' ? '\u0627\u062e\u062a\u0627\u0631\u064a \u062c\u0648\u0627\u0628 \u0635\u063a\u064a\u0631 \u0645\u0646 \u0641\u0648\u0642 \u2661' : 'Choose a little letter above \u2661';
}
renderOpenWhenLetters();
window.addEventListener('gift:languagechange', event => renderOpenWhenLetters(event.detail?.language || 'en'));

// Typewriter note.
const note=window.GIFT_CONFIG?.messages?.closingNote||'Thank you for being part of my story. May life bring you soft days, loud laughs, beautiful surprises, and a thousand reasons to smile. You deserve all of it. \u2661';let typewriterStarted=false,typewriterTimer=null;function animateTypedMessage(){typewriterStarted=true;clearTimeout(typewriterTimer);const language=window.GiftI18n?.language||document.documentElement.lang||"en";const message=typeof note==="string"?(window.GiftI18n?.translate(note)||note):(note?.[language]||note?.en||"");const target=$('typedMessage');target.textContent='';let index=0;function typeNext(){if(index<message.length){target.textContent=message.slice(0,++index);typewriterTimer=setTimeout(typeNext,38);}}typeNext();}window.GiftTypewriter={start:animateTypedMessage,restart:()=>{if(typewriterStarted)animateTypedMessage();}};const typeObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){animateTypedMessage();typeObserver.disconnect();}},{threshold:.3});typeObserver.observe(document.querySelector('.typewriter-section'));
// Soft floating particles that drift toward the pointer and burst into tiny hearts on clicks.
const canvas=$('particles'),ctx=canvas.getContext('2d');let W=0,H=0,particles=[];function resizeParticles(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}window.addEventListener('resize',resizeParticles);resizeParticles();for(let i=0;i<42;i++)particles.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,s:1+Math.random()*2});let mouse={x:-1000,y:-1000};window.addEventListener('pointermove',e=>mouse={x:e.clientX,y:e.clientY});window.addEventListener('click',e=>{for(let i=0;i<7;i++)particles.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*2.5,vy:(Math.random()-.5)*2.5-1,s:2+Math.random()*2,life:80,heart:true});});function animateParticles(){ctx.clearRect(0,0,W,H);particles=particles.filter(p=>!p.life||p.life>0);particles.forEach(p=>{const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<120){p.vx-=dx*.000025;p.vy-=dy*.000025;}p.x+=p.vx;p.y+=p.vy;p.vx*=.995;p.vy*=.995;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;ctx.globalAlpha=p.life?Math.min(1,p.life/35):.35;ctx.fillStyle='#cf8c9b';ctx.font=`${p.s*7}px serif`;ctx.fillText(p.heart?'\u2661':'\u2726',p.x,p.y);if(p.life)p.life--;});ctx.globalAlpha=1;requestAnimationFrame(animateParticles);}animateParticles();
// Reveal sections as they enter the viewport.
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{rootMargin:'0px 0px -40px 0px',threshold:0});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

