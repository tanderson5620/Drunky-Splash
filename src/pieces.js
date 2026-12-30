// Sprites, drawn in a 100-unit box centred on 0,0.
// The lettering on the cans, drawn as strokes, so it is the same bold hand on every phone. Letters are 8 tall around their middle.
const GLYPH={C:[5.4,'M5.4-2.5Q4.800-4 2.800-4Q0-4 0 0T2.800 4Q4.800 4 5.400 2.500'],U:[5.4,'M0-4V1.200Q0 4 2.700 4T5.400 1.200V-4'],T:[5.8,'M0-4H5.800M2.900-4V4'],W:[9,'M0-4L2.200 4L4.500-2.600L6.800 4L9-4'],A:[6.4,'M0 4L3.200-4L6.400 4M1.200 1.500H5.200'],E:[4.4,'M4.400-4H0V4H4.400M0 0H3.800'],R:[5.2,'M0 4V-4H2.700Q5-4 5-1.800T2.700.4H0M2.700.4L5.200 4']};
function word(t,a,b,q,f,w=2.600,gap=1.900,edge){const W=[...t].reduce((n,c)=>n+GLYPH[c][0]+gap,-gap);x.save();x.translate(a,b);x.scale(q,q);x.translate(-W/2,0);for(const c of t){const p=new Path2D(GLYPH[c][1]);x.lineCap=x.lineJoin='round';if(edge){x.lineWidth=w+edge[1];x.strokeStyle=edge[0];x.stroke(p)}x.lineWidth=w;x.strokeStyle=f;x.stroke(p);x.translate(GLYPH[c][0]+gap,0)}x.restore()}
// A Cutwater can, short and stout so that it fills its square: silver lid, white shoulder with the name on it, then one bold colour with one big fruit.
// open: cracked open, foam running over the rim. rita: beer running down its shoulder, what every Cutwater looks like while a Coronarita is waiting.
function can(hi,mid,lo,fruit,open,rita){
 solid('M-25-46Q-25-50-20-50H20Q25-50 25-46L29-38H-29z','#ffffff','#d4dde3','#66747f',-10,-48,44);
 const body='M-27-41H27Q36-37 36.500-29V32Q36.500 40 28 46H-28Q-36.500 40-36.500 32V-29Q-36-37-27-41z';
 solid(body,hi,mid,lo,-14,-18,92);
 x.save();x.clip(new Path2D(body));
 if(rita){P('M-40-44H40V-7Q34 1 28-5T18-4T7 1T-5-4T-16-3T-27 1T-40-6z','#ffc21f','#a86400',3.500);P('M-40-44H40V-21H-40z','#fffdf2');for(const[a,r]of[[-33,6],[-23,5.500],[-13,6.500],[-2,5.500],[9,6.500],[20,5.500],[31,6.500]])el(a,-20,r,r*.9,'#fffdf2');for(const[a,b]of[[-27,-8],[7,-7],[29,-10],[-6,-10]])el(a,b,1.800,1.800,'#fff3c0')}else P('M-40-44H40V-13Q20-12 0-3Q-20-12-40-13z','#ffffff');
 fruit();
 const g=x.createLinearGradient(-37,0,37,0);g.addColorStop(0,lo+'70');g.addColorStop(.13,lo+'18');g.addColorStop(.2,'rgba(255,255,255,.34)');g.addColorStop(.3,'rgba(255,255,255,.3)');g.addColorStop(.36,'rgba(255,255,255,0)');g.addColorStop(.8,lo+'00');g.addColorStop(1,lo+'80');x.fillStyle=g;x.fillRect(-40,-50,80,100);x.restore();
 word('CUTWATER',0,-24.500,1.060,'#1b2a7d',2.700);
 el(0,-47.500,19,3.600,'#f4f8fa');el(0,-47,15.500,2.300,'#9fb0bb');
 if(open)for(const[q,f]of[[2.200,lo],[0,'#fffdf2']])for(const[a,b,r]of[[-19,-47,6.500],[-9,-51,8],[3,-52,8.500],[14,-49,7.500],[22,-45,5],[-25,-42,4.500]])el(a,b,r+q,r*.86+q,f)}
// A Corona, after the real can: white above with the name in blackletter, navy below, the gold crown and the round gold seal between them, and a wedge of lime in the opening. up: opened, and foaming over.
const CORONA_NAME=new Path2D('M-141-63Q-142-59-142-55Q-142-51-142-47Q-143-42-143-37Q-143-27-141-22Q-139-16-136-14Q-133-12-129-12L-112-12V-2Q-114-1-117-1Q-121 0-124 0Q-128 1-131 1Q-134 1-134 1Q-143 1-149-2Q-156-6-159-14Q-162-22-162-34Q-162-41-161-47Q-160-53-158-57Q-157-59-153-62Q-150-64-146-67ZM-136-12V-66Q-136-67-136-70Q-135-72-134-74L-130-74V-18Q-130-18-131-16Q-132-14-133-12ZM-112-48H-121L-123-62Q-124-63-126-63Q-128-64-129-64Q-131-64-132-64Q-133-64-134-64Q-134-64-135-64L-134-74Q-134-74-133-74Q-133-75-132-75Q-130-75-126-74Q-122-74-118-73Q-114-73-111-72ZM-77 1Q-90 1-98-5Q-105-11-105-25Q-105-30-104-35Q-103-40-102-43Q-101-44-98-47Q-95-49-91-51Q-88-53-85-55Q-82-56-80-56Q-67-56-60-50Q-53-43-53-30Q-53-24-54-19Q-55-14-56-12Q-57-10-60-8Q-63-6-66-4Q-70-2-73 0Q-76 1-77 1ZM-77-7Q-76-8-75-8Q-74-8-73-9Q-72-9-72-9Q-72-12-71-17Q-71-21-71-29Q-71-34-72-38Q-73-42-75-45Q-77-48-81-48Q-81-48-82-48Q-83-47-84-47Q-85-47-86-41Q-87-36-87-27Q-87-19-85-15Q-84-11-81-9Q-79-7-77-7ZM-38 1Q-38 1-39 0Q-41-1-42-2Q-43-3-43-3V-45L-48-47V-54Q-48-54-46-54Q-43-55-40-55Q-37-55-35-56Q-32-56-31-56Q-31-56-30-55Q-29-54-28-53Q-27-52-27-51V-46Q-25-48-24-49Q-22-51-21-53Q-19-54-18-55Q-17-56-17-56Q-14-56-12-56Q-9-55-8-55Q-8-54-7-53Q-6-51-6-49Q-6-49-7-47Q-8-45-9-43Q-10-41-11-39Q-12-38-12-38Q-12-38-14-39Q-15-39-17-40Q-18-41-19-41Q-20-41-20-40Q-21-40-22-40Q-23-39-24-39Q-25-39-26-38V-11L-18-9V-2Q-18-2-20-1Q-22-1-24-1Q-27 0-30 0Q-33 1-35 1Q-37 1-38 1ZM24 1Q10 1 3-5Q-4-11-4-25Q-4-30-3-35Q-2-40-1-43Q0-44 3-47Q6-49 10-51Q13-53 16-55Q19-56 20-56Q34-56 41-50Q48-43 48-30Q48-24 47-19Q46-14 45-12Q44-10 41-8Q38-6 35-4Q31-2 28 0Q25 1 24 1ZM24-7Q24-8 25-8Q26-8 27-9Q28-9 28-9Q29-12 29-17Q30-21 30-29Q30-34 29-38Q28-42 26-45Q24-48 20-48Q19-48 19-48Q18-47 17-47Q16-47 15-41Q14-36 14-27Q14-19 16-15Q17-11 19-9Q22-7 24-7ZM63 1Q63 1 61 0Q60-1 59-2Q58-3 58-3V-45L53-47V-54Q53-54 55-54Q57-55 61-55Q64-55 66-56Q69-56 70-56Q70-56 71-55Q72-54 73-53Q74-52 74-52V-48Q76-49 78-51Q79-52 81-53Q83-55 84-55Q85-56 86-56Q91-56 96-55Q100-53 102-49Q104-45 104-38V-10L109-8V-1Q109-1 107-1Q104 0 101 0Q98 1 96 1Q93 1 93 1Q92 1 91 0Q89-1 88-2Q87-3 87-3V-38Q87-41 86-42Q85-43 84-44Q83-44 82-44Q82-44 81-44Q80-43 78-42Q76-42 75-41V-10L80-8V-1Q80-1 77-1Q75 0 72 0Q69 1 66 1Q64 1 63 1ZM132 1Q125 1 121-1Q118-3 116-7Q114-11 114-16Q114-19 114-22Q115-24 116-27L131-21Q131-20 131-19Q130-18 130-17Q130-14 131-12Q132-10 134-10Q136-10 137-11Q138-12 140-13Q142-14 144-15V-8Q142-6 139-4Q136-2 134 0Q132 1 132 1ZM116-27 142-30V-23L130-20ZM117-45 120-56Q124-56 128-56Q132-56 136-56Q140-56 143-56Q145-55 148-53Q150-51 153-48Q155-46 157-43Q159-40 159-38V-10L164-8V-1Q161-1 157 0Q153 1 151 1Q148 1 147 1Q146 1 145 0Q144-1 143-2Q142-3 142-3V-7L142-8V-36Q142-39 140-41Q139-42 136-42Q134-42 131-42Q128-42 125-42Q122-42 119-42Z');
function corona(open){const body='M-27-41H27Q36-37 36.500-29V32Q36.500 40 28 46H-28Q-36.500 40-36.500 32V-29Q-36-37-27-41z';
 solid('M-25-46Q-25-50-20-50H20Q25-50 25-46L29-38H-29z','#ffffff','#d4dde3','#66747f',-10,-48,44);
 solid(body,'#4a78ea','#1a3c94','#0a1a4e',-14,14,70);
 x.save();x.clip(new Path2D(body));P('M-40-44H40V4Q20 9 0 9.500T-40 4z','#fffdf6');
 const g=x.createLinearGradient(-37,0,37,0);g.addColorStop(0,'#0a1a4e66');g.addColorStop(.13,'#0a1a4e14');g.addColorStop(.2,'rgba(255,255,255,.34)');g.addColorStop(.3,'rgba(255,255,255,.3)');g.addColorStop(.36,'rgba(255,255,255,0)');g.addColorStop(.8,'#0a1a4e00');g.addColorStop(1,'#0a1a4e70');x.fillStyle=g;x.fillRect(-40,-50,80,100);x.restore();
 el(0,24,20.500,20.500,'#0a1a4e');el(0,24,18,18,'#ffc524');x.beginPath();x.arc(0,24,13.700,0,7);x.strokeStyle='#9c6400';x.lineWidth=2;x.stroke();P('M-5.500 18.500H5.500M-8.500 24H8.500M-5.500 29.500H5.500','','#8a5600',2.900);
 P('M-13 6.500L-16.500-5L-8.500-.5L-6-8.500L0-1.500L6-8.500L8.500-.5L16.500-5L13 6.500Q0 10-13 6.500z','#ffc524','#a86b00',2.400);
 x.save();x.translate(0,-15.500);x.scale(.196,.215);x.fillStyle=x.strokeStyle='#10205e';x.lineWidth=5;x.fill(CORONA_NAME);x.stroke(CORONA_NAME);x.restore();
 el(0,-47.500,19,3.600,'#f4f8fa');el(0,-47,15.500,2.300,'#9fb0bb');
 x.save();x.translate(10,-44.500);x.rotate(.42);P('M-14.500 0A14.500 14.500 0 0 1 14.500 0z','#2fa324','#0b5a1c',4);P('M-11.500 0A11.500 11.500 0 0 1 11.500 0z','#f6ffdc');P('M-9.800-1A9.800 9.800 0 0 1 9.800-1z','#b9ec3c');P('M0-1V-9.500M0-1L-7-7M0-1L7-7','','#f6ffdc',2);x.restore();
 if(open)for(const[q,f]of[[2.200,'#b97a08'],[0,'#fffdf2']])for(const[a,b,r]of[[-20,-46,6.500],[-11,-49,7.500],[-1,-46,6],[-27,-41,4.500],[7,-43,4.500],[15,-42,4]])el(a,b,r+q,r*.86+q,f)}
const FRUIT={
2(){el(0,21,21.500,21.500,'#0a7a2b');el(0,21,19,19,'#f1ffcf');el(0,21,16,16,'#b8ec3e');x.lineCap='round';x.lineWidth=2.400;x.strokeStyle='#f6ffdc';x.beginPath();for(let i=0;i<4;i++){const a=i*.7854+.2;x.moveTo(-15*Math.cos(a),21-15*Math.sin(a));x.lineTo(15*Math.cos(a),21+15*Math.sin(a))}x.stroke();el(-7,12.500,5,3,'rgba(255,255,255,.75)',-.6)},
3(){x.translate(0,-3);x.scale(1.12,1.12);P('M7 9C8 0 17-3 26 0C24 8 16 12 7 9z','#1f9a4d','#0b5a2c',2.500);P('M-17 27C-21 13-7 5 7 8C21 11 23 27 12 35C1 43-14 39-17 27z','#ff5a1f','#a32400',3);x.save();x.clip(new Path2D('M-17 27C-21 13-7 5 7 8C21 11 23 27 12 35C1 43-14 39-17 27z'));glow(-7,30,20,'#ffd23aff');x.restore();el(-7,17,4.800,3,'rgba(255,255,255,.75)',-.6);x.scale(1/1.12,1/1.12);x.translate(0,3)},
5(){for(const[a,b]of[[-17,11],[0,8],[17,11],[-8.500,23],[8.500,23],[0,35.500]]){el(a,b,9.900,9.900,'#ead7ff');el(a,b,8.100,8.100,'#4a0f92');el(a-2.600,b-3,2.900,2.100,'#c79bff',-.6)}}};
const ART={
ball(){solid('M0-44A44 44 0 1 1 0 44A44 44 0 1 1 0-44z','#ffb765','#ee7a22','#9c3d08',-16,-18,66);const L='#3a1905';P('M0-44A44 44 0 1 1 0 44A44 44 0 1 1 0-44z','',L,3.600);P('M0-43V43M-43 0H43M-31-30Q-8 0-31 30M31-30Q8 0 31 30','',L,3.600);shine(-20,-24,10,5,-.6,.8)},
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
2(up,rita){can('#9cf576','#1fb546','#08642a',FRUIT[2],up,rita)},
3(up,rita){can('#ffe27a','#ffa616','#a34a00',FRUIT[3],up,rita)},
5(up,rita){can('#dcb0ff','#943fee','#43108a',FRUIT[5],up,rita)},
4(up){corona(up)},
8(){// a roll of toilet paper, one sheet hanging down
 solid('M12-24L38-20V40Q38 45 33 44Q27 40 21 43Q16 45 12 41z','#ffffff','#e6f0fa','#7d93ad',18,-6,40);P('M13 14H37','','rgba(110,135,165,.65)',2.400);
 solid('M-38-26V24Q-38 42-3 42T31 24V-26z','#ffffff','#f1f6fc','#7d93ad',-20,-14,84);for(const[a,b]of[[-27,2],[-10,8],[8,8],[-19,17],[0,22],[18,16],[-27,29],[-9,33],[12,31]])P(`M${a-3.500} ${b}Q${a} ${b+4} ${a+3.500} ${b}`,'','rgba(125,155,190,.5)',2);
 el(-3.500,-27,36,16.500,'#7d93ad');el(-3.500,-28,33.500,14.500,'#ffffff');for(const[m,n]of[[27,11],[21,8.500]]){x.beginPath();x.ellipse(-3.500,-28,m,n,0,0,7);x.strokeStyle='rgba(125,155,190,.55)';x.lineWidth=1.800;x.stroke()}
 el(-3.500,-28,14,6.300,'#8a5a30');el(-3.500,-26.500,10.500,4.300,'#43240c');P('M-15-29Q-3.500-35.500 8-29','','#e2b27a',2.400);shine(-29,2,4,12,.05,.95)},
10(){toolbox()},12(){toolbox(1)},
13(){// the clog: three soft tiers with a curl on top, and very pleased with itself
 const C=['#eeb27a','#a8642c','#52260a'],L='#3a1905';
 for(const[d,a,b]of[['M-44 27C-45 13-35 7-26 7H26C35 7 45 13 44 27C43 41 28 45 0 45S-43 41-44 27z',-16,14],['M-32 4C-34-9-25-15-17-15H17C25-15 34-9 32 4C31 15 18 18 0 18S-31 15-32 4z',-12,-10],['M-19-15C-21-26-13-30-6-33C0-36 3-41 0-50C13-47 23-35 20-21C18-11 8-8 0-8S-17-8-19-15z',-5,-28]]){solid(d,...C,a,b,50);P(d,'',L,3.600)}
 P('M-37 24Q-35 15-26 14M-25-1Q-23-9-15-9M-12-18Q-12-24-5-27','','rgba(255,226,186,.85)',4.200);P('M-30 37Q-12 41 4 40.500M12-15Q15-20 13-27','','rgba(58,25,5,.35)',3);
 for(const d of[-1,1]){el(d*12.500,3,10.500,12,L);el(d*12.500,3,8.300,9.800,'#fff');el(d*11,5,4.600,5.600,'#1a0b02');el(d*11-1.600,2.800,1.800,2,'#fff')}
 P('M-14 24Q0 29 14 24Q13 38 0 38T-14 24z','#5a0f14',L,3);x.save();x.clip(new Path2D('M-14 24Q0 29 14 24Q13 38 0 38T-14 24z'));P('M-16 22H16V29Q0 32-16 29z','#fff');el(1,38,7,4,'#ff7f8e');x.restore()},
11(){// a pot of coffee, still steaming
 P('M22-20C46-24 48 22 24 22','','#17131a',12);P('M22-20C46-24 48 22 24 22','','#4b4554',6);
 solid('M-22-31H22L26-20C38-8 36 40 24 43H-24C-36 40-38-8-26-20z','#ffffff','#cfeaf4','#4c7487',-16,-14,74);
 P('M-32.500-2Q-16-6 0-2T32.500-2C35 16 32 37 23 40.500H-23C-32 37-35 16-32.500-2z','#6b3410');P('M-32.500-2Q-16-6 0-2T32.500-2C33 1 33.500 4 33.500 6Q17 2 0 6T-33.500 6C-33.500 4-33 1-32.500-2z','#a4602a');glow(-6,22,26,'#9a5420aa');
 solid('M-24-39Q-24-45-18-45H18Q24-45 24-39V-31H-24z','#6a6274','#332e3c','#0d0a12',-10,-42,34);P('M-26-30H26','','#17131a',5);el(0,-47,7,4,'#17131a');el(-1,-48,4.500,2,'#6a6274');shine(-23,6,4,14,.1,.95);shine(-17,-23,6,2.600,-.3,.8)}
};
// A steel toolbox. open: it has taken its first hit, the lid has sprung and something glows inside.
function toolbox(open){P(open?'M-15-30Q-14-46 1-48Q17-49 19-34':'M-17-24V-36Q-17-43-10-43H10Q17-43 17-36V-24','','#0f1114',12);P(open?'M-15-30Q-14-46 1-48Q17-49 19-34':'M-17-24V-36Q-17-43-10-43H10Q17-43 17-36V-24','','#ff8a1c',6);
 if(open){P('M-40-14L-34-22H34L40-14V-4H-40z','#1a0508','#0f1114',4);glow(0,-12,34,'#ff304aff');glow(0,-13,16,'#ffd0b0ff')}
 solid('M-42-9H42V34Q42 42 34 42H-34Q-42 42-42 34z','#a7afba','#59616d','#1a1e25',-20,4,78);P('M-42 1H42','','#15181d',3);P('M-39 4.500H39','','rgba(255,255,255,.22)',2);
 const lid='M-43-9L-35-27Q-34-30-30-30H30Q34-30 35-27L43-9z';x.save();if(open){x.translate(-3,-9);x.rotate(-.17)}solid(lid,'#cfd6de','#7b8491','#23282f',-16,-24,60);P('M-35-14L-30.500-24.500H8','','rgba(255,255,255,.55)',2.600);x.restore();
 for(const a of[-24,24]){P(`M${a-7}-9H${a+7}V9H${a-7}z`,'#ffc92e','#0f1114',4);P(`M${a-3.500}-1V3M${a+3.500}-1V3`,'','#8a5a00',2.400)}
 P('M-9 21H9M0 12V30','','#15181d',0);P('M-11 14H11L8 32H-8z','#ff8a1c','#0f1114',3);el(0,23,4,4,'#fff3dc');if(open)P('M-36 14L-27 20L-31 27L-22 36M30 14L36 24','','#15181d',3.400);shine(-32,14,3,9,.05,.5)}
// The obstacles that stand still: a toilet whole, cracked and crumbling, a keg, three thorn bushes, and the web that lies over a piece.
function loo(n){el(0,42,34,6.500,'rgba(60,40,24,.5)');
 // foot, then the bowl with its seat up against the tank
 solid('M-16 14H16L17 30Q24 34 24 42H-24Q-24 34-17 30z','#ffffff','#dbe8f4','#5b7592',-8,20,36);
 solid('M-27-46Q-28-49-24-49H24Q28-49 27-46L25-12H-25z','#ffffff','#eef5fb','#5b7592',-12,-38,62);solid('M-31-49Q-31-54-26-54H26Q31-54 31-49Q31-44 26-44H-26Q-31-44-31-49z','#ffffff','#f6fafd','#5b7592',-14,-52,40);
 P('M-19-35H-10','','#3d5670',7);P('M-19-35H-10','','#ffd257',3.600);
 solid('M-33 0C-33-15-19-20 0-20S33-15 33 0C33 16 19 27 0 27S-33 16-33 0z','#ffffff','#e6f0f9','#5b7592',-14,-8,64);
 x.beginPath();x.ellipse(0,-3,28.500,14.500,0,0,7);x.lineWidth=6.500;x.strokeStyle='#8fa7c0';x.stroke();x.lineWidth=4;x.strokeStyle='#ffffff';x.stroke();
 el(0,-2.500,24.500,11,'#3f6f96');el(0,.5,22,8.500,'#29b4f2');P('M-12-1Q-5-4.500 3-2.500M-3 4Q4 6 11 3','','rgba(255,255,255,.85)',2.200);shine(-22,13,4,7,.7,.9);
 if(n){P('M24-40L12-33L17-24L5-17L9-9','','#24384c',4.500);P('M12-33L3-36M5-17L-4-19','','#24384c',3);P('M25.500-38.500L14-31.500M7-15.500L10.500-9','','rgba(255,255,255,.8)',1.500);P('M30 8L20 13L22 22','','#24384c',3.500)}
 if(n>1){x.globalCompositeOperation='destination-out';P('M36-60V-20L25-22L19-32L8-38L4-47L7-60z','#000','#000',2);x.globalCompositeOperation='source-over';P('M29-20L25-22L19-32L8-38L4-47L5-53','','#24384c',4.500);
  P('M-33 2L-21 9L-24 18L-11 25L-15 34M-21 9L-11 7','','#24384c',4.500);P('M12-9L20-4','','#24384c',3.500);for(const[a,b,q]of[[30,38,7.500],[40,41,5],[21,43,4.500]]){el(a,b,q,q*.75,'#5b7592');el(a-1,b-1.500,q-1.800,q*.55,'#f2f8fd')}
  // it leaks
  for(const[a,b,q]of[[-31,31,4.500],[-38,39,3.600],[-25,41,3]]){el(a,b,q+1.800,q*1.150+1.800,'#0b5f9a');el(a,b,q,q*1.150,'#4ec8ff')}}}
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
// What sat in the toilet all along.
function duck(){solid('M-33 12C-34-2-22-2-14 4C-10-2-12-8-13-15C-14-30-3-38 8-37C22-36 29-25 26-13C25-7 21-3 21 1C33 6 34 20 27 29C20 38-14 39-24 31C-30 26-33 20-33 12z','#fff9b0','#ffd21f','#b87a00',-6,-18,70);P('M24-21Q38-22 41-15Q38-9 24-11Q20-16 24-21z','#ff8a1c','#9a4300',3);P('M26-15.500H38','','#9a4300',2.200);
 el(13,-22,5,6,'#2a1a08');el(11.500,-24.500,1.900,2.100,'#fff');el(18,-10,4.500,2.800,'#ffb05a');P('M-20 12Q-6 6 8 14Q2 27-12 24','','#c98a00',4);shine(-2,-29,6,3.500,-.5,.95)}
// Ten poops of the warehouse, each dressed for the part of it that it turned up in.
const GARB=[
()=>{box(-24,-54,48,30,'#d9a25c',3,'#5a3412',2.500);box(-4,-54,8,30,'#fff1c4');P('M-24-39H24','','#a8702c',2)},
()=>{P('M-27-22Q-27-56 0-56T27-22z','#ffd23f','#5a3a00',3);box(-33,-26,66,8,'#ffd23f',4,'#5a3a00',2.500);box(-4,-55,8,30,'#fff3a8',3)},
()=>{for(const d of[-1,1]){el(d*13,2,15,14,'#1c3a50');el(d*13,2,11,10.500,'rgba(150,230,255,.55)');P(`M${d*28} 0H${d*38}`,'','#1c3a50',5)}},
()=>{P('M-22-10C-34-40-8-56 0-56S34-40 22-10Q20 8 16-6Q12-18 8-4Q2 14-4-6Q-10-16-14 0Q-20 12-22-10z','#5a1a0c','#240703',3);P('M-14-30Q-10-46 2-48','','rgba(255,190,150,.8)',4)},
()=>{box(-14,-52,28,30,'#e01e28',5,'#5a060a',2.500);box(-12,-53,24,5,'#e6edf3',2);P('M-14-38Q0-30 14-42','','#fff',5)},
()=>{for(const[w,f]of[[17,'#12406a'],[12,'#4fc0ff']])P('M-34 16Q0 26 34 16M20 20V40','',f,w);for(const[a,b]of[[-30,-22],[28,-26],[0,-50]])P(`M${a-7} ${b}H${a+7}M${a} ${b-7}V${b+7}M${a-5} ${b-5}L${a+5} ${b+5}M${a+5} ${b-5}L${a-5} ${b+5}`,'','#d6f6ff',3)},
()=>{P('M-30-14Q-30-20-24-24L0-60L24-24Q30-20 30-14','','#ff7a2a',7);for(const d of[-1,1])box(d*30-6,-20,12,20,'#ff7a2a',4,'#6a2608',2)},
()=>{P('M-20-30Q-34-34-28-48Q-26-62-10-58Q0-70 12-58Q28-62 28-46Q34-32 20-30L18-20H-18z','#ffffff','#5a5a6a',3);box(-19,-28,38,9,'#fff',2,'#5a5a6a',2)},
()=>{P('M-31 4H-24M24 4H31','','#101018',5);for(const d of[-1,1])P(`M${d*2}-5H${d*25}Q${d*26} 14 ${d*13} 14T${d*2}-5z`,'#16161e','#000',2);P('M-3-3H3','','#101018',5);P('M8-1L14-1','','#8fa3c0',3)},
()=>{P('M-6 34H6L4 41L10 62L0 70L-10 62L-4 41z','#d8161c','#4a0408',2.500);for(const d of[-1,1]){x.beginPath();x.roundRect(d*13-11,-7,22,18,5);x.lineWidth=4;x.strokeStyle='#1c1c24';x.stroke()}P('M-3 1H3','','#1c1c24',4);P('M-20-40Q0-62 20-40Q8-48 0-46T-20-40z','#5a5a66','#22222a',2.500)}],DRESSED=GARB.map((f,i)=>['garb'+i,()=>{ART[13]();f()}]);
const WEB=21,WILD={14(){loo(0)},15(){loo(1)},16(){loo(2)},17:keg,18(){bramble(0)},19(){bramble(1)},20(){bramble(2)}},GAUZE=[[WEB,web],['duck',duck]];
