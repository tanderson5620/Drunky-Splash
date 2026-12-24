// Sprites, drawn in a 100-unit box centred on 0,0.
// The lettering on cans and jug, drawn as strokes, so it is the same bold hand on every phone. Letters are 8 tall around their middle.
const GLYPH={C:[5.4,'M5.4-2.5Q4.800-4 2.800-4Q0-4 0 0T2.800 4Q4.800 4 5.400 2.500'],U:[5.4,'M0-4V1.200Q0 4 2.700 4T5.400 1.200V-4'],T:[5.8,'M0-4H5.800M2.900-4V4'],W:[9,'M0-4L2.200 4L4.500-2.600L6.800 4L9-4'],A:[6.4,'M0 4L3.200-4L6.400 4M1.200 1.500H5.200'],E:[4.4,'M4.400-4H0V4H4.400M0 0H3.800'],R:[5.2,'M0 4V-4H2.700Q5-4 5-1.800T2.700.4H0M2.700.4L5.200 4'],M:[7.6,'M0 4V-4L3.800 1.800L7.600-4V4'],O:[6.8,'M3.400-4Q6.800-4 6.800 0T3.400 4Q0 4 0 0T3.400-4z']};
function word(t,a,b,q,f,w=2.600,gap=1.900,edge){const W=[...t].reduce((n,c)=>n+GLYPH[c][0]+gap,-gap);x.save();x.translate(a,b);x.scale(q,q);x.translate(-W/2,0);for(const c of t){const p=new Path2D(GLYPH[c][1]);x.lineCap=x.lineJoin='round';if(edge){x.lineWidth=w+edge[1];x.strokeStyle=edge[0];x.stroke(p)}x.lineWidth=w;x.strokeStyle=f;x.stroke(p);x.translate(GLYPH[c][0]+gap,0)}x.restore()}
// A Cutwater can, short and stout so that it fills its square: silver lid, white shoulder with the name on it, then one bold colour with one big fruit.
// open: cracked open, foam running over the rim. mud: chocolate milk poured over its shoulder, what every can looks like while a Mudslide is waiting.
function can(hi,mid,lo,fruit,open,mud){
 solid('M-25-46Q-25-50-20-50H20Q25-50 25-46L29-38H-29z','#ffffff','#d4dde3','#66747f',-10,-48,44);
 const body='M-27-41H27Q36-37 36.500-29V32Q36.500 40 28 46H-28Q-36.500 40-36.500 32V-29Q-36-37-27-41z';
 solid(body,hi,mid,lo,-14,-18,92);
 x.save();x.clip(new Path2D(body));
 if(mud){P('M-40-44H40V-11Q33-3 28-9T17-8T6-6T-6-4T-17-8T-28-7T-40-12z','#6f3514');P('M-40-44H40V-17Q0-8-40-17z','#8a4a20')}else P('M-40-44H40V-13Q20-12 0-3Q-20-12-40-13z','#ffffff');
 fruit();
 const g=x.createLinearGradient(-37,0,37,0);g.addColorStop(0,lo+'70');g.addColorStop(.13,lo+'18');g.addColorStop(.2,'rgba(255,255,255,.34)');g.addColorStop(.3,'rgba(255,255,255,.3)');g.addColorStop(.36,'rgba(255,255,255,0)');g.addColorStop(.8,lo+'00');g.addColorStop(1,lo+'80');x.fillStyle=g;x.fillRect(-40,-50,80,100);x.restore();
 word('CUTWATER',0,-24.500,1.060,mud?'#fff3e2':'#1b2a7d',2.700);
 el(0,-47.500,19,3.600,'#f4f8fa');el(0,-47,15.500,2.300,'#9fb0bb');
 if(open)for(const[q,f]of[[2.200,lo],[0,'#fffdf2']])for(const[a,b,r]of[[-19,-47,6.500],[-9,-51,8],[3,-52,8.500],[14,-49,7.500],[22,-45,5],[-25,-42,4.500]])el(a,b,r+q,r*.86+q,f)}
const FRUIT={
2(){el(0,21,21.500,21.500,'#0a7a2b');el(0,21,19,19,'#f1ffcf');el(0,21,16,16,'#b8ec3e');x.lineCap='round';x.lineWidth=2.400;x.strokeStyle='#f6ffdc';x.beginPath();for(let i=0;i<4;i++){const a=i*.7854+.2;x.moveTo(-15*Math.cos(a),21-15*Math.sin(a));x.lineTo(15*Math.cos(a),21+15*Math.sin(a))}x.stroke();el(-7,12.500,5,3,'rgba(255,255,255,.75)',-.6)},
3(){x.translate(0,-3);x.scale(1.12,1.12);P('M7 9C8 0 17-3 26 0C24 8 16 12 7 9z','#1f9a4d','#0b5a2c',2.500);P('M-17 27C-21 13-7 5 7 8C21 11 23 27 12 35C1 43-14 39-17 27z','#ff5a1f','#a32400',3);x.save();x.clip(new Path2D('M-17 27C-21 13-7 5 7 8C21 11 23 27 12 35C1 43-14 39-17 27z'));glow(-7,30,20,'#ffd23aff');x.restore();el(-7,17,4.800,3,'rgba(255,255,255,.75)',-.6);x.scale(1/1.12,1/1.12);x.translate(0,3)},
5(){for(const[a,b]of[[-17,11],[0,8],[17,11],[-8.500,23],[8.500,23],[0,35.500]]){el(a,b,9.900,9.900,'#ead7ff');el(a,b,8.100,8.100,'#4a0f92');el(a-2.600,b-3,2.900,2.100,'#c79bff',-.6)}}};
const ART={
0(up){// a heart in bold shapes: vessels on top, one branch down the front. up: it has just clenched, and blood jumps from the top
 solid('M-31-6V-39Q-31-45-24-45H-19Q-12-45-12-39V-6z','#c3c9ff','#7a82d8','#2b2a72',-26,-36,40);el(-21.500,-42.500,7.200,3.200,'#2b2a72');
 solid('M-4-32V-43Q-4-48 1-48Q6-48 6-43V-34M12-36V-45Q12-49 16.500-49Q21-49 21-45V-33z','#ffa898','#f04e48','#8f0f2a',4,-46,26);
 solid('M-12-4C-18-32-3-42 12-41C28-40 34-28 31-10H14C16-21 13-26 8-25C3-24 4-14 7-3z','#ffb4a2','#f45a50','#8f0f2a',-2,-34,46);
 solid('M-2-2C-2-20 12-25 38-29Q43-29 44-24V-19Q44-14 39-14C28-14 21-10 19 0z','#c3c9ff','#7a82d8','#2b2a72',14,-22,42);el(41.500,-21.500,2.900,6,'#2b2a72',-.1);
 solid('M-37-2C-36-19-14-18 0-11C16-20 40-13 43 5C46 25 34 41 17 48C-10 48-40 28-37-2z','#ff9688','#ee2644','#8f0a2a',-14,-2,72);
 solid('M-43-5C-46-21-28-27-18-17C-10-7-19 9-29 9C-37 9-41 4-43-5z','#ffa898','#f2414f','#8f0f2a',-34,-14,34);solid('M20-9C20-19 37-21 42-11C45-3 37 3 31 0C25 2 20-3 20-9z','#ffa898','#ee3a4c','#8f0f2a',27,-14,24);
 P('M6-8C9 8 16 22 18 40M10 6C0 10-10 10-20 24M14 20C22 20 28 24 32 32','','#7d0d22',5.500);P('M6-8C9 8 16 22 18 40M10 6C0 10-10 10-20 24M14 20C22 20 28 24 32 32','','#ffb09c',2);
 shine(-22,3,10,6,-.7,.95);shine(-35,-13,4.500,4,.3,.95);shine(28,-13,4,2.600,-.3,.85);
 if(up)for(const[a,b,r]of[[2,-54,4.800],[16.500,-55,4.200],[-21,-51,4.200]]){el(a,b,r+1.800,r+2.400,'#7d0d22');el(a,b,r,r+.7,'#ff4a5c');el(a-1.300,b-1.500,1.400,1.300,'#ffd0cc')}},
1(up){// a pink-white ball, a few bold veins, a clear blue iris. up: wide awake
 solid('M45 0A45 44 0 1 1-45 0A45 44 0 1 1 45 0z','#ffffff','#fff0ea','#d9576a',-14,-18,88);x.save();x.beginPath();x.ellipse(0,0,45,44,0,0,7);x.clip();
 const g=x.createRadialGradient(0,0,24,0,0,47);g.addColorStop(0,'rgba(240,60,80,0)');g.addColorStop(1,'rgba(235,60,84,.5)');x.fillStyle=g;x.fillRect(-50,-50,100,100);
 for(const[f,w]of[['#f2808c',5.200],['#d8283f',3]])P('M-46-10Q-38-12-33-6T-26-3M-39-6Q-35 0-30 3M46-14Q37-14 33-20T27-20M38-15Q35-9 30-10M-32 34Q-26 27-20 28M-26 28Q-26 22-22 21M34 32Q30 24 24 24M31 26Q34 20 30 15M-12-46Q-12-38-7-34M-11-39Q-17-36-17-31','',f,w);x.restore();
 const j=up?1.180:1;el(0,1,23.500*j,23.500*j,'#0b3f86');const q=x.createRadialGradient(0,9,2,0,1,21*j);q.addColorStop(0,'#a8f0ff');q.addColorStop(.55,'#38b4f5');q.addColorStop(1,'#1565c8');el(0,1,20.500*j,20.500*j,q);el(0,1,up?13.500:10.500,up?13.500:10.500,'#0a0a1c');el(-8,-8,up?7.500:6.500,up?6.500:5.500,'#ffffff',-.6);el(8,9,3,2.400,'rgba(255,255,255,.75)');shine(-22,-29,12,4.500,-.6,.95)},
2(up,mud){can('#9cf576','#1fb546','#08642a',FRUIT[2],up,mud)},
3(up,mud){can('#ffe27a','#ffa616','#a34a00',FRUIT[3],up,mud)},
5(up,mud){can('#dcb0ff','#943fee','#43108a',FRUIT[5],up,mud)},
4(up){// a stout jug of chocolate milk with its handle on the shoulder: brown above and below one big blue label. up: the cap is off and it splashes
 const jug='M-19-37H5Q8-37 9-34H22Q38-33 38-16V32Q38 46 25 46H-25Q-38 46-38 32V-12Q-38-25-26-28Q-19-30-19-37z',hole='M14-24H20Q28-23 28-15V-12Q28-9 24-9H18Q12-10 12-16V-21Q12-24 14-24z',p=new Path2D(jug+hole);
 x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#3a1a07';x.stroke(p);x.save();x.clip(p,'evenodd');
 const b=x.createLinearGradient(-30,-30,34,46);b.addColorStop(0,'#c07b45');b.addColorStop(.45,'#824620');b.addColorStop(1,'#532709');x.fillStyle=b;x.fillRect(-42,-40,84,90);
 P('M-42-40H42V-21Q22-16 0-20T-42-21z','#eaf5ff');P('M-42-20Q-22-15 0-19.500T42-20','','rgba(255,238,218,.95)',2.600);
 x.fillStyle='#fff4dc';x.fillRect(-42,-7,84,43);const l=x.createLinearGradient(0,-4,0,33);l.addColorStop(0,'#4db4ff');l.addColorStop(1,'#1173f2');x.fillStyle=l;x.fillRect(-42,-4,84,37);
 const h=x.createLinearGradient(-38,0,38,0);h.addColorStop(0,'rgba(0,30,120,.35)');h.addColorStop(.12,'rgba(255,255,255,.1)');h.addColorStop(.2,'rgba(255,255,255,.36)');h.addColorStop(.32,'rgba(255,255,255,0)');h.addColorStop(.8,'rgba(0,20,90,0)');h.addColorStop(1,'rgba(0,30,120,.4)');x.fillStyle=h;x.fillRect(-42,-40,84,90);x.restore();
 word('MOO',0,14.500,2.200,'#ffffff',2.700,2,['#0a3fa8',2.200]);
 if(up){for(const[q,f]of[[2.200,'#3a1a07'],[0,'#9c5a2c']])for(const[a,b,r]of[[-7,-40,10],[-17,-46,5.500],[4,-46,6],[-7,-51,6.500],[12,-52,3.500],[-24,-53,3.200]])el(a,b,r+q,r+q,f);el(-9,-52,2.600,1.800,'#f0c8a0');el(-19,-47,1.800,1.400,'#f0c8a0')}else{solid('M-22-49H8V-36H-22z','#9ad8ff','#1c86ff','#0a3a99',-14,-48,26);P('M-14.500-46V-39M-7-46V-39M.5-46V-39','','rgba(0,30,110,.4)',2.200)}},
8(){P('M-10 31Q-12 39-17 42M-2 33V44M7 32Q9 40 14 43','','#a9803f',3.500);solid('M0-46C4-24 38-16 38 10C38 40-38 40-38 10C-38-16-4-24 0-46z','#ffffff','#f4f1e2','#6f7347');P('M0-46C2-36 5-29 11-23Q0-17-11-23C-5-29-2-36 0-46z','#a4d64a');P('M0-20C-15-6-17 14-11 33M0-20C15-6 17 14 11 33','','rgba(128,130,72,.55)',3.500);shine(-22,0,7,13,.3)},
10(){coffin()},12(){coffin();P('M-22-22L-8-12L-14-2L4 8L-4 20L12 34','','#04050b',5);P('M-8-12L6-20M4 8L20 4','','#04050b',3.5);glow(2,8,20,'#ff304a99')},
13(){solid('M-26-34H26L44-10L0 42L-44-10z','#ffc4ee','#ff109c','#75004f',-12,-16,64);P('M-26-34L-14-10L0-34L14-10L26-34L44-10H-44z','#ff74cb');P('M-14-10L0 42L14-10z','#ff45b2');P('M-26-34L-14-10L0-34L14-10L26-34M-44-10H44M-14-10L0 42L14-10','','rgba(255,232,248,.8)',2);shine(-22,-22,8,4,-.5,1);shine(20,-2,4,3,0,.7)},
11(){solid('M-9-44H9V-30H-9z','#e0b27a','#a8693a','#5a2f16',-3,-40,20);solid('M-10-32H10V-18C30-12 38 2 38 16C38 36 22 44 0 44S-38 36-38 16C-38 2-30-12-10-18z','#ffffff','#8ff0f2','#04727f',-14,-8,70);
 P('M-33 6Q-16 0 0 6T33 6C36 32 20 39 0 39S-36 32-33 6z','#00c4d6');glow(6,28,18,'#c8fff6aa');shine(-22,-4,5,9,.5,1);shine(-4,-36,2,4,0,.6)}
};
function coffin(){solid('M-17-46H17L34-20L20 46H-20L-34-20z','#939ec6','#39415e','#0b0d18',-14,-22,74);P('M-13-39H13L26-18L15 39H-15L-26-18z','','#0b0d18',5.500);P('M-13-39H13L26-18L15 39H-15L-26-18z','','#ffc02e',3);P('M0-26V14M-11-14H11','','#0b0d18',9.500);P('M0-26V14M-11-14H11','','#ffd04a',5.500);shine(-22,-24,3,10,.5,.5)}
// The isle's obstacles: a headstone whole, cracked and crumbling, a keg, three thorn bushes, and the web that lies over a piece.
function grave(n){el(0,41,41,8,'#5b3a1a');el(0,39.500,38,6.500,'#94673a');
 solid('M-31 40V-13C-31-34-17-47 0-47S31-34 31-13V40z','#ffffff','#b4bfca','#4a5764',-14,-24,80);
 P('M-23 38V-12C-23-29-12-38.500 0-38.500S23-29 23-12V38','','rgba(62,78,94,.5)',3);P('M-21.500 38V-12C-21.500-28-11-37 1-37','','rgba(255,255,255,.75)',1.800);
 P('M1.300-29V-8M-7.700-20H10.300','','rgba(255,255,255,.85)',5.500);P('M0-30V-9M-9-21H9','','#4c5a68',5.500);
 x.textAlign='center';x.font='900 21px "Arial Black",Arial,sans-serif';x.fillStyle='rgba(255,255,255,.85)';x.fillText('RIP',1.300,17.300,37);x.fillStyle='#4c5a68';x.fillText('RIP',0,16,37);
 if(n){P('M25-31L13-24L17-13L6-4L11 6','','#2b353f',4.500);P('M13-24L5-28M6-4L-3-6','','#2b353f',3);P('M26.500-29.500L15-22.500M8-2.500L12.500 6','','rgba(255,255,255,.7)',1.500)}
 if(n>1){x.globalCompositeOperation='destination-out';P('M36-52V-6L25-10L20-22L8-29L3-40L6-54z','#000','#000',2);x.globalCompositeOperation='source-over';P('M32-6L25-10L20-22L8-29L3-40L4-46','','#38444f',4.500);
  P('M-31 3L-19 8L-22 19L-9 26L-13 38M-19 8L-9 5','','#2b353f',4.500);P('M11 6L20 14L16 27','','#2b353f',4);for(const[a,b,q]of[[27,37,7.500],[38,39,5],[15,40,5]]){el(a,b,q,q*.75,'#4a5764');el(a-1,b-1.500,q-1.800,q*.55,'#c8d1d9')}}
 for(const[a,k,l]of[[-37,-3,13],[-31,1,17],[-26,-2,11],[-19,2,10],[22,-1,10],[28,3,15],[34,-1,12],[39,3,9]]){x.lineCap='round';x.lineWidth=4.500;x.strokeStyle='#1f6d1a';x.beginPath();x.moveTo(a,44);x.quadraticCurveTo(a,44-l*.6,a+k*1.500,44-l);x.stroke();x.lineWidth=2.200;x.strokeStyle='#7fd43c';x.beginPath();x.moveTo(a-.5,43);x.quadraticCurveTo(a-.5,43-l*.6,a+k*1.500-.5,44-l);x.stroke()}}
function keg(){solid('M-28-35C-39-13-39 19-29 41Q0 49 29 41C39 19 39-13 28-35Q0-43-28-35z','#ffcf8c','#c0701f','#512405',-14,-16,84);
 P('M-15-38C-22-13-22 19-16 44M-5-40C-8-13-8 19-5 46M5-40C8-13 8 19 5 46M15-38C22-13 22 19 16 44','','rgba(74,32,8,.42)',2.200);
 for(const b of[-19,31]){P(`M-35 ${b}Q0 ${b+9} 35 ${b}`,'','#26313b',11.500);P(`M-34.500 ${b-.6}Q0 ${b+8.400} 34.500 ${b-.6}`,'','#8fa3b5',7);P(`M-31 ${b-1.500}Q-10 ${b+5} 6 ${b+5}`,'','#f1f7fb',2.200)}
 // a head of foam running over the rim
 for(const[f,g]of[['#a8691a',2.200],['#fff6d8',0]]){for(const[a,b,m,n]of[[-23,-36,10,8],[-9,-41,12,9.500],[7,-41,12,9.500],[22,-36,10.500,8],[-19,-25,5,9],[14,-27,4.500,8]])el(a,b,m+g,n+g,f)}
 el(-12,-44,6,3,'#ffffff');el(6,-45,4,2.200,'#ffffff');el(18,-39,3,2,'#ffe8a6');el(-2,-38,3,2,'#ffe8a6');shine(-25,6,3.500,9,.06,.7)}
// Three vines curl in towards a rose; every so often one grows a thorn or a leaf.
function bramble(v){const R=n=>{const q=Math.sin((v+2)*61.7+n*23.9)*43758.5;return q-Math.floor(q)},d=v&1?-1:1,V=[0,1,2].map(j=>{const L=[],a=j*2.094+v*.7+R(j)*.35;for(let i=0;i<=26;i++){const t=i/26,g=a+d*t*3.500,q=42-31*t**1.250+2.500*Math.sin(t*11+j*2);L.push([Math.cos(g)*q*1.040,Math.sin(g)*q*.98])}return L});
 const way=L=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))};x.lineCap=x.lineJoin='round';el(0,1,38,36,'rgba(34,9,31,.62)');
 for(const L of V){const T=[];for(let i=1;i<20;i+=3){const[a,b]=L[i],[c,e]=L[i+1],l=Math.hypot(c-a,e-b)||1,k=i%2?d:-d,m=(e-b)/l*k,n=(a-c)/l*k;T.push([a,b,m,n,(c-a)/l,(e-b)/l,i<9?14:10])}
  for(const[g,f]of[[2.200,'#22091f'],[0,'#ffe3c4']])for(const[a,b,m,n,p,q,h]of T){x.beginPath();x.moveTo(a-p*4.500,b-q*4.500);x.lineTo(a+m*(h+g)+p*2,b+n*(h+g)+q*2);x.lineTo(a+p*4.500,b+q*4.500);x.closePath();x.fillStyle=f;x.fill();if(g){x.lineWidth=4;x.strokeStyle=f;x.stroke()}}
  way(L);x.lineWidth=12;x.strokeStyle='#22091f';x.stroke();way(L);x.lineWidth=7.600;x.strokeStyle='#a83f89';x.stroke();x.save();x.translate(-1.200,-1.700);way(L);x.lineWidth=2.600;x.strokeStyle='#ffb6dc';x.stroke();x.restore()}
 for(let i=0;i<5;i++){const a=i*1.257+v+R(i+30)*.5,q=29+6*R(i+40),X=Math.cos(a)*q,Y=Math.sin(a)*q;for(const[g,f]of[[1.800,'#0b2f1a'],[0,'#2eb85f']])el(X,Y,9+g,5.200+g,f,a+.7);P(`M${X-6*Math.cos(a+.7)} ${Y-6*Math.sin(a+.7)}L${X+6*Math.cos(a+.7)} ${Y+6*Math.sin(a+.7)}`,'','#c2ffcb',1.500)}
 el(0,0,13.500,13,'#4a0d33');for(let i=0;i<5;i++){const a=i*1.257+v;el(Math.cos(a)*6,Math.sin(a)*5.700,6.300,5.900,i&1?'#ff9cc6':'#ffb8d6')}el(0,0,6.500,6.200,'#ff7fb3');P('M-3.500 1.500C-4-4 3.500-5 4.200 0C4.500 4-1 5-1.500 1.500','','#b32a6d',1.800);el(-5,-6,2.600,1.600,'rgba(255,255,255,.85)',-.5)}
function web(){el(0,0,46,45,'rgba(228,234,255,.25)');const n=8,at=(i,q)=>{const a=i/n*6.2832+.25,l=q*(1+.1*Math.sin(i*2.700));return[Math.cos(a)*l-3,Math.sin(a)*l*.97-2]};
 for(const[w,f]of[[4.600,'rgba(48,34,92,.55)'],[2.300,'#ffffff']]){x.beginPath();for(let i=0;i<n;i++){x.moveTo(-3,-2);x.lineTo(...at(i,50))}for(const q of[14,29,44]){x.moveTo(...at(0,q));for(let i=1;i<=n;i++){const a=at(i-1,q),b=at(i,q);x.quadraticCurveTo((a[0]+b[0]+3)/2*.86-1.500,(a[1]+b[1]+2)/2*.86-1,...b)}}x.lineWidth=w;x.lineCap=x.lineJoin='round';x.strokeStyle=f;x.stroke()}
 // its owner
 const X=21,Y=-23;for(const[w,f]of[[4.600,'#ffffff'],[2.400,'#2a1440']]){x.beginPath();for(const d of[-1,1])for(const[a,b,c,e]of[[7,-9,13,-3],[10,-3,15,4],[9,4,13,11],[6,9,8,15]]){x.moveTo(X,Y);x.quadraticCurveTo(X+d*a,Y+b,X+d*c,Y+e)}x.lineWidth=w;x.strokeStyle=f;x.stroke()}
 el(X,Y+3,9.500,9.500,'#fff');el(X,Y+3,7.800,7.800,'#3d1d5c');el(X,Y-5,6.200,5.500,'#fff');el(X,Y-5,4.800,4.200,'#2a1440');el(X-1.900,Y-5.500,1.500,1.700,'#ffd84d');el(X+1.900,Y-5.500,1.500,1.700,'#ffd84d');el(X-2.500,Y,2.300,1.800,'rgba(255,255,255,.55)')}
// What a headstone lets go when it breaks.
function boo(){solid('M-24 34C-32 4-26-38 0-38S32 4 24 34Q18 24 12 34Q6 42 0 34Q-6 26-12 34Q-18 42-24 34z','#ffffff','#eaf2ff','#a9bbe6',-10,-18,70);el(-9,-12,4.500,6.500,'#33406b');el(9,-12,4.500,6.500,'#33406b');el(0,5,5,7,'#33406b');el(-15,0,4,2.500,'#ffb3cf');el(15,0,4,2.500,'#ffb3cf')}
const WEB=21,WILD={14(){grave(0)},15(){grave(1)},16(){grave(2)},17:keg,18(){bramble(0)},19(){bramble(1)},20(){bramble(2)}},GAUZE=[[WEB,web],['boo',boo]];
