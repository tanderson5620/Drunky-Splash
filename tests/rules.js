// The rules alone, without a page: every level's shape, what links do and are worth, each obstacle, and a lot of careless play to see that nothing ever breaks. rules.js games
const fs=require('fs'),src=fs.readFileSync(__dirname+'/../src/logic.js','utf8'),L=src.slice(src.indexOf('/*LOGIC*/'),src.indexOf('/*END*/')),games=+(process.argv[2]||3);
new Function('G',L+`
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;if(bad<25)console.log('FAIL',m)}};
const all=LEVELS.map((_,i)=>i+1),MIX={},SHAPES=[];ok(LAST===MAPS*10&&MAPS>5,'ten levels to a map');
// shapes
for(const q of all){const l=level(q),rows=l.m.length,text=l.m.join('');ok(l.m.every(r=>r.length===7),q+' width');ok(l.stop?rows>9:rows===9,q+' height');ok(l.k.length>=4&&l.k.length<=5,q+' kinds');ok(new Set(l.k).size===l.k.length,q+' kinds twice');ok(!l.k.includes(MANGO)||l.k.includes(CAN),q+' mango without lime');ok(/^[#.gchrwskt]+$/.test(text),q+' odd sign');
 ok(!text.includes('k')===!l.keg,q+' keg');ok(!text.includes('r')===!l.rub,q+' poops');if(l.rub)ok(text.split('r').length-1<=l.rub,q+' too many poops');
 (MIX[land(q)]??=new Set()).add(l.stop?'deep':l.rub?'clog':/[wskt]/.test(text)?'obstacles':l.dirt?'grime':l.belt?'belt':'plain');
 // no two boards alike: at least three cells apart, one screen against another
 for(const a of stops(q)){const o=l.m.slice(a,a+9).join('').replace(/[^.]/g,'#');for(const[p,v]of SHAPES)ok([...o].filter((ch,i)=>ch!==v[i]).length>2,q+' looks like '+p);SHAPES.push([q,o])}
 if(l.dirt){ok(l.dirt.length===rows&&l.dirt.every(r=>/^[012]{7}$/.test(r)),q+' grime rows');ok(l.dirt.every((r,j)=>[...r].every((v,c)=>v==='0'||l.m[j][c]!=='.')),q+' grime on grass')}
 for(const b of belts(q)){ok(new Set(b.map(key)).size===b.length,q+' belt crosses itself');b.forEach((p,i)=>{const z=b[(i+1)%b.length];ok(l.m[p[1]]?.[p[0]]&&l.m[p[1]][p[0]]!=='.'&&Math.abs(p[0]-z[0])+Math.abs(p[1]-z[1])===1,q+' belt broken at '+p)})}
 if(l.stop){ok(l.stop[0]===0&&l.stop.length===l.at.length&&l.at.at(-1)===1,q+' stops');ok(l.stop.at(-1)+9===rows,q+' last screen ends at '+(l.stop.at(-1)+9)+' of '+rows);ok(l.at.every((v,i)=>!i||v>l.at[i-1]),q+' marks');ok(l.more>0,q+' more')}
 deal(q);ok(S.ed===31&&S.lv===q,q+' edition');ok(hasMove(),q+' has a move');for(let c=0;c<7;c++)for(let r=0;r<rows;r++)ok(!!S.g[c][r]===(S.tile[c][r]>=0),q+' cell '+c+','+r);ok(S.goal>0&&S.goal===Math.round(S.goal),q+' goal');ok(q===1||target(q)>=target(q-1),q+' BAC goes up')}
for(const g in MIX)ok(MIX[g].size>(g==='7'?1:2),'map '+g+' mixes its levels: '+[...MIX[g]]);ok(target(1)===.08&&target(50)===.4,'from 0.08 to 0.40, and on');ok([10,20,30,40,50].every(boss)&&!boss(9)&&place(10)===10&&land(10)===0&&land(11)===1&&place(11)===1,'ten to a map');
// grime and belts
deal(31);{let g=grimy();ok(g>0,'grime counts');const dark=cells(()=>true).find(([c,r])=>S.gr[c][r]===2);ok(wash(dark)&&grimy()===g&&wash(dark)&&grimy()===g-1&&!wash(dark),'dark grime takes two')}
deal(15);{const b=belts()[0],was=b.map(at),n=roll();ok(n.length===b.length&&b.every((p,i)=>at(p)===was[(i||b.length)-1]||S.g.flat().includes(was[i])),'the belt moves on by one');ok(hasMove(),'and leaves a move')}
// what a link is worth and leaves
const blank=(k0=[0,1,2,5])=>{deal(1);S.k=k0;S.goal=1e6;for(let c=0;c<7;c++)for(let r=0;r<9;r++)S.g[c][r]=make(k0[(c+2*r)%k0.length])},lay=(k,ps)=>ps.forEach(p=>S.g[p[0]][p[1]]=make(k)),rowOf=(n,r=4)=>Array.from({length:n},(_,i)=>[i,r]),colOf=(n,c=3)=>Array.from({length:n},(_,i)=>[c,i]);
for(const[k,rate1]of[[0,1],[1,1],[2,2],[3,2],[5,1.12],[4,.736]])for(let q=3;q<8;q++){blank();lay(k,rowOf(q));const p=plan(rowOf(q));ok(Math.abs(p.gain-q*(q-1)/2*rate1)<1e-9,'worth '+k+' x'+q+' '+p.gain);ok(q<5?!p.leave:p.leave[1].w===(q>6?6:3)&&p.leave[1].k===k&&p.leave[0][0]===q-1,'leaves '+q);S.rita=1;const m=plan(rowOf(q));ok(Math.abs(m.gain-q*(q-1)/2*rate1*(cutwater(k)?2:1))<1e-9,'after a Corona '+k)}
blank();lay(0,colOf(5));ok(plan(colOf(5)).leave[1].w===0,'a link down leaves a piece that clears down');
// shining both ways
blank();lay(0,rowOf(3));S.g[1][4].w=6;{const p=plan(rowOf(3));ok(p.rays.length===2,'two rays');const want=new Set([...rowOf(7),...Array.from({length:9},(_,r)=>[1,r])].map(key));ok(p.hit.length===want.size&&p.hit.every(q=>want.has(key(q))),'both lines go '+p.hit.length);ok(p.gain===3+2*(want.size-3),'line pieces count 2 each '+p.gain)}
// a shiner on the line of another
blank();lay(0,rowOf(3));S.g[1][4].w=3;S.g[6][4].w=0;{const p=plan(rowOf(3));ok(p.rays.length===2&&p.hit.length===15,'one wakes the other '+p.hit.length);ok(key(p.via.get(key([6,0])))===key([6,4]),'via the second');ok(key(p.via.get(key([5,4])))===key([1,4]),'via the first')}
// toilet roll, coffee, toolbox, web, toilet, keg, thorns
blank();lay(0,rowOf(3));S.g[1][5]=make(ROLL);S.g[0][3]=make(COFFEE);S.g[2][3]=make(BOX);{const p=plan(rowOf(3));ok(p.hit.length===5&&p.crack.length===1,'roll and coffee burst, toolbox cracks');p.crack.forEach(crack);ok(at([2,3]).hp===1,'toolbox one hit');p.crack.forEach(crack);ok(at([2,3]).k===S.k[0]&&at([2,3]).w===6,'toolbox opens on a heart that shines both ways')}
blank();lay(0,rowOf(3));S.g[1][5].web=1;S.g[0][3]=make(TOILET);S.g[5][4]=make(TOILET);{let p=plan(rowOf(3));ok(p.crack.length===2,'web and toilet');ok(!canAdd([[0,4]],[1,5]),'no linking into a web');for(let i=0;i<3;i++)crack([0,3]);ok(!S.g[0][3],'three hits');crack([1,5]);ok(!S.g[1][5].web,'web gone')}
blank();lay(0,rowOf(3));S.g[1][5]=make(KEG);S.g[1][5].t=3;S.g[2][6]=make(TOILET);{const p=plan(rowOf(3));ok(p.kegs===1&&p.hit.some(q=>key(q)===key([2,6])),'keg takes a toilet along');ok(p.gain>=3+30,'keg bonus')}
blank();lay(0,rowOf(3));S.g[1][5]=make(KEG);S.g[1][5].t=4;{const p=plan(rowOf(3));ok(!p.kegs&&p.tap.length===1&&p.tap[0][1]===3,'keg counts three')}
blank();lay(0,rowOf(3));S.g[1][5]=make(THORN);{ok(plan(rowOf(3)).cut,'cut');const w=creep();ok(w&&S.g[w.p[0]][w.p[1]].k===THORN,'creeps')}
// poops: nothing bursts them, they fall, and only the foot of a column flushes them
deal(8);{const p0=cells(o=>o.k===POOP);ok(p0.length===2&&S.rn===2,'two poops');ok(!fallen().length,'none at the drain yet');const p=p0[0],s=chop('pipe',p);ok(!s.hit.some(q=>at(q).k===POOP)&&!s.crack.some(q=>at(q).k===POOP),'a burst pipe leaves it alone');S.g[p[0]][p[1]]=make(0);S.g[p[0]][8]=make(POOP);const f=fallen();ok(f.length===1&&f[0][1]===8,'over the drain');take(f);ok(S.rg===1&&!S.g[p[0]][8],'gone');settle();ok(S.g[p[0]][8],'and the column closes up');S.blood=S.goal;ok(!done(),'one still up there');S.rg=2;ok(done(),'clear')}
// superpowers
blank();{ok(chop('wrench',[3,4]).hit.length===9,'wrench takes nine');ok(chop('pipe',[3,4]).hit.length===15,'burst pipe takes a row and a column');const k=at([3,4]).k;ok(chop('flush',[3,4]).hit.length===cells(o=>o.k===k).length,'flush takes one kind')}
// mango: two limes, no thorn turn; Corona: the next Cutwaters double, then not
blank([0,1,4,3]);{const before=cells(o=>o.k===CAN).length,g=serve(MANGO);ok(g.length===2&&cells(o=>o.k===CAN).length===before+2,'a round is two limes');serve(CORONA);ok(S.rita===1,'coronarita');serve(0);ok(S.rita===1,'it waits through hearts');serve(CORONA);ok(S.rita===1,'and through more Coronas');serve(GRAPE);ok(S.rita===0,'drunk')}
// coffee: 6 turns, 8% of the goal, a toilet roll left
blank();S.goal=200;S.g[0][0]=make(COFFEE);{let w;for(let i=0;i<6;i++)w=wind();ok(w.lost===16&&S.g[0][0].k===ROLL,'sobers him up '+w.lost)}
deal(1);ok(bac(S.goal)===target(),'bac');ok(ABV[CAN]===12.5&&ABV[MANGO]===12.5&&ABV[GRAPE]===7&&ABV[CORONA]===4.6,'labels');ok(plungers(6)===3&&plungers(5)===2&&plungers(3)===2&&plungers(2)===1,'plungers');
// careless play
const whole=q=>{for(let c=0;c<7;c++)for(let r=S.top;r<S.top+9;r++){const o=S.g[c][r];if(S.tile[c][r]>=0&&!o)return 'empty '+c+','+r;if(S.tile[c][r]<0&&o)return 'on grass '+c+','+r;if(o&&(o.k==null||o.k<0||o.k>18))return 'odd kind';if(o?.k<KINDS&&!S.k.includes(o.k)&&o.k!==CAN&&o.w!==6)return 'kind '+o.k+' not in '+S.k}return ''};
let moves=0,wins=0,sunk=0,left=0,plays=0,flushed=0;for(const q of all)for(let i=0;i<G;i++){deal(q);plays++;let guard=0;while(S.mv>0&&!done()&&guard++<400){ok(hasMove(),q+' has a move');const start=cells(loose),ch=[];for(let t=0;t<60&&ch.length<3;t++){ch.length=0;ch.push(start[Math.random()*start.length|0]);for(let z=Math.random()*9;z>0;z--){const a=near(...ch.at(-1)).filter(p=>canAdd(ch,p));if(!a.length)break;ch.push(a[Math.random()*a.length|0])}}
  if(ch.length<3){const h=hint();ok(h&&h.length>2,q+' hint');ch.length=0;ch.push(...h)}
  const tool=Math.random()<.05,p=tool?chop(['pipe','wrench','flush'][Math.random()*3|0],ch[0]):plan(ch);moves++;ok(p.hit.every(v=>p.via.has(key(v))||tool||ch.some(z=>key(z)===key(v))),q+' every piece has a cause');ok(p.gain>=0&&Number.isFinite(p.gain),'gain');ok(new Set(p.hit.map(key)).size===p.hit.length,'twice');ok(!p.hit.some(v=>at(v).k===POOP),'poop never bursts');
  for(const v of p.hit)S.g[v[0]][v[1]]=null;p.crack.forEach(crack);for(const[v,z]of p.tap){at(v).t-=z;ok(at(v).t>0,q+' keg below 1')}S.blood+=p.gain;if(!tool){if(p.kind!==MANGO)S.mv--;if(!done()){const w=wind();S.blood=Math.max(0,S.blood-w.lost);serve(p.kind);if(!p.cut&&p.kind!==MANGO)creep()}if(p.leave)S.g[p.leave[0][0]][p.leave[0][1]]=p.leave[1]}
  settle();for(let f;(f=fallen()).length;){flushed+=f.length;take(f);settle()}const w=whole(q);ok(!w,q+' '+w);for(const o of S.g.flat())if(o){o.dy=0;o.v=0}if(passed()){sink();sunk++;const w=whole(q);ok(!w,q+' after sinking '+w)}ok(S.rg<=S.rn,'poops')}if(done())wins++;left+=S.mv}
ok(flushed>0&&sunk>0,'poops flushed and screens passed');console.log(JSON.stringify({test:'rules',checks:n,bad,plays,moves,wins,sunk,flushed}));process.exitCode=bad?1:0`)(games);
