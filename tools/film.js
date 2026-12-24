// film.js file.html outprefix night "setup code" w h dpr len : plays one link with a real pointer and takes pictures along the way, driven by a clock of its own so that every frame is exact.
const {chromium}=require('playwright'),fs=require('fs');const [,,file,out,night='1',setup='1',w='393',h='750',d='2',len='7',times='']=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:+d});const er=[];p.on('pageerror',e=>er.push((e.message+' '+e.stack).slice(0,500)));
const src=fs.readFileSync(file,'utf8').replace('const hot=window.claude','window.T={run(c){return eval(c)}};const hot=window.claude');await p.route('http://x.test/',r=>r.fulfill({contentType:'text/html',body:src}));await p.goto('http://x.test/',{waitUntil:'load'});await p.waitForTimeout(500);
await p.evaluate(n=>T.run(`met=99;dug=true;start(${n});atlas(false);`),+night);await p.waitForTimeout(1500);
await p.evaluate(c=>T.run(c),setup);await p.waitForTimeout(300);
// the longest link up to len
const ch=await p.evaluate(L=>T.run(`(()=>{let best=[];const go=(ch,used)=>{if(ch.length>best.length)best=ch.slice();if(best.length>=${L})return;for(const q of near(...ch[ch.length-1])){const k=key(q);if(used.has(k)||!canAdd(ch,q))continue;used.add(k);ch.push(q);go(ch,used);ch.pop();used.delete(k);if(best.length>=${L})return}};for(const p of cells(loose)){if(at(p).k>=KINDS)continue;go([p],new Set([key(p)]));if(best.length>=${L})break}return best.map(p=>pos(...p))})()`),+len);
console.log('link',ch.length);let n=0;const shot=async()=>{await p.screenshot({path:`${out}${String(n++).padStart(2,'0')}.png`})};
await p.mouse.move(...ch[0]);await p.mouse.down();await p.waitForTimeout(80);await shot();
for(let i=1;i<ch.length;i++){await p.mouse.move(...ch[i],{steps:5});await p.waitForTimeout(60);if(i===ch.length-1||i===2)await shot()}
await p.waitForTimeout(500);await shot();await p.mouse.up();
for(const t of(times||'60,120,120,150,200,250,300,400').split(',')){await p.waitForTimeout(+t);await shot()}
console.log('errors',JSON.stringify(er));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)});
