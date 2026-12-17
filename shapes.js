// Hanson-style real two-dimensional slice of the Fermat quintic.
// All 25 branch pairs solve z1^5 + z2^5 = cos(w)^2 + sin(w)^2 = 1.
let quintic;
function sampleQuintic(){
 const samples=[];
 const steps=matchMedia('(max-width: 640px)').matches?22:36;
 for(let i=0;i<=steps;i++){
  const u=Math.PI*i/(2*steps);
  for(let j=-24;j<=24;j++){
   const v=j*.048, ch=Math.cosh(v),sh=Math.sinh(v);
   const x=Math.cos(u)*ch,y=-Math.sin(u)*sh;
   const a=Math.sin(u)*ch,b=Math.cos(u)*sh;
   const r=Math.hypot(x,y)**.4,s=Math.hypot(a,b)**.4;
   for(let m=0;m<5;m++)for(let n=0;n<5;n++){
    const p=.4*Math.atan2(y,x)+m*2*Math.PI/5;
    const q=.4*Math.atan2(b,a)+n*2*Math.PI/5;
    samples.push(r*Math.cos(p),r*Math.sin(p),s*Math.cos(q),s*Math.sin(q));
   }
  }
 }
 return new Float32Array(samples);
}
function drawQuintic(t){
 quintic??=sampleQuintic();
 const a=.52+.35*sin(t*.62),b=.72+.38*cos(t*.43),c=.49+.24*sin(t*.73);
 const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
 const phase=.12+t*.15,cp=cos(phase),sp=sin(phase);
 for(let i=0;i<quintic.length;i+=4){
  const x=quintic[i]*cp-quintic[i+1]*sp,y=quintic[i+2],z=(quintic[i]*sp+quintic[i+1]*cp)*ca+quintic[i+3]*sa;
  const h=y*cb-z*sb,depth=y*sb+z*cb;
  const r=2.85+depth*.85;
  ctx.fillRect(570+245*(x*cc-h*sc),500+245*(x*sc+h*cc),r,r);
 }
}
