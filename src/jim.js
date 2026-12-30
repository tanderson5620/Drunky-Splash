// The last level of all begins in the corridor: Jim's door flies open and he wants a word. A tap anywhere moves him on, the button goes in.
const LINES=[['Carl!',1.1],['You got a minute? Come see me in my office.',2.7],['We need to talk about the break room.',2.5],['Close the door behind you. And bring the plunger.',1e9]];
let jim=null;
// Jim, his feet at 0,0. talk opens his mouth, curl bends the finger that calls you over, lean tips him out of the doorway.
function jimbo(talk,curl,lean,blink){const O='#2b1a14',skin='#f2b88c',dark='#c98058';
 for(const d of[-1,1]){P(`M${d*4}-92L${d*30}-92L${d*26}-8H${d*7}z`,'#8a7450',O,3);P(`M${d*6}-9H${d*25}Q${d*36}-7 ${d*36} 0H${d*6}z`,'#2e2320',O,3)}
 x.save();x.translate(0,-92);x.rotate(lean);x.translate(0,92);
 // the arm with the mug
 P('M-34-160Q-56-140-50-116','',O,25);P('M-34-160Q-56-140-50-116','',skin,19);P('M-32-166L-60-148L-46-128L-26-142z','#ffffff',O,3);P('M-50-116L-30-104','',O,23);P('M-50-116L-30-104','',skin,17);
 // shirt, belt, tie
 solid('M-36-172Q0-186 36-172Q48-130 40-88H-40Q-48-130-36-172z','#ffffff','#eef2f6','#aebccb',-14,-150,80);P('M-36-172Q0-186 36-172Q48-130 40-88H-40Q-48-130-36-172z','',O,3);box(-40,-96,80,10,'#3a2618',2,O,1.500);box(-8,-97,16,12,'#ffd257',2,O,1.500);
 P('M-7-176H7L4-166L12-118L0-104L-12-118L-4-166z','#d8161c',O,2.500);P('M-9-126L8-142M-7-112L10-130','','#ffffff',3);P('M-16-182L0-170L-9-160zM16-182L0-170L9-160z','#ffffff',O,2.500);
 box(15,-152,22,12,'#ffffff',2,'#8c0c12',1.500);x.font='700 9px Outfit,sans-serif';x.textAlign='center';x.fillStyle='#8c0c12';x.fillText('JIM',26,-143);
 // the mug
 P('M-20-112Q-8-112-10-102T-22-96','',O,6);P('M-20-112Q-8-112-10-102T-22-96','','#ffffff',3);box(-42,-120,22,26,'#ffffff',3,O,1.700);P('M-38-104Q-31-111-24-105','','#d8161c',3.500);el(-34,-103,8,6,skin);
 // the head
 for(const d of[-1,1]){el(d*31,-212,8,10,O);el(d*31,-212,5.500,7.500,skin)}
 const face='M-30-226C-31-250-16-260 0-260S31-250 30-226L31-206C31-184 18-174 0-174S-31-184-31-206z';solid(face,'#ffd5b0',skin,dark,-10,-232,58);P(face,'',O,3);
 for(const d of[-1,1])P(`M${d*30}-222Q${d*36}-238 ${d*26}-246Q${d*24}-232 ${d*30}-222z`,'#7a7a84',O,2);P('M-27-246Q-6-268 27-247Q8-255-2-252T-27-246z','#8c8c96',O,2.200);shine(8,-250,8,3,.2,.6);
 for(const d of[-1,1]){el(d*12.500,-219,9.500,blink?1.500:9,'#ffffff');if(!blink)el(d*12.500-1,-217,3.800,4.400,'#2b1a14');x.beginPath();x.roundRect(d*12.500-11.500,-230,23,21,6);x.lineWidth=3;x.strokeStyle='#1c1c24';x.stroke();P(`M${d*4}-${236-talk*2}L${d*22}-${240+talk*3}`,'','#6a6a74',5.500)}P('M-2-221H2','','#1c1c24',3);
 el(0,-206,7,6,dark);el(-1,-207.500,6,5,'#ffc49a');
 el(0,-187,9+talk*2,2+talk*7,'#4a1010');if(talk>.35)el(0,-184+talk*2,5.500,talk*3.200,'#ff7a7a');P('M0-201Q-20-203-22-190Q-10-193 0-195Q10-193 22-190Q20-203 0-201z','#7a7a84',O,2.200);
 // the arm that calls you over
 P('M36-160Q62-142 60-124','',O,25);P('M36-160Q62-142 60-124','',skin,19);P('M32-168L62-150L50-128L28-140z','#ffffff',O,3);
 x.save();x.translate(60,-122);x.rotate(-.16+curl*.13);P('M0 0L4-34','',O,22);P('M0 0L4-34','',skin,16);el(4,-44,14,14,O);el(4,-44,11.500,11.500,skin);
 const a=curl*2.100,X=-3+Math.sin(-a)*13,Y=-55-Math.cos(a)*13,X2=X+Math.sin(-a*1.500)*11,Y2=Y-Math.cos(a*1.500)*11;for(const[w,f]of[[11,O],[7,skin]])P(`M-3-52L${X} ${Y}L${X2} ${Y2}`,'',f,w);for(const i of[0,1,2])P(`M${3+i*4.500}-52L${2+i*4.500}-43`,'',dark,2);P('M-8-40L2-36','',dark,4);x.restore();
 x.restore()}
// The corridor and what can be seen through the door. open runs from 0, shut, to 1.
function corridor(w,h,z,open){const c=w/2,f=h*.8,D=188*z,T=350*z,l=c-D/2,t=f-T;
 x.fillStyle='#f3dfc0';x.fillRect(0,0,w,f);x.fillStyle='#d8161c';x.fillRect(0,f-112*z,w,112*z);x.fillStyle='#ffffff';x.fillRect(0,f-120*z,w,10*z);x.fillStyle='rgba(80,0,6,.2)';for(let a=c%(46*z);a<w;a+=46*z)x.fillRect(a,f-110*z,3*z,110*z);
 {const g=x.createLinearGradient(0,f,0,h);g.addColorStop(0,'#aeb7c0');g.addColorStop(1,'#7d8792');x.fillStyle=g;x.fillRect(0,f,w,h-f)}x.fillStyle='#4a0408';x.fillRect(0,f-3*z,w,6*z);
 x.save();x.translate(l,t);x.scale(z,z);box(-12,-12,212,362,'#6a3f22',4,'#2b1408',3);
 // his office
 x.save();x.beginPath();x.rect(0,0,188,350);x.clip();{const g=x.createRadialGradient(94,90,10,94,150,230);g.addColorStop(0,'#fff1b8');g.addColorStop(1,'#d9944a');x.fillStyle=g;x.fillRect(0,0,188,350)}x.fillStyle='#8a5a34';x.fillRect(0,292,188,58);
 box(16,44,62,58,'#a8dcf4',2,'#5a3412',2.500);for(let i=0;i<7;i++)P(`M17 ${50+i*8}H77`,'','#ffffff',3.500);
 box(116,52,54,40,'#fffdf5',2,'#5a3412',2.500);x.save();x.translate(143,73);x.scale(.26,.26);ART[13]();x.restore();
 box(104,232,100,66,'#7a4a28',2,'#2b1408',2.500);box(98,224,110,11,'#a8693c',2,'#2b1408',2.500);x.save();x.translate(162,202);x.scale(.4,.4);ART[13]();GARB[9]();x.restore();x.restore();
 x.restore();return{c,f,l,t,D,T}}
function door(q,z,open){const e=ease(unit(open)),k=1-.86*e;x.save();x.translate(q.l,q.t);x.scale(z,z);x.transform(k,-.09*e,0,1,0,0);
 box(0,0,188,350,across(0,188,'#a8693c','#c4824e','#94592e'),3,'#2b1408',3);for(const b of[196])box(24,b,140,130,'rgba(70,30,8,.18)',4,'#6a3a1a',2);
 box(24,28,140,146,'#e4f2f4',4,'#4a2610',4);P('M36 150L92 40M62 160L134 40','','rgba(255,255,255,.75)',9);x.textAlign='center';x.fillStyle='#2b1408';x.font='36px "Lilita One",Outfit,sans-serif';x.fillText('JIM\u2019S',94,96);x.font='24px "Lilita One",Outfit,sans-serif';x.fillText('OFFICE',94,126);
 el(170,196,8,8,'#4a2610');el(170,195,6,6,'#ffd257');x.restore()}
function visit(){const o=$('jim');o.hidden=false;o.classList.remove('off','dark');o.setAttribute('aria-label','Jim wants to see you');$('jgo').textContent='Go in';crew=null;jim={from:0,line:-1,at:0,go:0,blab:0};$('say').hidden=true;$('jgo').hidden=false;setTimeout(()=>{if(jim)$('jgo').focus({preventScroll:true})},30);requestAnimationFrame(scene)}
const OPEN=.95,HELLO=1.550;
function utter(i,t){jim.line=i;jim.at=t;const s=$('say');s.hidden=true;void s.offsetWidth;s.textContent=LINES[i][0];s.hidden=false}
function scene(now){const J=jim;if(!J)return;J.from||=now;const v=$('corridor'),w=v.clientWidth,h=v.clientHeight,d=Math.min(2,devicePixelRatio||1);if(v.width!==Math.round(w*d)||v.height!==Math.round(h*d)){v.width=Math.round(w*d);v.height=Math.round(h*d)}
 const t=calm?99:(now-J.from)/1000,z=Math.min(w/390,h/610),was=x;x=v.getContext('2d');
 // what is said, and the noise he makes saying it
 if(!J.go){if(t>=HELLO&&(J.line<0||t-J.at>LINES[J.line][1]&&J.line<LINES.length-1))utter(calm?1:J.line+1,t)}
 const long=J.line<0?0:LINES[J.line][0].length*.052,talking=!calm&&!J.go&&J.line>=0&&t-J.at<long,talk=talking?.5+.5*Math.sin(t*21):calm?.4:0;
 if(talking&&t>J.blab){J.blab=t+.13+Math.random()*.05;const f=118+Math.random()*50;tone('sawtooth',f,f*.82,0,.09,.05);tone('triangle',f*2,f*1.700,0,.08,.07)}
 if(!calm){if(!J.rap&&t>.35){J.rap=1;for(const i of[0,1,2])tone('sine',150,80,i*.14,.07,.25)}if(!J.bang&&t>OPEN){J.bang=1;tone('sine',120,38,.09,.3,.5);tone('square',90,40,.09,.12,.1);hiss(.12)}}
 const out=J.go?(now-J.go)/1000:0,open=calm?1:J.go&&out>.62?1-unit((out-.62)/.22):unit((t-OPEN)/.16)*(1+.05*Math.exp(-7*Math.max(0,t-OPEN-.16))*Math.sin((t-OPEN)*32)),jolt=calm?0:5*Math.exp(-9*Math.max(0,t-OPEN-.1))*(t>OPEN+.1?1:0);
 if(J.go&&out>.84&&!J.shut){J.shut=1;tone('sine',130,42,0,.24,.45);hiss(.08)}
 x.setTransform(d,0,0,d,0,0);x.translate(Math.sin(t*70)*jolt,Math.cos(t*57)*jolt*.6);
 const rattle=t>.35&&t<.8?Math.sin(t*90)*1.500:0,q=corridor(w,h,z,open);
 // Jim comes to the door, and steps back in to let you through
 const inn=calm?1:ease(unit((t-OPEN-.18)/.38)),back=unit(out/.35);x.save();x.beginPath();x.rect(q.l-(back||inn<1?0:70*z),q.t-(20*z),q.D+(back||inn<1?0:110*z),q.T+40*z);x.clip();x.translate(q.c+(1-inn)*170*z+back*150*z,q.f+3*z-Math.abs(Math.sin(inn*9.420))*6*z*(inn<1?1:0));x.scale(z*1.150,z*1.150);
 jimbo(talk,J.line>0&&!calm?.5-.5*Math.cos(Math.max(0,t-J.at)*7.500):0,.05*inn+(talking?Math.sin(t*9)*.012:0),!calm&&t%3.100>2.980);x.restore();
 x.save();x.translate(rattle*z,0);const carlIn=J.go?ease(unit(out/.6)):0;const man=()=>{const hop=calm||t<OPEN?0:Math.max(0,Math.sin(unit((t-OPEN)/.42)*Math.PI))*26*z,big=z*(1.050-.12*carlIn),X=q.c-124*z+carlIn*136*z;x.fillStyle='rgba(20,10,10,.28)';x.beginPath();x.ellipse(X,q.f+(1-carlIn)*46*z,40*z,7*z,0,0,7);x.fill();x.save();x.translate(X,q.f+(1-carlIn)*46*z-hop-Math.abs(Math.sin(out*15))*7*z*(J.go&&carlIn<1?1:0));x.scale(big,big);figure(x,sulk(t),Math.max(1,z*d*1.100));x.restore()};
 if(!J.go){door(q,z,open);man()}else if(open<1){man();x.save();door(q,z,open);x.restore()}else{door(q,z,open);man()}x.restore();
 x=was;if(J.go&&(out>1.150||calm)){leave();return}if(!calm||!J.still){J.still=calm;requestAnimationFrame(scene)}}
function leave(){jim=null;crew=null;$('jim').hidden=true;free($('corridor'));wake();dirty=true;yell()}
{const enter=()=>{if(!jim||jim.go)return;if(calm){leave();return}jim.go=performance.now();$('say').hidden=true;$('jgo').hidden=true;$('jim').classList.add('off')};
$('jgo').addEventListener('click',e=>{e.stopPropagation();enter()});
$('jim').addEventListener('click',()=>{if(!jim||jim.go||calm||!jim.from)return;const t=(performance.now()-jim.from)/1000;if(t<HELLO)jim.from-=(HELLO-t)*1000;else if(jim.line<LINES.length-1)utter(jim.line+1,t)})}
