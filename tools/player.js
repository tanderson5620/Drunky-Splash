// A test player for the rules alone, without a page.
// see: 1 looks at every piece before each move; .12 at one in eight, like somebody playing with half an eye.
// drop: the share of shining pieces and superpowers that are simply not handed out, to see what they are worth.
const fs = require('fs');
module.exports = ({ file = __dirname + '/../src/logic.js', see = 1, depth = 4, drop = 0 } = {}) => {
  const src = fs.readFileSync(file, 'utf8'), rules = src.slice(src.indexOf('/*LOGIC*/'), src.indexOf('/*END*/'));
  return new Function('SEE', 'DEPTH', 'DROP', rules + `
// What a link is worth to somebody who wants to win: blood alcohol, and whatever still stands in the way.
const worth=pl=>{let g=pl.gain;const need=S.goal-S.blood,must=/[wskt]/.test(level(S.lv).m.join(''))||!!level(S.lv).dirt;if(must)for(const p of pl.hit)if(S.gr[p[0]][p[1]]>0)g+=8;
 if(pl.kind===MANGO)g+=14;if(pl.kind===CORONA)g+=S.rita?0:9+2*pl.n;if(pl.leave)g+=pl.leave[1].w===6?26:12;
 if(need<=0)g*=.05;else if(g>need)g=need+(g-need)*.05;
 if(S.rn)for(const[c,r]of cells(o=>o.k===POOP))g+=8*pl.hit.filter(p=>p[0]===c&&p[1]>r).length;
 if(must){for(const p of pl.crack)g+=at(p).web?10:at(p).k===TOILET?10:6;for(const p of pl.hit){const k=at(p).k;if(k===ROLL||k===COFFEE)g+=6;if(k===THORN)g+=9;if(k===KEG)g+=20}if(pl.cut)g+=10;for(const[,n]of pl.tap)g+=3.5*n}
 else for(const p of pl.hit){const k=at(p).k;if(k===COFFEE)g+=S.goal*.03;if(k===ROLL)g+=3}
 return g};
function best(){let b=null,bs=-1e9;const go=ch=>{if(ch.length>2){const g=worth(plan(ch));if(g>bs){bs=g;b=ch.slice()}}if(ch.length>=DEPTH)return;for(const p of near(...ch[ch.length-1]))if(canAdd(ch,p)){ch.push(p);go(ch);ch.pop()}};
 const all=cells(loose);for(const c of all)if(SEE>=1||Math.random()<SEE)go([c]);if(!b)for(const c of all)go([c]);
 // then on for as long as there is a like piece beside the last, as a person would
 if(b)for(;;){let n=null,v=bs;for(const p of near(...b[b.length-1]))if(canAdd(b,p)){const g=worth(plan([...b,p]));if(g>v){v=g;n=p}}if(!n)break;b.push(n);bs=v}return b}
const hitAll=pl=>{for(const p of pl.hit){S.g[p[0]][p[1]]=null;wash(p)}S.blood+=pl.gain;pl.crack.forEach(crack);for(const[p,n]of pl.tap)at(p).t-=n};
const fall=()=>{settle();for(let f;(f=fallen()).length;){take(f);settle()}};
let turn=0;const POWERS=['wrench','pipe','flush'];
// One game. free: moves that cost nothing. big: superpowers earned. shine: shining pieces left. lens: how long the links were.
function game(n,goal,moves){deal(n);if(goal)S.goal=goal;if(moves)S.mv=moves;let guard=0,free=0,big=0,shine=0,count=0,sum=0;const inv=[],lens=Array(16).fill(0);
 while(S.mv>0&&!done()&&guard++<400){
  while(inv.length&&!done()){const k=inv.pop(),b=cells(o=>k!=='flush'||o.k<KINDS).map(p=>chop(k,p)).sort((a,b)=>worth({...b,kind:-1})-worth({...a,kind:-1}))[0];hitAll(b);fall()}
  if(done())break;const ch=best();if(!ch)break;const pl=plan(ch);count++;sum+=pl.n;lens[Math.min(15,pl.n)]++;if(pl.kind===MANGO)free++;else S.mv--;hitAll(pl);if(pl.leave&&Math.random()<DROP)pl.leave=null;if(pl.leave)shine++;if(pl.n>=EARNS&&Math.random()>=DROP){big++;inv.push(POWERS[turn++%3])}
  if(!done()){serve(pl.kind);const w=wind();S.blood=Math.max(0,S.blood-w.lost);if(!pl.cut&&pl.kind!==MANGO)creep()}
  if(pl.leave)S.g[pl.leave[0][0]][pl.leave[0][1]]=pl.leave[1];fall();if(!done()&&!passed()){roll();fall()}if(passed())sink()}
 return{win:done(),left:S.mv,free,big,shine,count,len:sum/count,blood:S.blood,foes:foes(),poops:S.rn-S.rg,scr:S.scr,lens}}
return{game,level,LAST,plungers,LEVELS}`)(see, depth, drop);
};
