(()=>{
 const root=document.documentElement, preview=root.hasAttribute('data-preview');
 const names=['Cobalt','Midnight','Forest','Plum','Original'];
 const colors=[[["#f5f8ff", "#11254a", "#455979", "#2359df", "#d3dff2", "#e5edfd", "#fff"], ["#0d162b", "#eff3ff", "#bac7df", "#8bacff", "#2a3b5d", "#1c2b48", "#071433"]], [["#f2faf9", "#102e35", "#405e60", "#00796f", "#cadfdd", "#deeeec", "#ffffff"], ["#0c1423", "#eef5ff", "#b3c4da", "#50dfcd", "#2c3d55", "#19283e", "#092021"]], [["#f5f6ee", "#18382e", "#475f54", "#13765a", "#cfdbce", "#e4eddf", "#fff"], ["#101e19", "#eff6e9", "#b8caba", "#a4d895", "#324b3d", "#21372b", "#102215"]], [["#fff7f3", "#422436", "#715066", "#a33857", "#edd6db", "#f6e6e6", "#ffffff"], ["#211829", "#fff4ea", "#d4bfd9", "#ffad86", "#4b3952", "#33263e", "#32172a"]], [["#faf9f6", "#191916", "#565651", "#fa5324", "#dcdcd6", "#efeee9", "#fff"], ["#181817", "#f8f7f3", "#c3c1b9", "#ff865a", "#3e3d39", "#2b2b28", "#221208"]]];
 const key=preview?'sagnik-preview-mode':'sagnik-mode';
 let manual=null,index=1;
 try{manual=localStorage.getItem(key)}catch{}
 let dark=manual==='dark';
 function apply(){
  root.toggleAttribute('data-dark',dark);
  root.dataset.theme=names[index];
  root.style.colorScheme=dark?'dark':'light';
  ['bg','ink','muted','accent','border','wash','on'].forEach((name,i)=>root.style.setProperty('--'+name,colors[index][Number(dark)][i]));
  const toggle=document.querySelector('.mode');
  if(toggle){
   toggle.title='Switch to '+(dark?'light':'dark')+' mode';
   toggle.setAttribute('aria-label',toggle.title);
  }
  document.querySelectorAll('.palette button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===index));
   b.style.setProperty('--swatch',colors[i][Number(dark)][1]);
   b.style.setProperty('--tone',colors[i][Number(dark)][3]);
  });
  window.dispatchEvent(new Event('palettechange'));
 }
 apply();
 document.addEventListener('DOMContentLoaded',()=>{
  if(preview) names.forEach((name,i)=>{
   const b=document.createElement('button');b.innerHTML='<i></i>'+name;
   b.onclick=()=>{index=i;apply()};
   document.querySelector('.palette').append(b);
  });
  document.querySelector('.mode').onclick=()=>{
   dark=!dark;manual=dark?'dark':'light';
   try{localStorage.setItem(key,manual)}catch{}
   apply();
  };
  apply();
 });
})();
if(document.documentElement.hasAttribute('data-preview')){
 document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.querySelector('.palette');
  const syncHeight=()=>document.documentElement.style.setProperty('--palette-height',bar.offsetHeight+'px');
  syncHeight();
  new ResizeObserver(syncHeight).observe(bar);
 });
}
