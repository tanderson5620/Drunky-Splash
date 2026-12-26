// What the bar at the top says. The bar itself moves when a drop reaches him; the rest waits for the end of the burst.
const goalText=()=>{const v=lowest()?target():bac(mark());return v.toFixed(Math.abs(v*100-Math.round(v*100))<.03?2:3)},reached=v=>(Math.min(Math.floor(bac(v)*1000+1e-6),v<mark()?Math.round(goalText()*1000)-1:1e9)/1000).toFixed(3);
let mood=-1;
function gauge(){const v=Math.min(lvl,S.goal),q=unit(v/S.goal),m=q<.25?0:q<.6?1:q<1?2:3;$('pc').textContent=reached(v);$('wave').style.transform=`translateX(${100*q-100}%)`;$('bar').setAttribute('aria-valuenow',Math.round(q*100));if(m!==mood){if(m>mood&&v)hic();mood=m;const f=$('face'),c=portrait(m,.5*Math.min(3,devicePixelRatio||1));f.width=c.width;f.height=c.height;f.getContext('2d').drawImage(c,0,0);free(c)}}
const hic=()=>{tone('square',430,900,.06,.07,.06);tone('triangle',430,900,.06,.09,.12)};
// What the link in hand would add, shown pale on the bar before it is let go.
const ghost=()=>{const g=$('ghost');g.style.transform=link.length>2&&pl?`translateX(${100*unit((S.blood+pl.gain)/S.goal)-100}%)`:''};
// Whatever has to go before a level is won, as little signs with how many are left of each.
const CHIP={w:['web','<circle cx="12" cy="12" r="11.500" fill="#43336f"/><path fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" d="M12 1.500V22.500M1.500 12H22.500M4.600 4.600L19.400 19.400M19.400 4.600L4.600 19.400M12 6.500Q13.500 9 16 8Q15 10.500 17.500 12Q15 13.500 16 16Q13.500 15 12 17.500Q10.500 15 8 16Q9 13.500 6.500 12Q9 10.500 8 8Q10.500 9 12 6.500z"/>'],
s:['toilet','<path fill="#fff" stroke="#3d5670" stroke-width="1.800" stroke-linejoin="round" d="M5 2H19V9H5zM4 10H20Q20 17 14.500 18.500V22H9.500V18.500Q4 17 4 10z"/><ellipse cx="12" cy="11.500" rx="6" ry="2.300" fill="#29b4f2"/>'],
k:['keg','<path fill="#c0701f" stroke="#3d1804" stroke-width="2" d="M5 4Q1.500 12 5 21Q12 23 19 21Q22.500 12 19 4z"/><path fill="none" stroke="#dbe6ee" stroke-width="2.800" d="M3.500 10Q12 12 20.500 10M3.500 17.500Q12 19.500 20.500 17.500"/><path fill="#fff6d8" stroke="#3d1804" stroke-width="1.500" d="M4 6Q3 1.500 8 2.500Q12 0 16 2.500Q21 1.500 20 6Q16 8 12 6.500Q8 8 4 6z"/>'],
t:['thorn bush','<path fill="#86306a" stroke="#22091f" stroke-width="1.600" stroke-linejoin="round" d="M12 1L14.500 6.500L20.500 4L18 10L23 13L17.500 15.500L19 21.500L13.500 18.500L10 23L8.500 17.500L2.500 18.500L5.500 13L1 8.500L7 7.500L8 2.500z"/><circle cx="12" cy="12" r="4.300" fill="#ff9cc6"/>'],
m:['grime spot','<path fill="#484759" stroke="#262536" stroke-width="1.600" stroke-linejoin="round" d="M4 3Q8 1 12 3T20 3Q23 8 21 12T20 20Q15 23 12 21T4 20Q1 16 3 12T4 3z"/><circle cx="8" cy="9" r="2" fill="#9496a6"/><circle cx="15.500" cy="13" r="2.600" fill="#9496a6"/><circle cx="9" cy="16.500" r="1.500" fill="#9496a6"/>'],
r:['poop','<path fill="#a8642c" stroke="#3a1905" stroke-width="1.600" stroke-linejoin="round" d="M12 1.500C15.500 2.500 17 5 15.800 7.300C18.500 7.600 19.600 10 18.500 12.300C21.500 12.800 23 15.500 22 18.500C21 21.500 18 22.300 12 22.300S3 21.500 2 18.500C1 15.500 2.500 12.800 5.500 12.300C4.400 10 5.500 7.600 8.200 7.300C8.500 5 11.500 4.500 12 1.500z"/><circle cx="8.800" cy="12.800" r="2.300" fill="#fff"/><circle cx="15.200" cy="12.800" r="2.300" fill="#fff"/><circle cx="9.300" cy="13" r="1.100" fill="#1d0d03"/><circle cx="14.700" cy="13" r="1.100" fill="#1d0d03"/><path fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" d="M8.500 17.500Q12 20 15.500 17.500"/>']};
const plenty=(k,n)=>n+' '+CHIP[k][0]+(n===1?'':k==='t'?'es':'s'),planned=(n,a=0,b=99)=>{const all=level(n).m.slice(a,b).join('');return[...['w','s','k','t'].map(k=>[k,all.split(k).length-1]),['m',(level(n).dirt||[]).slice(a,b).join('').replace(/0/g,'').length]].filter(v=>v[1])};
const chips=list=>list.map(([k,n])=>`<i class="chip"><svg viewBox="0 0 24 24" aria-hidden="true">${CHIP[k][1]}</svg>${n||'<svg class="ok" viewBox="0 0 12 12" aria-hidden="true"><path fill="none" stroke="#1f8a2a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M1.500 6.500L4.800 9.700L10.500 2.500"/></svg>'}</i>`).join('');
const standing=()=>[...planned(S.lv,S.top,S.top+ROWS).map(([k])=>[k,k==='m'?grimy():cells(o=>k==='w'?o.web:o.k===MARK[k]).length]),...(S.rn?[['r',S.rn-S.rg]]:[])];
function hud(){if(calm)lvl=S.blood;gauge();const at=level(S.lv).at||[],now=standing();$('marks').innerHTML=at.slice(0,-1).map((v,i)=>`<b${i<S.scr?' class="by"':''} style="left:${v*100}%"></b>`).join('');$('goal').textContent=goalText();$('mv').textContent=S.mv;$('moves').classList.toggle('low',S.mv<=5);
 $('ob').hidden=!now.length;$('ob').innerHTML=chips(now);$('ob').classList.toggle('many',now.length>1);$('side').classList.toggle('full',now.length>2);$('ob').setAttribute('aria-label','Still to clear: '+(now.filter(v=>v[1]).map(v=>plenty(...v)).join(', ')||'nothing'));tools();dirty=true}
const pts=v=>bac(v).toFixed(3).replace(/^0/,'');
// What is kept on the phone.
const store=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}},recall=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{}};
// A word on the lawn. It goes by itself, unless ms is 0. once: things worth saying only the first two times.
let hushing;const told=recall('splash-told')||{};
function tell(text,ms=4600){const t=$('tip');clearTimeout(hushing);if(text)t.textContent=text;t.classList.toggle('on',!!text);if(text&&ms)hushing=setTimeout(()=>t.classList.remove('on'),ms)}
function once(id,text,ms){if((told[id]|0)>1)return false;told[id]=(told[id]|0)+1;store('splash-told',told);tell(text,ms);return true}
// One to three plungers for every level won.
const GRIP='M11 1.500Q13 .3 15 1.500V17H11z',CUPS='M13 15Q20.500 15.500 21.500 23.500Q25 24.500 25 29Q25 33.500 13 33.500T1 29Q1 24.500 4.500 23.500Q5.500 15.500 13 15z',PLUNGE=GRIP+CUPS,cupOf=g=>`<svg class="cup${g?' got':''}" viewBox="-1 -1 28 36" aria-hidden="true"><path class="grip" d="${GRIP}"/><path d="${CUPS}"/></svg>`,row=n=>[1,2,3].map(i=>cupOf(i<=n)).join('');
// best: plungers by level. upto: the first level not yet won. seen: how far the land has risen. kept: a level left half played. met: the cards already shown.
let best={},upto=1,seen=1,kept=null,met='';
const art=k=>$(k).querySelector('svg').outerHTML;
// Steps of lawn, earth and stone, a piece on each: the way down.
function steps(){for(const[a,b,w,f,l,t]of [[-152,-4,98,'#9ac943','#5c8c18',0],[-50,17,100,'#a06a3a','#4a2a12',1],[54,38,100,'#8d93b4','#3a3f5e',2]]){x.beginPath();x.roundRect(a,b,w,70-b,[12,12,0,0]);x.fillStyle=l;x.fill();x.beginPath();x.roundRect(a+3,b+3,w-6,70-b,[10,10,0,0]);x.fillStyle=t?f:'#7a4d28';x.fill();if(!t){x.beginPath();x.roundRect(a-3,b-3,w+6,17,8);x.fillStyle=f;x.fill()}else for(let i=0;i<5;i++)el(a+14+i*w*.18,b+18+i%2*16,6,4.500,'rgba(255,255,255,.22)');x.save();x.translate(a+w/2,b-27);x.scale(.6,.6);[()=>ART[2](),()=>ART[0](),()=>ART[5]()][t]?.();x.restore()}}
// The clog: a poop on its way round the bend and down the drain.
function clog(){x.save();x.translate(-52,-14);x.scale(.86,.86);ART[13]();x.restore();for(const[w,f]of[[13,'#1c3a50'],[8,'#6fd0ff']]){P('M2-26Q48-34 56-2','',f,w);P('M40-12L57 4L70-14','',f,w)}grate(58,42,92)}
// The first time something new turns up, a card shows it and says how to deal with it.
const MEET={
d:['Going down','Get his BAC up to the mark on the bar and the ground gives way. The board slides down to a new screen, and you get more moves.',steps],
r:['The clog','Poop in the pipes. Clear the pieces under each one so it drops to the drain and gets flushed. Clear the clog and get him drunk to win.',clog],
h:['Coffee','Its number drops by 1 with every move. At 0 it sobers him up. Burst anything beside it to smash it.',()=>ART[11]()],
w:['Webs','A web holds its piece still. Burst anything beside it to tear it. Clear every web and get him drunk to win.',()=>{ART[0]();web()},()=>{ART[2]();web()},()=>{ART[1]();web()}],
s:['Toilets','They never move. Burst pieces beside one three times to break it.',()=>loo(0),()=>loo(1),()=>loo(2)],
k:['Kegs','Each piece you burst beside a keg knocks 1 off its number. At 0 it blows up, takes everything around it and raises his BAC.',keg],
t:['Thorns','After every move they take over another piece, unless you cut some. Burst anything beside them.',()=>bramble(0),()=>bramble(1),()=>bramble(2)],
m:['Grime','Burst pieces on top of the grey to scrub it off. Dark grey takes two. Scrub it all and get him drunk to win.',()=>{slab('#eec7a1','#d59e70');ART[1]()},()=>{slab('#9496a6','#6c6e7e');ART[2]()},()=>{slab('#484759','#262536');ART[0]()}],
b:['Conveyor belts','After every turn the belt moves everything on it one step along the arrows. Plan ahead.',()=>{P('M-160 0H160','','#4a5666',112);P('M-160 0H160','','#8492a4',100);for(const a of[-112,-37,37,112])for(const b of[-26,0,26])P(`M${a-6} ${b-10}L${a+6} ${b}L${a-6} ${b+10}`,'','#ffd23f',8);for(const[i,k]of[0,2,1].entries()){x.save();x.translate(i*75-75,0);x.scale(.62,.62);ART[k]();x.restore()}}]};
const slab=(f,e)=>{x.beginPath();x.roundRect(-58,-60,116,122,16);x.fillStyle=e;x.fill();x.beginPath();x.roundRect(-58,-60,116,115,16);x.fillStyle=f;x.fill()};
const inside=n=>{const all=level(n).m.join('');return Object.keys(MEET).filter(k=>k==='d'?stops(n)[1]:k==='m'?level(n).dirt:k==='b'?level(n).belt:all.includes(k))};
function meet(n){const k=inside(n).find(k=>!met.includes(k));$('meet').hidden=!k;if(!k)return false;const[name,text,...list]=MEET[k],g=$('mug').getContext('2d'),was=x,num=k==='k'?level(n).keg:k==='h'?FUSE:0;g.clearRect(0,0,702,252);x=g;
 list.forEach((f,i)=>{g.save();g.translate(351+(i-(list.length-1)/2)*230,126);g.scale(1.920,1.920);f();if(num){g.font=`600 ${k==='h'?48:56}px Outfit,sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=13;g.strokeStyle='#3d1804';g.strokeText(num,0,32);g.fillStyle='#fff';g.fillText(num,0,32)}g.restore()});x=was;$('mt').textContent=name;$('mp').textContent=text;$('mk').dataset.k=k;setTimeout(()=>$('mk').focus({preventScroll:true}));return true}
// A win is written down the moment it happens, before the last call plays out, so that leaving early never loses it.
let won=null;
function record(){const n=S.lv,f=plungers(Math.max(0,S.mv-S.xt)),old=best[n]||0,loot=[],first=n===upto;unbank();if(!old&&giftOf(n))loot.push(giftOf(n));for(const k of loot)pow[k]=Math.min(MOST,pow[k]+1);keepPow();if(f>old)best[n]=f;upto=Math.max(upto,Math.min(LAST,n+1));keep();won={f,old,loot,first}}
// The last card. After a win he dances on it.
const CROWN=['Final exam passed','Castle cleared','Basement drained','Motion carried','Topped out'],FORGET=['that pop quiz','that endless pipe maze','the smell of that basement','the minutes of the last meeting','forty floors of risers'];
function show(win){tell('');if(win&&!won)record();if(!win)unbank();const n=S.lv,{f,old,loot,first}=win?won:{f:0,old:0,loot:[]},g=land(n),big=win&&boss(n),next=big&&n<LAST?THEME[g+1].name:'';won=null;if(win){tools();loot.forEach(gleamOn);chord();for(const[i,n]of[7,9,11,14].entries())bell(pitch(n)/2,.35+i*.12,.8,.07)}
 $('alt').hidden=win;$('share').hidden=!win||!SHARE;$('share').textContent='Share';const kinds=[...new Set(loot)];$('loot').hidden=!loot.length;$('loot').innerHTML=kinds.map(k=>`<i data-p="${k}">${art(k)}</i>`).join('')+`<span>${kinds.map(k=>POW[k].name+(loot.filter(v=>v===k).length>1?' ×2':'')).join(' and ')} earned</span>`;const spare=!win&&!S.mv?pow.round?'round':Object.keys(POW).find(k=>pow[k]):null;$('more').hidden=!spare;$('more').textContent=spare==='round'?'One more round: 3 moves':'Use a superpower';
 $('over').classList.toggle('lost',!win);$('rate').hidden=!win;$('rate').innerHTML=row(f);$('rate').setAttribute('aria-label',f+' of 3 plungers');
 const need=mark(),left=foes(),low=S.blood<need,deep=stops()[1]?` on screen ${S.scr+1} of ${stops().length}`:'';$('oh').textContent=win?big?CROWN[g]:'Absolutely hammered':low?'Still too sober':'So close';
 $('op').textContent=win?`He hit ${target().toFixed(2)} with ${S.mv} move${S.mv===1?'':'s'} to spare. ${big&&first&&next?next+' is open.':big&&n===LAST?'That was the last level. You cleared the whole road.':f>2?'He loves you, man.':f>old&&old?'That beats your last visit.':`Finish with ${f>1?6:3} left for another plunger.`}`
  :low?`He only reached ${reached(S.blood)}${deep}. He needs ${goalText()} to ${lowest()?'forget '+FORGET[g]:'go on down'}.`:left?`He is drunk enough${lowest()?'':' to go down'}, but ${left===grimy()?`${left} grime spot${left===1?' is':'s are'} still on the floor`:`${left===1?'1 obstacle is':left+' obstacles are'} still standing`}${deep}. All of it has to go.`:`He is drunk enough, but only ${S.rg} of ${S.rn} poops went down. The drain is still clogged.`;
 $('go').textContent=!win?'Try again':n===LAST?'Back to the map':next?'Next map':'Continue';$('go').dataset.n=win?n+1:n;$('over').hidden=false;curtain(win);$('go').focus({preventScroll:true})}
// Somebody who opens the game for the first time is greeted by the man himself.
// Superpowers are few: one for every fifth level won, one for a very long link, and never more than three of a kind. Each spends one of its kind and no move.
const MOST=3,EARN=`Link ${EARNS} or more, or win a race, to earn superpowers.`,POW={wrench:{name:'Wrench',how:EARN,use:'Tap a spot to whack it and everything around it.'},flush:{name:'Flush',how:EARN,use:'Tap a piece to flush every one like it.'},pipe:{name:'Burst pipe',how:EARN,use:'Tap a spot to clear its row and its column.'},happy:{name:'Happy hour',how:EARN,use:'Tap a piece to turn every one like it into limes.'},round:{name:'One more round',how:'Beat level 5 or level 30 to earn one more round.',use:'Tap it again for 3 extra moves.'}};
let pow={};const stock=v=>{for(const k in POW)pow[k]=Math.max(0,Math.min(MOST,v?v[k]|0:k==='wrench'||k==='round'?1:0))},keepPow=()=>store('splash-pow',pow);
const giftOf=n=>n%5?null:['round','pipe','wrench','happy','flush'][(n/5-1)%5],scarce=()=>['wrench','pipe','flush','happy'].reduce((a,b)=>pow[b]<pow[a]?b:a);
const gleamOn=k=>{const b=$(k);b.classList.remove('got');void b.offsetWidth;b.classList.add('got')};
function earn(k){pow[k]=Math.min(MOST,pow[k]+1);gleamOn(k);keepPow()}
// A superpower earned in play jumps out of the piece that earned it, clear of the words above, then drops into its place in the dock.
function award(k,a,b){earn(k);if(calm)return;const e=$(k),to=e.getBoundingClientRect(),n=document.createElement('i'),X=Math.max(70,Math.min(W-70,a)),Y=b+92<oy+cw*ROWS?b+92:b-168,go=(c,d,q,t)=>`translate(${c}px,${d}px) scale(${q}) rotate(${t}deg)`;e.classList.remove('got');n.className='prize';n.dataset.p=k;n.innerHTML=art(k);n.style.cssText=`left:${X-44}px;top:${Y-44}px`;document.body.append(n);
 const run2=n.animate?.([{transform:go(a-X,b-Y,.1,-50),opacity:0},{transform:go(0,0,1.250,8),opacity:1,offset:.2},{transform:go(0,0,1,0),opacity:1,offset:.32},{transform:go(0,-6,1.060,0),opacity:1,offset:.52},{transform:go(to.left+to.width/2-X,to.top+to.height/2-Y,.42,0),opacity:1}],{duration:1100,easing:'ease-in-out',fill:'both'}),land=()=>{n.remove();e.classList.add('got');tone('triangle',990,1980,0,.2,.14)};if(run2)run2.onfinish=land;else land()}
function tools(){for(const k in POW){const b=$(k);b.classList.toggle('ready',pow[k]>0);b.lastChild.textContent=pow[k];b.setAttribute('aria-pressed',armed===k);b.setAttribute('aria-label',`${POW[k].name}, ${pow[k]} left`)}}
// arm(null) puts back whatever was picked up.
function arm(k){wake();if(!k){armed=null;tell('');tools();dirty=true;return}if(busy||!$('over').hidden||!$('map').hidden||!$('meet').hidden)return;if(!pow[k]){tell(POW[k].how);return}
 if(k==='round'&&armed===k){armed=null;spend(k);S.mv+=3;S.xt+=3;say('+3 moves',W/2,H*.45,1.300,1.5);tone('triangle',520,1040,0,.3,.2);tell('');hud();bank();return}
 armed=armed===k?null:k;loosen();if(armed){tell(POW[k].use+(k==='round'?'':' No move spent.'),0);blip(4)}else tell('');tools();dirty=true}
const spend=k=>{pow[k]--;keepPow()},fits=p=>armed!=='round'&&(armed==='flush'||armed==='happy'?at(p).k<KINDS&&(armed==='flush'||at(p).k!==CAN):true);
function swing(p){if(!armed||!p||!fits(p))return;const k=armed;armed=null;tell('');spend(k);if(k!=='happy'){if(k==='flush')flushed();else if(k==='wrench')knock();burst(chop(k,p),p,null);return}
 busy=true;const id=run,kind=at(p).k,all=cells(o=>o.k===kind).sort((a,b)=>Math.hypot(a[0]-p[0],a[1]-p[1])-Math.hypot(b[0]-p[0],b[1]-p[1]));all.forEach((q,i)=>setTimeout(()=>{if(id!==run)return;const w=at(q).w;S.g[q[0]][q[1]]={...make(CAN),...(w!=null&&{w}),...(at(q).web&&{web:1}),nu:calm?0:1};nudge(at(q),4);spray(q,TIN(),.6);blip(Math.min(i,15),.14);dirty=true},calm?0:i*55));say('Happy hour!',W/2,H*.45,1.300,1.6);setTimeout(()=>{if(id===run){hud();rest(id,null)}},calm?0:all.length*55+350)}
// The level in play is kept after every move, so it is there next time.
const bank=()=>{kept=S;store('splash-save',S)},unbank=()=>{kept=null;store('splash-save')},keep=()=>store('splash-road',{lv:S.lv,top:upto,seen,met,best});
let hush;
function yell(){clearTimeout(hush);const y=$('yell');y.hidden=true;if(!$('meet').hidden)return;{const l=SAY[S.lv-1].split('|');y.innerHTML=l.join('<br>');y.style.setProperty('--n',Math.max(9,...l.map(v=>v.length)))}void y.offsetWidth;y.hidden=false;hush=setTimeout(()=>{y.hidden=true;tell(tipOf(S.lv),5200)},2300)}
const loosen=()=>{link=[];pl=null;linked.clear();marked.clear();knocks.clear();ghost();dirty=true},wipe=()=>{run++;armed=tease=won=null;idle=performance.now();busy=drag=false;loosen();parts=[];floats=[];beams=[];ghosts=[];sips=[];lvl=S.blood;cur=slide=null;view=S.top;glide();$('over').hidden=true;tell('');keep();hud()};
// Picks up a level that was left half played.
function resume(k){S=k;for(const col of S.g)for(const o of col)if(o)o.dy=o.v=o.q=o.qv=o.m=0;wipe();$('meet').hidden=true;if(S.mv<level(S.lv).mv||S.scr)kept=S}
function start(n){deal(n);if(kept?.lv===n)unbank();if(!calm)S.g.forEach((col,c)=>col.forEach((o,r)=>{if(o&&r<ROWS&&!stuck(o)){o.dy=-(r+1.5);o.wait=.12+(ROWS-1-r)*.045+c*.018}}));wipe();meet(n)}
function fire(){drag=false;dirty=true;const ch=link,p=pl;loosen();if(ch.length<3||busy){if(ch.length)for(const q of ch)nudge(at(q),-1.500);return}if(p.kind!==MANGO)S.mv--;$('mv').textContent=S.mv;burst(p,ch[ch.length-1],ch)}
// Every piece in hits goes at its own moment. when: which, and after how many milliseconds. gain is shared out among them and carried up to him.
function popAll(id,hits,when,gain,pl2){const each=gain/Math.max(1,hits.length);let n=0;for(const p of [...hits].sort((a,b)=>when.get(key(a))-when.get(key(b)))){const i=n++;setTimeout(()=>{if(id!==run)return;const o=at(p),k=o?.k;S.g[p[0]][p[1]]=null;vanish(p,o);smash(p,o,hits.length);if(wash(p)){spray(p,[WATER()],.7);tone('sine',900+300*Math.random(),1500,0,.07,.05)}
  if(k===COFFEE)spray(p,GLASS());if(k===ROLL)spray(p,PAPER());if(k===THORN){spray(p,LEAF());tone('square',1500,600,0,.05,.05);tone('triangle',700,340,.02,.09,.14)}if(k===TOILET)spray(p,CHINA(),1.500);if(o?.web)spray(p,SILK());if(k===KEG)boom(p);
  if(pl2)for(const[q,,by]of pl2.tap)if(by.has(key(p))&&at(q)?.k===KEG){const g=at(q);g.t--;nudge(g,2.500);tone('triangle',760-24*Math.min(20,g.t),300,0,.09,.24)}
  for(const q of near(...p))if(at(q)&&!linked.has(key(q)))nudge(at(q),1.300);plop(Math.min(i,14));S.blood+=each;if(each>0&&!calm&&sips.length<40)sip(p,k<KINDS?k:0,each);else{lvl+=each;gauge()}dirty=true},when.get(key(p)))}}
// Plays out a link (ch) or a tool (ch null): pieces go one by one along the link, lines run outwards from the piece that shone, then the board refills and the level may end.
function burst(pl,from,ch){
 busy=true;tease=null;const id=run,[fx,fy]=pos(...from),n=ch?ch.length:0,gap=calm?0:Math.max(30,Math.min(62,620/Math.max(1,n))),when=new Map(),far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let end=0;
 pl.hit.forEach((p,i)=>{const v=pl.via.get(key(p)),t=calm?0:i<n?i*gap:v?(when.get(key(v))||0)+(far(p,v)>1.5||at(v).w!=null?30*far(p,v):50):36*far(p,from);when.set(key(p),t);end=Math.max(end,t)});
 if(!calm)for(const[p,w]of pl.rays)setTimeout(()=>{if(id!==run)return;const[a,b]=pos(...p);beams.push({x:a,y:b,w,t:.42});tone('sawtooth',1400,160,0,.32,.06);tone('sine',320,90,0,.3,.2)},when.get(key(p))||0);
 if(ch&&drink(pl.kind))hiss();popAll(id,pl.hit,when,pl.gain,pl);
 pl.crack.forEach((p,i)=>{let t=1e9;for(const q of near(...p))if(when.has(key(q)))t=Math.min(t,when.get(key(q)));if(t>end)t=when.get(key(from))||0;setTimeout(()=>{if(id===run)strike(p,0)},calm?0:t+40)});
 const cheer=pl.kegs?'Kaboom!':n>9?'Legendary!':n>6?'Bottoms up!':n>4?'Cheers!':'',sum=pl.gain?'+'+pts(pl.gain):'',mild=pl.kind===CORONA?'Next Cutwaters ×2':pl.kind===MANGO?'+2 limes':'';
 setTimeout(()=>{if(id!==run)return;if(cheer)say(cheer,fx,fy-s*.7,1.250,1.350,sum?sum+' BAC'+(mild?', '+mild[0].toLowerCase()+mild.slice(1):''):mild);else if(sum||mild)say(sum?sum+' BAC':mild,fx,fy-s*.7,.92,1.050,sum?mild:'')},end+30);
 setTimeout(()=>{if(id!==run)return;S.blood=Math.round(S.blood*100)/100;for(const[q,k,by]of pl.tap)if(k>by.size&&at(q)?.k===KEG){at(q).t-=k-by.size;nudge(at(q),4);knock()}
  let dried=0,grew=null,order=[];const mixed=ch&&S.rita&&cutwater(pl.kind);
  if(ch&&n>=EARNS){award(scarce(),fx,fy);tone('triangle',780,1560,.05,.3,.18)}
  if(ch&&!done()){const w=wind();if(w.lost){dried=w.lost;S.blood=Math.max(0,S.blood-w.lost);for(const p of w.dry)spray(p,GLASS());say('Sobered up',...pos(...w.dry[0]),.95,1.500,'-'+pts(dried)+' BAC')}
   order=serve(pl.kind);for(const p of order){at(p).nu=calm?0:1;spray(p,TIN(),.6)}if(order.length){tone('triangle',1320,1320,0,.22,.14);tone('triangle',1760,1760,.09,.3,.12)}
   if(!pl.cut&&pl.kind!==MANGO)grew=creep();if(grew){at(grew.p).nu=calm?0:1;if(!calm)ghosts.push({p:grew.p,o:Object.assign(grew.was,{pop:0})});tone('sawtooth',90,210,0,.28,.07);tone('triangle',180,420,.05,.25,.12)}}
  if(pl.leave){const o={...pl.leave[1],nu:calm?0:1};S.g[pl.leave[0][0]][pl.leave[0][1]]=o;nudge(o,4)}settle();tumble();hud();
  if(dried)once('dry','The coffee sobered him up and left toilet paper behind.');else if(grew)once('grow','The thorns took a piece. They hold still when you cut one.');else if(ch&&n>6)once('both','It shines both ways, and you earned a superpower.');else if(pl.leave)once('shine',`It is shining. Link it again to clear its whole ${pl.leave[1].w?'row':'column'}.`);else if(pl.kind===MANGO)once('mango','He ordered a round: two pieces became limes, and it cost no move.');else if(pl.kind===CORONA)once('corona','Coronaritas are ready. His next Cutwater link counts double.');else if(mixed)once('rita','Coronarita! That link counted double.');else if(pl.kind===GRAPE)once('grape','Margaritas are 12.5%, Vodka Transfusions 7% and Coronas 4.6%.');
  rest(id,ch)},end+(calm?0:115))}
// Poops that reached the foot of their column go down the drain, the gap refills, and once nothing more drops the level may end.
function rest(id,ch,rolled){if(id!==run)return;if(fallen().length){setTimeout(()=>{if(id!==run)return;const f=fallen();flushed();for(const p of f){vanish(p,at(p));spray(p,DRAIN())}say(f.length>1?f.length+' flushed!':'Flushed!',...pos(...f[0]));take(f);settle();tumble();hud();rest(id,ch,rolled)},calm?0:430);return}
 // The belts move once everything has come to rest.
 if(ch&&!rolled&&S.mv&&belts().length&&!done()&&!passed()){setTimeout(()=>{if(id!==run)return;for(const[o,mx,my]of roll())if(!calm)Object.assign(o,{m:1,mx,my});tone('sawtooth',70,95,0,.26,.05);for(const t of[0,.09,.18])tone('square',210,150,t,.03,.05);dirty=true;setTimeout(()=>rest(id,ch,1),calm?0:330)},calm?0:400);return}
 if(done()){record();lastCall(id)}else if(passed())setTimeout(()=>{if(id===run)descend(id)},calm?0:420);else if(!S.mv)setTimeout(()=>{if(id===run)show(false)},calm?0:900);else{busy=false;wake();bank();const all=standing(),left=all.some(v=>v[1]),drunk=S.blood>=mark();if(drunk&&left)tell(S.rn>S.rg?'He is drunk enough. Now clear the clog.':all.some(v=>v[1]&&v[0]!=='m')?'He is drunk enough. Now clear the last of the obstacles.':'He is drunk enough. Now scrub off the last of the grime.');else if(all.length&&!left&&!S.clr){S.clr=1;tell(S.rn?'The clog is gone. Now get him drunk.':'All clear. Now get him drunk.')}if(ch&&S.mv<6)thump()}}
// The way down: whatever is left above goes in a wave from the top, the ground rumbles, and the board slides on to the next screen.
function descend(id){cur=null;const from=S.top,went=sink(),land=()=>{busy=false;wake();hud();bank();tell(orders())};S.clr=0;hud();
 say('Going down!',W/2,H*.4,1.5,2.1,`+${level(S.lv).more} moves`);tone('sine',120,38,.1,1.5,.4);tone('triangle',64,34,.2,1.4,.35);[523,440,349,262,196].forEach((f,i)=>tone('triangle',f,f*.98,.15+i*.13,.3,.14));
 if(calm){view=S.top;glide();land();return}shake=10;
 for(const[p,o]of went){const wait=(p[1]-from)*.05+p[0]*.012;o.dy=o.v=0;o.pop=0;ghosts.push({o,p,wait});if((p[0]+p[1])%2)setTimeout(()=>{if(id===run&&parts.length<150){smash(p,o,3);plop(p[1]-from)}},wait*1000)}
 slide={from,t:-.5,T:1.35,e:0,then:land}}
// What this screen asks for.
const orders=()=>{const n=stops().length,k=standing().filter(v=>v[1]).map(v=>v[0]);return`${lowest()?'Last screen':`Screen ${S.scr+1} of ${n}`}. ${k.length?`Clear the ${k.length>1?'obstacles':CHIP[k[0]][0]+(k[0]==='t'?'es':'s')} and get`:'Get'} him to ${goalText()} to ${lowest()?'win':'go down'}.`};
// Winning with moves in hand: each one lights up a piece, and then they all go off, one line after another. S.mv is left alone, since the plungers count it.
function lastCall(id){rehearse();const all=calm?[]:cells(loose).filter(p=>at(p).w==null).sort(()=>Math.random()-.5).slice(0,Math.min(10,S.mv)),lit=520+all.length*95;if(calm||!all.length){setTimeout(()=>{if(id===run)show(true)},calm?0:900);return}
 say('Last call!',W/2,H*.4,1.500,1.200+all.length*.095);all.forEach((p,i)=>setTimeout(()=>{if(id!==run)return;const o=at(p);o.w=i%2?0:3;o.nu=1;nudge(o,4.500);blip(i+2);$('mv').textContent=Math.max(0,S.mv-i-1)},480+i*95));
 setTimeout(()=>{if(id!==run)return;const s2=spread(new Map(all.map(p=>[key(p),p]))),when=new Map(),far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);all.forEach((p,i)=>when.set(key(p),i*110));for(const[p]of s2.rays)if(!when.has(key(p)))when.set(key(p),0);for(const p of s2.hit)if(!when.has(key(p))||!all.includes(p)){const v=s2.via.get(key(p));if(v)when.set(key(p),(when.get(key(v))||0)+34*far(p,v))}
  for(const[p,w]of s2.rays)setTimeout(()=>{if(id!==run)return;const[a,b]=pos(...p);beams.push({x:a,y:b,w,t:.42});tone('sawtooth',1400,160,0,.32,.05);tone('sine',320,90,0,.3,.16);shake=Math.max(shake,3)},when.get(key(p)));popAll(id,s2.hit,when,0,null);
  setTimeout(()=>{if(id===run)show(true)},Math.max(...when.values())+700)},lit+260)}
const tumble=()=>{for(let c=0;c<N;c++)for(let r=S.top;r<S.top+ROWS;r++){const o=S.g[c][r];if(o&&o.dy&&!o.v)o.wait=(S.top+ROWS-1-r)*.022}};
// The finger. Each piece it reaches joins the link, going back lets the last one go.
function regard(){linked=new Set(link.map(key));pl=link.length?plan(link):null;marked=new Set(link.length>2?[...pl.hit.slice(pl.n),...pl.crack,...pl.tap.map(t=>t[0])].map(key):[]);const was=knocks;knocks=new Map(link.length>2?pl.tap.map(([p,n])=>[key(p),n]):[]);for(const[k,n]of knocks)if(was.get(k)!==n)nudge(S.g[k>>6][k&63],2);ghost();dirty=true}
function step(p){if(busy||!p)return;if(armed){swing(p);return}if(!S.mv)return;const n=link.length;if(n>1&&link[n-2][0]===p[0]&&link[n-2][1]===p[1]){nudge(at(link.pop()),-2);regard();blip(n-2,.12)}else if(canAdd(link,p)){link.push(p);regard();nudge(at(p),5.300);if(n)nudge(at(link[n-1]),2.600);blip(n);if(n===4)chime();else if(n===6)chime(true)}}
// A first touch takes the cell it lands in. While dragging, the finger looks for the pieces that could come next and takes the one it is nearest to, a little before it is on top of it. If it cut a corner and is already over a like piece one further on, the piece in between joins too.
function pick(X,Y){const c=Math.floor((X-ox)/cw),r=Math.floor((Y-oy)/cw)+S.top;return on(c,r)?[c,r]:null}
function reach(X,Y){const n=link.length;if(!n)return pick(X,Y);const l=link[n-1],far=p=>{const[a,b]=pos(...p);return Math.hypot(X-a,Y-b)/cw},here=far(l),next=near(...l),was=n>1?key(link[n-2]):-1;let b=null,m=.56;for(const p of next){const back=key(p)===was;if(!back&&!canAdd(link,p))continue;const d=far(p)+(back?.12:0);if(d<m&&d<here){m=d;b=p}}
 if(b)return b;const q=pick(X,Y);if(q&&here>1.3&&far(q)<.45&&at(q).k===kindOf(link)&&loose(at(q))&&!linked.has(key(q))&&Math.max(Math.abs(q[0]-l[0]),Math.abs(q[1]-l[1]))>1){m=9;for(const p of next)if(canAdd(link,p)&&Math.max(Math.abs(q[0]-p[0]),Math.abs(q[1]-p[1]))<2&&far(p)<m){m=far(p);b=p}}return b}
const spot=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};let from=null;
cv.addEventListener('pointerdown',e=>{wake();unlock();cur=null;loosen();const word=$('tip');if(!armed&&word.classList.contains('on')&&word.getBoundingClientRect().top<oy+cw*(ROWS-.1))tell('');const at0=from=spot(e),q=pick(...at0);if(armed==='round')arm(null);if(armed&&!busy){swing(q);dirty=true;return}drag=true;try{cv.setPointerCapture(e.pointerId)}catch{}const o=q&&at(q);if(o&&!busy&&!loose(o)){nudge(o,3.500);tone('triangle',o.web?900:240,o.web?1300:150,0,.1,.12);tell(needs(o))}step(q)});
cv.addEventListener('pointermove',e=>{if(drag&&!busy)for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
  // every step of the way, so a quick finger never jumps over a piece
  const to=spot(v),n=Math.ceil(Math.hypot(to[0]-from[0],to[1]-from[1])/(cw*.16))||1;for(let i=1;i<=n;i++)step(reach(from[0]+(to[0]-from[0])*i/n,from[1]+(to[1]-from[1])*i/n));from=to}});
cv.addEventListener('pointerup',()=>drag&&fire());
cv.addEventListener('pointercancel',()=>{drag=false;loosen()});
cv.addEventListener('keydown',e=>{wake();const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
 if(m){e.preventDefault();if(!cur||!on(...cur))cur=cells(o=>true).sort((a,b)=>Math.abs(a[0]-3)+Math.abs(a[1]-S.top-4)-Math.abs(b[0]-3)-Math.abs(b[1]-S.top-4))[0];else{let c=cur[0]+m[0],r=cur[1]+m[1];while(c>=0&&r>=S.top&&c<N&&r<S.top+ROWS&&!on(c,r)){c+=m[0];r+=m[1]}if(on(c,r))cur=[c,r]}dirty=true}
 else if(e.key===' '&&cur){e.preventDefault();if(armed==='round')arm(null);step(cur)}else if(e.key==='Enter'){if(armed&&cur)swing(cur);else fire()}else if(e.key==='Escape'){if(armed)arm(null);loosen()}});
$('go').addEventListener('click',()=>{const n=+$('go').dataset.n;if(n===S.lv){start(n);tell(tipOf(n));return}park(S.lv);atlas(true);if(!flip&&n<=LAST)drive(...stop(n))});
$('mk').addEventListener('click',()=>{met+=$('mk').dataset.k;keep();if(!meet(S.lv)){wake();yell()}});
$('more').addEventListener('click',()=>{$('over').hidden=true;busy=false;wake();if(pow.round){armed='round';arm('round')}else tell('Tap a superpower below, then a spot on the board.')});
for(const k in POW)$(k).addEventListener('click',()=>arm(k));
$('tomap').addEventListener('click',()=>{if(!busy){tell('');park(S.lv);atlas(true)}});$('alt').addEventListener('click',()=>{park(S.lv);atlas(true)});$('shut').addEventListener('click',()=>atlas(false));
// Outside Claude the game has an address of its own that can be passed on.
const SHARE=self===top&&location.protocol==='https:'&&!/claude/.test(location.hostname);
async function pass(text,b){const url=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:'Drunky Splash',text,url});else{await navigator.clipboard.writeText(text+' '+url);b.textContent='Link copied'}}catch(e){if(e.name!=='AbortError')b.textContent=url}}
$('share').addEventListener('click',()=>pass(`I got the plumber to ${target().toFixed(2)} on level ${S.lv} of Drunky Splash. Your turn.`,$('share')));
for(const k of['pointerup','touchend','click','keydown'])document.addEventListener(k,unlock,{passive:true});
// Holding a finger down must never open a phone's text magnifier or select the page.
for(const k of['touchstart','contextmenu','selectstart','gesturestart'])document.addEventListener(k,e=>{if(!e.target.closest?.('button,#over section'))e.preventDefault()},{passive:false});
$('snd').addEventListener('click',()=>{sound=!sound;$('snd').setAttribute('aria-pressed',sound)});
