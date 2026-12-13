// Personalize these two values when the real details are ready.
const FRIENDSHIP_START_DATE = '2024-05-12'; // 12 May 2024 (day/month/year)
const PLACES = []; // { name: 'Cafe name', detail: 'Our first coffee', x: 35, y: 48, future: false }
const VIDEO_FILES = ['WhatsApp Video 2026-12-07 at 9.29.53 PM.mp4','WhatsApp Video 2026-12-07 at 9.30.03 PM.mp4'];
const captions=['A moment worth keeping ♡','One for the memory book','The little things ✿','A favorite kind of day','Us, being us ♡','A memory to keep close'];
const $=id=>document.getElementById(id); let photos=[]; let currentPage=0; let musicOn=false;
const musicSrc='https://www.youtube-nocookie.com/embed/CCRxEbi75iE?autoplay=1&loop=1&playlist=CCRxEbi75iE&enablejsapi=1';
function setMusic(on){musicOn=on;$('youtubeAudio').innerHTML=on?`<iframe title="Our song" width="1" height="1" src="${musicSrc}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:'';$('musicLabel').textContent=on?'Pause our song':'Our song · play';$('vinylToggle').classList.toggle('playing',on);$('musicToggle').classList.toggle('playing',on);$('musicToggle').querySelector('.vinyl-mini').textContent=on?'♫':'♪';}
// Attempt autoplay on page load. Browsers may block audible autoplay; the visible player is the one-tap fallback.
window.addEventListener('DOMContentLoaded',()=>{setMusic(true);});$('musicToggle').addEventListener('click',()=>setMusic(!musicOn));$('vinylToggle').addEventListener('click',()=>setMusic(!musicOn));
fetch('photos.json').then(r=>r.json()).then(list=>{photos=Array.isArray(list)?list:[];if(photos[0])$('heroPhoto').src=photoUrl(photos[0]);renderBook();renderPile();}).catch(()=>{});
function photoUrl(file){return 'assets/photos/'+encodeURIComponent(file)}
$('openGift').addEventListener('click',()=>{$('letter').scrollIntoView({behavior:'smooth'});document.querySelector('.intro-card').animate([{transform:'scale(.97)'},{transform:'scale(1.015)'},{transform:'scale(1)'}],{duration:650});});
// Flipbook: paired pages, with click controls and touch-friendly corner navigation.
function pageMarkup(index){if(index>=photos.length)return `<p>And the story<br>keeps going...</p><small>THE NEXT CHAPTER IS OURS</small>`;return `<img src="${photoUrl(photos[index])}" alt="Memory ${index+1}"><p>${captions[index%captions.length]}</p><small>OUR LITTLE MEMORY · ${String(index+1).padStart(2,'0')}</small>`;}
function renderBook(){const left=currentPage,right=currentPage+1;$('leftContent').innerHTML=left===0?'<p>Our little<br><em>memory book.</em></p><small>TURN THE PAGE ♡</small>':pageMarkup(left-1);$('rightContent').innerHTML=pageMarkup(right);$('leftNumber').textContent=String(left+1).padStart(2,'0');$('rightNumber').textContent=String(right+1).padStart(2,'0');$('prevPage').disabled=currentPage===0;$('nextPage').disabled=currentPage>=Math.max(0,photos.length-1);}
function turnPage(dir){const next=currentPage+dir*2;if(next<0||next>=photos.length)return;const page=document.querySelector('.right-page');page.classList.add('turning');setTimeout(()=>{currentPage=next;page.classList.remove('turning');renderBook();},300);}
$('nextPage').addEventListener('click',()=>turnPage(1));$('prevPage').addEventListener('click',()=>turnPage(-1));$('book').addEventListener('click',e=>{if(e.target.closest('.page-corner'))turnPage(1);});
// Draggable polaroid pile; pointer events work with mouse and touch.
function renderPile(){const host=$('photoPile');host.innerHTML='';const chosen=photos.slice(0,Math.min(12,photos.length));chosen.forEach((file,i)=>{const card=document.createElement('div');card.className='pile-photo';card.style.left=`${5+(i*17)%78}%`;card.style.top=`${5+(i*29)%62}%`;card.style.transform=`rotate(${(i%2?1:-1)*(2+i%5)}deg)`;card.style.zIndex=i+1;card.innerHTML=`<img src="${photoUrl(file)}" alt="Draggable memory"><small>${captions[i%captions.length]}</small>`;host.append(card);makeDraggable(card,host);});}
function makeDraggable(card,host){let startX=0,startY=0,origX=0,origY=0,drag=false;card.addEventListener('pointerdown',e=>{drag=true;card.setPointerCapture(e.pointerId);const r=card.getBoundingClientRect(),p=host.getBoundingClientRect();startX=e.clientX;startY=e.clientY;origX=r.left-p.left;origY=r.top-p.top;card.style.zIndex=++pileZ;card.style.transition='none';});card.addEventListener('pointermove',e=>{if(!drag)return;const p=host.getBoundingClientRect();card.style.left=`${Math.max(0,Math.min(p.width-card.offsetWidth,origX+e.clientX-startX))}px`;card.style.top=`${Math.max(0,Math.min(p.height-card.offsetHeight,origY+e.clientY-startY))}px`;});const end=()=>{drag=false;card.style.transition='box-shadow .2s';};card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end);}let pileZ=20;
// Build a visual timeline from the complete photo collection, preserving the supplied order.
// The photos are grouped into small chapters; no event dates or locations are invented.
function renderTimeline(){
 const host=$('timeline'); if(!host||!photos.length)return;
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
  const group=photos.slice(i*size,Math.min((i+1)*size,photos.length)); if(!group.length)return;
  const item=document.createElement('article'); item.className='timeline-item';
  const dot=document.createElement('span'); dot.className='timeline-dot'; dot.textContent='♥';
  const content=document.createElement('div');
  const label=document.createElement('small'); label.textContent='MEMORY CHAPTER '+String(i+1).padStart(2,'0');
  const title=document.createElement('h3'); title.textContent=chapter[0];
  const desc=document.createElement('p'); desc.textContent=chapter[1];
  const gallery=document.createElement('div'); gallery.className='timeline-gallery';
  group.forEach((file,j)=>{const img=document.createElement('img');img.src=photoUrl(file);img.alt='Friendship memory '+(i*size+j+1);img.loading='lazy';gallery.append(img);});
  content.append(label,title,desc,gallery); item.append(dot,content); host.append(item);
 });
}
// Live friendship duration, using the supplied date (12 May 2024).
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
// Local videos are embedded as native controls, with no external upload required.
VIDEO_FILES.forEach((file,i)=>{const card=document.createElement('article');card.className='video-card';const video=document.createElement('video');video.controls=true;video.preload='metadata';video.playsInline=true;video.src='assets/videos/'+encodeURIComponent(file);const cap=document.createElement('p');cap.textContent=i===0?'A little moment in motion ♡':'Another memory to replay ✿';card.append(video,cap);$('videoGrid').append(card);});
// Interactive map intentionally omitted, as requested.
// Scratch card canvas with pointer support.
function setupScratch(){const canvas=$('scratchCanvas'),ctx=canvas.getContext('2d');const draw=()=>{const r=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='source-over';const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#d9c9c5');g.addColorStop(.5,'#f5e8e2');g.addColorStop(1,'#cdb9b7');ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle='#9c7f80';ctx.font='600 12px DM Sans';ctx.textAlign='center';ctx.fillText(document.documentElement.lang==='ar'?'اكشفي هنا':'✧  SCRATCH HERE  ✧',r.width/2,r.height/2+4);};draw();let scratching=false;function rub(e){if(!scratching)return;const r=canvas.getBoundingClientRect();ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(e.clientX-r.left,e.clientY-r.top,19,0,Math.PI*2);ctx.fill();}canvas.addEventListener('pointerdown',e=>{scratching=true;canvas.setPointerCapture(e.pointerId);rub(e);});canvas.addEventListener('pointermove',rub);['pointerup','pointercancel'].forEach(n=>canvas.addEventListener(n,()=>scratching=false));$('resetScratch').addEventListener('click',draw);window.addEventListener('resize',draw);}setupScratch();
$('waxSeal').addEventListener('click',()=>{$('envelope').classList.toggle('open');});$('openEnvelope').addEventListener('click',()=>{document.querySelector('.envelope-card').scrollIntoView({behavior:'smooth',block:'center'});$('envelope').classList.add('open');});
const letters=[['☁','Open when you miss me','Even from far away, you have a place in my thoughts. Sending you the biggest hug. ♡'],['☕','Open after a long day','Take a breath. You did enough today. Rest, reset, and remember how amazing you are.'],['✦','Open when you need a smile','Reminder: your laugh is contagious and your existence makes ordinary days better.'],['♡','Open when you doubt yourself','You are capable, kind, and stronger than you think. I hope you see yourself the way your friends do.']];letters.forEach((l,i)=>{const b=document.createElement('button');b.className='letter-choice';b.innerHTML=`<span>${l[0]}</span><small>${l[1]}</small>`;b.addEventListener('click',()=>{document.querySelectorAll('.letter-choice').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('openNote').textContent=l[2];});$('letterGrid').append(b);});
// Typewriter note.
const note='Thank you for being part of my story. May life bring you soft days, loud laughs, beautiful surprises, and a thousand reasons to smile. You deserve all of it. ♡';let typed=0;function typeNext(){if(typed<note.length){$('typedMessage').textContent+=note[typed++];setTimeout(typeNext,38);}}const typeObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){typeNext();typeObserver.disconnect();}},{threshold:.3});typeObserver.observe(document.querySelector('.typewriter-section'));
// Soft floating particles that drift toward the pointer and burst into tiny hearts on clicks.
const canvas=$('particles'),ctx=canvas.getContext('2d');let W=0,H=0,particles=[];function resizeParticles(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}window.addEventListener('resize',resizeParticles);resizeParticles();for(let i=0;i<42;i++)particles.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,s:1+Math.random()*2});let mouse={x:-1000,y:-1000};window.addEventListener('pointermove',e=>mouse={x:e.clientX,y:e.clientY});window.addEventListener('click',e=>{for(let i=0;i<7;i++)particles.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*2.5,vy:(Math.random()-.5)*2.5-1,s:2+Math.random()*2,life:80,heart:true});});function animateParticles(){ctx.clearRect(0,0,W,H);particles=particles.filter(p=>!p.life||p.life>0);particles.forEach(p=>{const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<120){p.vx-=dx*.000025;p.vy-=dy*.000025;}p.x+=p.vx;p.y+=p.vy;p.vx*=.995;p.vy*=.995;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;ctx.globalAlpha=p.life?Math.min(1,p.life/35):.35;ctx.fillStyle='#cf8c9b';ctx.font=`${p.s*7}px serif`;ctx.fillText(p.heart?'♡':'✦',p.x,p.y);if(p.life)p.life--;});ctx.globalAlpha=1;requestAnimationFrame(animateParticles);}animateParticles();
// Reveal sections as they enter the viewport.
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));


