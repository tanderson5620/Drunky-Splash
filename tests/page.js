// What the page tests share: a browser, the built game with a way in (run), a finger, and the counting. FILE=other.html tests another build.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const hook=f=>fs.readFileSync(f,'utf8').replace('const hot=window.claude','window.T={run(c){return eval(c)}};const hot=window.claude'),FILE=process.env.FILE||path.join(__dirname,'../dist/index.html');
// Somebody who has got as far as level n and has seen every card.
const far=(n,more={})=>({'splash-road':{lv:n,top:n,seen:n,met:'drhwsktmbo',best:Object.fromEntries(Array.from({length:n-1},(_,i)=>[i+1,1+i%3])),...more}});
async function page(name,parts,only=process.argv[2]){
 const b=await chromium.launch(),er=[];let n=0,bad=0;const ok=(c,m,x='')=>{n++;if(!c){bad++;console.log('BAD ',m,x)}};
 const open=async(store={},o={},src=hook(FILE),init)=>{const c=await b.newContext({viewport:{width:393,height:750},...o}),box={src};await c.route('http://x.test/',r=>r.fulfill({contentType:'text/html',body:box.src}));const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push((e.message+' '+e.stack).slice(0,400)));p.box=box;
  if(init)await p.addInitScript(...init);await p.addInitScript(s=>{try{if(localStorage.zz)return;localStorage.zz=1;for(const k in s)localStorage[k]=typeof s[k]==='string'?s[k]:JSON.stringify(s[k])}catch{}},store);
  p.run=c=>p.evaluate(c=>T.run(c),c);p.vis=q=>p.evaluate(q=>{const e=document.querySelector(q);return!!e&&!e.hidden&&e.getClientRects().length>0},q);p.txt=q=>p.evaluate(q=>document.querySelector(q).innerText.replace(/\s+/g,' ').trim(),q);p.till=(c,t=9000)=>p.waitForFunction(c=>T.run(c),c,{timeout:t}).then(()=>true,()=>false);
  p.put=(k,ps)=>p.run(`for(const q of ${JSON.stringify(ps)})S.g[q[0]][q[1]]=make(${k});dirty=true;1`);p.at=async ps=>JSON.parse(await p.run(`JSON.stringify(${JSON.stringify(ps)}.map(q=>pos(...q)))`));
  p.swipe=async ps=>{const P=await p.at(ps);await p.mouse.move(...P[0]);await p.mouse.down();for(const q of P.slice(1))await p.mouse.move(...q,{steps:4});await p.mouse.up()};
  p.finger=async()=>{const s=await c.newCDPSession(p),send=(type,...q)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:q.map(([x,y],id)=>({x,y,id}))});return{down:(...q)=>send('touchStart',...q),move:(...q)=>send('touchMove',...q),up:()=>send('touchEnd'),cancel:()=>send('touchCancel')}};
  p.enter=async()=>{await p.click('#play');if(await p.vis('#jim')){await p.waitForTimeout(150);await p.click('#jgo');await p.till("$('jim').hidden",4000)}};
  p.fresh=async(w=700)=>{await p.goto('http://x.test/',{waitUntil:'load'});await p.waitForTimeout(w);if(!o.home&&await p.vis('#home')){await p.click('#enter',{force:true});await p.waitForTimeout(400)}};await p.fresh();return p};
 await Promise.all(Object.entries(parts).filter(([k])=>!only||only.split(',').includes(k)).map(([k,f])=>f({open,ok,b,er}).catch(e=>{bad++;console.log('STOPPED',k,e.stack.slice(0,500))})));
 console.log(JSON.stringify({test:name+(only?' '+only:''),checks:n,bad,errors:er}));await b.close();process.exitCode=bad||er.length?1:0}
module.exports={page,far,hook,FILE};
