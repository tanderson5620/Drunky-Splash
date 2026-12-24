/*LOGIC*/
// A straight grid of 7 columns; 9 rows are in play at a time. '#' slab, '.' grass, 'g' garlic, 'c' coffin (two hits, a heart that shines both ways is inside),
// 'h' holy water (dries up blood if its countdown ends), 'r' ruby (must fall to the foot of its column; rub: how many the night needs).
// On the isle: 'w' a piece held by a web, 's' headstone, 'k' keg (keg: its number), 't' thorns. Nothing there is won until all of them are gone.
// k: the kinds of piece a level uses, never more than five. 0 heart, 1 eye, 2 lime, 3 mango, 4 chocolate milk, 5 vodka transfusion.
const N=7,ROWS=9,KINDS=6,CAN=2,MANGO=3,MILK=4,GRAPE=5,GARLIC=8,COFFIN=10,FLASK=11,RUBY=13,STONE=14,KEG=17,THORN=18,FUSE=6,BOOM=30,ISLE=1000;
const NIGHTS=[
 {mv:16,goal:250,k:[0,1,2,5],m:['#######','#######','#######','#######','#######','#######','#######','#######','#######']},
 {mv:16,goal:260,k:[0,1,2,4],m:['#######','#######','#######','#######','#######','#######','#######','#######','#######']},
 {mv:13,goal:460,k:[0,2,3,5],m:['#######','#######','#######','#######','##...##','#######','#######','#######','#######']},
 {mv:18,goal:320,k:[0,1,2,4],m:['#######','#g###g#','#######','#######','##ggg##','#######','#######','#g###g#','#######']},
 {mv:15,goal:215,k:[0,1,2,3,4],m:['#######','#######','#######','##...##','##...##','##...##','#######','#######','#######']},
 {mv:20,rub:2,goal:330,k:[0,1,2,5],m:['#r###r#','#######','#######','#######','##...##','#######','#######','#######','#######']},
 {mv:17,goal:410,k:[0,1,2,3,5],m:['#######','#######','##h#h##','#######','#######','#######','#######','#######','#######']},
 {mv:20,goal:240,k:[0,1,2,4,5],m:['#######','#ggggg#','#######','#######','##...##','#######','#######','#ggggg#','#######']},
 {mv:20,goal:835,k:[0,1,2,3,4],m:['#######','##c#c##','#######','#######','##c#c##','#######','#######','##c#c##','#######']},
 {mv:22,rub:2,goal:220,k:[0,1,2,3,5],m:['#r###r#','#######','#######','##.#.##','##.#.##','##.#.##','#ggggg#','#######','#######']},
 {mv:22,goal:460,k:[0,1,2,4,5],m:['#######','#c###c#','#######','##ggg##','##g.g##','##ggg##','#######','#c###c#','#######']},
 {mv:23,rub:2,goal:590,k:[0,1,2,3,4],m:['##r#r##','#######','#######','##...##','##ccc##','#######','#######','#######','#######']},
 {mv:22,goal:690,k:[0,2,3,4,5],m:['#######','#h###h#','#######','##...##','##...##','##ccc##','#######','#h###h#','#######']},
 {mv:26,rub:3,goal:675,k:[0,1,2,3,4],m:['#r#r#r#','#######','##ggg##','#######','#.###.#','#.###.#','#######','##ggg##','#######']}];
const ISLES=[
 {mv:13,goal:195,k:[0,1,2,5],m:['#######','#######','#######','#ww#ww#','#ww#ww#','#ww#ww#','#######','#######','#######']},
 {mv:14,goal:160,k:[0,1,2,4],m:['#######','#######','##...##','##...##','#wwwww#','#wwwww#','#wwwww#','#######','#######']},
 {mv:13,goal:500,k:[0,1,2,3],m:['#######','#s###s#','#######','#######','##s#s##','#######','#######','#s###s#','#######']},
 {mv:14,goal:260,k:[0,1,2,5],m:['#######','#w###w#','wsw#wsw','#w###w#','#######','#w###w#','wsw#wsw','#w###w#','#######']},
 {mv:15,goal:350,keg:9,k:[0,1,2,4],m:['#######','#######','#k###k#','#######','##...##','#######','#k###k#','#######','#######']},
 {mv:11,goal:660,keg:12,k:[0,2,3,5],m:['#######','#######','#ww#ww#','wkw#wkw','#ww#ww#','#######','#######','#######','#######']},
 {mv:14,goal:180,k:[0,1,2,4],m:['t#####t','t#####t','#######','##...##','##...##','##...##','#######','t#####t','t#####t']},
 {mv:16,goal:370,k:[0,1,2,5],m:['#######','#######','#sttts#','#######','#######','#######','#sttts#','#######','#######']},
 {mv:15,goal:350,keg:14,k:[0,1,2,3,4],m:['#######','#sk#ks#','#######','#######','##...##','#######','#######','#sk#ks#','#######']},
 {mv:13,goal:220,k:[0,1,2,3,5],m:['www#www','wtw#wtw','www#www','#######','##...##','#######','www#www','wtw#wtw','www#www']},
 {mv:18,goal:250,keg:34,k:[0,1,2,4,5],m:['#######','#######','##www##','##wkw##','##www##','#######','#######','#######','#######']},
 {mv:16,goal:425,keg:11,k:[0,1,2,3,4],m:['#######','#k###k#','t#####t','#######','##...##','#######','t#####t','#k###k#','#######']}];
const DEEPS=[
 {mv:14,more:9,goal:345,k:[0,1,2,5],stop:[0,8],at:[.5,1],m:['#######','#######','#######','#######','#######','#######','#######','#######','#######','#######','#######','##...##','##...##','##...##','#######','#######','#######']},
 {mv:14,more:10,goal:290,k:[0,1,2,4],stop:[0,8],at:[.4,1],m:['#######','#######','##...##','##...##','##...##','#######','#######','#######','#######','#######','#wwwww#','#wwwww#','#wwwww#','#######','#######','#######','#######']},
 {mv:11,more:7,goal:770,k:[0,1,2,3],stop:[0,8,16],at:[.3333,.6667,1],m:['#######','#######','#######','#######','#######','#######','#######','#######','#######','#######','##.#.##','##.#.##','##.#.##','##.#.##','#######','#######','#######','#######','##...##','#######','#######','#######','##...##','#######','#######']},
 {mv:16,more:11,goal:505,k:[0,1,2,4],stop:[0,8],at:[.4286,1],m:['#######','#######','##s#s##','#######','#######','##s#s##','#######','#######','#######','#######','#s###s#','#######','##...##','#######','#s###s#','#######','#######']},
 {mv:14,more:10,goal:870,k:[0,1,2,5],stop:[0,8,16],at:[.25,.625,1],keg:10,m:['#######','#######','#######','###k###','#######','#######','#######','#######','#######','#######','#k###k#','#######','##...##','#######','#######','#######','#######','#######','#k###k#','#######','#######','#######','#k###k#','#######','#######']},
 {mv:13,more:10,goal:970,k:[0,1,2,3],stop:[0,8],at:[.4444,1],m:['#######','##...##','##...##','#######','#c###c#','#######','#######','#######','#######','#######','#######','##ttt##','##ttt##','##ttt##','#######','#######','#######']},
 {mv:14,more:9,goal:790,k:[0,1,2,3,4],stop:[0,8,16],at:[.3,.6,1],keg:10,m:['#######','#######','#ww#ww#','#ww#ww#','#ww#ww#','#######','#######','#######','#######','#######','#s###s#','#######','##...##','#######','#s###s#','#######','#######','#######','#k###k#','#######','#######','###k###','#######','#######','#######']},
 {mv:16,more:10,goal:310,k:[0,1,2,4,5],stop:[0,8,16,24],at:[.1818,.4545,.7273,1],keg:9,m:['#######','#######','#ww#ww#','#ww#ww#','#ww#ww#','#######','#######','#######','#######','#######','#s###s#','#######','##...##','#######','#s###s#','#######','#######','#######','#######','##ttt##','##ttt##','##ttt##','#######','#######','#######','#######','#k###k#','#######','##...##','#######','#k###k#','#######','#######']}];
let S;
// Three grounds, each numbered on its own: the nights from 1, the isle of obstacles from 1001, the way down from 2001. Obstacles count on the last two.
const land=n=>n/ISLE|0,isle=n=>n>ISLE,num=n=>n%ISLE,book=n=>[NIGHTS,ISLES,DEEPS][land(n)];
const rnd=()=>S.k[Math.random()*S.k.length|0];
const tile=(c,r)=>c>=0&&c<N&&S.tile[c][r]>=0,on=(c,r)=>r>=S.top&&r<S.top+ROWS&&tile(c,r);
// Webs, headstones, kegs and thorns stay where they are, and pieces fall past them. A loose piece is one that can be linked.
const stuck=o=>!!o&&(!!o.web||o.k===STONE||o.k===KEG||o.k===THORN),loose=o=>o.k<KINDS&&!o.web;
const near=(c,r)=>{const a=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i||j)&&on(c+i,r+j))a.push([c+i,r+j]);return a};
const at=p=>S.g[p[0]][p[1]];
const cells=f=>{const a=[];for(let c=0;c<N;c++)for(let r=S.top;r<S.top+ROWS;r++)if(on(c,r)&&S.g[c][r]&&f(S.g[c][r]))a.push([c,r]);return a};
function hasMove(){const seen=new Set();
 for(const p of cells(loose)){if(seen.has(key(p)))continue;const k=at(p).k,q=[p];seen.add(key(p));
  for(let i=0;i<q.length;i++)for(const v of near(...q[i])){const id=key(v),o=at(v);if(!seen.has(id)&&o?.k===k&&!o.web){seen.add(id);q.push(v)}}
  if(q.length>2)return true}
 return false}
// With no link left the loose pieces are dealt anew. Should obstacles still leave no room for one, they give way one by one.
function mix(){for(;;){let n=0;do{for(const p of cells(loose))at(p).k=rnd()}while(!hasMove()&&++n<300);const o=n<300?[]:cells(o=>o.web||o.k===THORN);if(!o.length)return;const p=o[Math.random()*o.length|0];S.g[p[0]][p[1]]=make(rnd())}}
const make=k=>k===COFFIN||k===STONE?{k,hp:k===STONE?3:2,dy:0,v:0}:k===FLASK?{k,t:FUSE,dy:0,v:0}:{k,dy:0,v:0};
const MARK={g:GARLIC,c:COFFIN,h:FLASK,r:RUBY,s:STONE,k:KEG,t:THORN};
const level=n=>book(n)[(num(n)-1)%book(n).length];
function deal(night){
 const L=level(night);
 S={ed:29,night,k:L.k,top:0,scr:0,mv:L.mv,blood:0,goal:Math.round(L.goal*(1+.15*((num(night)-1)/book(night).length|0))),tile:[],g:[],rn:L.rub||0,rg:0,rs:0,mud:0,xt:0};
 for(let c=0;c<N;c++){S.tile[c]=[];S.g[c]=[];for(let r=0;r<L.m.length;r++){const ch=L.m[r][c];S.tile[c][r]=ch==='.'?-1:0;S.g[c][r]=ch==='.'?null:make(MARK[ch]??rnd());if(ch==='r')S.rs++;if(ch==='w')S.g[c][r].web=1;if(ch==='k')S.g[c][r].t=L.keg}}
 mix()}
const kindOf=ch=>at(ch[0]).k;
function canAdd(ch,p){const o=at(p);if(!o||!loose(o))return false;if(!ch.length)return true;
 const l=ch[ch.length-1];return Math.max(Math.abs(l[0]-p[0]),Math.abs(l[1]-p[1]))===1&&o.k===kindOf(ch)&&!ch.some(q=>q[0]===p[0]&&q[1]===p[1])}
const key=p=>p[0]*64+p[1];
// The two lines through a cell: 0 its column, 3 its row. A piece can shine along one of them, or along both (6).
const line=(c,r,w)=>(w?Array.from({length:N},(_,i)=>[i,r]):Array.from({length:ROWS},(_,j)=>[c,S.top+j])).filter(p=>on(...p));
const ways=w=>w===6?[0,3]:[w];
// A long link sets the line by the way it ran overall, first piece to last.
const lie=(p,q)=>Math.abs(q[1]-p[1])<Math.abs(q[0]-p[0])?3:0;
// A shining piece takes its whole line with it, and wakes any other it reaches. Garlic, holy water and thorns beside a burst go with it; a coffin or a headstone there takes one hit, a web tears.
// Each piece that goes knocks one off the number of a keg beside it, and a straight hit three. At nothing the keg blows and takes all around it, headstones and webbed pieces too. tap: who knocks which keg.
// via: which piece set off which, so that a burst can run outwards from where it started.
function spread(hit){const crack=new Map(),q=[...hit.values()],rays=[],kegs=new Set(),wreck=new Set(),tap=[],via=new Map(),goes=p=>{const o=at(p),k=o.k;return!(k===RUBY||k===COFFIN||k===KEG&&!kegs.has(key(p))||(o.web||k===STONE)&&!wreck.has(key(p)))};
 for(let i=0,more=true;more;){more=false;
  for(;i<q.length;i++){const w=at(q[i]).w;if(w!=null)for(const v of ways(w)){rays.push([q[i],v]);for(const p of line(...q[i],v))if(!hit.has(key(p))){hit.set(key(p),p);via.set(key(p),q[i]);q.push(p)}}}
  tap.length=0;for(const p of cells(o=>o.k===KEG)){if(kegs.has(key(p)))continue;const by=new Set(near(...p).filter(v=>hit.has(key(v))&&goes(v)).map(key)),n=by.size+(hit.has(key(p))?3:0);
   if(n>=at(p).t){kegs.add(key(p));more=true;if(!hit.has(key(p))){hit.set(key(p),p);via.set(key(p),near(...p).find(v=>by.has(key(v))))}for(const v of near(...p)){wreck.add(key(v));if(!hit.has(key(v))){hit.set(key(v),v);via.set(key(v),p);q.push(v)}}}else if(n)tap.push([p,n,by])}}
 for(const p of [...hit.values()])if(!goes(p)){hit.delete(key(p));if(at(p).k!==RUBY&&at(p).k!==KEG)crack.set(key(p),p)}
 for(const p of [...hit.values()])for(const q of near(...p)){const o=at(q),k=o.k;if(k===GARLIC||k===FLASK||k===THORN){if(!hit.has(key(q))){hit.set(key(q),q);via.set(key(q),p)}}else if((k===COFFIN||k===STONE||o.web)&&!hit.has(key(q)))crack.set(key(q),q)}
 const out=[...hit.values()];return{hit:out,crack:[...crack.values()],rays,tap,via,kegs:kegs.size,cut:out.some(p=>at(p).k===THORN)}}
// The night is won on blood alcohol. S.blood counts it in points; bac() turns points into the figure shown.
// Cutwaters count by what is on their label, in percent alcohol: 12.5 for both margaritas, which makes them twice as strong as blood, and 7 for the Vodka Transfusion. Hearts and eyes count once: less blood, stronger drink.
// Milk mixes with the booze already in him: the next can link is a Mudslide, worth double. A mango link costs no move and orders a round.
const ABV={[CAN]:12.5,[MANGO]:12.5,[GRAPE]:7},drink=k=>k in ABV,rate=k=>drink(k)?ABV[k]/6.25:k===MILK?0:1;
const target=(n=S.night)=>Math.min(.4,.08+.02*(num(n)-1)),bac=v=>v/S.goal*target();
// What a link leaves behind it: S.mud after milk until cans are drunk, and after mango two pieces turned into limes.
function serve(k){S.mud=k===MILK?1:drink(k)?0:S.mud;const got=[];if(k!==MANGO)return got;const free=cells(o=>loose(o)&&!drink(o.k)&&o.w==null);
 while(got.length<2&&free.length){const p=free.splice(Math.random()*free.length|0,1)[0];S.g[p[0]][p[1]]=make(CAN);got.push(p)}return got}
// What a link does. Five or six leave a piece that shines along one line, seven or more one that shines along both.
function plan(ch){const n=ch.length,s=spread(new Map(ch.map(p=>[key(p),p]))),kind=kindOf(ch),per=rate(kind)*(drink(kind)&&S.mud?2:1),last=ch[n-1];
 return{...s,kind,per,n,gain:n*(n-1)/2*per+(s.hit.length-n)*2+s.crack.length*2+s.kegs*BOOM,leave:n>4?[last,{...make(kind),w:n>6?6:lie(ch[0],last)}]:null}}
// Superpowers cost no move. The cleaver takes a piece and all around it, the bite one kind from the whole board, the moonbeam a row and a column.
function chop(tool,p){const k=at(p).k,hit=new Map((tool==='moon'?[p,...line(...p,0),...line(...p,3)]:tool==='cleaver'?[p,...near(...p)]:cells(o=>o.k===k)).map(q=>[key(q),q])),s=spread(hit);
 return{...s,rays:tool==='moon'?[[p,0],[p,3],...s.rays]:s.rays,kind:-1,per:1,n:0,gain:(s.hit.length+s.crack.length)*2+s.kegs*BOOM,leave:null}}
const crack=p=>{const o=at(p);if(o?.web)delete o.web;else if(o?.k===COFFIN&&--o.hp<1)S.g[p[0]][p[1]]={...make(S.k[0]),w:6};else if(o?.k===STONE&&--o.hp<1)S.g[p[0]][p[1]]=null};
// Thorns that nobody cut this move take over a piece beside them, as long as there is still room to play.
function creep(){const all=cells(loose),edge=all.filter(p=>at(p).w==null&&near(...p).some(q=>at(q)?.k===THORN));if(all.length<16||!edge.length)return null;const p=edge[Math.random()*edge.length|0],was=at(p);S.g[p[0]][p[1]]=make(THORN);return{p,was}}
// After a linked move every flask left counts down. Returns the blood lost.
function wind(){let lost=0;const dry=[];for(const p of cells(o=>o.k===FLASK))if(--at(p).t<1){lost+=Math.round(S.goal*.08);S.g[p[0]][p[1]]=make(GARLIC);dry.push(p)}
 return{lost,dry}}
const fresh=()=>{const held=cells(o=>o.k===RUBY).length;if(S.rs<S.rn&&held<2&&Math.random()<(held?.08:.35)){S.rs++;return make(RUBY)}return make(rnd())};
function settle(){const foot=S.top+ROWS-1;for(let c=0;c<N;c++){let to=foot,miss=0;const shut=r=>!on(c,r)||stuck(S.g[c][r]);
  for(let r=foot;r>=S.top;r--){if(shut(r)||!S.g[c][r])continue;while(shut(to))to--;const o=S.g[c][r];if(to!==r){S.g[c][to]=o;S.g[c][r]=null;o.dy=r-to}to--}
  for(let r=foot;r>=S.top;r--)if(on(c,r)&&!S.g[c][r]){const o=fresh();o.dy=-(r-S.top+(S.top?2:1)+miss++*.35);S.g[c][r]=o}}
 if(!hasMove())mix()}
// Rubies lying at the foot of their column.
const fallen=()=>cells(o=>o.k===RUBY).filter(([c,r])=>!S.tile[c].some((t,j)=>j>r&&t>=0));
const take=ps=>{for(const p of ps){S.g[p[0]][p[1]]=null;S.rg++}};
// Obstacles still to clear. Only the isle counts them.
const foes=()=>isle(S.night)?cells(stuck).length:0;
// A level can go on below the screen. Each screen has a mark for his BAC, and is passed once that is reached and nothing on it is left to clear.
const stops=(n=S.night)=>level(n).stop||[0],lowest=()=>S.scr>=stops().length-1,mark=(i=S.scr)=>Math.round(S.goal*(level(S.night).at?.[i]??1)),passed=()=>!lowest()&&S.blood>=mark()&&!foes();
// On to the next screen, with more moves in hand. Returns what lay above it, which is gone.
function sink(){const out=[];S.top=stops()[++S.scr];S.mv+=level(S.night).more;S.g.forEach((col,c)=>{for(let r=0;r<S.top;r++)if(col[r]){out.push([[c,r],col[r]]);col[r]=null}});if(!hasMove())mix();return out}
const done=()=>lowest()&&S.blood>=S.goal&&S.rg>=S.rn&&!foes();
// The link worth most among those up to five long, for the idle nudge.
function hint(){let b=null,m=-1;const go=ch=>{const n=ch.length,k=kindOf(ch),v=n<3?-1:n*(n-1)/2*(rate(k)||.5);if(v>m){m=v;b=ch.slice()}if(n<5)for(const p of near(...ch[n-1]))if(canAdd(ch,p)){ch.push(p);go(ch);ch.pop()}};for(const p of cells(loose))go([p]);return b}
const full=()=>Math.max(0,Math.min(1,S.blood/S.goal));
const fangs=left=>left>5?3:left>2?2:1;
/*END*/
