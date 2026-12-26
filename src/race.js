// The race: one for every map. Carl's van seen from behind on a winding road, three other plumbers to beat, and whatever that map leaves lying about to steer round.
// The road is a row of short pieces, each with a bend and a height. x runs from -1 to 1 across it, z along it.
const SEG=200,FAR=150,NEAR=1800,WIDE=1000,LANES=[-.62,0,.62],RIVALS=[["BOB'S",'#2f7fe0','#fff'],["RAY'S",'#f2a51c','#3a2206'],["DEB'S",'#7a3fc4','#fff']];
// hit: stands in the way. move: crosses the road. side: along it. end: at the finish. sky: top and bottom.
const COURSE=[
{hit:['cone','cone','chalk'],move:'bus',side:['tree','tree','bench','rack'],end:'school',sky:['#4fc3f7','#e6fbff'],far:['#9fdc8a','#7cc75f']},
{hit:['pipe','blocks','shroom'],move:'shroom',side:['tree','hill','pipe','shroom'],end:'castle',sky:['#5aa9ff','#dff1ff'],far:['#93e08a','#5cc85a']},
{hit:['bin','hydrant','fence'],move:'bin',side:['house','tree','house','hydrant'],end:'flood',sky:['#59cfd6','#f4ffef'],far:['#a5e3c6','#6fcba0']},
{hit:['barrel','picket','table'],move:'rat',side:['tree','tree','privy','picket'],end:'hall',sky:['#7f9fe0','#ffe3b0'],far:['#e8b46a','#d08c3c']},
{hit:['barrier','stack','barrel'],move:'stack',side:['tower','lamp','tower','tank','crane'],end:'rise',sky:['#2b2766','#e58a7c'],far:['#6a68a0','#4a4a7c']}];
Object.assign(PROPS,{
bin(){dim(5,3,18,6);box(-11,-27,22,28,across(-11,11,'#7fc98a','#3f9a55','#23683a'),3,'#143d22',2);for(const a of[-5,0,5])P(`M${a}-22V-4`,'','rgba(10,50,24,.5)',1.800);box(-14,-33,28,7,'#4fae66',3,'#143d22',2);box(-4,-37,8,4,'#4fae66',2,'#143d22',1.600)},
boost(){glow(0,-24,26,'#fff3a0ff');x.save();x.translate(0,-24);x.rotate(.7);box(-3.500,-4,7,24,'#ff5a3c',3,'#5c1208',2);P('M-3.500-3L-10-8Q-12-16-6-20L-5-12L0-10L5-12L6-20Q12-16 10-8L3.500-3z','#eef4f9','#334a5c',2.400);x.restore()}});
// A van from behind, 92 wide and 108 tall, standing on 0. Only ours has him in it, with the plunger out of the window.
function vanBack(name,paint,ink){const ours=!name;for(const a of[-33,33])box(a-9,-15,18,17,'#17181d',4);
 if(ours){P('M-50-70L-62-92','','#17181d',9);P('M-50-70L-62-92','','#d79a55',5);P('M-74-92Q-73-106-62-106T-50-92z','#e3202a',INK,3.500);el(-52,-68,7,6,'#f0b48c')}
 const body='M-42-12V-88Q-42-104-28-104H28Q42-104 42-88V-12z';P(body,paint,INK,5.600);x.save();x.clip(new Path2D(body));const g=x.createLinearGradient(-42,0,42,0);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(30,50,80,.24)');x.fillStyle=g;x.fillRect(-44,-106,88,100);x.fillStyle='#3d434d';x.fillRect(-44,-27,88,16);x.restore();
 for(const a of[-35,4]){box(a,-91,31,27,'#20303d',4,INK,1.600);x.save();x.beginPath();x.roundRect(a,-91,31,27,4);x.clip();P(`M${a}-91H${a+31}V-86L${a}-68z`,'rgba(130,205,240,.55)');if(ours&&a<0){el(-19,-68,11,12,'#5a3418');P('M-31-72Q-30-88-19-88T-7-72z','#d8161c',INK,1.600)}x.restore()}
 P('M0-98V-29','',ours?'rgba(92,110,130,.7)':'rgba(0,0,0,.3)',2);P('M-5-50V-42M5-50V-42','',INK,2.600);
 if(ours){x.save();x.translate(0,-39);x.scale(.53,.66);P(NAME,PAINT);x.restore()}else{x.font='18px "Lilita One",Outfit,sans-serif';x.textAlign='center';x.fillStyle=ink;x.fillText(name,0,-36)}
 for(const a of[-41,34])box(a,-60,7,22,'#e3202a',2,INK,1.400);box(-44,-14,88,7,'#262b33',3);box(-13,-25,26,10,'#fff6c8',2,INK,1.200)}
let R=null,cups=recall('splash-race')||{},hum=null;const rk=$('track');
// Everything on the road is painted once, big enough for close by, and shrunk from there.
function decal(k,v){const id=k+v;if(R.pics[id])return R.pics[id];const m=STUFF.flat().find(m=>m[0]===k),[w,h]=m?[m[3],m[4]]:({bin:[16,40],boost:[28,54],bus:[52,46],rat:[42,92],crane:[56,134]})[k]||[96,150],q=w>90?3:4.500,W0=2*w+24,H0=h+34,c=canvas(W0*q,H0*q),was=x;x=c.getContext('2d');x.scale(q,q);x.translate(W0/2,H0-16);PROPS[k]({k,g:R.g,v:v/3+.12,n:R.g*TEN+5,i:v*5+2});x=was;return R.pics[id]={c,w:W0,h:H0,low:16,half:w}}
const vanPic=(...a)=>{const c=canvas(150*4,130*4),was=x;x=c.getContext('2d');x.scale(4,4);x.translate(80,122);vanBack(...a);x=was;return{c,w:150,h:130,low:8,off:-5}};
// Bends, hills and what stands where. The same road every time, so that it can be learned.
function course(g){const T=[],put=[],C=COURSE[g],len=1330+g*70;let n=0,seed=g*977+3;const rnd=()=>hash(++seed);let y=0;
 const add=(c,y1)=>{T.push({c,y0:y,y1,set:[]});y=y1},stretch=(a,b,c,bend,rise)=>{const y0=y,L=a+b+c;for(let i=0;i<L;i++){const e=i<a?i/a:i<a+b?1:1-(i-a-b)/c,s=e*e*(3-2*e),t=(i+1)/L;add(bend*s,y0+rise*(.5-.5*Math.cos(t*Math.PI)))}};
 stretch(20,60,20,0,0);while(T.length<len-90){const bend=(rnd()<.5?-1:1)*(1.200+rnd()*(2+g*.35)),rise=(rnd()-.5)*2600;stretch(24,20+rnd()*46|0,24,rnd()<.2?0:bend,Math.max(-2600-y,Math.min(2600-y,rise)))}stretch(20,len+260-T.length-40,20,0,-y);
 // along the road
 for(let i=6;i<T.length;i+=4){const d=i>>2&1?1:-1,k=C.side[rnd()*C.side.length|0];T[i].set.push({k,v:rnd()*3|0,x:d*(1.550+rnd()*1.500+(k==='crane'||k==='tank'?1.600:0)),z:22})}
 T[len+14].set.push({k:C.end,v:0,x:-2.500,z:17},{k:C.side[0],v:1,x:2,z:24});
 // in the way: never all three lanes at once
 const rows=[],gap=34-g*1.500;let free=1,b=0;for(n=130;n<len-40;n+=gap+rnd()*10|0){b++;if(b%4===0){T[n].set.push({k:'boost',v:0,x:LANES[free=rnd()*3|0],z:13,gift:1});continue}
  if(b%7===0){T[n].set.push({k:C.move,v:1,x:0,z:g===0?11:g===3?10:15,move:rnd()*6,wide:g===0?.62:.7,crane:g===4});rows.push({n,shut:[1]});continue}
  const next=Math.max(0,Math.min(2,free+(rnd()*3|0)-1)),shut=[0,1,2].filter(l=>l!==next&&(rnd()<.55+g*.05||l===free));if(!shut.length)shut.push((next+1)%3);free=next;for(const l of shut)T[n].set.push({k:C.hit[rnd()*C.hit.length|0],v:rnd()*3|0,x:LANES[l]+(rnd()-.5)*.08,z:14});rows.push({n,shut})}
 return{T,len,rows}}
const clock=t=>`${t/60|0}:${(t%60).toFixed(1).padStart(4,'0')}`,rank=n=>n+['st','nd','rd','th'][n-1];
function grid(g){R?.pics&&free(...Object.values(R.pics).map(p=>p.c));const top=8000+g*350;R={g,...course(g),top,pics:{},z:30*SEG,x:0,to:0,v:0,t:0,wait:3.600,said:4,spin:0,safe:0,fast:0,hold:null,bits:[],bump:0,done:0,place:4,lean:0,glide:0,spot:[0,0],w:innerWidth,h:innerHeight,
 foes:RIVALS.map((r,i)=>({r,x:LANES[[0,2,1][i]],to:LANES[[0,2,1][i]],z:(33+i*3)*SEG,v:0,p:.892+i*.032+g*.002+(g===2?.02:0),pic:null}))};
 R.me=R.pics.me=vanPic('','#fff');R.foes.forEach((f,i)=>f.pic=R.pics['f'+i]=vanPic(...f.r));R.end=R.len*SEG;const C=COURSE[g];for(const k of new Set([...C.hit,...C.side,C.move,C.end,'boost']))for(let v=0;v<3;v++)if(R.T.some(s=>s.set.some(o=>o.k===k&&o.v===v)))jobs.push(()=>R?.g===g&&decal(k,v))}
const segAt=z=>R.T[Math.max(0,Math.min(R.T.length-1,z/SEG|0))],high=z=>{const s=segAt(z),u=z/SEG%1;return s.y0+(s.y1-s.y0)*u},wander=o=>o.move===undefined?o.x:Math.sin(o.move+R.t*1.150)*o.wide;
function engine(on){if(!on||!sound||!ac){if(hum){try{hum.g.gain.setTargetAtTime(0,ac.currentTime,.05);hum.o.stop(ac.currentTime+.3)}catch{}hum=null}return}
 if(!hum)try{const o=ac.createOscillator(),f=ac.createBiquadFilter(),q=ac.createGain();o.type='sawtooth';f.type='lowpass';f.frequency.value=420;q.gain.value=0;o.connect(f).connect(q).connect(out());o.start();hum={o,g:q}}catch{return}
 hum.o.frequency.setTargetAtTime(46+R.v/R.top*62+(R.fast>0?30:0),ac.currentTime,.06);hum.g.gain.setTargetAtTime(.045,ac.currentTime,.1)}
function burst2(a,f,n,z=1){if(calm)return;for(let i=0;i<n&&R.bits.length<120;i++){const q=Math.random()*6.283,v=(60+Math.random()*200)*z;R.bits.push({x:a[0],y:a[1],u:Math.cos(q)*v,v:Math.sin(q)*v-120*z,t:.5+Math.random()*.4,f:f[i%f.length],s:2+Math.random()*4})}}
function drive2(d){
 if(R.wait>0){R.wait-=d;const n=Math.ceil(R.wait-.6);if(n<R.said&&n>=0){R.said=n;if(n)tone('square',392,392,0,.14,.07);else{tone('square',784,784,0,.4,.08);hiss(.08)}}if(R.wait>.6){engine(true);return}}
 const over=R.done>0;R.t+=over?0:d;if(!over)for(const[k,m]of[['ArrowLeft',-1],['ArrowRight',1]])if(keysDown.has(k))R.to+=m*d*2.300;
 const s=segAt(R.z),off=Math.abs(R.x)>1.080,want=R.top*(over?.5:off?.5:R.fast>0?1.340:1);R.v+=(want-R.v)*(1-Math.exp(-(want<R.v?off?3.500:1.600:R.fast>0?4:1.500)*d));R.fast-=d;R.safe-=d;R.spin=Math.max(0,R.spin-d*1.700);R.bump=Math.max(0,R.bump-d*3);
 // a bend carries the van outwards a little
 const push=s.c*(R.v/R.top)**2*d*.075;R.to-=push;if(R.hold)R.hold.at-=push;if(over)R.to*=1-d*2;R.to=Math.max(-1.500,Math.min(1.500,R.to));
 const step=(R.to-R.x)*(1-Math.exp(-11*d)),most=3.400*d,mv=Math.max(-most,Math.min(most,step));R.x+=mv;R.lean+=(mv/d*.055-R.lean)*(1-Math.exp(-10*d));R.glide+=s.c*R.v*d;
 const was=R.z;R.z+=R.v*d;
 for(let i=was/SEG|0;i<=(R.z/SEG|0);i++)for(const o of R.T[i]?.set||[]){const z=(i+.5)*SEG;if(o.gone||Math.abs(o.x)>1.300||was>z||R.z<z)continue;const p=decal(o.k,o.v),dx=Math.abs(wander(o)-R.x);
  if(o.gift){if(dx<.48){o.gone=1;o.taken=1;R.fast=1.500;blip(7);tone('sawtooth',160,620,0,.5,.06);burst2(R.spot,['#ffe27a','#fff','#ffb020'],22)}}
  else if(!over&&R.safe<=0&&dx<.18+p.half*o.z/WIDE*.62){o.gone=R.t+.001;o.dir=wander(o)<R.x?-1:1;R.v*=.3;R.fast=0;R.spin=1;R.safe=1.100;R.bump=1;knock();tone('sawtooth',220,60,.02,.35,.08);burst2(R.spot,['#fff','#ffd23f','#ff7a2a'],26,1.200)}}
 for(const f of R.foes){const row=R.rows.find(r=>r.n*SEG>f.z&&r.n*SEG<f.z+5200),lane=LANES.indexOf(f.to);if(row&&row.shut.includes(lane)){f.to=LANES[[0,1,2].filter(l=>!row.shut.includes(l)).sort((a,b)=>Math.abs(a-lane)-Math.abs(b-lane))[0]]}
  const tie=over?0:Math.max(-.045,Math.min(.045,(R.z-f.z)/90000));f.v+=(R.top*(f.p+tie)-f.v)*(1-Math.exp(-1.700*d));const z0=f.z;f.z+=f.v*d;f.x+=Math.max(-1.500*d,Math.min(1.500*d,f.to-f.x));if(z0<R.end&&f.z>=R.end&&!over)R.home=(R.home||0)+1;
  // nudging another van from behind costs a little speed and no more
  const gap=f.z-R.z;if(!over&&gap>-250&&gap<420&&Math.abs(f.x-R.x)<.44){if(was<z0-200&&R.v>f.v){R.v=f.v*.93;if(R.bump<=0){R.bump=.7;knock()}}const m=f.x<R.x?1:-1;R.x+=m*d*.9;R.to+=m*d*.9}}
 R.place=over?R.place:1+R.foes.filter(f=>f.z>R.z).length;
 if(!over&&R.z>=R.end){R.done=.001;R.place=1+(R.home||0);R.hold=null;chord();if(R.place<2)for(let i=0;i<3;i++)burst2([R.w*(.25+.25*i),R.h*.3],['#ffe27a','#ff5a7a','#7fdcff','#fff'],34,1.500)}
 if(over){R.done+=d;if(R.done>1.900&&!R.shown)finish()}engine(!R.shown)}
function paintRace(d){const q=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,g=rk.getContext('2d'),T0=THEME[R.g],C=COURSE[R.g];if(rk.width!==Math.round(w*q)||rk.height!==Math.round(h*q)){rk.width=Math.round(w*q);rk.height=Math.round(h*q)}
 R.w=w;R.h=h;const jolt=calm?0:R.bump*R.bump*7;g.setTransform(q,0,0,q,(Math.random()-.5)*jolt*q,(Math.random()-.5)*jolt*q);
 const u=Math.min(w*.4,h*.34)/WIDE,sky=h*.36,foot=h*(h>w?.8:.86),K=u*NEAR,camZ=R.z-NEAR,ground=high(R.z),H1=(foot-sky)/u,camX=R.x*WIDE*.72;R.u=u;
 const l=g.createLinearGradient(0,0,0,sky+30);l.addColorStop(0,C.sky[0]);l.addColorStop(1,C.sky[1]);g.fillStyle=l;g.fillRect(-9,-9,w+18,h+18);spotAt(g,w*.78,sky*.42,sky*.13,sky*.13,'rgba(255,250,214,.85)');
 for(let i=0;i<5;i++){const X=((i*w*.37-R.glide*.0006*(1+i%2)+hash(i)*90)%(w+220)+w+220)%(w+220)-110,Y=sky*(.24+.42*hash(i+9)),z=18+16*hash(i+4);for(const[a,b,c]of[[-1,.2,.8],[0,0,1.100],[1.100,.25,.75]])spotAt(g,X+a*z,Y+b*z,z*c,z*c*.62,R.g===4?'rgba(255,205,190,.35)':'rgba(255,255,255,.75)')}
 for(let j=0;j<2;j++){g.fillStyle=C.far[j];g.beginPath();g.moveTo(-9,h);for(let X=-9;X<=w+18;X+=9){const a=X*(.011+.006*j)+R.glide*(.000012+.00001*j)+j*4;g.lineTo(X,sky+6-(R.g===4?(20-j*8)+hash(Math.floor(a*3)+j*50)*(44-j*20):(26-j*13)*(1+Math.sin(a)*.6+Math.sin(a*2.300)*.35)))}g.lineTo(w+18,h);g.fill()}
 g.fillStyle=T0.land[1];g.fillRect(-9,sky+4,w+18,h);
 // the road, from here to the horizon; what a hill hides is left out
 const b0=Math.max(0,camZ/SEG|0),pct=camZ/SEG-b0,seen2=[];let X=0,D=-R.T[b0].c*pct,low=h+20;const poly=(f,a,b,c,e,Y1,Y2,m=0)=>{g.fillStyle=f;g.beginPath();g.moveTo(a,Y1+m);g.lineTo(b,Y1+m);g.lineTo(c,Y2);g.lineTo(e,Y2);g.fill()};
 for(let n=0;n<FAR&&b0+n<R.T.length-1;n++){const s=R.T[b0+n],z1=(b0+n)*SEG-camZ,z2=z1+SEG,x1=X;X+=D;D+=s.c;if(z1<500)continue;const k1=K/z1,k2=K/z2,Y1=sky+(H1+ground-s.y0)*k1,Y2=sky+(H1+ground-s.y1)*k2,X1=w/2+(x1-camX)*k1,X2=w/2+(X-camX)*k2;s.see={X:X1,Y:Y1,k:k1,X2,Y2,k2,clip:low,n};seen2.push(b0+n);if(Y2>=low)continue;
  const odd=(b0+n)/4&1,A=WIDE*k1,B=WIDE*k2,y1=Math.min(low,Y1)+.7;g.fillStyle=odd?T0.land[1]:T0.land[0];g.fillRect(-9,Y2,w+18,y1-Y2);poly(odd?'#fff':'#e8483c',X1-A*1.120,X1+A*1.120,X2+B*1.120,X2-B*1.120,Y1,Y2,1);poly(T0.road[1],X1-A,X1+A,X2+B,X2-B,Y1,Y2,3);
  if(!odd){poly('rgba(60,40,20,.05)',X1-A,X1+A,X2+B,X2-B,Y1,Y2);for(const m of[-.31,.31])poly(R.g===4?'#ffd648':T0.road[0],X1+A*(m-.014),X1+A*(m+.014),X2+B*(m+.014),X2+B*(m-.014),Y1,Y2)}low=Math.min(low,Y2)}
 // what stands on it, the far things first
 const cars=[...R.foes.map(f=>({z:f.z,x:f.x,p:f.pic,lean:(f.to-f.x)*.1})),{z:R.z,x:R.x,me:1}],show=(p,X,Y,k,z,clip,a=1,tilt=0,fx=1)=>{const m=k*z,W1=p.w*m,H2=p.h*m,left=X-W1/2+(p.off||0)*m,topY=Y-(p.h-p.low)*m;if(topY>=clip||left>w+40||left+W1<-40)return;g.globalAlpha=a;const cut=clip<Y;if(cut){g.save();g.beginPath();g.rect(-20,-20,w+40,clip+20);g.clip()}if(tilt||fx!==1){g.save();g.translate(X,Y);g.rotate(tilt);g.scale(fx,1);g.drawImage(p.c,left-X,topY-Y,W1,H2);g.restore()}else g.drawImage(p.c,left,topY,W1,H2);if(cut)g.restore();g.globalAlpha=1};
 for(const i of seen2.reverse()){const s=R.T[i],{X,Y,k,X2,Y2,k2,clip,n}=s.see,a=Math.min(1,(FAR-n)/22);
  if(i===R.len||i===34)gate(g,X,Y,k,clip,i===R.len?'FINISH':'START');
  for(const o of s.set){if(o.taken)continue;const m=(k+k2)/2,near2=unit((K/m-800)/700),Xm=(X+X2)/2+wander(o)*WIDE*m,Ym=(Y+Y2)/2;if(o.gone){const f=R.t+(R.done||0)-o.gone;if(f>.9)continue;show(decal(o.k,o.v),Xm+o.dir*f*420,Ym-520*f+640*f*f,m,o.z,h,(1-f)*near2,o.dir*f*9);continue}
   if(o.crane){g.strokeStyle='#20242e';g.lineWidth=Math.max(1,m*14);g.beginPath();g.moveTo(Xm,-10);g.lineTo(Xm,Ym-30*m*o.z);g.stroke()}
   show(decal(o.k,o.v),Xm,Ym-(o.gift&&!calm?(1+Math.sin(R.t*5))*30*m:0),m,o.z,clip,a*near2)}
  for(const c of cars)if((c.z/SEG|0)===i){const f=c.z/SEG%1,m=k+(k2-k)*f,Xm=X+(X2-X)*f+c.x*WIDE*m,Ym=Y+(Y2-Y)*f;spotAt(g,Xm,Math.min(Ym,clip),300*m,46*m,'rgba(20,20,30,.28)');if(!c.me){show(c.p,Xm,Ym,m,6.200,clip,a,c.lean);continue}
   const hop=calm?0:Math.abs(Math.sin(R.z*.012))*R.v/R.top*1.600;R.spot=[Xm,Ym-50*m*6];if(R.fast>0&&!calm)for(const e of[-26,26]){const L=(30+Math.random()*26)*m*6;g.fillStyle='#ffb020';g.beginPath();g.moveTo(Xm+(e-9)*m*6,Ym-12*m*6);g.lineTo(Xm+(e+9)*m*6,Ym-12*m*6);g.lineTo(Xm+e*m*6,Ym+L*.8);g.fill();spotAt(g,Xm+e*m*6,Ym-8*m*6,6*m*6,9*m*6,'#fff6b0')}
   if(Math.abs(R.x)>1.080&&R.v>1500&&!calm&&Math.random()<.5)R.bits.push({x:Xm+(Math.random()-.5)*90,y:Ym,u:(Math.random()-.5)*90,v:-50-60*Math.random(),t:.4,f:T0.land[2],s:5});if(!(R.safe>0&&!calm&&R.safe*12&1&&R.spin<=0))show(R.me,Xm,Ym-hop,m,6.200,h+99,1,R.lean+(calm?0:Math.sin(R.spin*12.57)*.2*R.spin),1)}}
 if(R.fast>0&&!calm){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.500;g.beginPath();for(let i=0;i<16;i++){const a=Math.random()*6.283,r=Math.max(w,h)*(.42+.1*Math.random()),L=60+70*Math.random();g.moveTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r);g.lineTo(w/2+Math.cos(a)*(r+L),h/2+Math.sin(a)*(r+L))}g.stroke()}
 for(const p of R.bits){p.x+=p.u*d;p.y+=p.v*d;p.v+=520*d;p.t-=d;g.globalAlpha=Math.min(1,Math.max(0,p.t*3));spotAt(g,p.x,p.y,p.s,p.s,p.f)}g.globalAlpha=1;R.bits=R.bits.filter(p=>p.t>0);g.setTransform(q,0,0,q,0,0);if(!R.shown)dash(g,w)}
function gate(g,X,Y,k,clip,text){const A=WIDE*1.220*k,H2=1150*k,b=230*k;if(Y-H2-b>clip)return;g.save();g.beginPath();g.rect(-20,-20,R.w+40,clip+20);g.clip();for(const e of[-1,1]){g.fillStyle='#4a2408';g.fillRect(X+e*A-34*k,Y-H2,68*k,H2);g.fillStyle='#ffd23f';g.fillRect(X+e*A-22*k,Y-H2,44*k,H2)}
 g.fillStyle='#fff';g.fillRect(X-A,Y-H2-b,2*A,b);g.fillStyle='#1c1c24';const c=b/2,N1=Math.ceil(2*A/c);for(let i=0;i<N1;i++){const L=Math.min(c,2*A-i*c);g.fillRect(X-A+i*c,Y-H2-b+(i&1)*c,L,c)}const W1=b*(text.length>5?3.400:2.900);g.fillStyle='#d8161c';g.fillRect(X-W1/2,Y-H2-b*1.080,W1,b*1.160);g.fillStyle='#fff';g.font=`${b*.86}px "Lilita One",Outfit,sans-serif`;g.textAlign='center';g.fillText(text,X,Y-H2-b*.2);g.restore()}
// Place, time and how far along everybody is; the countdown in the middle.
function dash(g,w){const css=getComputedStyle($('race')),y=(parseFloat(css.paddingTop)||0)+14,say=(t,X,Y,z,f='#fff',al='left',e=z*.2)=>{g.font=`${z}px "Lilita One",Outfit,sans-serif`;g.textAlign=al;g.lineJoin='round';g.lineWidth=e;g.strokeStyle='#3a1f0a';g.strokeText(t,X,Y);g.fillStyle=f;g.fillText(t,X,Y)};
 say(rank(R.place),16,y+34,42,R.place<2?'#ffd83a':'#fff');say('of 4',R.place>3||R.place<2?84:92,y+34,18);say(clock(R.t),w-66,y+28,25,'#fff','right');
 const a=22,b=w-22,Y=y+62,at=z=>a+(b-a)*unit((z-30*SEG)/(R.end-30*SEG));g.lineCap='round';for(const[m,f]of[[12,'#3a1f0a'],[7,'#fff1cf']]){g.lineWidth=m;g.strokeStyle=f;g.beginPath();g.moveTo(a,Y);g.lineTo(b,Y);g.stroke()}for(const f of R.foes){spotAt(g,at(f.z),Y,8,8,'#3a1f0a');spotAt(g,at(f.z),Y,5.500,5.500,f.r[1])}spotAt(g,at(R.z),Y,11,11,'#3a1f0a');spotAt(g,at(R.z),Y,8.500,8.500,'#fff');spotAt(g,at(R.z),Y,5.500,5.500,'#e3202a');
 if(R.wait>0){const n=Math.ceil(R.wait-.6),f=(R.wait-.6)%1,z=n>0?92+(calm?0:44*f):100;say(n>0?Math.min(3,n):'GO!',w/2,R.h*.4,z,n>0?'#fff':'#ffd83a','center')}else if(R.fast>1)say('Turbo wrench!',w/2,R.h*.3,34,'#ffd83a','center')}
function speedway(d){if(!R)return;if(R.on)drive2(d);paintRace(d)}
// The card before and after.
function board2(title,text,go){$('rt').textContent=title;$('rp').textContent=text;$('rgo').textContent=go;$('card').hidden=false;$('quit').hidden=true;$('rgo').focus({preventScroll:true});
 const c=$('rv'),g=c.getContext('2d'),was=x,cup=R.shown&&R.place<2;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);x=g;g.translate(cup?172:240,212);g.scale(cup?1.500:1.720,cup?1.500:1.720);el(4,0,104,8,'rgba(60,30,10,.2)');vanBody(1);for(const a of[-60,62]){g.save();g.translate(a,-17.500);wheel();g.restore()}if(cup){g.translate(152,-6);trophy()}x=was}
function trophy(){P('M-22-78Q-44-78-40-56Q-36-40-16-40M22-78Q44-78 40-56Q36-40 16-40','','#8a5200',11);P('M-22-78Q-44-78-40-56Q-36-40-16-40M22-78Q44-78 40-56Q36-40 16-40','','#ffc93c',6);P('M-26-88H26Q26-34 5-28V-14H20V0H-20V-14H-5V-28Q-26-34-26-88z','#ffc93c','#8a5200',5);P('M-15-80Q-15-52-7-42','','#fff3b8',5)}
function enter(g){grid(g);$('race').hidden=false;$('map').hidden=true;keysDown.clear();held=null;$('rshare').hidden=$('rl').hidden=true;const b=cups[g];board2(`${THEME[g].name} race`,`Slide your thumb left and right to steer. Grab wrenches for speed and dodge the rest. Come first to win a superpower. He's stone cold sober: the drinks come after work.${b?` Your best: ${clock(b.t)}.`:''}`,'Start')}
function finish(){R.shown=1;R.on=false;engine(false);const g=R.g,old=cups[g],best2=!old||R.t<old.t,first=R.place<2&&!old?.p;cups[g]={t:best2?R.t:old.t,p:old?.p||(R.place<2?1:0)};store('splash-race',cups);flagged();
 // first place is worth a superpower: the one he has least of
 const k=scarce(),prize=R.place<2&&pow[k]<MOST;if(prize){pow[k]++;keepPow();tools()}$('rl').hidden=!prize;if(prize)$('rl').innerHTML=`<i data-p="${k}">${art(k)}</i><span>${POW[k].name} earned</span>`;
 board2(R.place<2?'You won!':rank(R.place)+' place',`${clock(R.t)}. ${best2&&old?'That is your fastest yet.':old?`Your best is ${clock(old.t)}.`:''} ${first?`The ${THEME[g].name} trophy is yours.`:R.place<2?prize?'':'Your superpowers are full, so spend some.':'Come first to win a superpower.'}`.replace(/ +/g,' ').trim(),'Race again');$('rshare').hidden=!SHARE;$('rshare').textContent='Share my time'}
function leave(){engine(false);if(R)free(...Object.values(R.pics).map(p=>p.c));R=null;free(rk);keysDown.clear();$('race').hidden=true;$('map').hidden=false;flagged();$('flag').focus({preventScroll:true})}
const flagged=()=>{const won=cups[Math.max(0,side)]?.p;$('flag').classList.toggle('won',!!won);$('flag').setAttribute('aria-label',`Race on this map${won?', trophy won':''}`)};
$('flag').addEventListener('click',()=>{if(flip)return;unlock();enter(Math.max(0,side))});
$('rgo').addEventListener('click',()=>{unlock();if(R.shown){grid(R.g)}$('card').hidden=true;$('quit').hidden=false;R.on=true;rk.focus({preventScroll:true})});
$('rback').addEventListener('click',leave);$('quit').addEventListener('click',leave);
$('rshare').addEventListener('click',()=>{const g=R.g;pass(`I came ${rank(R.place)} in the ${THEME[g].name} race in Drunky Splash: ${clock(R.t)}. Beat that.`,$('rshare'))});
rk.addEventListener('pointerdown',e=>{if(!R?.on||R.done)return;e.preventDefault();unlock();try{rk.setPointerCapture(e.pointerId)}catch{}R.hold={id:e.pointerId,x:e.clientX,at:R.to}});
rk.addEventListener('pointermove',e=>{const o=R?.hold;if(o&&o.id===e.pointerId)R.to=Math.max(-1.500,Math.min(1.500,o.at+(e.clientX-o.x)/(R.u*WIDE*.72)))});
for(const k of['pointerup','pointercancel'])rk.addEventListener(k,e=>{if(R?.hold?.id===e.pointerId)R.hold=null});
$('race').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();keysDown.add(e.key)}else if(e.key==='Escape')leave()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)engine(false)});
