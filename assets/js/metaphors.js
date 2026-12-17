/* 簡單比喻系列的互動區（文章 metaphor: true 才會載入）。每段只在頁面有對應畫布時執行。
   十六型文字在 _data/type_pairs.yml；樣式在 assets/css/metaphors.css。 */
(()=>{'use strict';
const $=i=>document.getElementById('mp-'+i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,FONT="'Noto Serif TC','Songti TC',serif",TAU=Math.PI*2;
const say=(i,h)=>{if($(i).dataset.h!==h){$(i).dataset.h=h;$(i).innerHTML=h}};
function fit(c,cb){const x=c.getContext('2d');const ro=new ResizeObserver(()=>{const q=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(!w)return;c.width=w*q;c.height=h*q;x.setTransform(q,0,0,q,0,0);cb(w,h,q)});ro.observe(c);return x}
// 只在畫面內才跑動畫
const loops=[];function loop(el,step){const o={on:false,step};loops.push(o);new IntersectionObserver(e=>{o.on=e[0].isIntersecting}).observe(el)}
let last=0;requestAnimationFrame(function tick(t){const dt=Math.min(.033,(t-last)/1000);last=t;for(const o of loops)if(o.on)o.step(dt,t/1000);requestAnimationFrame(tick)});

/* 1 燈與球 */
if($('c1')){const TH=50*Math.PI/180,pairs=[['主觀意願','客觀共識',180],['感官資訊','意象內容',225],['內在邏輯','群體價值',90],['沉澱印象','潛在可能',135]],words=[];
pairs.forEach(([p,q,d],i)=>[[p,d],[q,d+180]].forEach(([s,g])=>{g*=Math.PI/180;const n=[Math.sin(TH)*Math.cos(g),Math.sin(TH)*Math.sin(g),Math.cos(TH)],l=Math.hypot(n[2],n[0]),a=[n[2]/l,0,-n[0]/l];words.push({s,i,n,a,b:[n[1]*a[2],n[2]*a[0]-n[0]*a[2],-n[1]*a[0]],seen:false})}));
$('ax').innerHTML=pairs.map(p=>`<li><span>${p[0]}</span><i></i><span>${p[1]}</span></li>`).join('');const ends=[...document.querySelectorAll('#mp-ax span')];
let W,H,Q,R,cx,cy,lx=.2,ly=.2,buf,im,N,T;const Z=1.35;
const HF=.235,tile=w=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.font='700 116px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(w.s.slice(0,2),128,68);x.fillText(w.s.slice(2),128,192);w.t=x.getImageData(0,0,256,256).data};
words.forEach(tile);document.fonts?.load('700 50px "Noto Serif TC"',words.map(w=>w.s).join('')).then(()=>{words.forEach(tile);if(W)bake()}).catch(()=>{});
function bake(){const s=Math.round(R*2*Q);buf=document.createElement('canvas');buf.width=buf.height=s;im=buf.getContext('2d').createImageData(s,s);N=new Float32Array(s*s*3);T=new Uint8Array(s*s);
for(let j=0,i=0;j<s;j++)for(let k=0;k<s;k++,i++){const x=(k+.5)/s*2-1,y=1-(j+.5)/s*2,r=x*x+y*y;if(r>=1)continue;const z=Math.sqrt(1-r);N[i*3]=x;N[i*3+1]=y;N[i*3+2]=z;for(const w of words){if(x*w.n[0]+y*w.n[1]+z*w.n[2]<.93)continue;const u=(x*w.a[0]+y*w.a[1]+z*w.a[2])/HF,v=(x*w.b[0]+y*w.b[1]+z*w.b[2])/HF;if(Math.abs(u)<1&&Math.abs(v)<1){const U=(u+1)*127.5|0,V=(1-v)*127.5|0;let m=0;for(const[o,q]of[[0,0],[1,0],[0,1],[1,1]])m+=w.t[(Math.min(255,V+q)*256+Math.min(255,U+o))*4+3];T[i]=m/4}}im.data[i*4+3]=Math.min(255,(1-Math.sqrt(r))*s*.5*255)}draw()}
const g=fit($('c1'),(w,h,q)=>{W=w;H=h;Q=q;R=Math.min(w*.33,h*.36);cx=w*.56;cy=h*.49;bake()});
function draw(){const X=lx*W,Y=ly*H,a=(X-cx)/R,b=(cy-Y)/R,D=Math.hypot(a,b,Z),d=im.data;
for(let i=0,n=T.length;i<n;i++){if(!d[i*4+3])continue;const x=N[i*3],y=N[i*3+1],z=N[i*3+2],p=a-x,q=b-y,r=Z-z,l=Math.sqrt(p*p+q*q+r*r);let k=(x*p+y*q+z*r)/l;k=k>0?Math.min(1,Math.pow(k,.7)*2.1/(.75+l*.55)):0;const e=.35+.65*z,t=T[i]/255*Math.min(1,k*2.4);let o=i*4,A=24+(250-24)*k,B=40+(236-40)*k,C=32+(196-32)*k;d[o]=(A*(1-t)+34*t)*(k>0?1:e);d[o+1]=(B*(1-t)+58*t)*(k>0?1:e);d[o+2]=(C*(1-t)+42*t)*(k>0?1:e)}
buf.getContext('2d').putImageData(im,0,0);
g.fillStyle='#22352a';g.fillRect(0,0,W,H);const fy=cy+R*.94;g.fillStyle='#2b4233';g.fillRect(0,fy,W,H-fy);
let h=g.createRadialGradient(X,Y,4,X,Y,R*2.5);h.addColorStop(0,'rgba(255,232,170,.62)');h.addColorStop(.35,'rgba(255,222,150,.2)');h.addColorStop(1,'rgba(255,222,150,0)');g.fillStyle=h;g.fillRect(0,0,W,H);
const sx=Math.max(-1.2,Math.min(1.2,(cx-X)/R*.5))*R;g.fillStyle='rgba(12,22,16,.55)';g.beginPath();g.ellipse(cx+sx*.7,cy+R*1.03,R*(.85+Math.abs(sx)/R*.45),R*.15,0,0,TAU);g.fill();
g.drawImage(buf,cx-R,cy-R,R*2,R*2);
// 燈：朝向球心
g.save();g.translate(X,Y);g.rotate(Math.atan2(cy-Y,cx-X)-Math.PI/2);g.fillStyle='#fff3c9';g.beginPath();g.arc(0,5,10,0,TAU);g.fill();g.fillStyle='#8fae74';g.strokeStyle='#f0d48a';g.lineWidth=2.5;g.beginPath();g.moveTo(-21,6);g.quadraticCurveTo(-19,-19,0,-20);g.quadraticCurveTo(19,-19,21,6);g.closePath();g.fill();g.stroke();g.fillStyle='#f0d48a';g.fillRect(-5,-28,10,8);g.restore();
$('lamp').style.left=X+'px';$('lamp').style.top=Y+'px';
for(const w of words){const p=[a-w.n[0],b-w.n[1],Z-w.n[2]],l=Math.hypot(...p);w.on=(p[0]*w.n[0]+p[1]*w.n[1]+p[2]*w.n[2])/l>.16;if(w.on)w.seen=true}
words.forEach((w,i)=>ends[i].classList.toggle('on',w.on));
const seen=words.filter(w=>w.seen).length,w=words.find(w=>w.on&&w.i===0)||words.find(w=>w.on),o=w&&words.find(v=>v.i===w.i&&v!==w);
say('t1',seen===8?'八個面向你都照見過，但同一組對軸從來沒有一起亮過。<b>照亮一端，另一端就落入無意識。</b>球由始至終是同一顆球，分開的只是意識與無意識。':w?`照亮「${w.s}」時，對面的「${o.s}」就落在陰影裡。你照見過 ${seen} / 8 個面向。`:`燈靠得越近，照到的範圍越小。你照見過 ${seen} / 8 個面向。`)}
const move=(x,y)=>{lx=Math.max(.05,Math.min(.95,x));ly=Math.max(.08,Math.min(.92,y));draw()},at=e=>{const r=$('c1').getBoundingClientRect();move((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
$('lamp').onpointerdown=e=>{$('lamp').setPointerCapture(e.pointerId);$('lamp').onpointermove=at};$('lamp').onpointerup=$('lamp').onpointercancel=()=>{$('lamp').onpointermove=null};$('c1').onclick=at;
$('lamp').onkeydown=e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();move(lx+k[0]*.04,ly+k[1]*.05)}}}

/* 1b 皮球 */
if($('c2')){let W,H,y=-8,v=0,tired=0,tap=-9,now=0,state='idle',top=0,best=0,drops=[],rate=0;const R=46,max=150,LIMIT=.86,g=fit($('c2'),(w,h)=>{W=w;H=h;draw(0)});
function hit(){if(state==='burst')return;if(state!=='push'){state='push';best=0}tap=now;rate=Math.min(1,rate+.16);const k=Math.max(0,y/max);v+=230*(1-.35*k)}
const b=$('push');b.onpointerdown=e=>{if(e.button)return;hit()};b.onkeydown=e=>{if(/^( |Enter)$/.test(e.key)){e.preventDefault();if(!e.repeat)hit()}};$('c2').onpointerdown=e=>{if(!e.button)hit()};
const force=()=>{const k=Math.max(0,y/max);return Math.min(1,k*.62+k*k*.3+tired*.12)};
function step(dt,t){now=t;rate=Math.max(0,rate-dt*.9);const k=Math.max(0,y/max),air=y<-R;
if(air)v+=900*dt;else{v-=((y+8)*5+900*k*k+tired*260*Math.min(1,k*3))*dt*(state==='burst'?2.4:1);v*=Math.exp(-dt*(state==='push'?5.2:state==='burst'?.5:2.4))}
const was=y;y=Math.min(max,y+v*dt);tired=state==='push'&&k>.3?Math.min(5,tired+dt*(.25+k*.8)):Math.max(0,tired-dt*2);best=Math.max(best,k);
if(state==='push'&&(k>LIMIT||tired>4.6&&k>.45)){state='burst';v=-640;top=0;say('t2','壓到最底的一刻，反而控制不住。')}
else if(state==='push'&&t-tap>.42){state=best>.22?'burst':'idle';top=0;if(state==='burst')v=Math.min(v,-170-k*430)}
if(state==='burst'){top=Math.min(top,y);if(was>-R&&y<=-R&&!calm)for(let i=0;i<26;i++)drops.push({x:(Math.random()-.5)*80,y:0,u:(Math.random()-.5)*280,v:-120-Math.random()*280});if(v>0&&y>-R){say('t2',best>.6?'壓得越深，彈得越高。<b>這就是補償：</b>主導功能壓得最深的弱勢功能，會不斷嘗試回到水面，長期壓抑便成為心理困擾和神經症。':'一停手，它就自己彈上來。<b>壓抑需要一直花力氣，而它永遠不會留在水底。</b>');state='idle'}}
if(state==='push')say('t2',k<.3?'輕輕忽略它，不太費力。再點快一點。':k<.6?'越往下，反作用力越大，要點得更快才壓得住。':'<b>快壓不住了。</b>再快一點，看看能不能壓到底。');
drops=drops.filter(p=>{p.v+=700*dt;p.x+=p.u*dt;p.y+=p.v*dt;return p.y<6});$('force').style.width=force()*100+'%';draw(t)}
function draw(t){const wy=H*.4,cx=W*.5,push=state==='push',f=force(),press=Math.max(0,1-(t-tap)*7),sh=push&&!calm?Math.sin(t*53)*f*5:0,by=wy+Math.max(y,-wy+R*.4),sq=push?1-f*.16-press*.05:1;g.clearRect(0,0,W,H);g.fillStyle='#f1ecd9';g.fillRect(0,0,W,H);g.fillStyle='#dfe5cb';g.beginPath();g.arc(W*.86,H*.17,62,0,TAU);g.fill();
g.save();g.translate(cx+sh,by+R*(1-sq));g.scale(2-sq,sq);g.rotate(state==='burst'?y*.009:y*.002);g.beginPath();g.arc(0,0,R,0,TAU);g.fillStyle='#fcfaf0';g.fill();g.save();g.clip();g.fillStyle='#4d7a56';for(let i=0;i<3;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,R*1.1,i*TAU/3-.2,i*TAU/3+.85);g.closePath();g.fill()}g.restore();g.fillStyle='#f0d48a';g.beginPath();g.arc(0,0,7,0,TAU);g.fill();g.strokeStyle='#26372e';g.lineWidth=3;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();g.restore();
const hy=push?by-R+2*R*(1-sq)-(1-press)*9:Math.min(wy+y-R-40,wy-R-40);if(state!=='burst'){g.save();g.translate(cx+sh*1.3,hy);g.fillStyle='#354f3d';g.strokeStyle='#26372e';g.lineWidth=3;g.beginPath();g.moveTo(20,-34);g.lineTo(150,-230);g.lineTo(212,-190);g.lineTo(62,-6);g.closePath();g.fill();g.stroke();g.fillStyle=f>.6&&push?'#e9a98a':'#f3cfa8';g.beginPath();g.moveTo(58,-12);g.quadraticCurveTo(40,10,-8,9);g.quadraticCurveTo(-46,14,-44,2);g.quadraticCurveTo(-40,-8,-14,-12);g.quadraticCurveTo(4,-32,24,-38);g.closePath();g.fill();g.stroke();
if(push&&f>.35){g.strokeStyle='#a7833e';g.lineWidth=3.5;g.lineCap='round';for(const[a,l]of[[-2.5,1],[-2.1,1.3],[-1.75,1]]){const q=14+f*20*l;g.beginPath();g.moveTo(-18+Math.cos(a)*26,-12+Math.sin(a)*26);g.lineTo(-18+Math.cos(a)*(26+q),-12+Math.sin(a)*(26+q));g.stroke()}}g.restore()}
g.fillStyle='rgba(74,140,124,.66)';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+8;x+=8)g.lineTo(x,wy+(calm?0:Math.sin(x*.03+t*1.6)*(3+f*4))+Math.exp(-(((x-cx)/60)**2))*(push?y*.06:0));g.lineTo(W+8,H);g.fill();
const ly=wy+max*LIMIT+R;g.fillStyle='rgba(28,62,56,.5)';g.fillRect(0,ly,W,H-ly);g.strokeStyle='rgba(252,250,245,.65)';g.setLineDash([7,8]);g.lineWidth=2;g.beginPath();g.moveTo(0,ly);g.lineTo(W,ly);g.stroke();g.setLineDash([]);g.fillStyle='#fcfaf5';g.font='600 15px '+FONT;g.textAlign='left';g.fillText('壓不住的深度',16,ly+25);
if(push){g.strokeStyle='#fcfaf5';g.lineWidth=5;g.lineCap='round';for(const k of[-26,0,26]){const l=8+f*30,a=Math.min(H-6,by+R+8+l);g.beginPath();g.moveTo(cx+k,a);g.lineTo(cx+k,a-l);g.moveTo(cx+k-7,a-l+8);g.lineTo(cx+k,a-l);g.lineTo(cx+k+7,a-l+8);g.stroke()}}
g.fillStyle='#4a8c7c';for(const p of drops){g.beginPath();g.arc(cx+p.x,wy+p.y,4,0,TAU);g.fill()}}
loop($('c2'),step)}

/* 2 軌跡 */
if($('c3')){let W,H,mode='ext',kind=0,only=false,items=[],trail=[],me,next=0,touched=false,warn=0,clock=0;const names=['綠色的禮物','金色的禮物','紅色的禮物'],box=[['#4d7a56','#f0d48a'],['#d9b45c','#4d6854'],['#b9584a','#f7ead0']];
const g=fit($('c3'),(w,h)=>{const first=!W;W=w;H=h;if(first)items=[[.2,.24],[.8,.2],[.72,.8]];reset(true)});
const r=()=>Math.min(W,H)*.27,out=([x,y])=>{const m=r()+38,p=x*W-W/2,q=y*H-H/2,d=Math.hypot(p,q)||1;if(d>=m)return[x,y];return[Math.max(.07,Math.min(.93,(W/2+p/d*m)/W)),Math.max(.08,Math.min(.92,(H/2+q/d*m)/H))]},goal=i=>{const[x,y]=items[i];return mode==='ext'?[x*W,y*H]:[W/2+(x-.5)*2*r()*.68,H/2+(y-.5)*2*r()*.74]};
function reset(fast){me={x:mode==='ext'?W*.12:W/2-r()*.1,y:mode==='ext'?H*.78:H/2+r()*.55,a:-.4};trail=[[me.x,me.y]];next=0;if(fast||calm)for(let i=0;i<4000&&next<items.length;i++)walk(.016);draw(0)}
function walk(dt){if(next>=items.length)return;const[x,y]=goal(next),dx=x-me.x,dy=y-me.y,d=Math.hypot(dx,dy),sp=mode==='ext'?150:80;if(d<9){next++;return}let da=Math.atan2(dy,dx)-me.a;da=Math.atan2(Math.sin(da),Math.cos(da));const turn=(2.1+90/(d+12))*dt;me.a+=Math.max(-turn,Math.min(turn,da));me.x+=Math.cos(me.a)*sp*dt;me.y+=Math.sin(me.a)*sp*dt;const l=trail.at(-1);if(Math.hypot(me.x-l[0],me.y-l[1])>4)trail.push([me.x,me.y])}
function thing(x,y,s,al,ghost){const[c,rb]=box[kind];g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=al;g.lineJoin='round';if(ghost){g.strokeStyle=c;g.lineWidth=3;g.setLineDash([5,4]);g.strokeRect(-15,-13,30,26);g.beginPath();g.moveTo(0,-13);g.lineTo(0,13);g.stroke();g.setLineDash([])}else{g.fillStyle=c;g.fillRect(-16,-8,32,24);g.fillRect(-19,-15,38,9);g.fillStyle=rb;g.fillRect(-3.5,-15,7,31);g.strokeStyle=rb;g.lineWidth=3.5;g.beginPath();g.moveTo(0,-15);g.quadraticCurveTo(-13,-27,-12,-18);g.quadraticCurveTo(-10,-14,0,-15);g.quadraticCurveTo(13,-27,12,-18);g.quadraticCurveTo(10,-14,0,-15);g.stroke()}g.restore()}
function draw(t){if(!W)return;const dark=document.documentElement.getAttribute('data-theme')==='night',ink=dark?'#e7c96f':'#354f3d';g.clearRect(0,0,W,H);
if(mode==='int'){g.fillStyle=dark?'#223453':'#f9f6ea';g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.ellipse(W/2,H/2,r(),r(),0,0,TAU);g.fill();g.stroke();g.fillStyle=ink;g.font='600 15px '+FONT;g.textAlign='center';g.fillText('心裡的印象',W/2,H/2+r()+22)}
if(!only)items.forEach(([x,y],i)=>{if(mode==='int'){const q=goal(i);g.setLineDash([3,6]);g.strokeStyle=dark?'#7d8da8':'#93a08c';g.lineWidth=1.5;g.beginPath();g.moveTo(x*W,y*H);g.lineTo(...q);g.stroke();g.setLineDash([]);thing(q[0],q[1],.7,.95,true)}thing(x*W,y*H,1,mode==='ext'&&i<next?.45:1)});
g.setLineDash(only?[]:[9,8]);g.lineCap='round';g.lineJoin='round';g.strokeStyle=dark?'#e2bd63':only?'#a7833e':'#4d6854';g.lineWidth=only?6:3.5;g.beginPath();trail.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([]);
if(!only){const s=mode==='ext'?1:.72,h=next<items.length&&!calm?Math.abs(Math.sin(t*9))*4:0,f=Math.cos(me.a)<0?-1:1;g.save();g.translate(me.x,me.y-h);g.scale(s*f,s);g.fillStyle='#fcfaf0';g.strokeStyle='#26372e';g.lineWidth=3;g.beginPath();g.moveTo(-18,12);g.quadraticCurveTo(-22,-14,-2,-22);g.quadraticCurveTo(2,-32,9,-31);g.quadraticCurveTo(6,-26,8,-21);g.quadraticCurveTo(23,-12,18,12);g.quadraticCurveTo(0,20,-18,12);g.closePath();g.fill();g.stroke();g.fillStyle='#26372e';g.beginPath();g.arc(2,-5,2.8,0,TAU);g.arc(12,-5,2.8,0,TAU);g.fill();g.fillStyle='#e9b89a';g.beginPath();g.arc(-4,2,3.4,0,TAU);g.fill();g.restore()}
const n=names[kind];if(t<warn)return;say('t3',only?`禮物和追它的人都拿走了，路線還在。<b>功能不是追求的內容，也不是追求的工具，而是這個追逐過程本身。</b>`:touched&&kind?`換成${n}，走法卻沒有變。<b>功能看的是怎樣追，不是追什麼。</b>`:mode==='ext'?`外傾者被外面的客體吸引，直接走向禮物。這條虛線，就是慾望走過的痕跡。`:`禮物只能放在外面，心裡只有它的投影。內傾者追的是這個投影：<b>客體在外，活動在內。</b>`)}
loop($('c3'),(dt,t)=>{clock=t;if(!calm)walk(dt);draw(t)});
const put=(x,y)=>{if(mode==='int')[x,y]=out([x,y]);if(items.length>=6){items.shift();next=Math.max(0,next-1)}items.push([x,y]);if(calm)for(let i=0;i<2000&&next<items.length;i++)walk(.016);if(only)$('hide').click();draw(0)};
$('c3').onclick=e=>{const b=$('c3').getBoundingClientRect();if(mode==='int'&&Math.hypot(e.clientX-b.left-W/2,e.clientY-b.top-H/2)<r()+8){warn=clock+2.6;say('t3','<b>心裡不能直接放東西。</b>外在客體在外面，心裡只會出現它的投影。點圓圈外面試試。');return}put(Math.max(.07,Math.min(.93,(e.clientX-b.left)/b.width)),Math.max(.1,Math.min(.9,(e.clientY-b.top)/b.height)))};
let k=0;$('add').onclick=()=>put(...[[.38,.82],[.5,.15],[.88,.52],[.14,.5]][k++%4]);$('swap').onclick=()=>{kind=(kind+1)%3;touched=true;draw(0)};
$('hide').onclick=()=>{only=!only;$('hide').setAttribute('aria-pressed',only);draw(0)};
for(const m of['ext','int'])$(m).onclick=()=>{mode=m;only=false;warn=0;if(m==='int')items=items.map(out);$('hide').setAttribute('aria-pressed',false);$('ext').setAttribute('aria-pressed',m==='ext');$('int').setAttribute('aria-pressed',m==='int');reset(false)}}

/* 3 手套與寶石 */
if($('c4')){$('c4').insertAdjacentHTML('afterend',`<svg viewBox="0 0 600 420" role="img" aria-label="鑲著寶石的手套"><defs><linearGradient id="mp-gl" x1="0" x2="1"><stop stop-color="#6b8a5c"/><stop offset="1" stop-color="#3e5a43"/></linearGradient><linearGradient id="mp-au" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0d48a"/><stop offset="1" stop-color="#a7833e"/></linearGradient></defs>
<g transform="translate(297 236) scale(.78) translate(-297 -250)"><g id="mp-glove"><g fill="url(#mp-gl)" stroke="#1a2a20" stroke-width="4" stroke-linejoin="round">
<rect x="228" y="92" width="36" height="120" rx="18" transform="rotate(-9 246 210)"/><rect x="266" y="66" width="38" height="140" rx="19" transform="rotate(-2 285 206)"/><rect x="306" y="74" width="37" height="132" rx="18" transform="rotate(5 324 206)"/><rect x="344" y="104" width="33" height="110" rx="16" transform="rotate(13 360 214)"/>
<path d="M226 250C198 236 176 212 168 188c-6-18 16-30 30-14l38 44z"/><path d="M222 190h152c10 46 2 92-22 128H248c-26-36-34-82-26-128z"/></g>
<g fill="url(#mp-au)" stroke="#5f4817" stroke-width="3"><path d="M222 200q76-22 152 0v16q-76-20-152 0z"/><path d="M236 312h128l22 84q-86 22-172 0z"/><path d="M297 222l42 42-42 42-42-42z"/></g>
<path d="M242 338q55 14 116 0M234 366q66 16 132 0" fill="none" stroke="#5f4817" stroke-width="3"/>
<path id="mp-crest" d="M297 232l32 32-32 32-32-32z"/><path d="M297 232l-32 32h64z" fill="#fff" opacity=".28"/><text id="mp-main" x="297" y="271" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">Fe</text>
<circle cx="297" cy="352" r="21" fill="#3b2c0d" stroke="#f0d48a" stroke-width="3"/></g>
<g id="mp-gem" style="transition:transform .5s cubic-bezier(.3,1.3,.5,1)"><path id="mp-gemc" d="M297 335l17 17-17 17-17-17z" stroke="#fcfaf5" stroke-width="1.5"/><path d="M297 335l-17 17h34z" fill="#fff" opacity=".35"/><text id="mp-aux" x="297" y="357" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Se</text></g></g></svg>`);let W,H,who='Fe',sup='Se',gem=true,t0=-9,now=0,seed=[];
const F={Te:['邏輯','#5b76b8','#bccbf7'],Fe:['情感','#c0583f','#f7b995'],Se:['感覺','#3a8f66','#a6ecc4'],Ne:['直覺','#8a63b5','#dcc3fa'],Ti:['邏輯','#3c5596','#9fb4ee'],Fi:['情感','#9c3f4c','#f3a3a8'],Si:['感覺','#2c7257','#8ad3ad'],Ni:['直覺','#66478f','#c3a4ec']};
const rat=f=>/[TF]/.test(f[0]),opts=f=>(rat(f)?['S','N']:['T','F']).map(x=>x+f[1]),code=()=>f3(who,sup),f3=(d,a)=>d[1].toUpperCase()+d[0]+a[0];
const g=fit($('c4'),(w,h)=>{W=w;H=h;draw()});
$('dom').innerHTML=Object.keys(F).map(f=>`<button type="button" class="mp-b" data-f="${f}">${f}<small>${f[1]==='e'?'外傾':'內傾'}${F[f][0]}</small></button>`).join('');
function sync(){for(const b of $('dom').children)b.setAttribute('aria-pressed',b.dataset.f===who);$('gems').innerHTML=opts(who).map(f=>`<button data-f="${f}" class="mp-b" aria-pressed="${gem&&f===sup}">${f} ${F[f][0]}</button>`).join('');
$('crest').setAttribute('fill',F[who][1]);$('gemc').setAttribute('fill',F[sup][1]);$('main').textContent=who;$('aux').textContent=sup;$('gem').style.transform=gem?'none':'translate(190px,38px)';$('take').textContent=gem?'拆下寶石':'鑲上寶石';
for(const s of $('res').children)s.hidden=s.dataset.combo!==(gem?code():who)}
function fire(){seed=Array.from({length:30},(_,i)=>[i/30*TAU+Math.random()*.5,.4+Math.random()*.6,Math.random()]);t0=now||.001;say('t4',!gem?'沒有寶石，手套照樣能出手。<b>主導功能才是發揮作用的那一個。</b>':rat(who)?`寶石的材料不斷流向手套，支撐它建立${/T/.test(who)?'邏輯':'價值'}。`:who[1]==='e'?`寶石劃出一個${/T/.test(sup)?'邏輯':'情感'}的範疇，手套在裡面自由探索。`:`手套不斷感知，寶石用${/T/.test(sup)?'邏輯':'情感'}為它的經驗劃出輪廓。`);if(calm)draw()}
function mark(f,x,y,s){g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=F[f][2];g.lineWidth=2.2;g.beginPath();const k=f[0];
if(k==='S'){if(f==='Se'){g.moveTo(-s,0);g.lineTo(s,0);g.moveTo(0,-s);g.lineTo(0,s);g.stroke()}else{g.arc(0,0,s*.8,0,TAU);g.moveTo(s*.35,0);g.arc(0,0,s*.35,0,TAU);g.stroke()}}
else if(k==='N'){if(f==='Ne'){g.moveTo(0,s);g.lineTo(0,0);g.lineTo(-s*.8,-s*.8);g.moveTo(0,0);g.lineTo(s*.8,-s*.8);g.stroke()}else{g.moveTo(-s,0);g.quadraticCurveTo(-s*.5,-s,0,0);g.quadraticCurveTo(s*.5,s,s,0);g.stroke()}}
else if(k==='T'){g.rect(-s*.6,-s*.6,s*1.2,s*1.2);g.stroke()}else{g.moveTo(0,s*.75);g.bezierCurveTo(-s*1.3,-s*.1,-s*.6,-s*1.1,0,-s*.35);g.bezierCurveTo(s*.6,-s*1.1,s*1.3,-s*.1,0,s*.75);g.fill()}g.restore()}
const poly=(x,y,r,n,a)=>{g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x+Math.cos(a+i/n*TAU)*r,y+Math.sin(a+i/n*TAU)*r);g.stroke()};
function draw(){if(!W)return;const s=Math.min(W/600,H/420),cx=W/2-3*s,cy=H/2+20*s,still=calm&&t0>-9,e=still?1.6:now-t0,M=Math.hypot(W,H)*.5,I=195*s,ex=who[1]==='e';g.clearRect(0,0,W,H);g.fillStyle='#22352a';g.fillRect(0,0,W,H);g.fillStyle='#2b4233';g.beginPath();g.arc(cx,cy,I,0,TAU);g.fill();
const a=e<4.4?Math.min(1,e*3)*Math.min(1,(4.4-e)*1.2):0;if(a<=0)return;const G=1-Math.pow(1-Math.min(1,e/1.3),3),[,c,hi]=F[who],A=[];g.globalAlpha=a;g.lineCap=g.lineJoin='round';g.lineWidth=3;g.strokeStyle=c;const P=(q,r)=>[cx+Math.cos(q)*r,cy+Math.sin(q)*r],dot=(p,r)=>{g.fillStyle=hi;g.beginPath();g.arc(...p,r,0,TAU);g.fill()};
// 理性：寶石是材料。非理性：寶石劃出範疇
const FR=ex?Math.min(W,H)*.47:I*1.02;
if(gem&&!rat(who)){g.save();g.strokeStyle=F[sup][2];g.lineWidth=3;g.setLineDash([10,9]);if(sup[0]==='T')poly(cx,cy,FR*1.06,6,Math.PI/6);else{g.beginPath();g.arc(cx,cy,FR,0,TAU);g.stroke()}g.restore();for(let i=0;i<6;i++)mark(sup,...P(i/6*TAU+Math.PI/6,FR*1.06),11*s+3)}
const L=!rat(who)&&gem?FR*.94:ex?M:I;
if(who==='Te'){for(let i=0;i<12;i++){const q=i/12*TAU;g.beginPath();g.moveTo(...P(q,80*s));g.lineTo(...P(q,80*s+(M-80*s)*G));g.stroke()}for(let k=1;k<4;k++){const r=(70*s+k*95*s)*G;poly(cx,cy,r,12,0);for(let i=0;i<12;i++){const p=P(i/12*TAU,r);g.fillStyle=hi;g.fillRect(p[0]-5,p[1]-5,10,10);if(i%2===k%2)A.push(p)}}}
else if(who==='Fe'){for(let k=1;k<=3;k++){const r=(70*s+k*88*s)*G,n=6+k*4;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();for(let i=0;i<n;i++){const p=P(i/n*TAU+k*.2,r);dot(p,6*s+2);if(i%2)A.push(p)}}}
else if(who==='Ti'){g.strokeStyle=hi;for(let k=0;k<5;k++){const r=(78+k*28)*s*G;poly(cx,cy,r,4+k%2*4,k*Math.PI/8);if(k>1)for(let i=0;i<4;i++)A.push(P(k*Math.PI/8+i*TAU/4,r))}}
else if(who==='Fi'){for(let k=0;k<3;k++){const n=8,r=(110+k*38)*s*G;g.strokeStyle=k%2?hi:c;for(let i=0;i<n;i++){const q=i/n*TAU+k*TAU/16,p=P(q,r),u=P(q-.3,r*.62),v=P(q+.3,r*.62);g.beginPath();g.moveTo(cx,cy);g.quadraticCurveTo(...u,...p);g.quadraticCurveTo(...v,cx,cy);g.stroke();if(k===2)A.push(p)}}}
else if(who==='Se'){for(const[q,l,w]of seed){const z=q+Math.sin(e*2.4+w*9)*.25,d=80*s+(L-95*s)*l*G,p=P(z,d),n=(26+54*w)*s,o=P(z,Math.max(40*s,d-n)),m=P(z+.14,d-n/2);g.strokeStyle=w>.5?hi:c;g.lineWidth=3+w*4;g.beginPath();g.moveTo(...p);g.quadraticCurveTo(...m,...o);g.stroke()}}
else if(who==='Ne'){const br=(x,y,q,l,n)=>{const X=x+Math.cos(q)*l*G,Y=y+Math.sin(q)*l*G;g.strokeStyle=n?c:hi;g.lineWidth=1.5+n*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(n)for(const d of[-.42,.36])br(X,Y,q+d+Math.sin(e*1.7+q*5)*.14,l*.72,n-1);else dot([X,Y],3.5)};for(let i=0;i<9;i++)br(...P(i/9*TAU,70*s),i/9*TAU,(L-70*s)*.4,2)}
else if(who==='Si'){for(let k=0;k<9;k++){const r=(74+k*13.5)*s*Math.min(1,Math.max(0,e*2.4-k*.2));if(r<74*s*.5)continue;g.strokeStyle=k%3?c:hi;g.lineWidth=k%3?2:3.5;g.beginPath();for(let q=0;q<=TAU+.05;q+=.08)g.lineTo(...P(q,Math.min(L,r*(1+.035*Math.sin(q*3+k*.5)+.02*Math.sin(q*7)))));g.stroke()}}
else{for(let i=0;i<7;i++){g.strokeStyle=i%2?hi:c;g.beginPath();for(let u=0;u<=1;u+=.04){const q=i/7*TAU+u*2.7+e*.55,r=(66*s+(L-66*s)*u)*G;g.lineTo(...P(q+Math.sin(u*9+e*2)*.06,r))}g.stroke()}}
if(gem&&rat(who))A.forEach((p,i)=>{const u=still?.4:(e*.75+i*.37)%1,d=Math.hypot(p[0]-cx,p[1]-cy)||1,k=1+(1-u)*60*s/d;g.globalAlpha=a*Math.min(1,u*4)*Math.min(1,(1-u)*5);mark(sup,cx+(p[0]-cx)*k,cy+(p[1]-cy)*k,9*s+3)});g.globalAlpha=1}
let first=true;loop($('c4'),(dt,t)=>{now=t;if(first){first=false;if(t0<0)fire()}draw()});
$('fire').onclick=fire;$('take').onclick=()=>{gem=!gem;sync();say('t4',gem?'寶石鑲回手套，又可以幫上忙了。':'拆下來的寶石自己不會發光。<b>輔助功能不能單獨發揮作用。</b>再按「出手」，看看只有手套會怎樣。')};
$('off').onclick=()=>{const x=$('glove');x.classList.remove('mp-no');void x.getBoundingClientRect();x.classList.add('mp-no');say('t4','脫不下來。<b>主導功能不是可以換的裝備，它就是你出手的方式。</b>選另一隻手套，等於換了另一個人。')};
const link=()=>{try{history.replaceState(null,'','?type='+code())}catch(e){}};$('dom').onclick=e=>{const b=e.target.closest('button');if(!b)return;who=b.dataset.f;sup=opts(who)[0];gem=true;sync();fire();link()};$('gems').onclick=e=>{const b=e.target.closest('button');if(!b)return;sup=b.dataset.f;gem=true;sync();fire();link();$('gems').querySelector('[aria-pressed=true]').focus()};
const want=/^([EI])([TFSN])([TFSNX])?$/.exec(new URLSearchParams(location.search).get('type')||'');if(want){const e=want[1]==='E'?'e':'i';who=want[2]+e;sup=opts(who).includes(want[3]+e)?want[3]+e:opts(who)[0]}sync();say('t4','按「出手」，看看這個組合的效果。')}
})();
