// Shared by every page.
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// menu
const nav=$('#nav'),btn=$('#mbtn'),open=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.onclick=()=>open(!nav.classList.contains('open'));
$$('.links a').forEach(a=>a.addEventListener('click',()=>open(false)));

// things that follow the scroll: solid menu, video growing into place, home photos drifting
const video=$('.hvv'),photos=$('.show');
const onScroll=()=>{
  nav.classList.toggle('solid',scrollY>40);
  if(still)return;
  if(video){const p=(innerHeight-video.getBoundingClientRect().top)/(innerHeight*.7);video.style.setProperty('--vs',(.88+.12*Math.max(0,Math.min(1,p))).toFixed(3))}
  if(photos)photos.style.transform=`translateY(${(scrollY*.12).toFixed(1)}px)`;
};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();

// home video: back to the cover picture when it ends
$('#hv5')?.addEventListener('ended',e=>e.target.load());

// home photos and story quotes take turns
const rotate=(items,ms)=>{let i=0;if(!still&&items.length>1)setInterval(()=>{items[i].classList.remove('on');i=(i+1)%items.length;items[i].classList.add('on')},ms)};
rotate($$('#frames figure'),6000);rotate($$('.fq'),7000);

if(!still){
  // run f once, the first time each element comes into view
  const seen=(els,f,o)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);f(e.target)}}),o);els.forEach(e=>io.observe(e))};

  // content rises as it enters
  seen($$('.io').filter(e=>!e.offsetParent||e.getBoundingClientRect().top>innerHeight),e=>e.classList.add('rise'),{rootMargin:'0px 0px -8% 0px'});

  // numbers count up
  const nums=$$('.nums b');nums.forEach(b=>{b.dataset.to=b.textContent;b.textContent='0'+b.textContent.replace(/\d/g,'')});
  seen(nums,b=>{const to=b.dataset.to,n=parseInt(to),t0=performance.now();
    const step=t=>{const p=Math.min(1,Math.max(0,t-t0)/1800);b.textContent=Math.round(n*(1-(1-p)**3))+to.replace(/\d/g,'');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});

  // sparks from the lotus each time it blooms
  const lotus=$('.lotus'),hero=$('.hero');
  if(lotus){
    const r=Math.random,bloom=()=>setTimeout(()=>{
      const h=hero.getBoundingClientRect(),l=lotus.getBoundingClientRect();
      if(document.hidden||l.bottom<0)return;
      for(let i=0;i<20;i++){
        const s=document.createElement('i'),a=-Math.PI/2+(r()-.5)*Math.PI*1.3,d=80+r()*(i<8?160:340);
        s.className='spark';
        s.style.cssText=`left:${l.left-h.left+l.width*.5}px;top:${l.top-h.top+l.height*.6}px;--s:${2.5+r()*4}px;--d:${4.5+r()*3}s;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d*.8}px;animation-delay:${r()*1.2}s`;
        hero.append(s);setTimeout(()=>s.remove(),9500);
      }},9900);
    $('.pt',lotus).addEventListener('animationiteration',bloom);bloom();
  }
}
}
