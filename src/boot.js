// The game as it was before the plumber moved in had three roads. What was won on them is carried over to the one there is now: each old level's number, and where that level stands today.
const MOVED={1:1,2:2,1001:3,3:4,2001:5,4:6,1003:7,6:8,1002:9,1005:12,7:13,2002:14,5:15,1004:16,9:17,1006:19,1007:22,8:23,2004:24,10:25,1009:26,2003:28,1008:29,11:31,2005:33,12:34,1010:35,1011:37,2006:38,13:41,1012:42,2007:43,14:44,2008:48};
function carry(){const old=recall('pantry-best'),isle=recall('pantry-isle'),deep=recall('pantry-deep'),pw=recall('pantry-pow'),top=recall('pantry-top')|0;if(!old&&!top)return false;
 let n=0;for(const k in old||{})if(old[k]>0){n++;if(MOVED[k])best[MOVED[k]]=Math.min(3,old[k]|0)}
 n=Math.max(n,[top,isle?.top|0,deep?.top|0].reduce((a,v)=>a+Math.max(0,v-1),0));upto=seen=Math.min(LAST,1+n);
 met=[[1,'w'],[3,'s'],[5,'k'],[7,'t']].filter(v=>(isle?.met|0)>=v[0]).map(v=>v[1]).join('')+(deep?.dug?'d':'');
 if(pw)stock({wrench:pw.cleaver,flush:pw.bite,pipe:pw.moon,happy:pw.happy,round:pw.round});return true}
function boot(d){stock(recall('splash-pow'));const v=recall('splash-road'),lvOf=n=>Math.max(1,Math.min(LAST,n|0));
 if(v){upto=lvOf(v.top);seen=Math.min(upto,lvOf(v.seen));met=String(v.met||'');for(const k in v.best||{})if(+k>0&&+k<=LAST&&v.best[k]>0)best[+k]=Math.min(3,v.best[k]|0)}else carry();
 // whoever had won the last level there was goes on to the next one
 while(best[upto]&&upto<LAST)upto++;
 // Only a game saved by this edition can be picked up where it was.
 const fine=v=>v?.ed===31&&v.lv>=1&&v.lv<=LAST&&v.goal&&v.mv>0&&v.top>=0&&v.g?.length===N&&v.tile?.length===N&&v.tile.every((col,c)=>col.length===level(v.lv).m.length&&col.every((t,r)=>r<v.top||!!v.g[c][r]===t>=0));
 const half=recall('splash-save');kept=fine(half)?half:null;const back=fine(d?.S),now=back?d.S:kept;if(now)resume(now);else start(v?Math.min(upto,lvOf(v.lv)):upto);
 if(location.hash==='#all'&&!recall('splash-all'))master();
 park(S.lv);const at=recall('splash-van');if(at&&isLand(at[0],at[1]))[car.x,car.y]=at;
 if(!back){$('meet').hidden=true;atlas(true);home()}
 fit(true);const ro=new ResizeObserver(()=>{fit();arrange()});ro.observe(cv);requestAnimationFrame(tick)}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>busy?{}:{S});
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
