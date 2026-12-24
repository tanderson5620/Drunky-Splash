function boot(d){let n=1,on=0;const L=SPOT.length,read=k=>{try{return localStorage.getItem(k)}catch{}},json=k=>{try{return JSON.parse(read(k))}catch{}};
 n=Math.max(1,parseInt(read('pantry-night'))||1);upto[0]=Math.max(1,parseInt(read('pantry-top'))||1);seen[0]=Math.max(1,Math.min(L,upto[0],parseInt(read('pantry-seen'))||upto[0]));
 const v=json('pantry-isle');if(v){upto[1]=Math.max(1,v.top|0);seen[1]=Math.max(1,Math.min(ISLES.length,upto[1],v.seen|0));met=v.met|0;been=!!v.been;on=+!!v.on;keep.isle=Math.max(1,v.night|0)}
 const w=json('pantry-deep');if(w){upto[2]=Math.max(1,w.top|0);seen[2]=Math.max(1,Math.min(DEEPS.length,upto[2],w.seen|0));dug=!!w.dug;down=!!w.down;if(w.on)on=2;keep.deep=Math.max(1,w.night|0)}
 // A night left half played on one of the boards from before the game was made simpler starts afresh.
 const fine=v=>v?.ed===29&&v.goal&&v.mv>0&&v.top>=0&&v.g?.length===N&&v.tile?.length===N&&v.tile.every((col,c)=>col.length===level(v.night).m.length&&col.every((t,r)=>r<v.top||!!v.g[c][r]===t>=0));
 kept=SAVE.map((k,g)=>{const v=json(k);return fine(v)&&land(v.night)===g?v:null});const now=fine(d?.S)?d.S:kept[on];if(now)resume(now);else start(on>1?2*ISLE+keep.deep:on?ISLE+keep.isle:n);
 park(S.night);const at=json('pantry-car');if(at&&isLand(at[0],at[1]))[car.x,car.y]=at;
 if(!fine(d?.S))atlas(true);
 fit(true);const ro=new ResizeObserver(()=>fit());ro.observe(cv);requestAnimationFrame(tick)}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>busy?{}:{S});
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
