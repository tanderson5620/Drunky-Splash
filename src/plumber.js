// The plumber. One drawing of him serves everywhere: the face in the bar at the top, the driver of the van, and the whole man on the last card, who dances when a level is won.
// Hair buzzed short, blue eyes, a ginger-brown beard, a grey T-shirt under his overalls, and the gloves, the belt and the plunger of his trade.
// Units: his boots stand on 0, he is about 210 tall, x runs both ways from his middle.
const INK='#2e1609',DENIM=['#7db4ff','#2f6fdc','#153a8f'],SKIN=['#fff0e6','#fdcbb4','#cf7f66'],RUBBER=['#fff39a','#ffcb1f','#b07400'],SHIRT=['#cfd8e2','#97a4b3','#56636f'],HAIR=['#dcae74','#a87646','#6b4524'],BEARD=['#f0a064','#bd602c','#6b2d10'],LEATHER=['#ffd68c','#d9983c','#80500f'];
const inked=(d,f,w=3)=>P(d,f,INK,w),hash2=n=>{const q=Math.sin(n*127.1+3.3)*43758.5;return q-Math.floor(q)};
// His head, middle at 0,0. mood: 0 stone sober and grumpy, 1 pleased, 2 tipsy, 3 hammered, 4 let down.
function noggin(mood){const E=(a,b,m,n,f,t)=>el(a,b,m,n,f,t),drunk=[0,.35,.7,1,0][mood],face='M-26-18C-27-41-16-50 0-50S27-41 26-18L27 4C27 24 17 40 0 40S-27 24-27 4z',glad=mood>0&&mood<4;
 for(const d of[-1,1]){E(d*29.500,-1,7.500,10,INK,d*.18);E(d*29.500,-1,5.200,7.600,'#fbb7a2',d*.18);E(d*30,0,2.600,4.400,'#e58a78',d*.18)}
 solid(face,...SKIN,-8,-22,84);
 x.save();x.clip(new Path2D(face));for(const d of[-1,1])glow(d*17,7,13,`#ff6f6f${Math.round(110+130*drunk).toString(16)}`);
 // buzzed hair at the temples, fading out towards the ears; the rest is under his cap
 P('M-32-40H32V1H26.500Q26.500-12 24-20L20-30H-20L-24-20Q-26.500-12-26.500 1H-32z','rgba(156,106,64,.5)');P('M-32-40H32V-9H26Q25.500-17 22.500-22L19-30H-19L-22.500-22Q-25.500-17-26-9H-32z',HAIR[1]);
 for(const d of[-1,1])for(let i=0;i<7;i++)P(`M${d*(20.500+hash2(i)*5)} ${-24+i*2.300}l${d*.8} 3.200`,'',i%2?'rgba(92,56,26,.6)':'rgba(255,226,176,.55)',1.300);x.restore();
 P('M-26-18L-27 4C-27 24-17 40 0 40S27 24 27 4L26-18','',INK,2.600);
 // lines on his forehead when things go badly
 if(!glad)P('M-7-20Q0-22 7-20','','rgba(190,104,82,.6)',1.700);
 // the beard, close along the jaw and full at the chin, with bare skin either side of the tuft under his lip
 const beard='M-27-6C-28.500 8-28.500 21-23 30C-17 40-8.500 45.500 0 45.500S17 40 23 30C28.500 21 28.500 8 27-6C26.500 4 24.500 12 19 16C13 18.500 9 13 0 13S-13 18.500-19 16C-24.500 12-26.500 4-27-6z';solid(beard,...BEARD,-9,26,42);P('M-27-6C-28.500 8-28.500 21-23 30C-17 40-8.500 45.500 0 45.500S17 40 23 30C28.500 21 28.500 8 27-6','',INK,2.600);
 P('M-20 26Q-18 33-12 37M-11 35Q-7 40-2 41M20 26Q18 33 12 37M10 36Q7 40 3 41M-23.500 14Q-23 20-21 23M23.500 14Q23 20 21 23','','rgba(92,36,12,.5)',1.900);P('M-15 37Q-10 41.500-4 42.500','','rgba(255,190,130,.5)',1.800);
 // eyes and brows
 const lid=(a,b,t)=>{x.save();x.beginPath();x.ellipse(a,b,7,7.300,0,0,7);x.clip();x.fillStyle='#f3b096';x.fillRect(a-9,b-9,18,t);x.strokeStyle=INK;x.lineWidth=2.200;x.beginPath();x.moveTo(a-9,b-9+t);x.lineTo(a+9,b-9+t);x.stroke();x.restore()};
 if(mood===3)P('M-17.500-5Q-11-13.500-4.500-5M4.500-5Q11-13.500 17.500-5M-20-1Q-22.500-3-23-5.500M20-1Q22.500-3 23-5.500','',INK,3.400);
 else for(const d of[-1,1]){const a=d*10.700,b=-6.500;E(a,b,7.600,8,INK);E(a,b,6,6.400,'#fff');const u=mood===2?d*-1.500+1:mood===1?-d*.7:-d*.9,v=mood===2?1.900:mood===1?0:1.400;E(a+u,b+v,4.100,4.400,'#1f4f7c');E(a+u,b+v,3.200,3.500,'#63b3ea');E(a+u,b+v,1.800,2.100,'#0c1420');E(a+u-1.400,b+v-1.600,1.300,1.400,'#fff');if(mood!==1&&mood!==4)lid(a,b,mood===2?(d<0?9:7):5.600)}
 const brow=mood===0?'M-20-15L-5.500-13.500M20-15L5.500-13.500':mood===4?'M-19-13.500L-6-18M19-13.500L6-18':mood===3?'M-19-16Q-12-21.500-5-18M19-16Q12-21.500 5-18':'M-19.500-16.500Q-12-21-5-18M19.500-16.500Q12-21 5-18';P(brow,'','#5a3718',6.200);P(brow,'',HAIR[1],3.800);
 // mouth, moustache, nose
 const grin=mood===1?'M-12 20.500Q0 24 12 20.500Q11 31 0 31T-12 20.500z':mood===2?'M-13.500 19.500Q1 23.500 14.500 18Q15 34 1 34T-13.500 19.500z':'M-16.500 17.500Q0 22.500 16.500 17.500Q17 38.500 0 38.500T-16.500 17.500z';
 if(!glad){for(const d of[-1,1])E(d*9,28,4.600,3.200,SKIN[1]);P(mood?'M-9.500 24Q0 18.500 9.500 24Q0 29-9.500 24z':'M-10.500 22Q-4 20 0 21.300Q4 20 10.500 22Q0 28-10.500 22z','#ee8f86','#8d3a2e',1.500);P(mood?'M-9.500 24.300Q0 19.800 9.500 24.300':'M-10.500 22.200Q0 23.600 10.500 22.200','','#6b2a1c',2.300)}
 else{P(grin,'#7a0f1c','#e58078',5.600);P(grin,'','#5a1c12',1.800);x.save();x.clip(new Path2D(grin));const h=mood===3?26.500:mood===2?25.500:25.500;P(`M-17 14H17V${h}Q0 ${h+3.500}-17 ${h}z`,'#fff');P(`M-5.500 18V${h+1}M0 19V${h+1.500}M5.500 18V${h+1}`,'','rgba(130,150,175,.35)',1);E(1,mood===1?33.500:mood===2?35.500:39,8.500,6,'#ff7f8e');x.restore()}
 const tash='M0 13C-6 10.500-12 11.500-15.500 16C-18.500 20-18.500 25-17 28.500C-15 25-13.500 21.500-10.500 19.800C-6 18.300-3 19.300 0 17.800C3 19.300 6 18.300 10.500 19.800C13.500 21.500 15 25 17 28.500C18.500 25 18.500 20 15.500 16C12 11.500 6 10.500 0 13z';solid(tash,...BEARD,-8,11,28);P('M-17 28.500C-18.500 25-18.500 20-15.500 16C-12 11.500-6 10.500 0 13C6 10.500 12 11.500 15.500 16C18.500 20 18.500 25 17 28.500','','rgba(92,36,12,.75)',1.600);
 const nose=['#fbb5a0','#ff9f8c','#ff857c','#ff6c6a','#fbb5a0'][mood],n='M-3.800-5Q0-7 3.800-5Q4.300 2 7.800 6.500Q9.800 13.500 3.200 13.300Q0 15.200-3.200 13.300Q-9.800 13.500-7.800 6.500Q-4.300 2-3.800-5z';solid(n,'#ffe9dc',nose,'#b5604a',-2,5,19);P('M-7.800 6.500Q-9.800 13.500-3.200 13.300Q0 15.200 3.200 13.300Q9.800 13.500 7.800 6.500','','#7a3522',2);E(-2.500,6.500,2.200,2,'rgba(255,255,255,.85)',-.5);
 cap();if(mood===3){P('M39-33Q34-26 39-23Q44-26 39-33z','#5fd0ff','#0f6aa8',1.800);P('M-39-29Q-43-23-39-20.500Q-35-23-39-29z','#5fd0ff','#0f6aa8',1.800)}}
// His red cap, soft and full above the peak, with a C on the badge
function badge(){el(0,-46.500,10.400,9.700,'#fffdf5');x.beginPath();x.arc(0,-46.500,4.900,.72,5.560);x.lineWidth=4;x.lineCap='butt';x.strokeStyle='#e5261c';x.stroke();x.lineCap='round'}
function cap(){const crown='M-29-27C-37-35-36-50-25-57.500Q-14-64 0-64T25-57.500C36-50 37-35 29-27Q0-37-29-27z';P('M-26-24Q0-32 26-24L25-19Q0-27.500-25-19z','rgba(90,30,14,.34)');solid(crown,'#ff7a62','#e5261c','#8c0c10',-11,-52,54);P(crown,'',INK,2.800);P('M-25-50Q-20-58-7-60','','rgba(255,220,205,.75)',3.200);P('M-31.500-39Q-29-33-24.500-31M31.500-39Q29-33 24.500-31','','rgba(110,6,10,.55)',2);
 el(0,-46.500,12.600,11.800,INK);badge();
 const peak='M-29.500-28Q0-40 29.500-28Q33.500-21.500 28-18.500Q0-30-28-18.500Q-33.500-21.500-29.500-28z';solid(peak,'#ff6a52','#d21c16','#7c070c',-9,-32,40);P(peak,'',INK,2.800);P('M-25-27.500Q0-37 25-27.500','','rgba(255,196,180,.7)',2.200)}
// Everything else he is made of. Limbs hang down from 0,0 and are 34 long.
const fuzz=L=>P(L.map(([a,b,k=2])=>`M${a} ${b}Q${a+k} ${b+2} ${a+k*.4} ${b+4.500}`).join(''),'','rgba(140,66,32,.55)',1.400);
const LIMB=34,BODY={
thigh(){const d='M-13.500-6Q0-14 13.500-6L11.500 30Q0 40-11.500 30z';solid(d,...DENIM,-5,4,40);P('M-13.500-6L-11.500 30Q0 40 11.500 30L13.500-6','',INK,2.600)},
shin(){solid('M-11-7Q0-14 11-7L11.500 24Q0 30-11.500 24z',...DENIM,-4,4,34);P('M-11-7L-11.500 24Q0 30 11.500 24L11-7','',INK,2.600);P('M-11.500 18Q0 24 11.500 18','','#8fc0ff',4)},
// a work boot from the front, flat on the ground, and with its heel down and its sole showing
boot(){const d='M-11.500-14H11.500L12.500-2Q19 4 18 11Q17 15 12 15H-12Q-17 15-18 11Q-19 4-12.500-2z';solid(d,...LEATHER,-5,-4,34);P('M-17.800 10.500Q0 14.500 17.800 10.500Q17 15.500 12 15.500H-12Q-17 15.500-17.800 10.500z','#4a2a10');P(d,'',INK,2.800);P('M-12-11.500H12','','#5a6570',4.500);P('M-6-6L6-2M6-6L-6-2M-7 2H7','','#fff1d0',2.200);shine(-9,5,3.500,3,.3,.8)},
heel(){P('M-11.500-14H11.500L13-3H-13z',LEATHER[1],INK,2.800);const d='M-13-6Q-18-26 0-28Q18-26 13-6Q15 10 9 15Q0 19-9 15Q-15 10-13-6z';solid(d,'#8a5a34','#5d3819','#2b1607',-4,-14,38);P(d,'',INK,2.800);P('M-8-20Q0-24 8-20M-10-13H10M-9.500-6H9.500M-8 4H8M-7.500 10H7.500','','#c58f58',2.800)},
sleeve(){solid('M-9.500-7Q0-15 9.500-7L8 30Q0 38-8 30z',...SKIN,-3,8,30);P('M-9.500-7L-8 30Q0 38 8 30L9.500-7','',INK,2.600);fuzz([[-3,20],[2,23,-2]]);const d='M-11-3Q-12-14.500 0-14.500T11-3L13 13Q0 18.500-13 13z';solid(d,...SHIRT,-4,-4,30);P('M-11-3L-13 13Q0 18.500 13 13L11-3','',INK,2.600);P('M-12.200 9.500Q0 15 12.200 9.500','','rgba(70,82,96,.5)',1.600)},
fore(){solid('M-8.500-5Q0-12 8.500-5L7.500 24H-7.500z',...SKIN,-3,4,28);P('M-8.500-5L-7.500 24H7.500L8.500-5','',INK,2.600);fuzz([[-5,-2],[0,-4],[4,0,-2],[-3,5],[3,6,-2]]);const d='M-10.500 13H10.500L9 31H-9z';solid(d,...RUBBER,-3,18,24);P(d,'',INK,2.600);P('M-10.500 16H10.500','','#fff6c0',3.500)},
fist(){const d='M-12-5Q-13-13-4-13H5Q13-13 12.500-4V4Q12 12 3 12H-4Q-12 12-12 4z';solid(d,...RUBBER,-4,-6,26);P(d,'',INK,2.800);P('M-6 11V3M0 11.500V2.500M6 11V3','','rgba(140,86,0,.75)',2.200);P('M-11.500-1Q-3-6 4-1.500Q6 2 2 4Q-5 1-11.500 4','#ffd84a',INK,2.200)},
// finger and thumb held up as a pair of glasses
ring(){for(const[a,b,t]of[[11,-13,.5],[14,-6,.85],[14.500,1,1.150]]){x.save();x.translate(a*.55,b*.7);x.rotate(t);P('M0-3Q9-6 15-2Q17 2 12 3L0 4z',RUBBER[1],INK,2.400);x.restore()}for(const[w,f]of[[11.500,INK],[6.800,RUBBER[1]],[2,'#fff6c0']]){x.beginPath();x.ellipse(0,0,10.500,10.500,0,0,7);x.lineWidth=w;x.strokeStyle=f;x.stroke()}},
torso(){// T-shirt, overalls with bib and braces
 const shirt='M-30-57Q-14-66 0-66T30-57Q38-47 35-28L30 2H-30L-35-28Q-38-47-30-57z';solid(shirt,...SHIRT,-10,-44,64);P(shirt,'',INK,2.800);P('M-12-62Q0-50 12-62','',SKIN[1],7);P('M-13-61Q0-45 13-61','',INK,5.500);P('M-13-61Q0-45 13-61','',SHIRT[1],2.800);
 const d='M-21-35H21Q23-22 32-16Q34 0 32 15Q18 23 0 23T-32 15Q-34 0-32-16Q-23-22-21-35z';solid(d,...DENIM,-14,-14,70);P(d,'',INK,2.800);P('M-19-30H19','','#a9ceff',1.800);
 for(const s of[-1,1]){P(`M${s*25}-59Q${s*21}-46 ${s*15.500}-32`,'',INK,10.500);P(`M${s*25}-59Q${s*21}-46 ${s*15.500}-32`,'',DENIM[1],6)}for(const s of[-1,1]){el(s*15.500,-29,5,5,INK);el(s*15.500,-29,3.500,3.500,'#ffd84a');el(s*15.500-1,-30,1.200,1.200,'#fff')}
 P('M4-23V-34','','#d9e2ea',4);P('M4-23V-34','','#ff5a4a',2);P('M-12-23H12V-10Q0-5-12-10z','#4c8bf0','#153a8f',2.400);P('M-12-19H12','','#a9ceff',1.800);
 // tool belt
 P('M-34 6Q0 18 34 6L33.500 16Q0 28-33.500 16z','#8a4a1a',INK,2.800);P('M-31 9.500Q0 21 31 9.500','','#c98a4a',1.800);P('M-7 12H7V22.500H-7z','#ffd84a',INK,2.400);P('M-3 15.500H3V19H-3z','#8a5a00')},
wrench(){P('M-3.500-8H3.500L4 20H-4z','#ff5a3c',INK,2.800);P('M-1-6V16','','#ffb09c',1.800);P('M-5 17H5V22Q12 24 13 34Q13 42 7 46L6 37H-1L-5 45Q-13 41-12 32Q-11 24-5 22z','#dfe7ee',INK,2.800);P('M-8 32Q-8 27-4 25','','#fff',2.200)},
plunger(){P('M-3.200-15Q0-18 3.200-15V26H-3.200z','#d99a52',INK,2.800);P('M-1-13V24','','#ffd9a0',1.600);const d='M-5.500 24H5.500Q6 30 12 33Q17 36 17 45Q0 50-17 45Q-17 36-12 33Q-6 30-5.500 24z';solid(d,'#ff8a78','#e2392f','#8f1410',-4,32,26);P(d,'',INK,2.800);P('M-16.500 40.500Q0 45.500 16.500 40.500','','rgba(110,10,8,.65)',2.200);P('M-9.500 36Q-6 33-4 29','','#ffd0c8',2)}};
// Each part is painted once with a white edge of its own, so a frame is only a few dozen stamps. The edges go down first and join up round the whole of him.
let crew=null;
const PART=148,part=(paint,q)=>{const n=Math.ceil(PART*q),c=canvas(n,n),e=canvas(n,n),was=x;x=c.getContext('2d');x.scale(q,q);x.translate(PART/2,PART/2);paint();x=was;const y=e.getContext('2d'),r=3.600*q;for(let i=0;i<20;i++)y.drawImage(c,Math.cos(i*.31416)*r,Math.sin(i*.31416)*r);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,n,n);return{c,e}};
// Paints whatever of him is not painted yet, or only the part named.
function muster(q,only){if(crew?.q!==q)crew={q};for(const k in BODY)if(!only||k===only)crew[k]??=part(BODY[k],q);for(const m of[1,3,4])if(!only||only==='head'+m)crew['head'+m]??=part(()=>noggin(m),q);return crew}
// The bend of a limb from A to B, both halves LIMB long. out: how far the joint sticks out, and to which side; between the two sides the limb points at us and looks shorter.
const joint=(A,B,out)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.min(LIMB*1.990,Math.hypot(dx,dy)||1),h=Math.sqrt(Math.max(0,LIMB*LIMB-l*l/4))*out;return[(A[0]+B[0])/2-dy/l*h,(A[1]+B[1])/2+dx/l*h]},turnTo=(A,B)=>Math.atan2(A[0]-B[0],B[1]-A[1]),far2=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1])/LIMB;
const ease=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,mixed2=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// Where everything is at a moment of the dance, counted in beats. Twelve beats of arms swinging from wide to crossed over quick heels, then four with his hands up as glasses, leaning back.
function griddy(b){const B=b%16,cool=B<11.500?0:B<12.200?ease((B-11.500)/.7):B<15.500?1:1-ease((B-15.500)/.5),i=Math.floor(b),f=b-i,foot=i%2?1:-1,tap=Math.sin(Math.min(1,f/.72)*Math.PI),dip=Math.sin(f*Math.PI)**2,swing=.5+.5*Math.cos((B+.15)/2*Math.PI),w=ease(swing),lean=Math.sin((b-.25)*Math.PI)*(1-cool);
 const up=-9*(1-dip),arms=[0,1].map(k=>{const d=k?1:-1,s=[d*(-13+100*w)+lean*3,(k?-70:-76)-21*w+Math.sin(swing*Math.PI)*8],g=[d*12.500,-179+up*.5-cool*2],m=Math.sin(cool*Math.PI);return mixed2(s,g,cool).map((v,j)=>v+(j?0:d*26*m))});
 return{y:up,sway:lean*5,tilt:lean*.075,arms,out:1-2*cool,cool,feet:[-1,1].map(d=>{const on=foot===d?tap:0;return{x:d*(17+on*15),y:-13-on*2+(foot===d?0:-Math.sin(f*Math.PI)*0),heel:on>.32,t:-d*on*.28}}),head:{x:lean*3.500,y:cool*-2+(1-cool)*2,t:lean*.13,m:3},lag:Math.sin((b-.42)*Math.PI),jig:Math.sin((f-.12)*6.283),grip:mixed2([3.740+(1-w)*2.100+Math.sin((b-.3)*Math.PI)*.12],[4.250+tap*.1],cool)[0]}}
// Beaten: hands on his hips, a slow breath, one foot tapping.
function sulk(t){const b=Math.sin(t*1.900),k=Math.max(0,Math.sin(t*5.200))*(Math.sin(t*.7)>0?1:0);return{y:0,sway:0,tilt:0,arms:[[-32,-86],[32,-86]],out:1,cool:0,feet:[{x:-18,y:-13,t:0},{x:20,y:-13-k*2,t:-.14*k}],head:{x:0,y:3+b*.9,t:.05,m:4},lag:b*.12,jig:b*.15,grip:-.1+b*.03}}
// grip: which way the plunger in his left hand points, 0 is down. He never lets go of it.
// Paints him with his boots on 0,0. q: how many dots of the canvas make one unit.
function figure(g,p,q){const C=muster(q),put3=(k,edge,X,Y,t=0,sx=1,sy=1)=>{g.save();g.translate(X,Y);g.rotate(t);g.scale(sx/q,sy/q);const v=C[k];g.drawImage(edge?v.e:v.c,-v.c.width/2,-v.c.height/2);g.restore()};
 const H=[p.sway*.7,p.y-79],T=(a,b)=>{const c=Math.cos(p.tilt),s=Math.sin(p.tilt);return[H[0]+a*c-b*s,H[1]+a*s+b*c]},neck=T(p.sway*.4,-62),legs=[-1,1].map((d,i)=>{const A=[H[0]+d*15,H[1]+9],F=p.feet[i],B=[F.x,F.y];return[A,joint(A,B,-d*.8),B,F]}),limbs=[-1,1].map((d,i)=>{const A=T(d*31,-48),B=[p.arms[i][0],p.arms[i][1]+p.y*.4];return[A,joint(A,B,-d*p.out),B,d]}),limb=(k,edge,A,B)=>put3(k,edge,...A,turnTo(A,B),1,Math.max(.45,far2(A,B)));
 for(const edge of[1,0]){
  for(const[A,K,B,F]of legs){limb('thigh',edge,A,K);limb('shin',edge,K,B);put3(F.heel?'heel':'boot',edge,B[0],B[1]+(F.heel?-3:0),F.t)}
  put3('wrench',edge,...T(-29,13),.2+p.lag*.14+p.tilt);
  put3('torso',edge,...T(0,p.jig*1.200),p.tilt,1+p.jig*.022,1-p.jig*.03);
  for(const[A,K]of limbs)limb('sleeve',edge,A,K);
  put3('head'+p.head.m,edge,neck[0]+p.head.x,neck[1]-34+p.head.y,p.head.t+p.tilt*.6);
  for(const[,K,B,d]of limbs){limb('fore',edge,K,B);if(d>0)put3('plunger',edge,...B,p.grip);put3(p.cool>.6?'ring':'fist',edge,...B,p.cool>.6?0:turnTo(K,B)*.6,d,1)}}}
// His head with the plunger held up beside it, the way the bar and the van show him: 120 wide, 118 tall, the middle of his head at 39,69. d: -1 turns him round, all but the letter on his cap.
function portrait(mood,q,d=1){const c=canvas(Math.ceil(120*q),Math.ceil(118*q)),was=x;x=c.getContext('2d');x.scale(q,q);x.translate(d<0?81:39,69);x.scale(d,1);x.save();x.translate(47,6);x.rotate(3.420);BODY.plunger();x.rotate(-3.420);BODY.fist();x.restore();noggin(mood);if(d<0){x.scale(-1,1);badge()}x=was;return c}
// The last card is his stage. A win drops him onto it to dance in the light; after a loss he stands there with his hands on his hips.
const BEAT=.38;let act=null,rays=null;
const rehearse=()=>{for(const k of[...Object.keys(BODY),'head1','head3','head4'])later(()=>muster(2,k))};
function curtain(win){act={win,from:0,beat:-1}}
function perform(now){if(!act||act.done)return;act.from||=now;act.done=calm;const g=$('stage').getContext('2d'),t=(now-act.from)/1000,T=.3,fall=calm?0:260*(1-Math.min(1,t/T)**2),u=Math.max(0,t-T),squash=calm||t<T?0:.2*Math.exp(-7*u)*Math.cos(19*u),b=Math.max(0,t-.62)/BEAT;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,600,560);g.setTransform(2,0,0,2,300,536);
 if(act.win){if(!rays){rays=canvas(600,600);const y=rays.getContext('2d'),f=y.createRadialGradient(300,300,30,300,300,298);f.addColorStop(0,'rgba(255,246,178,1)');f.addColorStop(.55,'rgba(255,222,96,.75)');f.addColorStop(1,'rgba(255,210,70,0)');y.fillStyle=f;for(let i=0;i<14;i++){y.beginPath();y.moveTo(300,300);y.arc(300,300,300,i*.4488,i*.4488+.25);y.fill()}y.globalAlpha=.5;y.beginPath();y.arc(300,300,300,0,7);y.fill()}
  g.save();g.globalAlpha=calm?1:unit(u*3);g.translate(0,-128);g.rotate(calm?0:t*.3);g.drawImage(rays,-150,-150,300,300);g.restore()}
 g.fillStyle=`rgba(60,28,8,${.34*(1-fall/300)})`;g.beginPath();g.ellipse(0,2,58-fall*.1,8,0,0,7);g.fill();
 g.translate(0,-fall);g.scale(1+squash*.7,1-squash);figure(g,act.win?griddy(calm?13.6:b):sulk(calm?0:t),2);
 // a soft beat for the first few bars
 const n=Math.floor(b);if(act.win&&!calm&&t>.62&&n!==act.beat){act.beat=n;if(n<24){tone('sine',n%2?120:150,46,0,.13,.2);tone('triangle',n%2?1900:1300,900,BEAT/2,.03,.03);if(n%16>11)tone('triangle',[659,784,988,1319][n%4],[659,784,988,1319][n%4],0,.16,.06)}}
 if(act.beat<0&&t>T&&!act.thud){act.thud=1;tone('sine',130,42,0,.2,.34)}}
