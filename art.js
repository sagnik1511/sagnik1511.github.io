let heroColor=document.documentElement.style.getPropertyValue('--accent');
const {sin,cos,PI}=Math;
const [hero,...covers]=document.querySelectorAll('canvas');
const ctx=hero.getContext('2d');
hero.width=1140;hero.height=1000;
function draw(time){
 ctx.clearRect(0,0,hero.width,hero.height);
 ctx.fillStyle=heroColor;
 drawQuintic(time);
}
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,time=0,last=0;
const button=document.querySelector('.art button');
function label(){
 button.textContent=playing?'Ⅱ':'▶';
 button.title=playing?'Pause animation':'Play animation';
 button.setAttribute('aria-label',button.title);
}
let frame;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function syncPlayback(){
 cancelAnimationFrame(frame);
 label();
 if(playing&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
}
button.onclick=()=>{playing=!playing;syncPlayback()};
motion.addEventListener('change',()=>{playing=!motion.matches;syncPlayback()});
document.addEventListener('visibilitychange',syncPlayback);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncPlayback()}).observe(hero);
function animate(now){
 if(now-last>40){time+=Math.min(65,now-last)*.00042;draw(time);last=now}
 frame=requestAnimationFrame(animate);
}
syncPlayback();
function renderCovers(){covers.forEach(canvas=>{
 const k=Number(canvas.dataset.art);
 canvas.width=800;canvas.height=480;
 const g=canvas.getContext('2d');
 g.translate(400,240);
 if(k===0){
  for(let i=-19;i<=19;i++){
   const x=i*22,y=-i*6+48*sin(i*.53)+16*sin(i*2.4),h=22+62*cos(i*1.7)**2;
   g.fillStyle=i%3?heroColor:'#f7f4e8';
   g.fillRect(x-1,y-h,2,h*2);g.fillRect(x-6,y-h*.5,12,h);
  }
 }else if(k===1){
  for(let i=0;i<18;i++){
   g.beginPath();const y=110-i*13;
   g.moveTo(0,y-90);g.lineTo(180,y);g.lineTo(0,y+90);g.lineTo(-180,y);g.closePath();
   g.fillStyle=i===10?heroColor:'#e4e5df';g.fill();g.lineWidth=2.5;g.stroke();
  }
 }else if(k===5){
  for(let j=-24;j<=24;j++){
   g.beginPath();
   for(let i=-410;i<=410;i+=3)g.lineTo(i,j*7+100*sin(i*.009+j*.055)+50*cos(i*.015-j*.03));
   g.strokeStyle='#291f19';g.lineWidth=2;g.stroke();
  }
 }
 const ink='#222420',orange='#fa5425',paper='#faf9f6';
 function circle(x,y,r,color,stroke=false){
  g.beginPath();g.arc(x,y,r,0,2*PI);g.strokeStyle=g.fillStyle=color;g.lineWidth=3;stroke?g.stroke():g.fill();
 }
 function line(x,y,X,Y,color,w=3){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=color;g.lineWidth=w;g.stroke();
 }
 let seed=450+k;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 switch(k){
 case 2:
  g.globalCompositeOperation='multiply';
  for(let i=0;i<3;i++){
   const a=i*2*PI/3-PI/2;
   circle(cos(a)*92,sin(a)*92,117,['#ff613d','#f7cc3e','#52b9cc'][i]);
  }break;
 case 3:
  for(let i=0;i<140;i++)circle(rand()*800-400,rand()*480-240,rand()*2.5,'#dddcd5');
  g.rotate(-.36);
  for(let i=0;i<5;i++){
   g.beginPath();g.ellipse(0,0,160+i*57,55+i*29,0,0,2*PI);g.strokeStyle='#a8b4c4';g.lineWidth=1.4;g.stroke();
   const a=i*2.4+.42;circle(cos(a)*(160+i*57),sin(a)*(55+i*29),9+i*2,i%2?paper:orange);
  }
  circle(0,0,48,orange);break;
 case 4:
  for(let i=0;i<115;i++){
   const x=rand()*800-400,y=rand()*480-240;
   circle(x,y,rand()*7+2,'#92ab83');
  }
  for(let i=0;i<53;i++){
   const x=rand()*620-310,y=rand()*340-170;
   g.save();g.translate(x,y);g.rotate(Math.atan2(y,x)+.7);g.scale(i%8?1:1.8,i%8?1:1.8);
   g.beginPath();g.moveTo(16,0);g.lineTo(-11,10);g.lineTo(-6,0);g.lineTo(-11,-10);g.closePath();g.fillStyle=i%8?'#203d2e':orange;g.fill();g.restore()
  }break;
 case 6:
  for(let i=0;i<16;i++)for(let j=0;j<9;j++){
   g.fillStyle=(j===4||i===7)?orange:ink;g.fillRect(i*42-324,j*42-180,rand()>.48?26:6,26);
  }break;
 case 7:
  const sizes=[4,6,7,6,3],pos=(i,j)=>[i*142-284,(j-(sizes[i]-1)/2)*55];
  sizes.forEach((n,i)=>{for(let j=0;j<n;j++)for(let z=0;z<sizes[i+1];z++)line(...pos(i,j),...pos(i+1,z),'#887d72',1.5)});
  sizes.forEach((n,i)=>{for(let j=0;j<n;j++)circle(...pos(i,j),12,i===2?orange:paper)});break;
 case 8:
  for(let i=-3;i<=3;i++){
   g.save();g.translate(0,95);g.rotate(i*.58);g.scale(1,1-Math.abs(i)*.12);
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-63,-130,-46,-187,0,-296);g.bezierCurveTo(46,-187,63,-130,0,0);g.fillStyle=i%2?'#669658':'#245337';g.fill();
   line(0,0,0,-267,'#c8dc9e',2);g.restore();
  }line(0,95,0,220,'#245337',6);break;
 case 9:
  circle(114,-51,113,orange);
  for(let j=0;j<19;j++){
   g.beginPath();for(let x=-410;x<=410;x+=4)g.lineTo(x,35+j*10+53*sin(x*.009+j*.07)+17*cos(x*.022));
   g.lineTo(410,260);g.lineTo(-410,260);g.fillStyle='#f4d7bc';g.fill();g.strokeStyle=ink;g.lineWidth=2.4;g.stroke();
  }break;
 case 10:
  for(let i=0;i<240;i++){
   const a=2.4*i,r=14*Math.sqrt(i);circle(r*cos(a),r*sin(a),4+r*.019,i%5?'#b3acf2':'#ff9167')
  }break;
 case 11:
  for(let i=0;i<4;i++){
   let y=100;for(let x=-410;x<410;x+=8){let Y=y+(rand()-.54)*39;line(x,y,x+8,Y,[ink,'#659c8c','#f25b27','#788087'][i],4);y=Y}
  }break;
 case 12:
  for(let i=0;i<9;i++)for(let j=0;j<6;j++){
   g.fillStyle=[paper,ink,orange,'#cc4820'][Math.floor(rand()*4)];g.fillRect(i*66-294,j*60-177,59,53)
  }break;
 case 13:
  for(let i=0;i<2;i++){
   g.save();g.translate(i?165:-165,0);g.beginPath();g.rect(-145,-150,290,300);g.clip();
   g.fillStyle=i?'#6861aa':paper;g.fillRect(-145,-150,290,300);
   circle(-53,-60,47,i?'#ffb779':ink,!i);
   for(let j=0;j<3;j++){
    g.beginPath();g.moveTo(-150,60+j*45);g.lineTo(45-j*86,-66+j*52);g.lineTo(150,60+j*35);g.lineTo(150,160);g.lineTo(-150,160);
    g.fillStyle=i?['#c7b2ff','#a08dc8','#302b4a'][j]:paper;g.fill();if(!i)g.stroke()
   }g.restore()
  }break;
 case 15:
  // Iris fibres and a dashed segmentation boundary.
  g.beginPath();g.moveTo(-321,0);g.quadraticCurveTo(0,-321,321,0);g.quadraticCurveTo(0,321,-321,0);
  g.closePath();g.fillStyle='#e6efe4';g.fill();g.clip();
  circle(0,0,158,'#113237');circle(0,0,149,'#397977');
  for(let i=0;i<640;i++){
   const a=2*PI*i/640,r=65+rand()*30,R=117+rand()*31;
   line(r*cos(a),r*sin(a),R*cos(a+.04),R*sin(a+.04),['#9bd7bf','#15454a','#66aa98'][i%3],1+rand()*2);
  }
  circle(0,0,72,'#102529');circle(-36,-42,19,paper);circle(-61,-15,6,paper);
  g.setLineDash([14,9]);circle(0,0,153,orange,true);break;
 case 14:
  for(let i=0;i<3;i++)for(let j=0;j<88;j++){
   const t=rand()*2*PI,r=rand()**.6*125;
   circle((i-1)*185+cos(t)*r,65*cos(i*2)+sin(t)*r,3+rand()*9,[ink,orange,'#487aa2'][i])
  }
 }
});
}
const filters=document.querySelector('.filters');
const cards=[...document.querySelectorAll('#gallery a')];
function selectTheme(index){
 let count=0;
 for(const [i,card] of cards.entries()){
  const show=index===0?i<6:index===filters.children.length-1||Number(card.dataset.theme)===index-1;
  card.hidden=!show;if(show)count++;
 }
 [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
 document.querySelector('.result').textContent=count+' projects shown';
}
[...filters.children].forEach((el,i)=>el.onclick=()=>selectTheme(i));
filters.hidden=false;
selectTheme(0);

function refreshPalette(){
 heroColor=document.documentElement.style.getPropertyValue('--accent');
 draw(time);renderCovers();
 covers[5].parentElement.style.background=heroColor;
}
window.addEventListener('palettechange',refreshPalette);
refreshPalette();
