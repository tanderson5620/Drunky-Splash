const $=i=>document.getElementById(i),cv=$('board'),main=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let x=main,W=0,H=0,s=30,cw=50,ox=0,oy=0,link=[],pl=null,drag=false,busy=false,cur=null,parts=[],run=0,shake=0,dirty=true,sound=true,ac;
// cw: the side of a cell, all of them square. view: the row at the top of the board, a whole number except on the way down. HH: how tall the world is, with the rows still below the screen.
let view=0,HH=0;
const unit=v=>Math.max(0,Math.min(1,v)),pos=(c,r)=>[ox+cw*(c+.5),oy+cw*(r-view+.5)];
// One line for each level, shown as it begins. A level that goes down says what its screen asks for instead.
const TIPS=[
'Swipe through 3 or more alike. Cans, hearts and eyes get him drunk.',
'Link Coronas and his next Cutwater link counts double.',
'Webs hold pieces still. Burst something beside a web to tear it.',
'Burst pieces on top of the grime to scrub it off.',
'',
'Toilet paper is in the way. Burst something beside it.',
'A toilet takes three hits. Burst pieces right beside it.',
'Clear the clog: get both poops down to the drains.',
'Link 5 or more for a shining piece. Link it again to clear a line.',
'Final exam: webs, toilets and toilet paper. A shining piece hits its whole line.',
'Link 7 or more: it shines both ways. 9 or more earns a superpower.',
'Each piece you burst beside a keg knocks 1 off its number.',
'Smash the coffee before it reaches 0, or it sobers him up.',
'',
'The belt takes one step after every turn. Look where the arrows point.',
'Tear the webs first, then go for the toilets.',
'Hit a toolbox twice. A shining heart is inside.',
'',
'Tear the webs, then burst whatever is beside the kegs.',
'The castle has four kegs. One that blows up takes everything around it.',
'Clear the pieces under a poop and it drops.',
'Thorns spread after a move unless you cut one. Burst beside them.',
'One hit beside each roll of toilet paper is enough.',
'',
'The clog sits behind the toilet paper. Clear a way down for it.',
'A keg that blows up takes the toilets around it too.',
'Cut the thorns early, before they take over.',
'Scrub the floor on each screen before you go down.',
'Get to the thorns first. The toilets can wait.',
'',
'Dark grime takes two bursts. The corners are the hard part.',
'A piece that bursts between two kegs counts for both.',
'',
'The toolboxes are in the way of the clog. Open them to let it down.',
'The webs hold the thorns in. Once they are torn, be quick.',
'Smash the coffee first. Then clear the clog.',
'One huge keg. Every piece you burst beside it counts.',
'Dark grime on the last screen. Every spot takes two bursts.',
'A shining piece hits every toilet on its line.',
'The vote: coffee first, then the thorns.',
'Smash the coffee first. Then the toolboxes.',
'Cut the thorns first, then go for the kegs on the belt.',
'',
'Three poops in the pipes, and grime on the way down.',
'Tear the webs off the kegs first. Then scrub between them.',
'',
'Smash the coffee first. Then bring down the clog.',
'',
'Thorns first, then the kegs. The toilets can wait.',
''];
// What he shouts as a level begins, one line of his own for each. | starts a new line.
const SAY=[
'Hold my|plunger',
'Crack is|whack. Pull up|your pants',
'Webs? Who|cleaned this|place?',
'Righty tighty,|lefty tipsy',
'Going down?|Buy me a|drink first',
'We\'re on|a roll',
'Urine|trouble now',
'Oh crap.|Literally.',
'Lunch break|started at 9',
'Final exam.|He studied|the bar.',
'New world,|same butt|crack',
'Kegs! Finally,|a real job',
'Coffee is for|quitters',
'Pipe down,|I\'m drinking',
'Mushrooms?|Not on|the clock',
'The princess|has a clogged|toilet',
'Jump first,|invoice later',
'One-up?|Make it a|double',
'Who put a keg|down here?|Bless them.',
'Storm the|castle. Use|its bathroom.',
'Honey, the|plumber\'s|wobbling',
'These roses|bite back',
'It\'s not a leak,|it\'s a feature',
'Your wife|said use the|side door',
'Somebody ate|Taco Tuesday',
'I fixed it.|Don\'t touch|it.',
'Trim the|bushes. Ahem.',
'That\'s not|mud, Kevin',
'Don\'t flush.|I\'m begging|you.',
'Neighbors|are watching.|Look busy.',
'Union rules:|two beers|minimum',
'All in favor,|say "cheers"',
'Break time|is a human|right',
'Motion to|move|this motion',
'Brother, can|you spare|a lime?',
'Overtime?|Over-wine!',
'That\'s one|big keg.|I\'m crying.',
'On strike|till happy|hour',
'Solidarity|and salty|snacks',
'The ayes|have it. The|eyes are red.',
'Big building.|Tiny bladder.',
'Hard hat,|soft landing',
'40 floors,|one bathroom',
'Triple poop.|Hazard pay.',
'Lift with|your liver',
'The boss is|coming.|Hide the cans.',
'Safety third',
'Measure once,|drink twice',
'Almost there.|I see two|of everything.',
'Last call,|legend'];
const needs=o=>o.web?TIPS[2]:o.k===TOILET?`This toilet needs ${['','one more hit','two more hits','three hits'][o.hp]}. Burst pieces beside it.`:o.k===KEG?`Burst ${o.t} more piece${o.t===1?'':'s'} beside this keg to blow it up.`:o.k===THORN?TIPS[21]:o.k===ROLL?TIPS[5]:o.k===BOX?TIPS[16]:o.k===COFFEE?TIPS[12]:o.k===POOP?'Clear the pieces under the poop. It has to get down to the drain.':'';
const tipOf=n=>TIPS[n-1]||orders();
const hash=n=>{const q=Math.sin(n*91.7+4.7)*43758.5;return q-Math.floor(q)};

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
