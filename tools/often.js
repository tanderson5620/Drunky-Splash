// often.js: how often power-ups come up. env SHY overrides how far new pieces lean away from their like. bal.js from to games depth [json of overrides {n:goal}] : a steady test player for the new rules. TUNE='{"1":.9,...}' bisects each level's goal to that win rate instead.
const fs=require('fs');const src=fs.readFileSync(process.env.FILE||__dirname+'/../src/logic.js','utf8');let L=src.slice(src.indexOf('/*LOGIC*/'),src.indexOf('/*END*/'));if(process.env.SHY!=null)L=L.replace(/const SHY=[.\d]+/,'const SHY='+process.env.SHY);
const [,,from,to,T='100',depth='4']=process.argv;
new Function('from','to','T','DEPTH','WANT','GOALS',L+`
const SEE=${+process.env.SEE||1};const val=pl=>{let g=pl.gain;const need=S.goal-S.blood;
 if(pl.kind===MANGO)g+=14;if(pl.kind===4)g+=(S.rita??S.mud)?0:9+2*pl.n;if(pl.leave)g+=pl.leave[1].w===6?26:12;
 if(need<=0)g*=.05;else if(g>need)g=need+(g-need)*.05;
 if(S.rn)for(const [c,r] of cells(o=>o.k===RUBY))g+=8*pl.hit.filter(p=>p[0]===c&&p[1]>r).length;
 if(isle(S.night)){for(const p of pl.crack)g+=at(p).web?10:at(p).k===STONE?10:6;for(const p of pl.hit){const k=at(p).k;if(k===GARLIC||k===FLASK)g+=6;if(k===THORN)g+=9;if(k===KEG)g+=20}if(pl.cut)g+=10;for(const[,n]of pl.tap)g+=3.5*n}else for(const p of pl.hit){const k=at(p).k;if(k===FLASK)g+=S.goal*.03;if(k===GARLIC)g+=3}
 return g};
function best(depth){let b=null,bs=-1e9;const go=ch=>{if(ch.length>2){const g=val(plan(ch));if(g>bs){bs=g;b=ch.slice()}}if(ch.length>=depth)return;for(const p of near(...ch[ch.length-1]))if(canAdd(ch,p)){ch.push(p);go(ch);ch.pop()}};const all=cells(loose);for(const c of all)if(Math.random()<SEE)go([c]);if(!b)for(const c of all)go([c]);
 // then go on for as long as there is a like piece beside the last, as a person would
 if(b)for(;;){let n=null,v=bs;for(const p of near(...b[b.length-1]))if(canAdd(b,p)){const g=val(plan([...b,p]));if(g>v){v=g;n=p}}if(!n)break;b.push(n);bs=v}return b}
const hitb=pl=>{for(const p of pl.hit)S.g[p[0]][p[1]]=null;S.blood+=pl.gain;pl.crack.forEach(crack);for(const[p,n]of pl.tap)at(p).t-=n},fall=()=>{settle();for(let f;(f=fallen()).length;){take(f);settle()}};
const DROP=${+process.env.DROP||0};let turn=0;const HIST=Array(16).fill(0);const POW=['cleaver','moon','bite'];
function game(n,goal){deal(n);if(goal)S.goal=goal;let guard=0,free=0,used=0,big=0,moves=0,sum=0,mud=0;const inv=[];
 while(S.mv>0&&!done()&&guard++<300){
  while(inv.length&&!done()){const k=inv.pop();used++;const b=cells(o=>k!=='bite'||o.k<KINDS).map(p=>chop(k,p)).sort((a,b)=>val({...b,kind:-1})-val({...a,kind:-1}))[0];hitb(b);fall()}
  if(done())break;const ch=best(DEPTH);if(!ch)break;const pl=plan(ch);moves++;sum+=pl.n;HIST[Math.min(15,pl.n)]++;if(pl.kind===MANGO)free++;else S.mv--;hitb(pl);if(pl.leave&&Math.random()<DROP)pl.leave=null;if(pl.n>6&&Math.random()>=DROP){big++;inv.push(POW[turn++%3])}
  if(!done()){serve(pl.kind);const w=wind();S.blood=Math.max(0,S.blood-w.lost);if(!pl.cut&&pl.kind!==MANGO)creep()}
  if(pl.leave)S.g[pl.leave[0][0]][pl.leave[0][1]]=pl.leave[1];fall();if(passed())sink()}
 return{win:done(),left:S.mv,free,big,moves,len:sum/moves,blood:S.blood,foes:foes(),scr:S.scr}}
const rate2=(n,goal,T)=>{let w=0;for(let i=0;i<T;i++)w+=game(n,goal).win;return w/T};
for(let n=from;n<=to;n++){let goal=GOALS[n]||0;
 if(WANT[n]!=null){let a=40,b=3000;for(let i=0;i<9;i++){const m=Math.round((a+b)/2/5)*5;if(rate2(n,m,T)>WANT[n])a=m;else b=m}goal=Math.round((a+b)/2/5)*5}
 let w=0,st=[0,0,0,0],free=0,big=0,moves=0,len=0,rest=0;for(let i=0;i<T;i++){const g=game(n,goal);if(g.win){w++;st[fangs(g.left)]++}free+=g.free;big+=g.big;moves+=g.moves;len+=g.len;rest+=g.foes}
 console.log(JSON.stringify({n,win:+(w/T).toFixed(3),moves:+(moves/T).toFixed(1),len:+(len/T).toFixed(2),hist:HIST.slice(3).join(' ')}));HIST.fill(0)}`)(+from,+to,+T,+depth,JSON.parse(process.env.TUNE||'{}'),JSON.parse(process.env.GOALS||'{}'));
