const $=i=>document.getElementById(i),cv=$('board'),main=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let x=main,W=0,H=0,s=30,cw=50,ox=0,oy=0,link=[],pl=null,drag=false,busy=false,cur=null,parts=[],run=0,shake=0,dirty=true,sound=true,ac;
// cw: the side of a cell, all of them square. view: the row at the top of the board, a whole number except on the way down. HH: how tall the world is, with the rows still below the screen.
let view=0,HH=0;
const unit=v=>Math.max(0,Math.min(1,v)),pos=(c,r)=>[ox+cw*(c+.5),oy+cw*(r-view+.5)];
const TIPS=['Swipe through 3 or more alike. Cans, hearts and eyes get him drunk.','Chocolate milk makes his next can link count double.','A mango link costs no move and orders two limes.','Garlic is in the way. Burst something beside it.','Link 5 or more for a shining piece. Link it again to clear a line.','Bring both rubies down to the bottom row.','Smash the holy water before it reaches 0, or it sobers him up.','Link 7 or more: it shines both ways and earns a superpower.','Hit a coffin twice. A shining heart is inside.','Bring down the rubies. The garlic is in their way.','Two hits open a coffin. One is enough for garlic.','Bring down the rubies. The coffins are in their way.','Smash the holy water first. Then the coffins.','Three rubies tonight. Clear a way down for them.'];
const HINTS=['Webs hold pieces still. Burst something beside a web to tear it.','Clear every web and get him drunk. You need both to win.','A headstone takes three hits. Burst pieces right beside it.','A shining piece hits every obstacle on its line.','Each piece you burst beside a keg knocks 1 off its number.','Tear the webs, then burst whatever is beside the kegs.','Thorns spread after a move unless you cut one. Burst beside them.','Get to the thorns first. The headstones can wait.','A keg that blows up takes the headstones around it too.','The webs hold the thorns in. Once they are torn, be quick.','One huge keg. Every piece you burst beside it counts.','Cut the thorns first, then go for the kegs.'];
const needs=o=>o.web?HINTS[0]:o.k===STONE?`This headstone needs ${['','one more hit','two more hits','three hits'][o.hp]}. Burst pieces beside it.`:o.k===KEG?`Burst ${o.t} more piece${o.t===1?'':'s'} beside this keg to blow it up.`:o.k===THORN?HINTS[6]:o.k===GARLIC?TIPS[3]:o.k===COFFIN?TIPS[8]:o.k===FLASK?TIPS[6]:o.k===RUBY?'Clear the pieces under the ruby. It has to reach the bottom row.':'';
const tipOf=n=>land(n)>1?orders():isle(n)?HINTS[(num(n)-1)%HINTS.length]:TIPS[(n-1)%TIPS.length];

const el=(a,b,rx,ry,f,rot=0)=>{x.beginPath();x.ellipse(a,b,rx,ry,rot,0,7);x.fillStyle=f;x.fill()};
const P=(d,f,line,w=5)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(line){x.strokeStyle=line;x.lineWidth=w;x.lineJoin=x.lineCap='round';x.stroke(p)}};
// A rounded, lit solid: light from the upper left, shade building towards the lower right, bounce light on the far rim.
function solid(d,hi,mid,lo,cx=-14,cy=-20,rad=68){
 const p=new Path2D(d),g=x.createRadialGradient(cx,cy,2,cx+6,cy+10,rad);g.addColorStop(0,hi);g.addColorStop(.38,mid);g.addColorStop(.72,mid);g.addColorStop(1,lo);
 x.lineJoin='round';x.strokeStyle=lo;x.lineWidth=5;x.stroke(p);x.fillStyle=g;x.fill(p);x.save();x.clip(p);
 x.translate(-3,-6);x.strokeStyle=lo;x.globalAlpha=.13;for(const w of[34,26,18,11,6]){x.lineWidth=w;x.stroke(p)}
 x.translate(5,10);x.strokeStyle=hi;x.globalAlpha=.2;for(const w of[13,9,5]){x.lineWidth=w;x.stroke(p)}
 x.restore()}
const glow=(a,b,q,f)=>{const g=x.createRadialGradient(a,b,0,a,b,q);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');x.fillStyle=g;x.beginPath();x.arc(a,b,q,0,7);x.fill()};
const shine=(a,b,rx,ry,rot=0,o=.9)=>{x.save();x.translate(a,b);x.rotate(rot);x.scale(rx,ry);const g=x.createRadialGradient(0,-.2,0,0,0,1);g.addColorStop(0,`rgba(255,255,255,${o})`);g.addColorStop(.55,`rgba(255,255,255,${o*.6})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()};
