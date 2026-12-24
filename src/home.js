// The opening screen: the plumber dancing on a hill in the sun beside his van, the name of the game and one button. Upright on a phone, as wide as the shared picture on anything wider.
let lobby=null;
// A piece with a white edge around it, like a sticker. 140 units across.
const sticker=(k,q)=>{const n=Math.ceil(140*q),c=canvas(n,n),e=canvas(n,n),was=x;x=c.getContext('2d');x.scale(q,q);x.translate(70,70);ART[k]();x=was;const y=e.getContext('2d');for(let i=0;i<24;i++)y.drawImage(c,Math.cos(i*.2618)*5*q,Math.sin(i*.2618)*5*q);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,n,n);y.globalCompositeOperation='source-over';y.drawImage(c,0,0);free(c);return e};
// Where everything stands. man, van: x, y of the ground, size. bits: piece, x, y, size, tilt.
function arrange(){const o=$('home');if(o.hidden)return;const w=o.clientWidth,h=o.clientHeight;if(!w||!h||lobby?.w===w&&lobby.h===h)return;
 const css=getComputedStyle(o),top=parseFloat(css.paddingTop)||0,low=parseFloat(css.paddingBottom)||0,q=Math.min(2,devicePixelRatio||1),L={w,h,q,from:lobby?.from||0};let logo,go,hill;
 if(w>h*1.1){const k=Math.min((w-24)/1200,h/630,1.5),X=(w-1200*k)/2,Y=(h-630*k)*.6,at=(a,b)=>[X+a*k,Y+b*k];
  logo=[...at(46,44),440*k];go=[...at(268,366),Math.max(150,250*k),Math.max(44,64*k)];hill=Y+470*k;L.man=[...at(850,586),2.240*k];L.van=[...at(290,600),1.480*k];
  L.bits=[[CAN,560,140,1.050,-.16],[4,1120,160,1.020,.16],[1,1128,480,1.080,.1],[POOP,1016,556,1,.08],[0,590,512,1.080,-.1]].map(([p,a,b,z,t])=>[p,...at(a,b),z*k,t])}
 else{const lw=Math.min(w*.84,h*.27*1.640,560),bh=Math.min(66,Math.max(48,h*.088)),foot=h-Math.max(low+10,h*.035)-bh,y0=top+h*.03,under=y0+lw/1.640,G=foot-h*.028,cx=w*.6,z=Math.min((G-under-h*.02)/262,(w-cx-5)/108);
  logo=[(w-lw)/2,y0,lw];go=[w/2,foot+bh/2,Math.min(300,w*.62),bh];hill=G-z*62;L.man=[cx,G,z];L.van=[w*.235,G+h*.008,Math.min(w*.0021,z*.62)];const b=z*.52,up=G-z*257;
  L.bits=[[CAN,w*.15,up+z*34,b,-.16],[4,w*.9,up+z*22,b,.16],[POOP,w*.91,G-z*112,b*.95,.08],[1,w*.9,G-z*26,b,.1],[0,w*.13,G-L.van[2]*114-z*36,b,-.1]]}
 lobby=L;const S0=$('logo').style,B=$('enter').style;S0.left=logo[0]+'px';S0.top=logo[1]+'px';S0.width=logo[2]+'px';B.left=go[0]-go[2]/2+'px';B.top=go[1]-go[3]/2+'px';B.width=go[2]+'px';B.height=go[3]+'px';B.fontSize=go[3]*.5+'px';
 // the rays turn behind him; the hill is painted once
 const sx=L.man[0],sy=L.man[1]-L.man[2]*112,R=Math.hypot(Math.max(sx,w-sx),Math.max(sy,h-sy)),sun=$('sun'),y=sun.getContext('2d');sun.width=sun.height=900;Object.assign(sun.style,{left:sx-R+'px',top:sy-R+'px',width:2*R+'px',height:2*R+'px'});
 y.fillStyle='rgba(255,250,196,.42)';for(let i=0;i<18;i++){y.beginPath();y.moveTo(450,450);y.arc(450,450,450,i*.34907+.1,i*.34907+.27453);y.fill()}
 const c=$('hill'),g=c.getContext('2d'),a=Math.min(h*.1,w*.09);c.width=w*q;c.height=h*q;g.scale(q,q);const l=g.createRadialGradient(sx,sy,0,sx,sy,L.man[2]*175);l.addColorStop(0,'rgba(255,248,190,.95)');l.addColorStop(1,'rgba(255,248,190,0)');g.fillStyle=l;g.fillRect(0,0,w,h);
 g.beginPath();g.moveTo(-30,hill+a*.3);g.quadraticCurveTo(w*.5,hill-a*.7,w+30,hill+a*.3);g.lineTo(w+30,h+30);g.lineTo(-30,h+30);g.closePath();const t=g.createLinearGradient(0,hill-a*.5,0,h);t.addColorStop(0,'#9be54a');t.addColorStop(.25,'#6fce33');t.addColorStop(1,'#3f9d22');g.fillStyle=t;g.fill();g.lineWidth=5;g.strokeStyle='#c5f97c';g.stroke();
 $('cast').width=w*q;$('cast').height=h*q;const V=L.van[2]*q,paint=(W0,H0,X,Y,f)=>{const c=canvas(Math.ceil(W0*V),Math.ceil(H0*V)),was=x;x=c.getContext('2d');x.scale(V,V);x.translate(X,Y);f();x=was;return c};
 L.body=paint(VAN_W,VAN_H,104,110,()=>vanBody(1));L.wheel=paint(40,40,20,20,wheel);L.pics=L.bits.map(b=>sticker(b[0],b[3]*q));L.dots=Math.min(3.200,Math.max(1,L.man[2]*q));muster(L.dots)}
// Nothing moves until the pieces of the game are painted, so that nothing stutters.
function greet(now){const L=lobby;if(!L||L.still)return;if(!L.from){L.wait??=now;if(!calm&&jobs.length&&now-L.wait<1500)return;L.from=now}
 const t=calm?99:(now-L.from)/1000,g=$('cast').getContext('2d'),shade=(X,Y,a,b)=>{g.fillStyle='rgba(20,60,10,.3)';g.beginPath();g.ellipse(X,Y,a,b,0,0,7);g.fill()};L.still=calm;g.setTransform(L.q,0,0,L.q,0,0);g.clearRect(0,0,L.w,L.h);
 L.bits.forEach(([,X,Y,z,tilt],i)=>{const u=unit((t-.45-i*.09)/.4);if(!u)return;const p=u-1,k=1+2.700*p*p*p+1.700*p*p,m=140*z*k,f=calm?0:t*1.700+i*1.900;g.save();g.translate(X,Y+Math.sin(f)*5*z);g.rotate(tilt+Math.sin(f*.7)*.06);g.drawImage(L.pics[i],-m/2,-m/2,m,m);g.restore()});
 {const[X,Y,z]=L.van,u=unit(t/1.300),far=(1-u)**3*(X+120*z),nod=calm?0:.05*Math.exp(-5*Math.max(0,t-.9))*Math.sin(Math.max(0,t-.9)*13);shade(X-far+6*z,Y,106*z,9*z);g.save();g.translate(X-far,Y);g.scale(z,z);g.save();g.rotate(nod);g.drawImage(L.body,-104,-110,VAN_W,VAN_H);g.restore();for(const a of[-60,62]){g.save();g.translate(a,-17.500);g.rotate(-far/z/17.500);g.drawImage(L.wheel,-20,-20,40,40);g.restore()}g.restore()}
 {const[X,Y,z]=L.man,v=t-.35;if(v<0)return;const fall=calm?0:(1-Math.min(1,v/.3)**2)*(Y+20),u=Math.max(0,v-.3),sq=calm||v<.3?0:.2*Math.exp(-7*u)*Math.cos(19*u);shade(X,Y+2,60*z,7*z);g.save();g.translate(X,Y-3*z-fall);g.scale(z*(1+sq*.7),z*(1-sq));figure(g,griddy(calm?4.120:Math.max(0,v-.62)/BEAT),L.dots);g.restore()}}
const tint=c=>document.querySelector('meta[name=theme-color]')?.setAttribute('content',c);
function home(){$('home').hidden=false;tint('#5fd0f4');arrange();$('home').focus({preventScroll:true})}
$('enter').addEventListener('click',()=>{const o=$('home');if(o.hidden||o.classList.contains('off'))return;tint('#bf9a5f');o.classList.add('off');if(sound){tone('triangle',392,392,0,.12,.14);tone('triangle',587,587,.09,.2,.14)}
 setTimeout(()=>{o.hidden=true;if(lobby){free(lobby.body,lobby.wheel,...lobby.pics,$('sun'),$('hill'),$('cast'));lobby=null}crew=null;rehearse()},calm?0:300);
 if($('map').hidden){wake();meet(S.lv);yell()}else wc.focus({preventScroll:true})});
