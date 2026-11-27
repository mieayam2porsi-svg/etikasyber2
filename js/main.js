(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const G=window.gsap&&window.ScrollTrigger;if(window.lucide)lucide.createIcons();
const cv=$('#bg'),cx=cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(70,Math.floor(W*H/20000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
function draw(){cx.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(0,200,255,${.22*(1-d/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
cx.fillStyle=i%5?'rgba(0,200,255,.7)':'rgba(139,92,246,.9)';cx.beginPath();cx.arc(a.x,a.y,1.6,0,7);cx.fill()}
if(!rm)requestAnimationFrame(draw)}
rs();draw();addEventListener('resize',rs);
const fx=$('.fx');for(let i=0;i<7;i++){const s=document.createElement('div');s.className='st';s.style.cssText=`left:${8+i*14}%;animation-duration:${7+i*2}s;animation-delay:-${i*2}s`;fx.appendChild(s)}
if(G){gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!rm){const l=new Lenis({lerp:.1});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
gsap.to('#prog',{scaleX:1,ease:'none',scrollTrigger:{scrub:.3,start:0,end:'max'}});
ScrollTrigger.create({start:60,onUpdate:s=>$('nav').classList.toggle('sc',s.scroll()>60)});
if(!rm){gsap.to('.o1',{x:120,y:80,duration:9,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to('.o2',{opacity:.12,duration:5,yoyo:true,repeat:-1});
gsap.to('.fx',{y:-60,ease:'none',scrollTrigger:{scrub:1,start:0,end:'max'}});
$$('[data-split]').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');
gsap.from($$('.w>span',el),{yPercent:115,opacity:0,stagger:.08,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}})});
$$('.rv').forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.9,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
const cs=$$('.card,.tl-item,.fr,.cmp>div,.ill');gsap.set(cs,{opacity:0,y:40});
ScrollTrigger.batch(cs,{start:'top 94%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,stagger:.12,duration:.8,ease:'power3.out'})});
gsap.to('.rings',{rotate:90,ease:'none',scrollTrigger:{scrub:1,start:0,end:'+=900'}});
gsap.to('.pt',{opacity:0,duration:.6})}else gsap.set('.pt',{opacity:0})}
else $('.pt').style.opacity=0;
$$('a[href*=".html"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h.startsWith('http')||!G||rm)return;e.preventDefault();gsap.to('.pt',{opacity:1,duration:.4,onComplete:()=>location.href=h})}));
const tr=$('.track');if(tr){const sl=$$('.sl'),n=sl.length,dots=$('.dots');let i=0,v=3,t;
sl.forEach((s,k)=>{const img=$('img',s),no=$('.no',s),inp=$('input',s);
const set=src=>{img.src=src;img.hidden=false;no.hidden=true};
let saved=null;try{saved=localStorage.getItem('ce-photo-'+k)}catch(e){}
if(saved)set(saved);else{img.onerror=()=>{img.hidden=true;no.hidden=false};img.src='assets/images/'+s.dataset.n.toLowerCase()+'.jpg'}
inp.addEventListener('change',()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),sc=Math.min(1,700/im.width);c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.85);set(d);try{localStorage.setItem('ce-photo-'+k,d)}catch(e){}
if(G&&!rm)gsap.from(img,{scale:1.25,opacity:0,duration:.8,ease:'power3.out'})};im.src=r.result};r.readAsDataURL(f)})});
for(let k=0;k<n;k++){const b=document.createElement('button');b.setAttribute('aria-label','Foto '+(k+1));b.onclick=()=>{go(k);auto()};dots.appendChild(b)}
const max=()=>Math.max(0,n-v);
function go(k){i=k>max()?0:k<0?max():k;tr.style.transform=`translateX(${-i*100/v}%)`;$$('button',dots).forEach((b,x)=>{b.classList.toggle('on',x===i);b.style.display=x>max()?'none':''})}
function lay(){v=innerWidth>900?3:innerWidth>600?2:1;tr.style.setProperty('--v',v);go(Math.min(i,max()))}
function auto(){clearInterval(t);if(!rm)t=setInterval(()=>go(i+1),4200)}
$('.nx').onclick=()=>{go(i+1);auto()};$('.pv').onclick=()=>{go(i-1);auto()};
$('.car').addEventListener('mouseenter',()=>clearInterval(t));$('.car').addEventListener('mouseleave',auto);
let sx=0;$('.vp').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('.vp').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(i+(d<0?1:-1));auto()}});
addEventListener('resize',lay);lay();auto()}
})();
