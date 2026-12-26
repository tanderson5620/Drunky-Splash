// The van races, driven by a test driver at four levels of care. race.js map(0-4): what it takes to win, that the road can always be passed, and the buttons
const {page,far}=require('./page');
const race=g=>async({open,ok})=>{const p=await open(far(g*10+4));await p.click('#flag');ok(await p.vis('#card')&&await p.vis('#rgo'),'the card first');
 const r=JSON.parse(await p.run(`(()=>{const out={};sound=false;const go=(see,wobble,seed)=>{grid(${g});R.wait=0;let q=seed,k=0,hits=0,last=0,aim=0;const rnd=()=>(q=q*16807%2147483647)/2147483647;for(;k<60*150&&!R.done;k++){
   if(k%6===0){let best=1e9;for(const l of LANES){let bad=Math.abs(l-R.x)*.3;for(let i=(R.z/SEG|0)+1;i<R.z/SEG+see;i++)for(const o of R.T[i]?.set||[]){if(Math.abs(o.x)>1.3||o.gone)continue;const dx=Math.abs(wander(o)-l);if(o.gift){if(dx<.4)bad-=.5}else if(dx<.7)bad+=3*(1.3-(i-R.z/SEG)/see)}for(const f of R.foes)if(f.z>R.z&&f.z<R.z+3000&&Math.abs(f.x-l)<.5)bad+=.8;if(bad<best){best=bad;aim=l}}if(see&&rnd()>wobble)R.to=aim}
   drive2(1/60);if(R.spin>last)hits++;last=R.spin}return[R.place,+R.t.toFixed(1),hits]};
   out.sharp=[1,2,3,4,5].map(s=>go(36,.1,s*7));out.fair=[1,2,3,4,5].map(s=>go(20,.75,s*7));out.poor=[1,2,3,4,5].map(s=>go(13,.92,s*7));out.none=[go(0,1,3)];return JSON.stringify(out)})()`));
 console.log('map',g+1,Object.entries(r).map(([k,v])=>k+' '+v.map(a=>a.join('/')).join(' ')).join(' | '));
 ok(r.sharp.every(v=>v[0]<3)&&r.sharp.some(v=>v[0]===1),'careful driving wins',JSON.stringify(r.sharp));ok(r.none[0][0]===4,'no steering does not');ok(Object.values(r).flat().every(v=>v[1]>25&&v[1]<100),'neither too short nor too long');
 // through the buttons: a win, the trophy, and back to the map
 await p.run('grid('+g+');1');await p.click('#rgo');ok(await p.vis('#quit')&&!await p.vis('#card'),'under way');await p.run('R.wait=0;R.z=R.end-900;R.v=R.top;1');ok(await p.till("!$('card').hidden",9000),'the card after');ok(await p.txt('#rt')==='You won!'&&await p.run('cups['+g+'].p===1'),'the trophy',await p.txt('#rt'));ok(await p.vis('#rl')&&await p.run('pow.pipe+pow.flush+pow.happy')===1,'first place wins a superpower',await p.txt('#rl'));
 await p.click('#rgo');await p.waitForTimeout(200);ok(await p.run('R.on&&!R.shown'),'again');const x0=await p.run('R.to');await p.run('R.wait=0;1');await p.mouse.move(200,500);await p.mouse.down();await p.mouse.move(260,500,{steps:4});ok(await p.run('R.to')>x0+.2,'the thumb steers');await p.mouse.up();
 await p.click('#quit');ok(await p.vis('#map')&&!await p.vis('#race')&&await p.run("!R&&$('flag').classList.contains('won')"),'back on the map');await p.fresh();ok(await p.run("$('flag').classList.contains('won')"),'the trophy is kept')};
page('race',Object.fromEntries([0,1,2,3,4].map(g=>[g,race(g)])));
