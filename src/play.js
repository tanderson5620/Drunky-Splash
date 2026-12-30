// A band of light that keeps sliding over a shining piece, made up on a tray of its own.
const tray=canvas(1,1),tg=tray.getContext('2d');
function gleam(name,X,Y,sx,sy,now,u){const p=pic[name],n=p.n;if(tray.width!==n)tray.width=tray.height=n;else tg.clearRect(0,0,n,n);const v=n*(-.35+1.7*(calm?.45:(now/1500+u)%1)),g=tg.createLinearGradient(v-n*.3,-n*.1,v+n*.1,n*.1);
 for(const[k,o]of[[.3,0],[.44,.42],[.5,.85],[.56,.42],[.7,0]])g.addColorStop(k,`rgba(255,255,255,${o})`);tg.drawImage(p.c,p.X,p.Y,n,n,0,0,n,n);tg.globalCompositeOperation='source-atop';tg.fillStyle=g;tg.fillRect(0,0,n,n);tg.globalCompositeOperation='source-over';x.drawImage(tray,X-p.r*sx,Y-p.r*sy,p.r*2*sx,p.r*2*sy)}
// A link with a shining piece in it lights the whole line that will go, along the floor under the pieces.
function aim(rays,now){for(const[p,w]of rays){const runs=[];for(const[c,r]of line(...p,w)){const v=w?c:r,l=runs[runs.length-1];if(l&&l[1]===v-1)l[1]=v;else runs.push([v,v])}
  for(const[m,n]of runs){const[a,b]=pos(w?m:p[0],w?p[1]:m),L=(n-m)*cw;for(const[z,f]of[[1.120,'rgba(222,255,120,.45)'],[1.020,'#efffb0'],[.9,'#2aa52a'],[.72,'#15901f']]){x.beginPath();x.roundRect(a-cw*z/2,b-cw*z/2,(w?L:0)+cw*z,(w?0:L)+cw*z,cw*.3*z);x.fillStyle=f;x.fill()}
   if(!calm){x.fillStyle=`rgba(190,255,150,${.2+.2*Math.sin(now/130)})`;x.beginPath();x.roundRect(a-cw*.45,b-cw*.45,(w?L:0)+cw*.9,(w?0:L)+cw*.9,cw*.27);x.fill()}}}}
// The link: a white bar from piece to piece with a lime glow round it.
function strand(now){const way=new Path2D;link.forEach((p,i)=>{const[a,b]=pos(...p);i?way.lineTo(a,b):way.moveTo(a,b)});if(link.length<2)return;x.lineCap=x.lineJoin='round';const t=calm?0:.03*Math.sin(now/110);
 for(const[z,f]of[[.46+t,'rgba(226,250,90,.5)'],[.33,'#d4f02c'],[.2,'#ffffff']]){x.lineWidth=cw*z;x.strokeStyle=f;x.stroke(way)}}
// Words float up over the board. Each is painted once, shrunk if it would not fit and kept clear of the edges, and a new one sends the last one off.
let floats=[];
function say(m,a,b,z=.95,t=1.3,sub=''){const d=cv.width/W,face=n=>`600 ${n}px Outfit,sans-serif`,g=canvas(1,1).getContext('2d'),wide=(v,n)=>{g.font=face(n);return g.measureText(v).width};let q=s*z;q*=Math.min(1,(W-6)/1.150/(Math.max(wide(m,q),wide(sub,q*.6))+q*.5));
 const w=Math.max(wide(m,q),wide(sub,q*.6))+q*.5,h=q*(sub?2.200:1.4),c=canvas(Math.ceil(w*d),Math.ceil(h*d)),y=c.getContext('2d');y.scale(d,d);y.textAlign='center';y.lineJoin='round';
 for(const[v,n,e]of[[m,q,q*1.02],[sub,q*.6,q*1.850]])if(v){y.font=face(n);y.lineWidth=q*(n<q?.2:.27);y.strokeStyle='#2f4d0b';y.strokeText(v,w/2,e);y.fillStyle=n<q?'#ffef9a':'#fff';y.fillText(v,w/2,e)}
 for(const o of floats)o.t=Math.min(o.t,.16);floats.push({c,w,h,x:Math.max(w*.58+3,Math.min(W-w*.58-3,a)),y:Math.max(h/2+oy-cw*.8,Math.min(H-h/2-3,b)),t,T:t})}
let beams=[],ghosts=[],sips=[],lvl=0,cup=[0,0],gulped=0;
// Drawing angles for a shining piece's line: column, row.
const TURN={0:0,3:Math.PI/2};
// Which picture a piece wears. Links that would knock a keg show its number as it will be.
const wears=o=>o.k===TOILET?17-o.hp:o.k===THORN?18+(o.u*3|0):o.k===BOX&&o.hp<2?12:cutwater(o.k)&&S.rita?'rita'+o.k:o.k===POOP&&hoops()?'ball':o.k===POOP&&depot()?garb():o.k,garb=()=>{const k='garb'+(place(S.lv)-1);if(!pic[k]&&pic[0]){const was=x;sheet([DRESSED[place(S.lv)-1]],false);x=was}return pic[k]?k:13};
let knocks=new Map(),marked=new Set(),linked=new Set();
// Every piece stands upright on the foot of its cell, all of them the same size. q: how far it is squashed (below 0: stretched).
function piece(o,c,r,now,touched){o.u??=Math.random();let[a,b]=pos(c,r);if(o.m>0){a+=o.mx*o.m*cw;b+=o.my*o.m*cw}const y=b+o.dy*cw;if(y<-cw||y>H+cw)return;
 const q=o.q||0,pop=o.pop||0,bud=o.nu>0?o.k===THORN?-o.nu*o.nu:.3*o.nu*o.nu:0,z=(1+.3*pop)*(1+bud)*(touched?1.04:1),sx=z*(1+.34*q),sy=z*(1-q),X=a+(o.k===KEG&&o.t<4&&!calm?s*.03*Math.sin(now/28):0),Y=y+cw*.42*(z-sy),name=wears(o),fade=1-pop*pop;
 // Flushed: round and round, and down the drain.
 if(o.k===POOP&&pop){const u=1-pop;x.save();x.beginPath();x.rect(a-cw,b-cw*2,cw*2,cw*2.560);x.clip();x.translate(a,b+cw*.62*pop*pop);x.rotate(pop*pop*9);stamp(name,0,0,.35+.65*u,.35+.65*u);x.restore();return}
 if(o.nu>0){x.globalAlpha=o.nu;stamp('flare',X,Y,1.500-.7*o.nu);x.globalAlpha=1}
 x.globalAlpha=fade;
 if(o.w!=null){const t=calm?.6:.5+.5*Math.sin(now/260+o.u*9);x.globalAlpha=fade*(.78+.22*t);stamp('halo',X,Y,1,1,calm?0:now/2400+o.u*6);x.globalAlpha=fade;for(const w of ways(o.w))stamp('ray',X,Y,1,.86+.2*t,TURN[w]);
  if(touched)stamp('a'+name,X,Y,sx,sy);else{const p=rims[name];if(p)put(p,X-p.r*sx,Y-p.r*sy,p.r*2*sx,p.r*2*sy);gleam(name,X,Y,sx,sy,now,o.u)}x.globalAlpha=1;return}
 if(touched){stamp('a'+name,X,Y,sx,sy);x.globalAlpha=1;return}
 if(marked.has(key([c,r]))&&!loose(o)){const p=rims[name];if(p)put(p,X-p.r*sx,Y-p.r*sy,p.r*2*sx,p.r*2*sy)}
 stamp(name,X,Y,sx,sy);if(o.web)stamp(WEB,a,b,1.04,1.04);
 const n=o.k===KEG?o.t-(knocks.get(key([c,r]))||0):o.k===COFFEE?o.t:null;if(n!=null&&!pop){const hot=o.k===COFFEE?o.t<3:n<o.t;x.font=`600 ${s*(o.k===COFFEE?.72:n>9?.76:.88)}px Outfit,sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=s*.2;x.strokeStyle=o.k===COFFEE&&hot?'#c40022':'#3d1804';x.strokeText(Math.max(0,n),X,Y+s*.46);x.fillStyle=hot&&o.k===KEG?'#ffe14a':'#fff';x.fillText(Math.max(0,n),X,Y+s*.46)}
 x.globalAlpha=1}
function draw(){if(!painted||!dressed())return;const now=performance.now(),k=cv.width/W,top=[],still=[];
 x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);if(shake>.3)x.translate(Math.sin(now/19)*shake*.3,Math.cos(now/27)*shake*.3);
 grime(Math.min(S.tile[0].length,Math.ceil(view+ROWS+(H-oy)/cw)));
 if(link.length&&!busy&&pl?.rays.length)aim(pl.rays,now);
 // New pieces come out from under the hedge.
 x.save();if(!S.top){x.beginPath();x.rect(0,oy-1,W,H);x.clip()}
 for(let r=S.top,end=Math.min(S.tile[0].length,Math.ceil(view+ROWS+(H-oy)/cw));r<end;r++)for(let c=0;c<N;c++){const o=S.g[c][r];if(!o||!tile(c,r))continue;if(linked.has(key([c,r]))||o.w!=null||o.nu>0)top.push([o,c,r]);else if(stuck(o))still.push([o,c,r]);else piece(o,c,r,now)}
 // Pieces fall behind whatever does not move.
 for(const m of still)piece(...m,now);x.restore();
 for(const{o,p,wait}of ghosts)piece(o,...p,now);
 if(link.length&&!busy)strand(now);
 for(const m of top)if(!linked.has(key([m[1],m[2]])))piece(...m,now);
 // The last piece of a long link already shows what it will turn into.
 if(link.length>4&&!busy){const p=link[link.length-1],[a,b]=pos(...p),t=calm?.7:.5+.5*Math.sin(now/90);x.globalAlpha=.8+.2*t;stamp('halo',a,b,1.05+.1*t,1.05+.1*t,calm?0:now/900);x.globalAlpha=1;for(const w of ways(link.length>6?6:lie(link[0],p)))stamp('ray',a,b,1.1,1+.16*t,TURN[w])}
 for(const m of top)if(linked.has(key([m[1],m[2]])))piece(...m,now,true);
 if(armed&&armed!=='round'){x.lineWidth=2.500;x.strokeStyle='rgba(255,255,255,.9)';x.beginPath();for(const[c,r]of cells(o=>true))if(fits([c,r])){const[a,b]=pos(c,r);x.roundRect(a-cw*.46,b-cw*.46,cw*.92,cw*.92,cw*.16)}x.stroke()}
 if(cur){const[a,b]=pos(...cur);x.beginPath();x.roundRect(a-cw*.5,b-cw*.5,cw,cw,cw*.18);x.strokeStyle='#fff';x.lineWidth=6;x.stroke();x.strokeStyle='#d1062a';x.lineWidth=3;x.stroke()}
 if(dusk){const shade=(r,R,o)=>{const y=oy+cw*(r-view),Y=Math.min(H,oy+cw*(R-view));if(y<Y&&o>0){x.save();x.beginPath();x.rect(0,y,W,Y-y);x.clip();x.globalAlpha=.5*o;x.drawImage(dusk,0,-view*cw,W,HH);x.restore()}};if(slide)shade(slide.from+ROWS,S.top+ROWS,1-slide.e);shade(S.top+ROWS,1e3,1)}
 for(const m of beams)if(pic.beam){// a shaft of light down the whole line, growing outwards, then narrowing away
  const g=1-m.t/.42,q=cw*1.500*(g<.3?1:1-.85*(g-.3)/.7),L=cw*9.500*Math.min(1,.12+g/.34);x.save();x.translate(m.x,m.y);x.rotate(TURN[m.w]);x.globalAlpha=g<.5?1:(1-g)/.5;x.drawImage(pic.beam.c,-q/2,-L,q,2*L);x.restore()}
 if(parts.length){// splashes first, then everything thrown, each stamped with one transform
  const m=x.getTransform(),toss=(c,X,Y,n,a,b,q,t)=>{const g=Math.cos(t)*q,l=Math.sin(t)*q;x.setTransform(m.a*g+m.c*l,m.b*g+m.d*l,m.c*g-m.a*l,m.d*g-m.b*l,m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f);x.drawImage(c,X,Y,n,n,-1,-1,2,2)};
  for(const p of parts)if(p.sp&&pic[p.sp]){const e=1-p.t/p.T,c=pic[p.sp],h=pic[p.hz],put2=(c,o,z)=>{if(o>.01){x.globalAlpha=o;toss(c.c,c.X,c.Y,c.n,p.x,p.y,c.r*p.z*z,p.a)}};if(!h){put2(c,Math.min(1,(1-e)*1.8),.5+.7*Math.min(1,e*2.5));continue}
   put2(h,Math.min(1,e/.3)*Math.min(1,(1-e)/.5),.75+.4*e);put2(c,Math.min(1,(.68-e)/.22),.7+.32*(1-(1-Math.min(1,e/.24))**3))}x.globalAlpha=1;
  for(const p of parts)if(!p.sp)toss(bitC,p.i%12*BIT,(p.i/12|0)*BIT,BIT,p.x,p.y,p.z*1.5,p.a);x.setTransform(m)}
 for(const o of floats){const g=o.T-o.t,q=calm?1:g<.14?.5+.65*g/.14:Math.max(1,1.150-(g-.14)*1.4),b=o.y-s*.8*(1-Math.exp(-2.4*g));x.globalAlpha=Math.min(1,o.t*6);x.drawImage(o.c,o.x-o.w/2*q,b-o.h/2*q,o.w*q,o.h*q)}x.globalAlpha=1;
 for(const o of sips)if(o.t>0){const e=o.t*o.t*(3-2*o.t),u=1-e,X=u*u*o.x+2*u*e*o.mx+e*e*cup[0],Y=u*u*o.y+2*u*e*o.my+e*e*cup[1],z=s*(.26-.1*e);x.drawImage(bitC,o.i%12*BIT,(o.i/12|0)*BIT,BIT,BIT,X-z*1.5,Y-z*1.5,z*3,z*3)}}
let armed=null,tease=null,teaseAt=0,idle=0;
const wake=()=>{idle=performance.now();if(tease){tease=null;dirty=true}};
let last=0,slide=null;
// The world moves with the board on the way down.
const glide=()=>{$('scene').style.transform=view?`translateY(${-view*cw}px)`:''};
// One spring for every wobble: quick to give, slow to settle, about four swings a second.
const SPRING=590,DRAG=8,nudge=(o,v)=>{if(o&&!calm)o.qv=(o.qv||0)+v};
function tick(t){const d=Math.min(.033,(t-last)/1000);last=t;if(jobs.length)jobs.shift()();if(!$('home').hidden){greet(t);requestAnimationFrame(tick);return}if(!$('race').hidden){speedway(d);requestAnimationFrame(tick);return}if(!$('map').hidden){roam(d,t);requestAnimationFrame(tick);return}
 if(!$('over').hidden)perform(t);
 if(!busy&&!drag&&!armed&&!cur&&$('over').hidden&&$('meet').hidden){if(!tease&&t-idle>7000){tease=hint();teaseAt=t;tease?.forEach((p,i)=>setTimeout(()=>{if(tease&&at(p)){nudge(at(p),4.2);dirty=true}},i*110))}else if(tease&&t-teaseAt>1500){tease=null;idle=t-4500}}else if(!tease)idle=t;
 if(slide){slide.t+=d;const u=unit(slide.t/slide.T),was=view;slide.e=u<.5?4*u*u*u:1-(2-2*u)**3/2;view=slide.from+(S.top-slide.from)*slide.e;const y=(view-was)*cw;for(const p of parts)p.y-=y;glide();dirty=true;if(u>=1){const f=slide.then;slide=null;f()}}
 let live=dirty||link.length>0||shake>.3||parts.length>0;
 for(let c=0;c<N;c++)for(let r=S.top;r<S.top+ROWS;r++){const o=S.g[c][r];if(!o)continue;if(o.w!=null&&!calm)live=true;if(o.nu>0){o.nu-=d/.4;live=true}if(o.m>0){o.m=Math.max(0,o.m-d/.3);live=true}
  if(calm){if(o.dy||o.v||o.q){o.dy=o.v=o.q=o.qv=0;live=true}continue}
  if(o.dy||o.v){live=true;if(o.wait>0){o.wait-=d;continue}o.v=Math.min(26,o.v+78*d);o.dy+=o.v*d;if(o.dy>=0){o.dy=0;o.qv=(o.qv||0)+Math.min(5.500,o.v*.42);o.v=0}}
  let q=o.q||0,y=o.qv||0;const to=o.dy?-Math.min(.12,o.v*.008):0;if(!q&&!y&&!to)continue;live=true;for(let n=Math.max(1,Math.ceil(d*240)),h=d/n;n--;){y+=((to-q)*SPRING-y*DRAG)*h;q+=y*h}
  if(!to&&Math.abs(q)<.004&&Math.abs(y)<.08)q=y=0;o.q=Math.max(-.3,Math.min(.42,q));o.qv=y}
 for(const o of floats){live=true;o.t-=d}floats=floats.filter(o=>o.t>0);for(const m of beams){live=true;m.t-=d}beams=beams.filter(m=>m.t>0);for(const g of ghosts){live=true;if(g.wait>0)g.wait-=d;else g.o.pop+=d/(g.o.k===POOP?.62:.15)}ghosts=ghosts.filter(g=>g.o.pop<1);
 for(const p of parts){const k=Math.exp(-6*d);p.u*=k;p.v*=k;if(p.g)p.v+=p.g*d;p.x+=p.u*d;if(p.w){p.a+=p.w*d;p.w*=k}p.y+=p.v*d;p.t-=d;if(!p.sp&&p.t<.15)p.z*=1-6*d}
 parts=parts.filter(p=>p.t>0);shake*=.88;
 // What he drinks shows on the bar when it reaches him.
 if(sips.length){live=true;for(const o of sips)o.t+=d/o.T;const in2=sips.filter(o=>o.t>=1);sips=sips.filter(o=>o.t<1);if(in2.length){for(const o of in2)lvl+=o.v;gulp();gauge()}}else if(lvl!==S.blood&&!busy){lvl=S.blood;gauge()}
 if(live){dirty=false;draw()}
 requestAnimationFrame(tick)}
let sizing=0;
// The first size counts at once. Later changes wait until they settle and nothing is moving, so the board never repaints in the middle of a burst. Turning the phone lets go of a swipe.
function fit(go){const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1,Math.sqrt(4.5e6/(b.width*b.height||1)));if(!b.width||!b.height||b.width===W&&b.height===H&&cv.width===Math.round(W*d)&&go!==1)return;
 if(W&&go!==true&&go!==1){if(drag&&W>H!==b.width>b.height){drag=false;loosen()}clearTimeout(sizing);sizing=setTimeout(()=>fit(busy||drag?0:1),160);return}
 W=b.width;H=b.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
 // square cells, as large as the width allows, with lawn above and below
 const over=$('moves').getBoundingClientRect().bottom,under=$('dock').firstElementChild.getBoundingClientRect().top-5,room=under-over;cw=Math.min(W/7.7,(room-22)/ROWS,80);s=cw/1.62;ox=(W-N*cw)/2+cw*.03;oy=over+(room-ROWS*cw)*.48+3;floats=[];
 const f=$('face').getBoundingClientRect();cup=[f.left+f.width*.33,f.top+f.height*.78];bakeAll();if($('map').hidden)ready();else later(ready)}
// All the board needs before it is shown.
function ready(){if(!W)return;must();HH=H+(S.tile[0].length-ROWS)*cw;scenery();dirty=true;draw()}
