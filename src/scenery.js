// Everything lit is painted once per screen size, then stamped each frame.
const SZ=.875/62,HALF=62;
let pic={},rims={},bakes=0,sized=0;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},free=(...a)=>{for(const c of a)if(c)c.width=c.height=0};
// Shapes are painted on plain canvases, which is several times faster for fine detail, then handed over to ones the screen can stamp from quickly.
const plain=(w,h)=>{const c=canvas(w,h);c.getContext('2d',{willReadFrequently:true});return c},swift=c=>{const o=canvas(c.width,c.height);o.getContext('2d').drawImage(c,0,0);free(c);return o};
const put=(p,a,b,w,h)=>x.drawImage(p.c,p.X,p.Y,p.n,p.n,a,b,w,h),stamp=(name,a,b,q=1,qy=q,turn=0)=>{const p=pic[name];if(!p)return;if(turn){x.save();x.translate(a,b);x.rotate(turn);put(p,-p.r*q,-p.r*qy,p.r*2*q,p.r*2*qy);x.restore();return}put(p,a-p.r*q,b-p.r*qy,p.r*2*q,p.r*2*qy)};
// Painting that can wait runs one piece per frame, so it never holds up the game.
let jobs=[];const later=f=>jobs.push(f),rough=LEVELS.map(L=>/[wskt]/.test(L.m.join(''))),dressed=()=>!!pic[0]&&(!rough[S.lv-1]||!!pic[WEB]),must=()=>{while(!dressed()&&jobs.length)jobs.shift()()};
// A burst is one flat, bright shape in the colour of the piece: a star of goo opens, thins to a mist and is gone.
const GOO={gore:['#f5213c','#ff8a7a'],goo:['#ff7f98','#ffe0e6'],lime:['#7fe01a','#eaff8a'],corona:['#ffd43a','#fffdf0'],mango:['#ffa011','#ffe48a'],grape:['#9238ea','#e0baff'],beer:['#ffc21f','#fff8d8']};
function star(v,f,hi){const R=n=>{const q=Math.sin((v+1)*57.3+n*41.7)*43758.5;return q-Math.floor(q)},n=10+v;x.lineCap='round';el(0,0,30,30,f);
 for(let i=0;i<n;i++){const t=(i+.45*(R(i)-.5))/n*6.2832,L=36+10*R(i+20),w=10+4*R(i+40);x.beginPath();x.moveTo(0,0);x.lineTo(L*Math.cos(t),L*Math.sin(t));x.lineWidth=w;x.strokeStyle=f;x.stroke();el(L*Math.cos(t),L*Math.sin(t),w*.78,w*.78,f)}
 glow(-3,-4,26,hi+'d0');shine(-11,-14,9,4,-.6,.95);shine(12,-6,3,2,.4,.7)}
function haze(f){const g=x.createRadialGradient(0,0,4,0,0,54);g.addColorStop(0,f+'c8');g.addColorStop(.6,f+'78');g.addColorStop(1,f+'00');x.fillStyle=g;x.fillRect(-60,-60,120,120);for(let i=0;i<20;i++){const q=i*2.400,r=9+42*Math.sqrt(i*7%20/20),z=1.800+2.800*(i*3%7/7);el(r*Math.cos(q),r*Math.sin(q),z,z,f)}}
// Pictures of one size share a sheet. files them under their names.
const grid2=(list,n)=>{const cols=Math.ceil(Math.sqrt(list.length));return{w:cols*n,h:Math.ceil(list.length/cols)*n,each:f=>list.forEach((m,i)=>f(m,i%cols*n,(i/cols|0)*n))}};
function flat(half,u,list){const n=Math.ceil(half*2*u*cv.width/W),k=n/2/half,{w,h,each}=grid2(list,n),a=plain(w,h),was=x;x=a.getContext('2d');each(([,paint],X,Y)=>{x.save();x.translate(X,Y);x.scale(k,k);x.translate(half,half);paint();x.restore()});x=was;const o=swift(a);each(([name],X,Y)=>pic[name]={c:o,X,Y,n,r:half*u})}
// The pieces. lit: false lies on the floor, with a soft shadow under it; true is one that is being touched, lighter, with a white edge and a glow.
function sheet(list,lit){const half=lit?72:HALF,u=s*SZ,n=Math.ceil(half*2*u*cv.width/W),k=n/2/half,{w,h,each}=grid2(list,n),a=plain(w,h),b=plain(w,h),g=a.getContext('2d'),y=b.getContext('2d'),was=x;
 x=g;each(([,paint],X,Y)=>{g.save();g.beginPath();g.rect(X,Y,n,n);g.clip();g.translate(X,Y);g.scale(k,k);g.translate(half,half);paint();g.restore()});x=was;
 if(!lit){// light falls from the upper left: the far edge darkens a little
  y.fillStyle='#2a0f0a';y.fillRect(0,0,w,h);y.globalCompositeOperation='destination-out';for(let i=1;i<6;i++){y.globalAlpha=1/(6-i);y.drawImage(a,-i*.010*n,-i*.010*n)}y.globalAlpha=1;
  g.globalCompositeOperation='source-atop';g.globalAlpha=.2;g.drawImage(b,0,0);g.globalAlpha=1;
  // the white edge an obstacle gets while a link is about to hit it
  y.globalCompositeOperation='source-over';y.clearRect(0,0,w,h);for(let i=0;i<16;i++)y.drawImage(a,Math.cos(i*.3927)*n*.026,Math.sin(i*.3927)*n*.026);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,w,h);const r=swift(b);each(([name],X,Y)=>rims[name]={c:r,X,Y,n,r:half*u});
  const f=plain(w,h),z=f.getContext('2d');z.shadowColor='rgba(74,34,8,.62)';z.shadowBlur=n*.035;z.shadowOffsetX=w*2+n*.022;z.shadowOffsetY=n*.034;z.drawImage(a,-w*2,0);g.globalCompositeOperation='destination-over';g.drawImage(f,0,0);free(f)}
 else{y.drawImage(a,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.drawImage(b,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,0,w,h);y.clearRect(0,0,w,h);
  for(let i=0;i<16;i++)y.drawImage(a,Math.cos(i*.3927)*n*.026,Math.sin(i*.3927)*n*.026);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,w,h);
  const f=plain(w,h),z=f.getContext('2d');z.shadowColor='rgba(250,255,190,.95)';z.shadowBlur=n*.05;z.shadowOffsetX=w*2;z.drawImage(b,-w*2,0);z.shadowColor='transparent';z.shadowBlur=z.shadowOffsetX=0;z.drawImage(b,0,0);g.globalCompositeOperation='destination-over';g.drawImage(f,0,0);free(f)}
 if(b.width)free(b);const o=swift(a);each(([name],X,Y)=>pic[name]={c:o,X,Y,n,r:half*u})}
const dab=(name,q,paint)=>{const n=Math.ceil(q*2*s*cv.width/W),c=canvas(n,n),was=x;x=c.getContext('2d');x.scale(n/2/q,n/2/q);x.translate(q,q);paint();x=was;pic[name]={c,X:0,Y:0,n,r:q*s}},round=(q,...f)=>{const g=x.createRadialGradient(0,0,0,0,0,q);f.forEach(v=>g.addColorStop(...v));x.fillStyle=g;x.fillRect(-q,-q,2*q,2*q)};
// The first job paints all the board needs. Splashes and the rest follow.
function bakeAll(){const gen=++bakes,job=f=>later(()=>{if(gen===bakes)f()});
 if(sized&&Math.abs(s/sized-1)<.02&&pic[0])return;pic={};rims={};sized=s;const cans=[CAN,MANGO,GRAPE];
 job(()=>{const b=canvas(64,512),v=b.getContext('2d');for(const[a,c,f]of[[64,0,[[0,'rgba(230,255,170,0)'],[.2,'rgba(236,255,190,.45)'],[.36,'#fff'],[.64,'#fff'],[.8,'rgba(236,255,190,.45)'],[1,'rgba(230,255,170,0)']]],[0,512,[[0,'rgba(0,0,0,0)'],[.16,'#000'],[.84,'#000'],[1,'rgba(0,0,0,0)']]]]){const g=v.createLinearGradient(0,0,a,c);f.forEach(u=>g.addColorStop(...u));v.fillStyle=g;v.fillRect(0,0,64,512);v.globalCompositeOperation='destination-in'}pic.beam={c:b,r:0};
  dab('flare',1.6,()=>round(1.6,[0,'#ffffff'],[.3,'rgba(255,255,255,.85)'],[.6,'rgba(255,255,225,.3)'],[1,'rgba(255,255,225,0)']));
  dab('halo',1.15,()=>{round(1.1,[0,'rgba(255,255,255,.95)'],[.5,'rgba(255,255,255,.7)'],[.78,'rgba(236,255,170,.45)'],[1,'rgba(236,255,170,0)']);for(let i=0;i<14;i++){x.rotate(Math.PI/7);const L=i%2?1.1:.95;x.beginPath();x.moveTo(-.035,.5);x.lineTo(0,L);x.lineTo(.035,.5);x.fillStyle='rgba(255,255,255,.65)';x.fill()}});
  // two points of light along the line a shining piece will clear
  dab('ray',1.55,()=>{for(const[g,f]of[[.2,'rgba(120,255,120,.16)'],[.15,'rgba(120,255,120,.24)'],[.1,'rgba(140,255,135,.4)'],[.05,'rgba(190,255,180,.75)'],[0,'#fff']]){const L=1.34+g,B=.33+g;x.beginPath();for(const d of[1,-1]){x[d>0?'moveTo':'lineTo'](-B*d,-.24*d);x.quadraticCurveTo(-B*.38*d,-(.24+L*.42)*d,0,-L*d);x.quadraticCurveTo(B*.38*d,-(.24+L*.42)*d,B*d,-.24*d)}x.closePath();x.fillStyle=f;x.fill()}});
  sheet([...[0,1,2,3,4,5].map(k=>[k,()=>ART[k](0)]),...cans.map(k=>['rita'+k,()=>ART[k](0,1)]),...[8,10,11,12,13,'ball'].map(k=>[k,ART[k]])],false);
  sheet([...[0,1,2,3,4,5].map(k=>['a'+k,()=>ART[k](1)]),...cans.map(k=>['arita'+k,()=>ART[k](1,1)])],true);dirty=true});
 job(()=>{sheet(Object.entries(WILD),false);flat(60,s*SZ,GAUZE);dirty=true});
 job(()=>flat(60,s*1.16/62,Object.entries(GOO).flatMap(([k,[f,hi]])=>[...[0,1,2].map(v=>[k+v,()=>star(v,f,hi)]),[k+'z',()=>haze(f)]])));later(primeBits)}

// The world is one lawn seen from above; the board is a clearing cut into it, with a hedge standing round the edge. Each map has its own colours: school green, bright green, garden mint, autumn, and concrete at dusk.
const LOOK=[{base:[[129,178,40],[154,201,60]],tuft:['#6fa01f','#b6de62'],fringe:['#a4d03c','#9cc937','#abd644'],hedge:['#6b981f','#4b7312'],bloom:['#ffffff','#fff0a8','#ffd3e4']},
{base:[[78,190,66],[112,214,88]],tuft:['#3f9f2c','#aef07a'],fringe:['#7be04e','#6fd644','#88ea5a'],hedge:['#2f9a2a','#1f6f1e'],bloom:['#ffd83a','#ffffff','#ff7a62']},
{base:[[63,164,134],[99,198,160]],tuft:['#2f8a70','#9be8ca'],fringe:['#74d5ad','#6acfa5','#7edab4'],hedge:['#2a9173','#1b6a53'],bloom:['#ffffff','#ffc4e0','#ffe9a8']},
{base:[[206,134,58],[230,164,82]],tuft:['#9c5418','#ffd08a'],fringe:['#f0a63c','#e8973a','#f7b650'],hedge:['#b5651d','#7d4210'],bloom:['#e8532c','#ffd24a','#c23a1e']},
{base:[[112,132,162],[138,158,188]],tuft:['#8394ad','#c3d2e6'],fringe:['#b9c6d8','#aab8cc','#c8d4e4'],hedge:['#6d7c94','#4b5870'],bloom:['#ffe14a','#ffffff','#ffb02e']},
// a painted court
{base:[[54,92,176],[68,110,200]],tuft:['#8fb4f0','#8fb4f0'],fringe:['#ff9a3c','#f58a2c','#ffaa50'],hedge:['#c9561a','#7a2c08'],bloom:['#ffffff','#ffd24a','#ff7a2a']},
// a school floor in lilac and pencil yellow, then a warehouse in red
{base:[[150,118,196],[166,136,212]],tuft:['#8a68b8','#d8c0f0'],fringe:['#ffd84a','#f7c832','#ffe26a'],hedge:['#d99a1c','#8a5a10'],bloom:['#ffffff','#7fe0ff','#ff8ac0']},
{base:[[158,34,40],[178,46,50]],tuft:['#8a1a20','#e07a7a'],fringe:['#f4f6f8','#e4e9ee','#ffffff'],hedge:['#aeb8c2','#5f6a76'],bloom:['#ffffff','#ffd24a','#c98a4a']}],look=()=>LOOK[land(S.lv)];
const rand=n=>{const q=Math.sin(n*127.1+S.lv)*43758.5;return q-Math.floor(q)};
// Slow drifting noise, read off a square of random numbers that is drawn up once per night.
const veil=new Float32Array(16384);let veilFor=0;
const mist=(u,v)=>{if(veilFor!==S.lv){veilFor=S.lv;for(let i=0;i<16384;i++)veil[i]=rand((i&127)*1.7+(i>>7)*57.3)}const a=Math.floor(u),b=Math.floor(v);let p=u-a,q=v-b;p*=p*(3-2*p);q*=q*(3-2*q);const i=a&127,j=(b&127)<<7,k=a+1&127,l=(b+1&127)<<7;return(veil[i+j]*(1-p)+veil[k+j]*p)*(1-q)+(veil[i+l]*(1-p)+veil[k+l]*p)*q};
// The board is one smooth outline around a set of cells. Its core is a few plain rectangles, the cells drawn in by the radius of a corner: each row's runs, and what joins two rows.
const ROUND=.24;
function core(){const q=ROUND*s,C=[],runs=f=>{const a=[];for(let c=0;c<N;c++)if(f(c)){const l=a[a.length-1];if(l&&l[1]===c-1)l[1]=c;else a.push([c,c])}return a};
 for(let r=0;r<S.tile[0].length;r++){for(const[a,b]of runs(c=>tile(c,r))){const[X,Y]=pos(a,r),[Z]=pos(b,r);C.push([X-cw/2+q,Y-cw/2+q,Z+cw/2-q,Y+cw/2-q])}
  for(const[a,b]of runs(c=>tile(c,r)&&tile(c,r+1))){const[X,Y]=pos(a,r),[Z]=pos(b,r);C.push([X-cw/2+q,Y+cw/2-q-1,Z+cw/2-q,Y+cw/2+q+1])}}
 return C}
const gap=(C,X,Y)=>{let m=1e9;for(const[a,b,c,d]of C)m=Math.min(m,Math.hypot(Math.max(a-X,0,X-c),Math.max(b-Y,0,Y-d)));return m};
// Where the garden ends and the cellar begins. A colour that changes there.
const cut=()=>stops()[1]?oy+cw*(stops()[1]+.12):1e9,fade=(a,b)=>{if(cut()>1e8)return a;const g=x.createLinearGradient(0,cut()-s*.2,0,cut()+s*.5);g.addColorStop(0,a);g.addColorStop(1,b);return g};
// z: how far beyond the edges of the cells, in units of s.
function blob(z,f,dx=0,dy=0){const p=new Path2D;for(const[a,b,c,d]of core())p.rect(a+dx*s,b+dy*s,c-a,d-b);x.fillStyle=x.strokeStyle=f;x.lineJoin='round';x.lineWidth=2*s*(ROUND+z);x.fill(p);x.stroke(p)}
// A steel drain, m wide, seen from a little above.
// A hoop seen from in front, its net hanging below the rim.
function hoop(a,b,m){const n=m*.13;el(a+m*.03,b+m*.16,m*.46,m*.2,'rgba(24,14,8,.35)');x.lineCap='round';for(const[w,f]of[[m*.075,'rgba(60,40,40,.5)'],[m*.04,'#ffffff']]){x.beginPath();for(let i=0;i<6;i++){const u=i/5*2-1;x.moveTo(a+u*m*.42,b);x.lineTo(a+(u*.6+.12)*m*.42,b+m*.3);x.moveTo(a+u*m*.42,b);x.lineTo(a+(u*.6-.12)*m*.42,b+m*.3)}x.lineWidth=w;x.strokeStyle=f;x.stroke()}for(const[w,f]of[[m*.15,'#5a1c06'],[m*.09,'#ff5a1f']]){x.beginPath();x.ellipse(a,b,m*.44,n,0,0,7);x.lineWidth=w;x.strokeStyle=f;x.stroke()}}
function grate(a,b,m){const n=m*.3;el(a+m*.02,b+n*.16,m*.54,n*.62,'rgba(24,14,8,.42)');el(a,b,m*.52,n*.58,'#33404c');el(a,b-n*.05,m*.485,n*.5,'#d5e0e8');el(a,b,m*.42,n*.4,'#0c1a26');x.save();x.beginPath();x.ellipse(a,b,m*.42,n*.4,0,0,7);x.clip();el(a,b+n*.3,m*.34,n*.2,'#2f9fd8');for(let i=-2;i<3;i++){x.fillStyle='#8fa3b2';x.fillRect(a+i*m*.15-m*.028,b-n,m*.056,n*2);x.fillStyle='#e6eef4';x.fillRect(a+i*m*.15-m*.028,b-n,m*.02,n*2)}x.restore()}
const depth=Y=>unit((Y-cut())/Math.max(1,HH-cut())),stoneAt=(t,l)=>{const m=(a,b)=>Math.round((a+(b-a)*t)*l);return`rgb(${m(196,142)},${m(170,146)},${m(140,190)})`};
// A belt is a steel track laid in the floor, with arrows that show which way it runs.
function beltway(){for(const b of belts()){const L=b.map(p=>pos(...p)),way=new Path2D;L.forEach(p=>way.lineTo(...p));way.closePath();x.lineJoin='round';for(const[q,f]of[[.98,'#4a5666'],[.88,'#8492a4'],[.7,'#a3b0c0']]){x.lineWidth=cw*q;x.strokeStyle=f;x.stroke(way)}
 L.forEach(([a,c],i)=>{const[e,f]=L[(i+1)%L.length];x.save();x.translate((a+e)/2,(c+f)/2);x.rotate(Math.atan2(f-c,e-a));x.fillStyle='#4a5666';x.fillRect(-cw*.16,-cw*.42,cw*.32,cw*.84);x.lineCap='round';x.lineWidth=cw*.085;x.strokeStyle='#ffd23f';x.beginPath();for(const d of[-.24,0,.24]){x.moveTo(-cw*.05,cw*(d-.09));x.lineTo(cw*.05,cw*d);x.lineTo(-cw*.05,cw*(d+.09))}x.stroke();x.restore()})}}
// Grime lies on the floor in one sheet, darker where it is two coats thick.
function grime(end){const got=(c,r,n)=>S.gr[c]?.[r]>=n&&tile(c,r);for(const[n,lo,hi,dot]of[[1,'#6c6e7e','#9496a6','#b0b2c0'],[2,'#262536','#484759','#626176']]){const p=new Path2D,q=new Path2D;let any=false;
 for(let r=S.top;r<end;r++)for(let c=0;c<N;c++)if(got(c,r,n)){any=true;const[a,b]=pos(c,r),h=cw/2,z=cw*.24,L=got(c-1,r,n),E=got(c+1,r,n),U=got(c,r-1,n),D=got(c,r+1,n);p.roundRect(a-h-.3,b-h-.3,cw+.6,cw+.6,[L||U?0:z,E||U?0:z,E||D?0:z,L||D?0:z]);for(let i=0;i<3;i++){const u=hash(c*7+r*13+i),v=hash(c*3+r*29+i*5);q.moveTo(a+(u-.5)*cw*.8+cw*.07,b+(v-.5)*cw*.8);q.ellipse(a+(u-.5)*cw*.8,b+(v-.5)*cw*.8,cw*.07,cw*.05,0,0,7)}}
 if(!any)continue;x.fillStyle=lo;x.fill(p);x.save();x.translate(0,-cw*.045);x.fillStyle=hi;x.fill(p);x.restore();x.fillStyle=dot;x.fill(q)}}
// Indoors: the lines of a court on narrow boards, and what lies about on them.
function boards(g,w,h){const G=land(S.lv);if(G===6){const z=s*1.150;g.fillStyle='rgba(255,255,255,.1)';for(let a=0,i=0;a<w;a+=z,i++)for(let e=(i&1)*z;e<h;e+=2*z)g.fillRect(a,e,z,z);return}
 if(G===7){g.strokeStyle='rgba(60,0,6,.22)';g.lineWidth=2;g.beginPath();for(let a=s;a<w;a+=s*3){g.moveTo(a,0);g.lineTo(a,h)}for(let e=s;e<h;e+=s*3){g.moveTo(0,e);g.lineTo(w,e)}g.stroke();g.fillStyle='rgba(255,210,63,.75)';for(const a of[0,w-s*.2])for(let e=0;e<h;e+=s*.8){g.beginPath();g.moveTo(a,e);g.lineTo(a+s*.2,e-s*.2);g.lineTo(a+s*.2,e+s*.2);g.lineTo(a,e+s*.4);g.fill()}return}
 const z=s*.62;g.lineWidth=1;g.strokeStyle='rgba(10,24,70,.16)';g.beginPath();for(let a=0;a<w;a+=z){g.moveTo(a,0);g.lineTo(a,h);for(let e=(a/z&1)*s*1.700;e<h;e+=s*3.400){g.moveTo(a,e);g.lineTo(a+z,e)}}g.stroke();g.lineWidth=s*.07;g.strokeStyle='rgba(255,255,255,.34)';g.beginPath();g.arc(w/2,0,w*.36,0,3.142);g.moveTo(w*.03,0);g.lineTo(w*.03,h);g.moveTo(w*.97,0);g.lineTo(w*.97,h);g.arc(w/2,h,w*.36,0,-3.142,true);g.stroke()}
const CLUTTER={5:[
()=>{x.save();x.scale(.42,.42);el(6,10,44,40,'rgba(10,16,40,.35)');ART.ball();x.restore()},
()=>{box(-7,-16,14,32,'#7fd0ff',4,'#1c3a50',1.500);box(-5,-22,10,7,'#fff',2,'#1c3a50',1.500);box(-7,-4,14,9,'#ff7a2a')},
()=>{P('M-4 0Q-26-22-30-8','','#e23a2c',2.500);el(4,2,12,12,'#7a5200');el(4,2,10,10,'#ffd23f');box(-14,-9,18,9,'#ffd23f',2,'#7a5200',1.500);el(4,2,4,4,'#7a5200')},
()=>{P('M-9-20L0 2L9-20','','#2f6fe0',6);el(0,10,13,13,'#8a5a00');el(0,10,10.500,10.500,'#ffd23f');P('M0 4V16','','#8a5a00',3)}],6:[
()=>{for(const[a,b,q]of[[0,0,15],[14,-8,6],[-15,7,7],[9,13,5]])el(a,b,q,q*.8,'#ff5aa0');shine(-5,-5,5,2.500,-.4,.8)},
()=>{P('M-4-20L16 6','','#5a3a00',11);P('M-4-20L16 6','','#ffc928',7);P('M16 6L22 15L12 11z','#ffe2b8','#5a3a00',1.500);P('M-4-20L-7-24','','#ff8a9c',7)},
()=>{P('M-7-20H7V-8L18 14Q19 20 12 20H-12Q-19 20-18 14L-7-8z','#e8fbff','#2f5a70',2.500);P('M-11 2H11L16 14Q17 18 12 18H-12Q-17 18-16 14z','#6fe04a');el(-4,10,3,3,'#d8ffb0');el(5,6,2,2,'#d8ffb0')},
()=>{P('M0-20L18 14Q0 22-18 14z','#ffd257','#8a4a10',2.500);P('M-18 14Q0 22 18 14','','#c9742a',5);for(const[a,b]of[[0,-4],[-6,8],[7,7]])el(a,b,3.500,3.500,'#e23a2c')},
()=>{P('M0-10Q-12-18-22-12V14Q-12 8 0 16Q12 8 22 14V-12Q12-18 0-10z','#ffffff','#2f4a8a',2.500);P('M0-10V16M-17-5L-6-3M-17 2L-6 4M6-3L17-5M6 4L17 2','','#7a90c0',1.800)}],
7:[
()=>{box(-9,-18,18,36,'#d8161c',4,'#4a0408',2);P('M-9 4Q0-8 9-2','','#fff',4);el(0,-18,8,2.500,'#dfe7ee')},
()=>{for(const b of[-12,0,12])box(-20,b-3,40,6,'#d9a25c',1,'#5a3412',1.500)},
()=>{x.save();x.scale(.36,.36);ART[13]();x.restore()},
()=>{for(const[a,b,q]of[[0,0,18],[17,6,7],[-14,9,8]])el(a,b,q,q*.6,'#3a1006');shine(-6,-4,7,2.500,-.2,.6)},
()=>{el(0,0,11,11,'#4a0408');for(let i=0;i<12;i++)el(Math.cos(i*.524)*10,Math.sin(i*.524)*10,2.600,2.600,'#dfe7ee');el(0,0,9.500,9.500,'#d8161c');P('M-6 1Q0-5 6 0','','#fff',2.500)}]};
let painted='',dusk=null;
function scenery(){const mark=[W,H,HH,ox,oy,S.lv].join();if(!W||mark===painted)return;painted=mark;const now=view,was=x;view=0;
 const d=Math.min(cv.width/W,Math.sqrt(9e6/W/HH)),w=W,h=HH,page=plain(Math.round(w*d),Math.round(h*d)),g=page.getContext('2d'),{base:[lo,hi],tuft,fringe,hedge,bloom}=look();g.scale(d,d);x=g;
 const C=core(),end=cut(),room=(a,e)=>e>end-s*.5?-9:gap(C,a,e)-(ROUND+.4)*s,fr=n=>{const q=Math.sin(n*91.7+S.lv*7.3)*43758.5;return q-Math.floor(q)},oval=(a,e,m,n,f,t=0)=>{g.beginPath();g.ellipse(a,e,m,n,t,0,7);g.fillStyle=f;g.fill()};
 // the lawn: two near greens drifting into each other
 const lw=Math.ceil(w/6),lh=Math.ceil(h/6),low=canvas(lw,lh),lg=low.getContext('2d'),im=lg.createImageData(lw,lh);
 for(let j=0,i=0;j<lh;j++)for(let k=0;k<lw;k++,i+=4){const t=unit((.7*mist(k/15,j/15)+.3*mist(k/5+40,j/5)-.25)*1.8);for(let c=0;c<3;c++)im.data[i+c]=lo[c]+(hi[c]-lo[c])*t;im.data[i+3]=255}
 lg.putImageData(im,0,0);g.imageSmoothingQuality='high';g.drawImage(low,0,0,w,h);
 const indoor=land(S.lv)>4;if(indoor)boards(g,w,h);
 // a few faint tufts, and here and there a daisy
 g.lineCap='round';g.lineWidth=1.500;for(let i=0;!indoor&&i<w*Math.min(h,end)/3200;i++){const a=fr(i)*w,e=fr(i+.37)*h;if(room(a,e)<s*.2)continue;g.globalAlpha=.16+.2*fr(i+.61);g.strokeStyle=tuft[i&1];g.beginPath();for(let j=-2;j<3;j++){g.moveTo(a+j*3,e);g.quadraticCurveTo(a+j*3.400,e-4,a+j*4.600,e-(8-Math.abs(j)*1.500))}g.stroke()}g.globalAlpha=1;
 const near2=[];for(let i=0;i<400&&near2.length<w*Math.min(h,end)/30000;i++){const a=fr(i+5e3)*w,e=fr(i+6e3)*h;if(room(a,e)<s*.35||a<10||a>w-10||near2.some(p=>Math.hypot(p[0]-a,p[1]-e)<s*1.6))continue;near2.push([a,e]);if(indoor){g.save();g.translate(a,e);g.rotate((fr(i+9e3)-.5)*.9);g.scale(s/90,s/90);x=g;const D=CLUTTER[land(S.lv)];D[(place(S.lv)+near2.length)%D.length]();g.restore();continue}const z=s*(.075+.03*fr(i+8e3)),f=bloom[near2.length%3];oval(a+z*.3,e+z*1.200,z*1.700,z*.7,'rgba(35,75,15,.28)');for(let j=0;j<6;j++)oval(a+Math.cos(j*1.047)*z,e+Math.sin(j*1.047)*z*.9,z*.66,z*.56,f,j*1.047);oval(a,e,z*.6,z*.54,'#f7b52c')}
 if(end<h)cellar(g,w,h,end,(a,e)=>gap(C,a,e)-(ROUND+.3)*s,fr,oval);
 // the hedge: a soft bright edge, then its dark side, seen where it stands between us and the light
 blob(.2,fade('rgba(52,84,10,.20)','rgba(20,8,6,.30)'),.03,.08);blob(.29,fade(fringe[0],'#8a7a74'),-.1,-.1);blob(.235,fade(hedge[0],'#55463f'),-.115,-.115);blob(.165,fade(hedge[1],'#3a2d2a'),-.1,-.1);
 // points all along an edge lying z beyond the cells, each with the way inwards
 const rim=(z,step,off)=>{const q=(ROUND+z)*s,L=[];for(const[a,b,c,e]of C){const add=(X,Y,i,j)=>{if(gap(C,X,Y)>q-.02*s)L.push([X-off*s,Y-off*s,i,j])},n=Math.ceil((c-a)/s/step),m=Math.ceil((e-b)/s/step);for(let k=0;k<=n;k++){const X=a+(c-a)*k/n;add(X,b-q,0,1);add(X,e+q,0,-1)}for(let k=0;k<=m;k++){const Y=b+(e-b)*k/m;add(a-q,Y,1,0);add(c+q,Y,-1,0)}for(const[X,Y,t]of[[c,e,0],[a,e,1],[a,b,2],[c,b,3]])for(let k=1;k<8;k++){const u=(t+k/8)*1.5708;add(X+Math.cos(u)*q,Y+Math.sin(u)*q,-Math.cos(u),-Math.sin(u))}}return L};
 const lip=rim(.27,.075,.1),tufty=(L,cols,z,skip=()=>false)=>{for(const[k,f]of cols.entries()){g.fillStyle=f;g.beginPath();L.forEach(([X,Y,i,j],n)=>{if(n%cols.length!==k||Y>end||skip(i,j))return;const l=s*z*(.62+.76*rand(n)),t=(rand(n+.5)-.45)*s*z*.9;g.moveTo(X+i*t+l,Y+j*t);g.arc(X+i*t,Y+j*t,l,0,7)});g.fill()}};
 tufty(rim(.268,.032,.1),fringe,.036);
 lip.forEach(([X,Y],n)=>{if(Y<end||n%4)return;const z=s*(.15+.06*rand(n+.2)),t=depth(Y),l=.7+.26*rand(n+.7);oval(X+s*.02,Y+s*.05,z*1.06,z*.86,'rgba(28,12,6,.5)');oval(X,Y,z,z*.78,stoneAt(t,l*.66));oval(X-s*.01,Y-s*.03,z*.9,z*.62,stoneAt(t,l));oval(X-z*.24,Y-z*.3,z*.42,z*.22,stoneAt(t,l*1.220),-.2)});
 // the floor: sandy squares, the shadow of the hedge falling on it from the upper left
 const floor=plain(page.width,page.height);x=floor.getContext('2d');x.scale(d,d);blob(.03,'#eec7a1');x.globalCompositeOperation='source-atop';x.fillStyle='#e0ad80';x.beginPath();for(let c=0;c<N;c++)for(let r=0;r<S.tile[c].length;r++)if((c+r)%2&&tile(c,r)){const[a,b]=pos(c,r);x.roundRect(a-cw*.485,b-cw*.485,cw*.97,cw*.97,cw*.1)}x.fill();
 beltway();
 const rows=S.tile[0].length,edge=(X,Y,w2,h2,down)=>{const z=cw*.17,v=x.createLinearGradient(X,Y,down?X:X+z,down?Y+z:Y);v.addColorStop(0,'rgba(96,48,12,.26)');v.addColorStop(1,'rgba(96,48,12,0)');x.fillStyle=v;x.fillRect(X-(down?2:0),Y-(down?0:2),w2,h2)};
 for(const[A,B,open,at2]of[[rows,N,(r,c)=>tile(c,r)&&!tile(c,r-1),(r,c,n)=>{const[a,b]=pos(c,r);edge(a-cw/2,b-cw/2,n*cw+4,cw*.2,1)}],[N,rows,(c,r)=>tile(c,r)&&!tile(c-1,r),(c,r,n)=>{const[a,b]=pos(c,r);edge(a-cw/2,b-cw/2,cw*.2,n*cw+4,0)}]])for(let i=0;i<A;i++)for(let j=0;j<B;j++)if(open(i,j)){let n=1;while(j+n<B&&open(i,j+n))n++;at2(i,j,n);j+=n}
 g.drawImage(floor,0,0,w,h);
 // the hedge's own ragged foot, falling on the floor along the top and the left
 tufty(rim(.02,.06,0),[hedge[1]],.042,(i,j)=>i<-.2||j<-.2);
 // a drain at the foot of every column that a poop can come down
 if(level(S.lv).rub){x=g;for(let c=0;c<N;c++){let r=S.tile[c].length-1;while(r>=0&&!tile(c,r))r--;const[a,b]=pos(c,r);(hoops()?hoop:grate)(a,b+cw*(hoops()?.52:.6),cw*.74)}x=floor.getContext('2d')}
 free(dusk);dusk=null;if(HH>H){x.fillStyle='#2a1206';x.fillRect(0,0,w,h);dusk=swift(floor)}else free(floor);
 const c=$('scene');c.width=page.width;c.height=page.height;c.getContext('2d').drawImage(page,0,0);c.style.height=h+'px';free(page,low);x=was;view=now;glide()}
// Under the lawn: raw earth with roots hanging in it, then old stone with pipes across it, valves, work lamps and puddles, cooler and darker the deeper it goes.
function cellar(g,w,h,y0,room,fr,oval){const H0=y0+s*2.1,at=Y=>unit((Y-y0)/(h-y0)),was=x;
 g.fillStyle='#6a4022';g.fillRect(0,y0,w,h-y0);for(let i=0;i<w*s*2.4/90;i++){const a=fr(i+.21)*w,e=y0+fr(i+.43)*s*2.6,z=s*(.03+.07*fr(i+.61));oval(a,e,z*1.3,z,['#8a5a33','#54301a','#a87b4c','#7b4c28'][i%4],fr(i)*3)}
 // roots
 g.lineCap='round';for(let i=0;i<w/16;i++){const a=fr(i+20.1)*w,l=s*(.6+1.1*fr(i+30.7)),k=(fr(i+40.3)-.5)*s*1.2,z=1.4+2.6*fr(i+50.9);for(const[q,f]of[[z+1.6,'#3c200e'],[z,'#b98a58']]){g.beginPath();g.moveTo(a,y0-4);g.quadraticCurveTo(a+k*.1,y0+l*.6,a+k,y0+l);g.lineWidth=q;g.strokeStyle=f;g.stroke()}}
 // flagstones
 g.fillStyle='#2f211c';g.beginPath();g.moveTo(0,h);g.lineTo(0,H0);for(let a=0;a<=w+20;a+=20)g.lineTo(a,H0+Math.sin(a*.045+S.lv)*s*.16+fr(a+.5)*s*.14);g.lineTo(w,h);g.fill();
 for(let y=H0+s*.1,r=0;y<h;r++){const n=s*(.86+.3*fr(r+70.1));for(let a=-s*1.4*fr(r+80.2),k=r*31;a<w;k++){const m=s*(1.05+1.15*fr(k+90.3)),t=at(y),l=(.5+.2*fr(k+91.7))*(1-.2*t),X=a+1.3,Y=y+1.3,U=m-2.6,V=n-2.6,q=s*.17;
   g.beginPath();g.roundRect(X,Y,U,V,q);g.fillStyle=stoneAt(t,l*.66);g.fill();g.beginPath();g.roundRect(X,Y,U-1.6,V-2.4,q);g.fillStyle=stoneAt(t,l);g.fill();g.beginPath();g.roundRect(X+U*.1,Y+V*.09,U*.62,V*.24,q*.6);g.fillStyle=stoneAt(t,l*1.14);g.fill();
   for(let j=0;j<4;j++)oval(X+U*(.12+.74*fr(k*7+j)),Y+V*(.3+.55*fr(k*9+j+.5)),s*.035,s*.028,stoneAt(t,l*.78));if(k%7===2){g.strokeStyle=stoneAt(t,l*.55);g.lineWidth=1.3;g.beginPath();g.moveTo(X+U*.3,Y+1);g.lineTo(X+U*.44,Y+V*.42);g.lineTo(X+U*.36,Y+V*.7);g.stroke()}
   if(t<.3&&k%4===1)for(let j=0;j<5;j++)oval(X+U*fr(k+j*3.1),Y+V*(.9+.1*fr(j)),s*.12,s*.06,['#5a8a2c','#79ad3c'][j&1]);a+=m}y+=n}
 // the lawn hangs over the edge
 for(let i=0;i<w*1.6;i++){const a=fr(i+.77)*w,l=s*(.1+.22*fr(i+1.7)),k=(fr(i+2.3)-.5)*s*.2;g.beginPath();g.moveTo(a,y0-s*.12);g.quadraticCurveTo(a+k*.3,y0+l*.5,a+k,y0+l);g.lineWidth=1.9;g.strokeStyle=[look().tuft[0],...look().fringe][i%4];g.stroke()}
 // pipes from wall to wall, copper and steel in turn
 for(let y=H0+s*1.7,i=0;y<h-s;y+=s*(3.1+1.3*fr(i+44.4)),i++){const z=s*.21,C=i%2?['#5d6b78','#aebdca','#eef5fa']:['#7a3208','#e08a4a','#ffd9b0'],bar=(a,e,m,n)=>{const f=g.createLinearGradient(0,e,0,e+n);f.addColorStop(0,C[1]);f.addColorStop(.28,C[2]);f.addColorStop(.55,C[1]);f.addColorStop(1,C[0]);g.fillStyle=f;g.fillRect(a,e,m,n)};g.fillStyle='rgba(16,6,4,.4)';g.fillRect(0,y+z*.9,w,z*1.3);g.fillStyle='#22120a';g.fillRect(0,y-z-1.5,w,2*z+3);bar(0,y-z,w,2*z);for(let a=s*(.3+fr(i+51.1));a<w;a+=s*(2.4+.8*fr(i+a))){g.fillStyle='#22120a';g.fillRect(a-z*.8-1.5,y-z*1.35-1.5,z*1.6+3,z*2.7+3);bar(a-z*.8,y-z*1.35,z*1.6,z*2.7)}}
 // what stands about: a red valve wheel, a work lamp, a puddle
 const put=[];for(let i=0;i<900&&put.length<(h-y0)/42;i++){const a=fr(i+21e3)*w,e=H0+s*.4+fr(i+22e3)*(h-H0-s),z=s*[.56,.4,.46][put.length%3]*(.85+.35*fr(i+23e3));if(room(a,e)<z*.92||put.some(t=>Math.hypot(t[0]-a,t[1]-e)<t[2]+z*1.1))continue;put.push([a,e,z,put.length%3])}
 for(const[a,e,z,k]of put.sort((m,n)=>m[1]-n[1])){
  if(k===0){oval(a+z*.2,e+z*.3,z*1.05,z*.95,'rgba(16,6,4,.42)');for(const[q,f]of[[z*.42,'#4a0c0a'],[z*.26,'#e0352a'],[z*.08,'#ff9a8a']]){g.lineWidth=q;g.strokeStyle=f;g.beginPath();g.arc(a,e,z*.76,0,7);for(let j=0;j<5;j++){g.moveTo(a,e);g.lineTo(a+Math.cos(j*1.2566)*z*.74,e+Math.sin(j*1.2566)*z*.74)}g.stroke()}oval(a,e,z*.27,z*.27,'#4a0c0a');oval(a,e,z*.2,z*.2,'#ffd257');oval(a-z*.05,e-z*.06,z*.08,z*.06,'#fff6d0');continue}
  if(k===1){const f=g.createRadialGradient(a,e-z*.4,0,a,e-z*.4,s*2.1);f.addColorStop(0,'rgba(255,214,110,.62)');f.addColorStop(1,'rgba(255,190,70,0)');g.fillStyle=f;g.fillRect(a-s*2.1,e-z*.4-s*2.1,s*4.2,s*4.2);oval(a,e+z*.8,z*.8,z*.3,'rgba(16,6,4,.42)');g.fillStyle='#3a2408';g.beginPath();g.roundRect(a-z*.72,e+z*.35,z*1.44,z*.5,z*.16);g.fill();g.fillStyle='#ffb51f';g.beginPath();g.roundRect(a-z*.62,e+z*.41,z*1.24,z*.36,z*.12);g.fill();g.beginPath();g.moveTo(a-z*.5,e+z*.4);g.lineTo(a-z*.5,e-z*.45);g.arc(a,e-z*.45,z*.5,Math.PI,0);g.lineTo(a+z*.5,e+z*.4);g.closePath();g.fillStyle='#fff6c4';g.fill();oval(a,e-z*.2,z*.24,z*.34,'#ffffff');g.lineWidth=z*.13;g.strokeStyle='#e0920a';g.stroke();g.lineWidth=z*.09;g.beginPath();for(const u of[-.2,.2]){g.moveTo(a+u*z,e+z*.4);g.lineTo(a+u*z,e-z*.86)}g.moveTo(a-z*.5,e-z*.1);g.lineTo(a+z*.5,e-z*.1);g.stroke();continue}
  oval(a,e,z*1.16,z*.62,'#0f5f92');oval(a,e-z*.04,z*1.08,z*.55,'#35aee6');oval(a+z*.1,e-z*.02,z*.7,z*.32,'#6fd0fa');oval(a+z*.12,e-z*.01,z*.42,z*.18,'#35aee6');oval(a-z*.5,e-z*.2,z*.26,z*.09,'rgba(255,255,255,.85)',-.3)}
 const v=g.createLinearGradient(0,y0,0,h);v.addColorStop(0,'rgba(20,8,20,0)');v.addColorStop(.25,'rgba(20,8,20,.1)');v.addColorStop(1,'rgba(18,8,40,.3)');g.fillStyle=v;g.fillRect(0,y0,w,h-y0)}
