// Curtis Strange Elementary: before each level Mrs. Lisa gives a lesson of her own, on pipes, on manners in the bathroom, and on believing in yourself.
const CLASS=[
['Flush your shit','Good morning, Carl. I\'m Mrs. Lisa. Sit your ass down.','Rule one: you shit, you flush. Then you look back and check.','Great plumbers aren\'t born, Carl. They\'re potty trained.','Now go show that drain who\'s a big boy. Clear that shit!'],
['The courtesy flush','Art takes time, Carl. So does a good shit.','Sharing a bathroom? Courtesy flush halfway. Nobody wants to smell your work.','Then wipe that shit until the paper\'s a blank canvas.','Every pipe is a masterpiece. Go sign that shit!'],
['Cover your noise','Every bathroom has an echo, Carl. We all heard that shit.','Run the sink. Cough. Hum. Nobody bought tickets to your ass trumpet.','A banging pipe is just a loose one. Strap that shit down.','You\'ve got rhythm, Carl. Now drop a deuce on the beat!'],
['Spray before you shit','Science, Carl: spray BEFORE you shit. After is just shit and lemons.','That bend under the sink holds water. It keeps the shit smell in the pipe.','Be like that bend. Full of dirty water, and still holding your shit together.','Now go erupt, you beautiful shit volcano!'],
['Ten minute shits','Shhh. This is a library. Clench it, Carl.','Ten minutes a shit, tops. Any longer and your legs die and your ass falls out.','Slow drain? Plunge that dirty shit. Don\'t pour chemicals on it.','Your story isn\'t over. Go write the next shitty chapter!'],
['Wash your shitty hands','Sloppy joes at noon, sloppy shits by two. That\'s life, Carl.','Wash your shitty hands! Soap, twenty seconds. I will be smelling fingers.','No grease down the sink. It sets up like a three-day shit.','You\'ve got the guts, Carl. Now empty them. Go!'],
['No phones while you shit','Eleven phones I pulled out of dirty shit this year. Eleven!','And then you put that shitty phone on your FACE, Carl.','Shit spraying everywhere? Shut the water off first. Then scream.','You don\'t need a reboot. You need to unload that dirty shit. Go!'],
['Don\'t shit next to me','Take a knee, Carl. Not like that. You\'ll shit yourself.','Three open stalls and you shit next to ME? I felt the splash, Carl.','Plunging is form. Tight seal, straight back, and mouth SHUT. Shit flies.','Champions get shit on and keep plunging. Get in there, you filthy animal!'],
['Own your dirty shit','Who left that dirty shit in stall three? It had corn, Carl. It had a FACE.','You clog it, you own it. Look that shit in the eye and plunge.','Shit water rising? Don\'t flush again! Lift the lid and close the flapper.','Everybody shits over the rim sometimes. Legends grab the mop!'],
['Leave no skid marks','Final exam, Carl. I\'ve got chili in me and that toilet\'s already full.','Scrub your skid marks. That bowl looks like a shit truck hit its brakes.','I\'ve seen shit on ceilings. Shit in a tuba. Never a man who plunged like you.','Now go elbow-deep in that dirty, nasty shit and make Mrs. Lisa PROUD!']];
const WALL=['#ffe9a8','#ffd3dc','#cfe6ff','#cdf3e0','#ecd9b8','#ffdcb0','#d5dcf6','#ffd0a8','#d3d6d8','#e6cdb0'];
let les=null;
// Mrs. Lisa, her feet at 0,0, with a plunger to point with. up lifts it toward the board.
function lisa(talk,up,sway,blink){const O='#2b1a24',skin='#f6c49c',dark='#d08a62',hair='#8a4a26';
 for(const d of[-1,1]){P(`M${d*13}-60V-8`,'',O,17);P(`M${d*13}-60V-8`,'',skin,11);P(`M${d*3}-10H${d*20}Q${d*32}-6 ${d*32} 0H${d*3}z`,'#c22a4a',O,3)}
 x.save();x.translate(0,-60);x.rotate(sway);x.translate(0,60);
 // the arm on her hip
 P('M34-158Q70-134 38-108','',O,25);P('M34-158Q70-134 38-108','','#7a4fc0',18);el(37,-107,9.500,9.500,O);el(37,-107,7,7,skin);
 // skirt, blouse, cardigan
 solid('M-27-108H27Q38-76 42-46Q0-36-42-46Q-38-76-27-108z','#3fc0b0','#239a90','#126a68',-12,-94,70);P('M-27-108H27Q38-76 42-46Q0-36-42-46Q-38-76-27-108z','',O,3);P('M-10-98L-15-50M12-98L17-50','','rgba(8,70,70,.4)',2.500);
 solid('M-34-168Q0-182 34-168Q38-130 30-102Q0-96-30-102Q-38-130-34-168z','#a57ae4','#7a4fc0','#54309a',-14,-150,70);P('M-13-176Q0-168 13-176L7-100H-7z','#fffdf5');P('M-13-176L-7-100M13-176L7-100','',O,2);P('M-34-168Q0-182 34-168Q38-130 30-102Q0-96-30-102Q-38-130-34-168z','',O,3);for(const b of[-146,-130,-114])el(0,b,2,2,'#c22a4a');
 // hair behind, the bun with its pencil
 P('M2-262L40-292','',O,8);P('M2-262L40-292','','#ffc93a',5);el(8,-270,21,18,O);el(8,-270,18.500,15.500,hair);P('M-3-272Q8-284 20-271','','#b8703f',3);el(0,-222,38,40,O);el(0,-222,35.500,37.500,hair);
 // the face
 for(const d of[-1,1])el(d*31,-198,3.500,4.500,'#ffd257');const face='M-29-226C-29-246-14-250 0-250S29-246 29-226V-208C29-186 14-177 0-177S-29-186-29-208z';solid(face,'#ffe0c4',skin,dark,-10,-230,58);P(face,'',O,2.500);
 P('M-31-214Q-34-252 2-255Q34-252 31-214Q26-234 8-241Q-14-236-31-214z',hair,O,2.500);P('M-20-240Q-6-250 8-249','','#b8703f',3);
 for(const d of[-1,1]){el(d*12,-216,8.500,blink?1.500:8,'#ffffff');if(!blink)el(d*12-1.500,-215,4,4.500,'#2b1a24');P(`M${d*2.500}-221Q${d*12}-229 ${d*27}-229Q${d*25}-206 ${d*12}-206Q${d*3}-206 ${d*2.500}-221z`,'',O,5);P(`M${d*2.500}-221Q${d*12}-229 ${d*27}-229Q${d*25}-206 ${d*12}-206Q${d*3}-206 ${d*2.500}-221z`,'','#e0304e',2.800);P(`M${d*5}-${233+talk*2}Q${d*13}-${238+talk*3} ${d*22}-${235+talk*2}`,'','#6a3418',3);el(d*20,-199,5.500,3.500,'rgba(240,90,100,.35)')}
 P('M-3-203Q1-199 4-203','',dark,2.500);if(talk>.15){el(0,-190,7.500,2+talk*6,'#5a1018');el(0,-187+talk*3,4.500,talk*2.800,'#ff7a7a')}else P('M-9-192Q0-184 9-192','','#b02040',3.500);
 for(let i=-3;i<4;i++){el(i*6,-168+(9-i*i)*.6,3.800,3.800,O);el(i*6,-168+(9-i*i)*.6,2.800,2.800,'#fffdf5')}
 // the arm with the plunger
 x.translate(-32,-158);x.rotate(.62*up);P('M0 0Q-26 6-46-6','',O,25);P('M0 0Q-26 6-46-6','','#7a4fc0',18);x.translate(-52,-9);x.rotate(-.5+.25*up);P('M16 14L-22-50','',O,9);P('M16 14L-22-50','','#e0a35a',5.500);x.save();x.translate(-22,-50);x.rotate(-.53);P('M-17-15Q-15 4 0 4T17-15Q0-21-17-15z','#e0301e',O,3);P('M-9-10Q-8-3-3-1','','rgba(255,255,255,.6)',3);x.restore();el(0,0,11,11,O);el(0,0,8.500,8.500,skin);
 x.restore()}
function lesson(){const o=$('jim'),n=S.lv-61;o.hidden=false;o.classList.remove('off','dark');o.classList.add('school');o.setAttribute('aria-label','A lesson from Mrs. Lisa');$('jgo').textContent='Yes, Mrs. Lisa';$('jgo').hidden=false;$('say').hidden=true;crew=null;les={n,from:0,line:0,at:0,go:0,blab:0};setTimeout(()=>{if(les)$('jgo').focus({preventScroll:true})},30);requestAnimationFrame(teach)}
function lecture(i,t){les.line=i;les.at=t;const s=$('say');s.hidden=true;void s.offsetWidth;s.textContent=CLASS[les.n][i];s.hidden=false}
function teach(now){const J=les;if(!J)return;J.from||=now;const v=$('corridor'),w=v.clientWidth,h=v.clientHeight,d=Math.min(2,devicePixelRatio||1);if(v.width!==Math.round(w*d)||v.height!==Math.round(h*d)){v.width=Math.round(w*d);v.height=Math.round(h*d)}
 const t=calm?99:(now-J.from)/1000,z=Math.min(w/390,h/610),c=w/2,f=h*.8,L=CLASS[J.n],was=x;x=v.getContext('2d');
 if(!J.go){if(calm){if(!J.line)lecture(2,t)}else if(t>=.7&&(!J.line||t-J.at>1.500+L[J.line].length*.045&&J.line<4))lecture(J.line+1,t)}
 const talking=!calm&&!J.go&&J.line&&t-J.at<L[J.line].length*.045,talk=talking?.5+.5*Math.sin(t*20):0,pep=J.line===4,out=J.go?(now-J.go)/1000:0;
 if(talking&&t>J.blab){J.blab=t+.12+Math.random()*.05;const q=250+Math.random()*90;tone('triangle',q,q*.88,0,.08,.09);tone('sine',q*2,q*1.800,0,.07,.03)}
 if(!calm&&!J.bell){J.bell=1;for(let i=0;i<7;i++)tone('square',i%2?1180:1320,i%2?1180:1320,i*.06,.055,.035)}
 if(pep&&!J.cheer&&!calm){J.cheer=1;chord()}
 x.setTransform(d,0,0,d,0,0);
 // the room: wall, floor, board with the lesson and the room it is taught in
 x.fillStyle=WALL[J.n];x.fillRect(0,0,w,f);x.fillStyle='#8f6cc4';x.fillRect(0,f-92*z,w,92*z);x.fillStyle='#fff8e6';x.fillRect(0,f-98*z,w,8*z);{const g=x.createLinearGradient(0,f,0,h);g.addColorStop(0,'#c08a50');g.addColorStop(1,'#e8b878');x.fillStyle=g;x.fillRect(0,f,w,h-f)}for(let i=-16;i<17;i++)P(`M${c+i*30*z} ${f}L${c+i*62*z} ${h}`,'','rgba(90,44,10,.2)',1.500);x.fillStyle='#5a3a86';x.fillRect(0,f-4*z,w,8*z);
 x.save();x.translate(c,f);x.scale(z,z);box(-186,-342,372,222,'#a8693c',6,'#4a2610',3);box(-176,-332,352,202,'#2f6b4c',3,'#1c4430',2.500);el(-90,-190,80,26,'rgba(255,255,255,.05)');box(-150,-124,120,9,'#c98a52',3,'#4a2610',2);box(-120,-129,22,6,'#ffffff',2);box(-90,-129,16,6,'#ffd24a',2);
 {const at=calm?1:unit((t-.1)/.6),room=(nameOf(S.lv)||'').replace('- ','');x.textAlign='center';x.fillStyle='#ffe27a';x.font='16px "Lilita One",Outfit,sans-serif';x.fillText(room,-98,-306);const F='"Lilita One",Outfit,sans-serif',W=[''];x.font='28px '+F;for(const q of L[0].split(' ')){const k=W[W.length-1]?W[W.length-1]+' '+q:q;if(x.measureText(k).width>152&&W[W.length-1])W.push(q);else W[W.length-1]=k}
  x.save();x.beginPath();x.rect(-176,-332,250*at,202);x.clip();x.fillStyle='#f7fff4';W.forEach((q,i)=>x.fillText(q,-98,-272+i*30));P(`M-156 ${-261+(W.length-1)*30}Q-98 ${-267+(W.length-1)*30} -42 ${-260+(W.length-1)*30}`,'','rgba(255,226,122,.9)',3.500);x.restore()}
 x.fillStyle='rgba(30,10,30,.25)';x.beginPath();x.ellipse(110,8,46,8,0,0,7);x.fill();x.translate(110,8-(pep&&!calm?Math.abs(Math.sin((t-J.at)*7))*7:0));x.scale(1.100,1.100);const u=calm||!J.line?1:unit((t-J.at)/.35);lisa(talk,calm?.3:.3+.5*Math.sin(u*3.142)+(pep?.3+.25*Math.sin(t*12):0),talking?Math.sin(t*6)*.02:0,!calm&&t%3.400>3.280);x.restore();
 // Carl listens, dances at the good part, then runs to class
 {const X=c-88*z-ease(unit(out/.55))*(w/2+60*z),Y=f+46*z,m=z*.78;x.fillStyle='rgba(30,10,30,.28)';x.beginPath();x.ellipse(X,Y,40*m,8*m,0,0,7);x.fill();x.save();x.translate(X,Y-(out?Math.abs(Math.sin(out*16))*9*z:0));x.scale(m,m);figure(x,pep&&!calm?griddy((t-J.at)/BEAT):sulk(t),Math.max(1,z*d*.85));x.restore()}
 x=was;if(J.go&&out>.6){dismiss();return}if(!J.still){J.still=calm;requestAnimationFrame(teach)}}
function dismiss(){les=null;leave();$('jim').classList.remove('school')}
$('jgo').addEventListener('click',e=>{if(!les||les.go)return;e.stopPropagation();if(calm){dismiss();return}les.go=performance.now();$('say').hidden=true;$('jgo').hidden=true});
$('jim').addEventListener('click',()=>{if(!les||les.go||!les.from)return;const t=calm?99:(performance.now()-les.from)/1000;if(les.line<4){if(!les.line&&t<.7)les.from-=(.7-t)*1000;else lecture(les.line+1,t)}});
