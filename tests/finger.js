// Real touches and a real mouse on the page: each kind of piece, slow and quick, back and forth, off the board, two fingers, a call coming in.
const {chromium}=require('playwright'),fs=require('fs');const file=process.argv[2]||__dirname+'/../dist/index.html',only=process.argv[3];
const src=fs.readFileSync(file,'utf8').replace('const hot=window.claude','window.T={run(c){return eval(c)}};const hot=window.claude');let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
(async()=>{const b=await chromium.launch();await Promise.all(['touch','mouse'].filter(h=>!only||h===only).map(async how=>{const p=await b.newPage({viewport:{width:393,height:750},hasTouch:how==='touch',isMobile:how==='touch'}),er=[];p.on('pageerror',e=>er.push(e.message+e.stack.slice(0,300)));await p.route('http://x.test/',r=>r.fulfill({contentType:'text/html',body:src}));await p.goto('http://x.test/',{waitUntil:'load'});await p.waitForTimeout(500);
const R=c=>p.evaluate(c=>T.run(c),c),cdp=await p.context().newCDPSession(p);await R('met=99;for(const k in POW)told[k]=9;start(1);atlas(false);1');await p.waitForTimeout(1300);
const free=()=>p.waitForFunction(()=>!T.run('busy'),null,{timeout:8000});
const down=q=>how==='mouse'?p.mouse.move(...q).then(()=>p.mouse.down()):cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:q[0],y:q[1]}]}),move=q=>how==='mouse'?p.mouse.move(...q):cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:q[0],y:q[1]}]}),up=()=>how==='mouse'?p.mouse.up():cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
// lays the pieces of one kind on a board where nothing else can join them
const lay=(k,ps,more='')=>R(`(()=>{S.k=[0,1,2,3];S.mv=20;S.goal=1e5;S.blood=lvl=0;S.mud=0;loosen();for(const p of cells(o=>1))S.g[p[0]][p[1]]=make([0,1,2,3,4,5].filter(v=>v!==${k})[(p[0]*2+p[1]*3)%5]);for(const p of ${JSON.stringify(ps)})S.g[p[0]][p[1]]=make(${k});${more};hud();return ${JSON.stringify(ps)}.map(p=>pos(...p))})()`);
const go=async(P,steps)=>{await down(P[0]);let l=P[0];for(const q of P.slice(1)){for(let i=1;i<=steps;i++)await move([l[0]+(q[0]-l[0])*i/steps,l[1]+(q[1]-l[1])*i/steps]);l=q}await p.waitForTimeout(30)};
const chain=[[1,2],[2,3],[3,3],[3,4],[2,5]];
for(const k of[0,1,2,3,4,5]){const P=await lay(k,chain);await go(P,k%2?1:6);const l=await R('link.length');ok(l===5,how+' kind '+k+' linked '+l);const want=await R('pl.gain');await up();await p.waitForTimeout(40);await free();const[mv,bl]=JSON.parse(await R('JSON.stringify([S.mv,S.blood])'));ok(mv===(k===3?20:19),how+' kind '+k+' moves '+mv);ok(Math.abs(bl-want)<.02,how+' kind '+k+' points '+bl+' not '+want);ok(await R('cells(o=>o.w!=null).length')>=1,how+' kind '+k+' leaves a shining piece');await p.waitForTimeout(150)}
// two quick strokes over seven in a row: the finger is reported only at the ends
{const row=[0,1,2,3,4,5,6].map(c=>[c,4]),P=await lay(0,row);await down(P[0]);await move(P[6]);await p.waitForTimeout(20);const l=await R('link.length');ok(l===7,how+' flick linked '+l);await up();await p.waitForTimeout(50);await free();ok(await R('cells(o=>o.w===6).length')===1,how+' seven shine both ways');await p.waitForTimeout(200)}
// back over the last two lets them go
{const P=await lay(1,chain);await go(P,5);await move(P[3]);await move(P[2]);await p.waitForTimeout(20);const l=await R('link.length');ok(l===3,how+' back twice leaves '+l);await up();await p.waitForTimeout(50);await free();ok(await R('S.mv')===19,how+' three count')}
// two pieces are no link
{const P=await lay(0,chain);await go(P.slice(0,2),4);await up();await p.waitForTimeout(60);ok(await R('S.mv===20&&!busy&&!link.length&&S.blood===0'),how+' two pieces do nothing')}
// off the board and back in
{const P=await lay(0,chain);await go(P.slice(0,3),4);await move([5,300]);await move([5,730]);await move(P[3]);await move(P[4]);await p.waitForTimeout(20);const l=await R('link.length');ok(l>=3,how+' off and on again '+l);await up();await p.waitForTimeout(50);await free();ok(await R('S.mv')===19,how+' counted once')}
// starting on the grass does nothing
{await lay(0,chain);await down([200,100]);await move([210,400]);await up();await p.waitForTimeout(40);ok(await R('S.mv===20&&!link.length'),how+' from the grass')}
if(how==='touch'){// the phone takes the touch away
 const P=await lay(0,chain);await go(P,4);await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await p.waitForTimeout(60);ok(await R('S.mv===20&&!link.length&&!drag&&!busy'),'cancelled touch');
 // a second finger lands while the first is on its way
 const Q=await lay(0,chain);await go(Q.slice(0,3),4);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:Q[2][0],y:Q[2][1],id:0},{x:300,y:600,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:Q[3][0],y:Q[3][1],id:0},{x:310,y:610,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(80);await free();ok(await R('!link.length&&!drag'),'two fingers leave nothing hanging')}
// a stroke while the last one is still bursting does nothing, and the next one after it counts
{const P=await lay(0,chain);await go(P,3);await up();await p.waitForTimeout(30);await go(P.slice(0,4),2);await up();await free();ok(await R('S.mv')===19,how+' no link while busy')}
ok(!er.length,how+' errors '+er.join(' | '));}));
console.log(JSON.stringify({checks:n,bad}));await b.close();process.exitCode=bad?1:0})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
