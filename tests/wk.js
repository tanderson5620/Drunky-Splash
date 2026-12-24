// Drives the WebKit engine through its own webdriver, with the game in a 393x750 frame like the Claude app shows it.
// const w=await require('./wk')(html,{w,h,store,hook}); await w.eval('return T.x'); await w.shot('x.png'); await w.end()   (scripts run inside the game frame)
const {spawn}=require('child_process'),http=require('http'),fs=require('fs');
const HOOK="const hot=window.claude";
module.exports=async function(file,{w=393,h=750,store={},hook='',dpr=2}={}){
 const port=20000+process.pid*4%30000;
 const src=fs.readFileSync(file,'utf8').replace(HOOK,()=>`window.T={${hook}};${HOOK}`).replace('<head>',()=>`<head><script>if(!localStorage.seeded){localStorage.seeded=1;for(const[k,v]of Object.entries(${JSON.stringify(store)}))localStorage[k]=v};window.ERR=[];addEventListener('error',e=>ERR.push(e.message+' @'+e.lineno));addEventListener('unhandledrejection',e=>ERR.push('promise '+e.reason))</script>`);
 const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(q.url==='/g'?src:`<body style="margin:0;background:#888"><iframe src="/g" style="border:0;display:block;width:${w}px;height:${h}px"></iframe>`)});await new Promise(r=>srv.listen(port,'127.0.0.1',r));
 const disp=':'+(100+process.pid%800),kids=[];
 kids.push(spawn('Xvfb',[disp,'-screen','0','2400x2200x24'],{stdio:'ignore'}));await new Promise(r=>setTimeout(r,700));
 const env={...process.env,DISPLAY:disp,GDK_SCALE:String(dpr),LIBGL_ALWAYS_SOFTWARE:'1',NO_AT_BRIDGE:'1',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS:'1'};for(const k of Object.keys(env))if(/proxy/i.test(k))delete env[k];
 kids.push(spawn('WebKitWebDriver',['--port='+(port+1)],{env,stdio:'ignore'}));await new Promise(r=>setTimeout(r,600));
 const call=(m,p,b)=>new Promise((ok,no)=>{const d=b?JSON.stringify(b):'';const q=http.request({host:'127.0.0.1',port:port+1,path:p,method:m,headers:{'content-type':'application/json','content-length':Buffer.byteLength(d)}},r=>{let s='';r.on('data',c=>s+=c);r.on('end',()=>{let j;try{j=JSON.parse(s)}catch{return no(Error('bad reply '+s.slice(0,200)))}j.value?.error?no(Error(j.value.error+': '+j.value.message)):ok(j.value)})});q.on('error',no);q.end(d)});
 const stop=()=>{for(const k of kids.reverse())try{k.kill()}catch{}srv.close()};
 try{
 const s=await call('POST','/session',{capabilities:{alwaysMatch:{'webkitgtk:browserOptions':{binary:'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser',args:['--automation']}}}}),b='/session/'+s.sessionId;
 await call('POST',b+'/timeouts',{script:55000,pageLoad:55000});
 const go=()=>call('POST',b+'/frame',{id:0}),ev=(js,...a)=>call('POST',b+'/execute/sync',{script:js,args:a}),eva=(js,...a)=>call('POST',b+'/execute/async',{script:js,args:a});
 await call('POST',b+'/window/rect',{width:Math.max(w,500),height:h+80});await call('POST',b+'/url',{url:`http://127.0.0.1:${port}/`});await go();
 return{ver:s.capabilities.browserVersion,call:(m,p,d)=>call(m,b+p,d),eval:ev,evala:eva,wait:ms=>new Promise(r=>setTimeout(r,ms)),
  reload:async()=>{await call('POST',b+'/frame',{id:null});await call('POST',b+'/url',{url:`http://127.0.0.1:${port}/`});await go()},
  shot:async f=>{fs.writeFileSync(f+'.full',Buffer.from(await call('GET',b+'/screenshot'),'base64'));require('child_process').execFileSync('python3',['-c',`from PIL import Image;i=Image.open('${f}.full');i.crop((0,0,${w*dpr},${h*dpr})).save('${f}')`])},
  end:async()=>{try{await call('DELETE',b)}catch{}stop()}}
 }catch(e){stop();throw e}};
