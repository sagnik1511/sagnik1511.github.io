(()=>{
 const header=document.querySelector('header'),menu=header.querySelector('nav');
 const toggle=header.querySelector('.sections-toggle'),label=toggle.querySelector('span');
 const items=Array.from(header.querySelectorAll('a[href^="#"]'),link=>({link,target:document.getElementById(link.hash.slice(1))}));
 const compact=matchMedia('(max-width: 979px)');
 let active,scheduled=false;
 function update(){
  scheduled=false;
  const top=header.getBoundingClientRect().bottom;
  const line=top+Math.min(110,(innerHeight-top)*.22);
  let current=items[0];
  for(const item of items.slice(1)){
   if(item.target.getBoundingClientRect().top<=line)current=item;
  }
  // Short final sections may share a scroll position on a tall display.
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-2){
   const anchor=document.getElementById(location.hash.slice(1));
   const selected=anchor && anchor.getBoundingClientRect().top>=top-2
    ? items.find(({link})=>link.hash==='#'+({contact:'profiles',outside:'about',education:'experience',kaggle:'achievements'}[anchor.id]||anchor.id))
    : null;
   current=selected||items[items.length-1];
  }
  if(current===active)return;
  active?.link.removeAttribute('aria-current');
  current.link.setAttribute('aria-current','location');
  active=current;
  label.textContent=menu.contains(current.link)?current.link.textContent:'Sections';
  toggle.setAttribute('aria-label',label.textContent==='Sections'?'Sections':'Sections, current section: '+label.textContent);
 }
 function schedule(){
  if(!scheduled){scheduled=true;requestAnimationFrame(update)}
 }
 function setOpen(open){toggle.setAttribute('aria-expanded',String(open))}
 toggle.onclick=()=>setOpen(toggle.getAttribute('aria-expanded')!=='true');
 document.addEventListener('click',e=>{if(!toggle.contains(e.target))setOpen(false)});
 document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))setOpen(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}
 });
 compact.addEventListener('change',()=>setOpen(false));
 for(const event of ['scroll','resize','hashchange','pageshow'])addEventListener(event,schedule,{passive:true});
 const observer=new ResizeObserver(schedule);
 document.querySelectorAll('main section,header').forEach(section=>observer.observe(section));
 update();
})();

;(()=>{
 const progress=document.querySelector('.progress');
 if(!progress)return;
 function updateProgress(){
  const remaining=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(remaining||1)))+')';
 }
 addEventListener('scroll',updateProgress,{passive:true});
 new ResizeObserver(updateProgress).observe(document.body);
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('enter');
   reveal.unobserve(entry.target);
  }
 });
 document.querySelectorAll('main section:not(.hero)').forEach(el=>reveal.observe(el));
})();

;(()=>{
 const earlier=document.querySelector('#experience details');
 if(!earlier)return;
 let wasOpen;
 addEventListener('beforeprint',()=>{wasOpen=earlier.open;earlier.open=true});
 addEventListener('afterprint',()=>{earlier.open=wasOpen});
})();
