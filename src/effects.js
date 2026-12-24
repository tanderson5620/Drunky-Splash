// A phone only lets sound start from a touch, so every touch makes sure it is running. Everything goes through one limiter, so a big burst never crackles.
let bus=null;const unlock=()=>{if(sound)try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch{}},noises={},out=()=>{if(!bus){bus=ac.createDynamicsCompressor();bus.connect(ac.destination)}return bus};
const noise=(len,fade)=>{const k=len+'/'+fade;if(noises[k])return noises[k];const b=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),a=b.getChannelData(0);for(let j=0;j<a.length;j++)a[j]=(Math.random()*2-1)*(1-j/a.length)**fade;return noises[k]=b};
function tone(type,f0,f1,at,len,vol){if(!sound||!ac)return;try{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,len*.25));g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out());o.start(t);o.stop(t+len+.02)}catch{}}
// Every piece that joins a link plays the next note of C major, and letting go plays them back down.
const pitch=i=>523.250*2**([0,2,4,5,7,9,11][i%7]/12+(i/7|0));
function blip(i,vol=.2){if(!sound||!ac)return;try{const t=ac.currentTime,f=pitch(Math.min(i,15));for(const[type,m,v]of[['triangle',1,1],['sine',2,.32]]){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f*m*.87,t);o.frequency.exponentialRampToValueAtTime(f*m,t+.012);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*v,t+.004);g.gain.setValueAtTime(vol*v,t+.045);g.gain.exponentialRampToValueAtTime(.0001,t+.150);o.connect(g).connect(out());o.start(t);o.stop(t+.160)}}catch{}}
const bell=(f,at,len=.7,vol=.09)=>{tone('sine',f,f,at,len,vol);tone('sine',f*2.010,f*2.010,at,len*.6,vol*.4);tone('sine',f*3.980,f*3.980,at,len*.3,vol*.16)};
// A chime once a link is long enough to leave something behind, a fuller one when it shines both ways.
const chime=big=>{const C=1046.5,E=1318.5,G=1568;for(const[f,at]of big?[[C,0],[E,.07],[G,.14],[C*2,.21],[E*2,.29]]:[[G/2,0],[C,.08],[E,.08],[G,.160]])bell(f,at,big?.9:.65)};
function plop(i){tone('sine',300+i*26,760+i*60,0,.075,.34);if(!sound||!ac)return;try{const c=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();c.buffer=noise(.05,3);f.type='lowpass';f.frequency.value=1500+i*120;g.gain.value=.36;c.connect(f).connect(g).connect(out());c.start()}catch{}}
function hiss(vol=.1){if(!sound||!ac)return;try{const c=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();c.buffer=noise(.3,2);f.type='highpass';f.frequency.value=3200;g.gain.value=vol;c.connect(f).connect(g).connect(out());c.start()}catch{}}
const knock=()=>{tone('square',170,60,0,.12,.14);tone('triangle',95,50,.03,.2,.3)};
// Two heartbeats after each of the last moves; a cheer from the whole bar when he has had enough.
const thump=()=>{for(const d of[.35,1])for(const[o,v]of[[0,.4],[.17,.26]])tone('triangle',92,48,d+o,.16,v)};
const chord=()=>{[392,523.25,659.25].forEach((f,i)=>{tone('square',f,f,i*.1,.13,.045);tone('triangle',f,f,i*.1,.2,.14)});for(const f of[523.25,659.25,784,1046.5]){tone('square',f,f*.999,.32,.6,.03);tone('triangle',f,f,.32,.9,.09)}};
// Water on its way down: a rush that sinks and a last few gulps from the pipe.
function flushed(){[300,250,210,170,140].forEach((f,i)=>tone('sine',f,f*.42,.34+i*.095,.09,.26));if(!sound||!ac)return;try{const t=ac.currentTime,c=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();c.buffer=noise(1,1);f.type='lowpass';f.frequency.setValueAtTime(3400,t);f.frequency.exponentialRampToValueAtTime(260,t+.85);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.3,t+.06);g.gain.exponentialRampToValueAtTime(.0001,t+.95);c.connect(f).connect(g).connect(out());c.start()}catch{}}

// Everything a burst throws is painted once, small, on one sheet and flung about as pictures.
const BIT=48,bitC=canvas(BIT*12,BIT*12),bitG=bitC.getContext('2d'),bitAt=new Map();
const poly=(V,f,l,w=2.500)=>{x.beginPath();for(const v of V)x.lineTo(...v);x.closePath();x.lineJoin='round';if(l){x.lineWidth=w;x.strokeStyle=l;x.stroke()}x.fillStyle=f;x.fill()};
const BITS={
dot(f,l){el(0,0,16,16,f);el(-5,-5,5,4,l)},
drop(f){const g=x.createRadialGradient(-4,-5,1,1,2,17);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(.72,'rgba(30,0,10,0)');g.addColorStop(1,'rgba(30,0,10,.45)');el(0,0,17,15.500,f);el(0,0,17,15.500,g);el(-6,-5,4.500,3,'rgba(255,255,255,.9)',-.5)},
foam(f,l){el(0,0,16,16,l);el(0,0,13.500,13.500,f);el(-5,-5,4,3.500,'#fff');el(5,6,2,2,'rgba(255,255,255,.7)')},
scrap(f,l,v){const V=[0,1,2,3,4,5,6].map(i=>{const m=.62+.5*hash(i*3+v*17);return[15*m*Math.cos(i*.8976)*1.250+4*Math.cos(i*1.795),15*m*Math.sin(i*.8976)*.8]}),n=V.length;x.beginPath();for(let i=0;i<=n;i++){const A=V[i%n],B=V[(i+1)%n],a=(A[0]+B[0])/2,b=(A[1]+B[1])/2;i?x.quadraticCurveTo(A[0],A[1],a,b):x.moveTo(a,b)}x.closePath();x.lineWidth=4;x.lineJoin='round';x.strokeStyle=l;x.stroke();x.fillStyle=f;x.fill();el(-5,-3,6,2,'rgba(255,255,255,.65)',-.35)},
chip(f,l,v){const V=[[[-17,4],[-6,-8],[16,-5],[15,3],[1,9]],[[-15,-5],[9,-9],[17,4],[-4,8]],[[-13,7],[-2,-10],[15,0],[6,9]]][v%3];poly(V,f,l,3);poly([V[1],V[2],[2,-1]],'rgba(255,255,255,.45)')},
mango(){const m='M-13 6C-19-5-9-17 5-14C17-12 21 1 14 10C8 18-8 18-13 6z';P('M4-13C6-21 13-23 19-20C17-14 11-11 4-13z','#1f8f3a','#0c4a22',2.500);P(m,'#ff6a22','#8a2c00',4);x.save();x.clip(new Path2D(m));glow(-6,6,15,'#ffd23aff');x.restore();el(-6,-3,4.500,3,'rgba(255,255,255,.75)',-.6)},
grape(){el(0,0,17,17,'#e3c8ff');el(0,0,14.500,14.500,'#4b1190');el(1.500,2.500,10.500,10.500,'#6a22bd');el(-5,-6,5,3.600,'#d9b5ff',-.6)},
lime(){el(0,0,17,17,'#5fa82c');el(0,0,14.500,14.500,'#f5ffd9');for(let i=0;i<7;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,12.500,i*.8976+.09,i*.8976+.8);x.closePath();x.fillStyle='#b4e052';x.fill()}el(-5,-6,3.500,2.500,'rgba(255,255,255,.7)',-.6)},
silk(f,l,v){for(const[w,c]of[[5,l],[2.600,f]]){x.beginPath();x.moveTo(-17,v*4-4);x.quadraticCurveTo(-5,-14+v*6,2,1);x.quadraticCurveTo(8,13-v*5,17,3-v*4);x.moveTo(2,1);x.lineTo(5+v*3,-13);x.lineWidth=w;x.lineCap='round';x.strokeStyle=c;x.stroke()}},
leaf(f,l){x.beginPath();x.moveTo(-17,0);x.quadraticCurveTo(-3,-14,17,0);x.quadraticCurveTo(-3,14,-17,0);x.closePath();x.lineWidth=3;x.lineJoin='round';x.strokeStyle=l;x.stroke();x.fillStyle=f;x.fill();x.beginPath();x.moveTo(-12,0);x.lineTo(12,0);x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.55)';x.stroke()},
hoop(){for(const[w,f]of[[8,'#26313b'],[4.500,'#a9bccd']]){x.beginPath();x.ellipse(0,0,17,9,0,0,7);x.lineWidth=w;x.strokeStyle=f;x.stroke()}},
crown(){P('M-15 11L-18-7L-9-1L-6-13L0-3L6-13L9-1L18-7L15 11Q0 15-15 11z','#ffc524','#8a5600',4);P('M-13 7Q0 10 13 7','','#fff1b0',2.500);el(0,3,2.600,2.600,'#fff7d6')},
iris(){el(0,0,17,17,'#0b3f86');el(0,0,14.500,14.500,'#38b4f5');el(0,0,7,7,'#0a0a1c');el(-5,-5,4,3.500,'#fff')}};
function bit(kind,f='',l='',v=0){const id=kind+f+l+v;let i=bitAt.get(id);if(i==null){i=bitAt.size;if(i>143)return 0;bitAt.set(id,i);const was=x;x=bitG;x.save();x.translate((i%12+.5)*BIT,((i/12|0)+.5)*BIT);x.clearRect(-BIT/2,-BIT/2,BIT,BIT);BITS[kind](f,l,v);x.restore();x=was}return i}
const three=(kind,fs,l)=>fs.map((f,i)=>bit(kind,f,l,i));
// What flies when a piece goes: its own goo as a ring of round drops (colours, shine), and one or two bits of the thing itself: pictures, how many, size, extra size at random, speed, life, pull of the ground, kick upwards.
const GOOS={0:'gore',1:'goo',[CAN]:'lime',[MANGO]:'mango',[GRAPE]:'grape',[CORONA]:'corona'};
const RING={0:[['#f5213c','#c40a26'],'#ffb0a6'],1:[['#ff7f98','#ff5f7c'],'#fff0f2'],[CAN]:[['#7fe01a','#b9f53a'],'#f8ffd0'],[MANGO]:[['#ffa011','#ffc83a'],'#fff3b8'],[GRAPE]:[['#9238ea','#b66bff'],'#f3e2ff'],[CORONA]:[['#ffd43a','#fff0a8'],'#ffffff']};
const SPILL={
0:()=>[[three('scrap',['#e0303f','#a80a1c','#ff8a7a'],'#6b0620'),2,.13,.08,9,.5,22,6]],
1:()=>[[[bit('iris')],1,.27,0,6,.65,24,8]],
[CAN]:()=>[[[bit('lime')],1,.3,0,7,.7,26,11],[three('foam',['#d6fb5a','#a9ea2c','#f7ffd0'],'#5f9a12'),2,.06,.06,6,.55,-6,5]],
[CORONA]:()=>[[[bit('crown')],1,.27,0,7,.7,26,11],[three('foam',['#fffdf0','#ffe89a','#ffd43a'],'#b98412'),2,.08,.07,6,.6,-6,5]],
[GRAPE]:()=>[[[bit('grape')],2,.17,.08,8,.7,26,11],[three('foam',['#e3c8ff','#c48bff','#ffffff'],'#6420ab'),1,.06,.06,6,.55,-6,5]],
[MANGO]:()=>[[[bit('mango')],1,.3,0,7,.7,26,11],[three('foam',['#ffd45c','#ffb01f','#fff3c4'],'#b65c00'),2,.06,.06,6,.55,-6,5]]};
const wreck=(cols,l,n=9)=>[[three('chip',cols,l),n,.13,.15,14,.65,14]];
function spray(p,list,much=1){if(calm)return;const[a,b]=pos(...p);for(const[is,n,z,dz,v,t,g=0,up=0]of list)for(let i=Math.round(n*much);i--&&parts.length<260;){const q=Math.random()*6.283,w=v*s*(.4+.9*Math.random());parts.push({i:is[i%is.length],x:a+Math.cos(q)*s*.3,y:b+Math.sin(q)*s*.3,u:Math.cos(q)*w,v:Math.sin(q)*w-up*s,z:s*(z+Math.random()*dz),t:t*(.75+.5*Math.random()),g:g*s,a:q,w:(Math.random()-.5)*(v<12?8:18)})}}
const SILK=()=>[[three('silk',['#ffffff','#e6eaff'],'#6a5b9c'),8,.16,.12,10,.75,7,3]],WATER=()=>[three('foam',['#4ec8ff','#a8e6ff','#ffffff'],'#0b5f9a'),6,.07,.08,9,.65,24,9],CHINA=()=>[[three('chip',['#ffffff','#dbe8f4','#a9c0d8'],'#3d5670'),8,.11,.14,12,.65,26,7],WATER()],DRAIN=()=>[WATER(),[three('dot',['#4ec8ff','#a8e6ff'],'#ffffff'),8,.05,.05,8,.5,18,10]],LEAF=()=>[[three('leaf',['#22994f','#5fd487','#86306a'],'#0b2f1a'),7,.13,.1,11,.8,12,5],[three('dot',['#ff9cc6','#ffd0e4'],'#ffffff'),4,.08,.05,9,.7,10,5]],
 BEER=()=>[[three('chip',['#c0701f','#8a4a16','#ffcf8c'],'#4d2206'),10,.17,.16,19,.9,26,11],[three('foam',['#fff8dc','#ffe08a','#ffc21f'],'#c98a1a'),20,.08,.12,17,.85,12,6],[[bit('hoop')],2,.38,.04,11,1,30,14]];
const CHIPS=[[['#cfd6de','#7b8491','#ff8a1c'],'#1a1e25'],[['#e6f7fd','#8a4a1c','#ffffff'],'#3a1a08'],[['#ffffff','#c6f53a','#10b83f'],'#08561f'],[['#ffffff','#e6eef7','#ffffff'],'#8fa7c0']],[STEEL,GLASS,TIN,PAPER]=CHIPS.map(c=>()=>wreck(...c));
// A keg going up: one great splash of beer, staves and hoops flying.
function boom(p){tone('sine',165,34,0,.55,.5);tone('triangle',88,30,.02,.6,.4);tone('square',70,32,0,.3,.12);hiss(.16);const[a,b]=pos(...p);if(calm)return;shake=14;for(const[z,t]of[[3.300,.7],[2.300,.52]])parts.push({sp:'beer'+(Math.random()*3|0),hz:'beerz',x:a,y:b,u:0,v:0,z,t,T:t,a:Math.random()*6.283});spray(p,BEER())}
// One hit on an obstacle that takes several, or a web that tears.
function strike(p,i=0){const o=at(p),at2=i*.035;if(!o)return;if(o.web){spray(p,SILK());if(!calm)ghosts.push({p,o:{k:WEB,pop:0,dy:0,u:.5}});tone('sawtooth',900+i*60,2600,at2,.09,.05);tone('triangle',1250+i*90,1900,at2+.03,.12,.1)}
 // The last hit on a toilet lets out what sat in it, with a squeak.
 else if(o.k===TOILET){const last=o.hp<2;spray(p,CHINA(),last?1.500:.8);nudge(o,3);tone('triangle',1900,820,at2,.09,.2);tone('square',300,90,at2,.09,.1);tone('triangle',150,60,at2,.17,.3);
  if(last){tone('square',620,1500,.12,.07,.09);tone('square',1500,900,.2,.09,.08);if(!calm){const[a,b]=pos(...p);shake=Math.max(shake,5);parts.push({sp:'duck',x:a,y:b-s*.2,u:0,v:-s*10,z:1.150,t:1.500,T:1.500,a:0})}}}
 else{spray(p,STEEL());nudge(o,3);knock()}
 crack(p)}
// A piece goes: its goo bursts open where it was, drops fly out in a ring and a bit of it hops up and falls.
function smash(p,o,n){if(!o||calm)return;const k=o.k,L=SPILL[k];if(!L)return;const[a,b]=pos(...p),sp=GOOS[k],[cols,hi]=RING[k],turn=Math.random()*6.283,m=8;
 parts.push({sp:sp+(Math.random()*3|0),hz:sp+'z',x:a,y:b,u:0,v:0,z:n>4?1.120:1,t:.36,T:.36,a:turn});
 if(parts.length<200)for(let i=0;i<m;i++){const q=turn+(i+.5*Math.random())/m*6.2832,w=s*(4.8+3.4*(i%2)+Math.random());parts.push({i:bit('dot',cols[i%2],hi),x:a+Math.cos(q)*s*.5,y:b+Math.sin(q)*s*.5,u:Math.cos(q)*w,v:Math.sin(q)*w,z:s*(.06+.05*Math.random()),t:.32+.12*Math.random(),a:0})}
 spray(p,L())}
// Whatever bursts into goo is simply gone. The rest swells and fades.
const vanish=(p,o)=>{if(o&&!calm&&!GOOS[o.k]){o.pop=0;ghosts.push({o,p})}};
// A drop on its way up to him, and how much blood alcohol it brings.
function sip(p,k,v){const[a,b]=pos(...p),[cols,hi]=RING[k]||RING[0];sips.push({x:a,y:b,mx:(a+cup[0])/2+(a<cup[0]+W*.3?1:-.3)*W*.22*(.5+Math.random()),my:Math.min(b,H*.45)-cw*(1+Math.random()),t:-.06,T:.44+.1*Math.random()+.12*(b/H),i:bit('dot',cols[0],hi),v})}
let gulpAt=0;
function gulp(){const f=$('face'),now=performance.now();if(now-gulpAt<95)return;gulpAt=now;f.classList.remove('gulp');void f.getBoundingClientRect();f.classList.add('gulp');tone('sine',150,260,0,.06,.15);tone('sine',250,130,.05,.07,.12)}
function primeBits(){for(const k in RING)for(const c of RING[k][0])bit('dot',c,RING[k][1]);for(const k in SPILL)SPILL[k]();for(const c of CHIPS)three('chip',...c);for(const f of[SILK,CHINA,LEAF,BEER,DRAIN])f()}
