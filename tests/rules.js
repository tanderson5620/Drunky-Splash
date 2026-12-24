// The rules alone, without a page: every level's shape, what links do and are worth, each obstacle, and a lot of careless play to see that nothing ever breaks.
const fs=require('fs');const src=fs.readFileSync(process.env.FILE||__dirname+'/../dist/index.html','utf8');const L=src.slice(src.indexOf('/*LOGIC*/'),src.indexOf('/*END*/'));
const games=+(process.argv[2]||3);
new Function('G',L+`
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;if(bad<25)console.log('FAIL',m)}};
const all=[...NIGHTS.map((_,i)=>i+1),...ISLES.map((_,i)=>1001+i),...DEEPS.map((_,i)=>2001+i)];
// shapes
for(const q of all){const l=level(q),rows=l.m.length;ok(l.m.every(r=>r.length===7),q+' width');ok(land(q)>1?rows>9:rows===9,q+' height');ok(l.k.length>=4&&l.k.length<=5,q+' kinds');ok(new Set(l.k).size===l.k.length,q+' kinds twice');ok(!l.k.includes(MANGO)||l.k.includes(CAN),q+' mango without lime');
 ok(/^#|^[a-z]/.test(l.m[0]),q);const used=new Set(l.m.join('').replace(/[#.]/g,''));ok(isle(q)||![...used].some(c=>'wskt'.includes(c)),q+' obstacle on a night');ok(!isle(q)||![...used].some(c=>'gr'.includes(c)),q+' '+[...used]);
 if(l.m.join('').includes('k'))ok(l.keg>0,q+' keg');if(l.rub)ok(l.m.join('').split('r').length-1<=l.rub,q+' rubies');
 // every hole is a plain rectangle of grass, away from the corners
 const hole=(c,r)=>l.m[r]?.[c]==='.';for(let r=0;r<rows;r++)for(let c=0;c<7;c++)if(hole(c,r)&&!hole(c-1,r)&&!hole(c,r-1)){let w=1,h=1;while(hole(c+w,r))w++;while(hole(c,r+h))h++;for(let j=0;j<h;j++)for(let i=0;i<w;i++)ok(hole(c+i,r+j),q+' ragged hole');for(let j=0;j<h;j++)ok(!hole(c+w,r+j)&&!hole(c-1,r+j),q+' ragged side');for(let i=0;i<w;i++)ok(!hole(c+i,r+h)&&!hole(c+i,r-1),q+' ragged foot');ok(c>0&&c+w<7&&r>0,q+' hole at the edge '+c+','+r)}
 if(l.stop){ok(l.stop[0]===0&&l.stop.length===l.at.length&&l.at.at(-1)===1,q+' stops');ok(l.stop.at(-1)+9===rows,q+' last screen ends at '+(l.stop.at(-1)+9)+' of '+rows);ok(l.at.every((v,i)=>!i||v>l.at[i-1]),q+' marks');ok(l.more>0,q+' more');for(const s of l.stop)ok(l.stop.length<2||true,'')}
 deal(q);ok(S.ed===29,q+' edition');ok(hasMove(),q+' has a move');for(let c=0;c<7;c++)for(let r=0;r<rows;r++)ok(!!S.g[c][r]===(S.tile[c][r]>=0),q+' cell '+c+','+r);ok(S.goal>0&&S.goal===Math.round(S.goal),q+' goal')}
// what a link is worth and leaves
const blank=(k0=[0,1,2,5])=>{deal(1);S.k=k0;S.goal=1e6;for(let c=0;c<7;c++)for(let r=0;r<9;r++)S.g[c][r]=make(k0[(c+2*r)%k0.length])},lay=(k,ps)=>ps.forEach(p=>S.g[p[0]][p[1]]=make(k)),rowOf=(n,r=4)=>Array.from({length:n},(_,i)=>[i,r]),colOf=(n,c=3)=>Array.from({length:n},(_,i)=>[c,i]);
for(const[k,rate1]of[[0,1],[1,1],[2,2],[3,2],[5,1.12],[4,0]])for(let q=3;q<8;q++){blank();lay(k,rowOf(q));const p=plan(rowOf(q));ok(Math.abs(p.gain-q*(q-1)/2*rate1)<1e-9,'worth '+k+' x'+q+' '+p.gain);ok(q<5?!p.leave:p.leave[1].w===(q>6?6:3)&&p.leave[1].k===k&&p.leave[0][0]===q-1,'leaves '+q);S.mud=1;const m=plan(rowOf(q));ok(Math.abs(m.gain-q*(q-1)/2*rate1*(drink(k)?2:1))<1e-9,'chocolate '+k)}
blank();lay(0,colOf(5));ok(plan(colOf(5)).leave[1].w===0,'a link down leaves a piece that clears down');
// shining both ways
blank();lay(0,rowOf(3));S.g[1][4].w=6;{const p=plan(rowOf(3));ok(p.rays.length===2,'two rays');const want=new Set([...rowOf(7),...Array.from({length:9},(_,r)=>[1,r])].map(key));ok(p.hit.length===want.size&&p.hit.every(q=>want.has(key(q))),'both lines go '+p.hit.length);ok(p.gain===3+2*(want.size-3),'line pieces count 2 each '+p.gain)}
// a shiner on the line of another
blank();lay(0,rowOf(3));S.g[1][4].w=3;S.g[6][4].w=0;{const p=plan(rowOf(3));ok(p.rays.length===2&&p.hit.length===15,'one wakes the other '+p.hit.length);ok(key(p.via.get(key([6,0])))===key([6,4]),'via the second');ok(key(p.via.get(key([5,4])))===key([1,4]),'via the first')}
// garlic, holy water, coffin, web, headstone, keg, thorns
blank();lay(0,rowOf(3));S.g[1][5]=make(GARLIC);S.g[0][3]=make(FLASK);S.g[2][3]=make(COFFIN);{const p=plan(rowOf(3));ok(p.hit.length===5&&p.crack.length===1,'garlic and water burst, coffin cracks');p.crack.forEach(crack);ok(at([2,3]).hp===1,'coffin one hit');p.crack.forEach(crack);ok(at([2,3]).k===S.k[0]&&at([2,3]).w===6,'coffin opens on a heart that shines both ways')}
blank();lay(0,rowOf(3));S.g[1][5].web=1;S.g[0][3]=make(STONE);S.g[5][4]=make(STONE);{let p=plan(rowOf(3));ok(p.crack.length===2,'web and headstone');ok(!canAdd([[0,4]],[1,5]),'no linking into a web');for(let i=0;i<3;i++)crack([0,3]);ok(!S.g[0][3],'three hits');crack([1,5]);ok(!S.g[1][5].web,'web gone')}
blank();lay(0,rowOf(3));S.g[1][5]=make(KEG);S.g[1][5].t=3;S.g[2][6]=make(STONE);{const p=plan(rowOf(3));ok(p.kegs===1&&p.hit.some(q=>key(q)===key([2,6])),'keg takes a headstone along');ok(p.gain>=3+30,'keg bonus')}
blank();lay(0,rowOf(3));S.g[1][5]=make(KEG);S.g[1][5].t=4;{const p=plan(rowOf(3));ok(!p.kegs&&p.tap.length===1&&p.tap[0][1]===3,'keg counts three')}
blank();lay(0,rowOf(3));S.g[1][5]=make(THORN);{ok(plan(rowOf(3)).cut,'cut');const w=creep();ok(w&&S.g[w.p[0]][w.p[1]].k===THORN,'creeps')}
// mango: two limes, no thorn turn; milk: next cans double, then not
blank([0,1,4,3]);{const before=cells(o=>o.k===CAN).length,g=serve(MANGO);ok(g.length===2&&cells(o=>o.k===CAN).length===before+2,'a round is two limes');serve(MILK);ok(S.mud===1,'mud');serve(0);ok(S.mud===1,'mud stays through hearts');serve(GRAPE);ok(S.mud===0,'mud drunk')}
// holy water: 6 turns, 8% of the goal, garlic left
blank();S.goal=200;S.g[0][0]=make(FLASK);{let w;for(let i=0;i<6;i++)w=wind();ok(w.lost===16&&S.g[0][0].k===GARLIC,'dries up '+w.lost)}
ok(bac(S.goal)===target(),'bac');
// figures: every label on a can
ok(ABV[CAN]===12.5&&ABV[MANGO]===12.5&&ABV[GRAPE]===7,'labels');
// careless play
const whole=q=>{for(let c=0;c<7;c++)for(let r=S.top;r<S.top+9;r++){const o=S.g[c][r];if(S.tile[c][r]>=0&&!o)return 'empty '+c+','+r;if(S.tile[c][r]<0&&o)return 'on grass '+c+','+r;if(o&&(o.k==null||o.k<0||o.k>18))return 'odd kind';if(o?.k<KINDS&&!S.k.includes(o.k)&&o.k!==CAN&&o.w!==6)return 'kind '+o.k+' not in '+S.k}return ''};
let moves=0,wins=0,sunk=0,left=0,plays=0;for(const q of all)for(let i=0;i<G;i++){deal(q);plays++;let guard=0;while(S.mv>0&&!done()&&guard++<400){ok(hasMove(),q+' has a move');const start=cells(loose).filter(p=>true),ch=[];for(let t=0;t<60&&ch.length<3;t++){ch.length=0;ch.push(start[Math.random()*start.length|0]);for(let z=Math.random()*9;z>0;z--){const a=near(...ch.at(-1)).filter(p=>canAdd(ch,p));if(!a.length)break;ch.push(a[Math.random()*a.length|0])}}
  if(ch.length<3){const h=hint();ok(h&&h.length>2,q+' hint');ch.length=0;ch.push(...h)}
  const tool=Math.random()<.05,p=tool?chop(['moon','cleaver','bite'][Math.random()*3|0],ch[0]):plan(ch);moves++;ok(p.hit.every(v=>p.via.has(key(v))||tool||ch.some(z=>key(z)===key(v))),q+' every piece has a cause');ok(p.gain>=0&&Number.isFinite(p.gain),'gain');ok(new Set(p.hit.map(key)).size===p.hit.length,'twice');ok(!p.hit.some(v=>at(v).k===RUBY),'ruby never bursts');
  for(const v of p.hit)S.g[v[0]][v[1]]=null;p.crack.forEach(crack);for(const[v,z]of p.tap){at(v).t-=z;ok(at(v).t>0,q+' keg below 1')}S.blood+=p.gain;if(!tool){if(p.kind!==MANGO)S.mv--;if(!done()){const w=wind();S.blood=Math.max(0,S.blood-w.lost);serve(p.kind);if(!p.cut&&p.kind!==MANGO)creep()}if(p.leave)S.g[p.leave[0][0]][p.leave[0][1]]=p.leave[1]}
  settle();for(let f;(f=fallen()).length;){take(f);settle()}const w=whole(q);ok(!w,q+' '+w);for(const o of S.g.flat())if(o){o.dy=0;o.v=0}if(passed()){sink();sunk++;const w=whole(q);ok(!w,q+' after sinking '+w)}ok(S.rg<=S.rn,'rubies')}if(done())wins++;left+=S.mv}
console.log(JSON.stringify({checks:n,bad,plays,moves,wins,sunk}));process.exitCode=bad?1:0`)(games);
