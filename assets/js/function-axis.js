/* 文章裡的互動圖：sine、nise、tife、fite、ratio、mbti、split。由 _includes/function-axis.html 放進文章。
   說明文字在各段的 say、grab、drag；六個價值在 VAL（第 1 與第 4、2 與 5、3 與 6 個互相對立）。
   nise 的三個圖形在 FORMS：body 是碎片拼出的輪廓，a 是視角，l 是實體的圖層。 */
(function(){
'use strict';
var W=600,H=440,still=matchMedia('(prefers-reduced-motion:reduce)').matches,FONT='"Noto Serif TC","Source Han Serif TC","Songti TC","PMingLiU",serif';
var C={cream:'#f6efd9',gold:'#e0b95a',green:'#7fae86',deep:'#2c4636',mint:'#9fd0c0',rose:'#e79a8f',grey:'#7f8d84'};
var clamp=function(x,a,b){return Math.max(a,Math.min(b,x))},mix=function(a,b,t){return a+(b-a)*t},smooth=function(a,b,x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
function text(g,s,x,y,size,color,alpha,align,weight){if(alpha<=.01)return;g.globalAlpha=alpha;g.fillStyle=color;g.font=(weight||600)+' '+size+'px '+FONT;g.textAlign=align||'center';g.textBaseline='middle';g.fillText(s,x,y);g.globalAlpha=1}
function line(g,pts,color,w,alpha){g.globalAlpha=alpha==null?1:alpha;g.strokeStyle=color;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke();g.globalAlpha=1}
function egg(g,x,y,r){g.beginPath();g.moveTo(x,y-r*1.25);g.bezierCurveTo(x+r*.75,y-r*1.25,x+r,y-r*.2,x+r,y+r*.25);g.bezierCurveTo(x+r,y+r*.85,x+r*.5,y+r*1.05,x,y+r*1.05);g.bezierCurveTo(x-r*.5,y+r*1.05,x-r,y+r*.85,x-r,y+r*.25);g.bezierCurveTo(x-r,y-r*.2,x-r*.75,y-r*1.25,x,y-r*1.25);g.closePath()}

/* ---- 小圖示，畫在 -20..20 的方格裡 ---- */
function icon(g,name,x,y,s,alpha){
  if(alpha<=.01)return;g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=alpha;g.lineWidth=2;g.lineJoin=g.lineCap='round';g.strokeStyle=C.cream;g.fillStyle=C.cream;
  var c=function(x,y,r,f){g.beginPath();g.arc(x,y,r,0,7);if(f){g.fillStyle=f;g.fill()}else g.stroke()},p=function(d,f){var q=new Path2D(d);if(f){g.fillStyle=f;g.fill(q)}else g.stroke(q)};
  if(name==='蛋'){egg(g,0,1,13);g.fillStyle=C.cream;g.fill()}
  if(name==='小雞'){c(0,3,13,C.gold);c(-4,0,1.8,C.deep);c(4,0,1.8,C.deep);p('M-3 4L0 8L3 4Z','#d98243');p('M0 -10Q-2 -16 -5 -15M0 -10Q2 -16 4 -16')}
  if(name==='母雞'){p('M-15 2Q-18 -8 -12 -12Q-4 2 4 -4Q3 -15 10 -15Q16 -14 15 -5Q15 13 0 14Q-13 14 -15 2Z',C.cream);p('M7 -14Q8 -20 10 -16Q13 -20 14 -13Z','#cf6b5d');p('M15 -9L20 -7L15 -5Z','#d98243');c(11,-9,1.5,C.deep);p('M-8 4Q-2 10 5 3');g.strokeStyle='#d98243';p('M-2 14V19M4 14V19')}
  if(name==='荷包蛋'){p('M-16 2Q-18 -10 -6 -12Q4 -17 11 -9Q20 -5 15 5Q12 15 1 12Q-12 15 -16 2Z',C.cream);c(0,0,6.5,C.gold)}
  if(name==='恐龍'){p('M-18 10Q-8 10 -6 0Q-4 -8 3 -8L4 -15Q12 -19 17 -13L17 -9L9 -8Q12 2 8 8L9 15H4L3 10L-3 10L-4 15H-9L-8 10Q-13 13 -18 10Z',C.green);c(10,-13,1.5,C.deep)}
  if(name==='蛋糕'){p('M-14 -2H14V13H-14Z',C.rose);p('M-14 -2Q-10 5 -7 0Q-3 6 0 0Q4 6 7 0Q10 5 14 -2Z',C.cream);p('M0 -4V-11');c(0,-14,2.2,C.gold)}
  if(name==='星球'){c(0,0,10,C.mint);g.strokeStyle=C.gold;g.beginPath();g.ellipse(0,0,19,5,-.35,0,7);g.stroke()}
  if(name==='彩蛋'){egg(g,0,1,13);g.fillStyle='#b79ad0';g.fill();p('M-12 2L-8 -3L-4 2L0 -3L4 2L8 -3L12 2');c(-5,8,1.6,C.gold);c(5,8,1.6,C.gold);c(0,-9,1.6,C.gold)}
  if(name==='不倒翁'){egg(g,0,1,14);g.fillStyle='#cf6b5d';g.fill();c(0,-2,7,C.cream);c(-3,-3,1.5,C.deep);c(3,-3,1.5,C.deep);p('M-5 10Q0 14 5 10')}
  if(name==='龍'){p('M-16 12Q-18 -2 -6 -2Q4 -2 2 -10L-2 -16L6 -14Q16 -14 18 -5L8 -4Q12 12 -2 13Q-10 14 -16 12Z',C.gold);p('M-8 -2L-14 -14L2 -5Z',C.cream);c(8,-9,1.5,C.deep)}
  g.restore();
}

/* ---- 每個對軸的共用外殼 ---- */
function make(key,conf){
  var box=document.querySelector('[data-ax="'+key+'"]');if(!box)return;
  box.innerHTML='<div class="ax-bar"><button type="button" class="ax-end" data-to="0"><b>'+conf.ends[0][0]+'</b>'+conf.ends[0][1]+'</button><input type="range" min="0" max="100" value="'+(conf.start*100)+'" aria-label="'+conf.ends[0].join(' ')+' 到 '+conf.ends[1].join(' ')+'"><button type="button" class="ax-end" data-to="1"><b>'+conf.ends[1][0]+'</b>'+conf.ends[1][1]+'</button></div><canvas role="img" aria-label="'+conf.alt+'"></canvas><div class="ax-btns"></div><p class="ax-say" aria-live="polite"></p>';
  var range=box.querySelector('input'),cv=box.querySelector('canvas'),say=box.querySelector('.ax-say'),ends=box.querySelectorAll('.ax-end'),g=cv.getContext('2d');
  var A={v:conf.start,goal:conf.start,t:0,S:{},w:0,h:0,k:1,ox:0,oy:0,note:null},bt=[],ex=[];
  A.say=function(s){A.note=s;show()};
  A.go=function(v){A.goal=v;range.value=v*100;A.note=null;show()};
  var last='';
  function show(){var z=conf.zone?conf.zone(A):A.goal<.3?0:A.goal>.7?1:.5;ends[0].classList.toggle('on',z===0);ends[1].classList.toggle('on',z===1);bt.forEach(function(b,i){b.setAttribute('aria-pressed',String(z===i))});ex.forEach(function(q){if(q[2])q[3].hidden=!q[2](A,z);if(q[4])q[3].setAttribute('aria-pressed',String(!!q[4](A,z)))});var s=A.note||conf.say(z,A);if(s!==last){last=s;say.innerHTML=s}}
  A.show=show;
  function to(z){if(conf.to)conf.to(A,z);else A.go(z)}
  range.addEventListener('input',function(){A.goal=range.value/100;A.note=null;show()});
  range.addEventListener('change',function(){conf.snap&&conf.snap(A)});
  if(conf.slider)range.setAttribute('aria-label',conf.slider);
  ends.forEach(function(b){b.addEventListener('click',function(){to(+b.dataset.to)})});
  function button(label,fn){var e=document.createElement('button');e.type='button';e.className='ax-b';e.textContent=label;e.addEventListener('click',fn);box.querySelector('.ax-btns').appendChild(e);return e}
  conf.pair.forEach(function(n,i){bt.push(button(n,function(){to(i)}))});
  (conf.extra||[]).forEach(function(b){var e=button(b[0],function(){b[1](A)});if(b[2])e.className+=' ax-sub';ex.push([b[0],b[1],b[2],e,b[3]])});
  if(conf.nobar)box.querySelector('.ax-bar').style.display='none';
  /* 按住畫面裡的東西可以拖動；切換兩端只用按鈕和上方的軸 */
  var P=null;
  function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-A.ox)/A.k,(e.clientY-r.top-A.oy)/A.k]}
  cv.addEventListener('touchstart',function(e){var q=at(e.touches[0]);if((conf.grip||conf.hit)(A,q[0],q[1]))e.preventDefault()},{passive:false});
  cv.addEventListener('pointerdown',function(e){if(e.button)return;var q=at(e);P={x:q[0],y:q[1],lx:q[0],ly:q[1],hit:(e.pointerType==='touch'&&conf.grip||conf.hit)(A,q[0],q[1]),on:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',function(e){var q=at(e);if(!P){cv.style.cursor=conf.over&&conf.over(A,q[0],q[1])?'pointer':conf.hit(A,q[0],q[1])?'grab':'default';return}
    if(!P.on&&P.hit&&Math.hypot(q[0]-P.x,q[1]-P.y)>7){P.on=true;cv.style.cursor='grabbing';conf.grab&&conf.grab(A,P.x,P.y)}
    if(P.on)conf.drag(A,q[0],q[1],q[0]-P.lx,q[1]-P.ly,P);P.lx=q[0];P.ly=q[1]});
  cv.addEventListener('pointerup',function(e){var p=P,q=at(e);P=null;if(!p)return;if(p.on){cv.style.cursor='grab';conf.drop&&conf.drop(A);return}
    if(Math.hypot(q[0]-p.x,q[1]-p.y)>12)return;if(conf.tap)conf.tap(A,q[0],q[1])});
  cv.addEventListener('pointercancel',function(){if(P&&P.on&&conf.drop)conf.drop(A);P=null});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);A.w=r.width;A.h=r.height;cv.width=r.width*d;cv.height=r.height*d;A.d=d;A.k=Math.min(r.width/W,r.height/H);A.ox=(r.width-W*A.k)/2;A.oy=(r.height-H*A.k)/2}
  size();A.L0=-A.ox/A.k;A.T0=-A.oy/A.k;new ResizeObserver(size).observe(cv);
  conf.init&&conf.init(A);conf.setup&&conf.setup(A,box,button);show();
  var on=false,prev=0;
  new IntersectionObserver(function(e){var was=on;on=e[0].isIntersecting;if(on&&!was){prev=performance.now();requestAnimationFrame(frame)}}).observe(cv);
  function frame(now){
    if(!on)return;var dt=Math.min(.05,(now-prev)/1000);prev=now;A.t+=still?dt*.15:dt;A.dt=dt;
    A.v+=(A.goal-A.v)*(1-Math.exp(-dt*5));
    g.setTransform(A.d*A.k,0,0,A.d*A.k,A.ox*A.d,A.oy*A.d);g.globalAlpha=1;
    A.L=-A.ox/A.k;A.T=-A.oy/A.k;A.R=W-A.L;A.B=H-A.T;
    g.clearRect(A.L,A.T,A.R-A.L,A.B-A.T);conf.draw(g,A);requestAnimationFrame(frame);
  }
}


/* ================= Si－Ne ================= */
var POSS=['荷包蛋','小雞','恐龍','蛋糕','星球','彩蛋','不倒翁','龍'],LIFE=['蛋','小雞','母雞'];
make('sine',{ends:[['Si','觀點'],['Ne','可能']],start:1,alt:'一顆蛋：一端收縮成包含過去和未來的一點，另一端展開成許多可能',pair:['觀測它','放開它'],
  say:function(z){return z===1?'<b>所有可能同時為真。</b>它可以是荷包蛋、恐龍、星球。眼前這顆蛋反而變得模糊，重要的是它還能成為什麼。':z===0?'<b>一切可能都收進了這一點。</b>這顆蛋由母雞生下，也會長成母雞。只看這一刻，已經看得見它的過去和未來。':'可能性正在收縮或展開。收得越緊，看得見的可能越少；放得越開，這顆蛋本身越模糊。'},
  init:function(A){A.S.x=A.S.y=0;A.S.vx=A.S.vy=0;A.S.lag=POSS.map(function(){return[0,0]})},
  hit:function(A,x,y){return Math.hypot(x-300-A.S.x,y-220-A.S.y)<(A.v<.5?125:52)},
  grab:function(A){A.S.held=true;A.say(A.goal<.5?'<b>過去和未來都跟著它走。</b>你拖動的不只是眼前這一刻，而是整個由來和去向，拆不開來。':'<b>你抓住的蛋幾乎是空的。</b>四周的可能各自飄動，沒有一種被它固定下來。')},
  drag:function(A,x,y,dx,dy){A.S.x=clamp(A.S.x+dx,-190,190);A.S.y=clamp(A.S.y+dy,-95,95)},
  drop:function(A){A.S.held=false},
  draw:function(g,A){
    var S=A.S,v=A.v,i,t=A.t,e=smooth(0,1,v);
    if(!S.held){S.vx+=(-S.x*60-S.vx*9)*A.dt;S.vy+=(-S.y*60-S.vy*9)*A.dt;S.x+=S.vx*A.dt;S.y+=S.vy*A.dt}else S.vx=S.vy=0;
    var x=300+S.x,y=220+S.y;
    /* 引力圈：Si 向內收，Ne 向外擴 */
    for(i=0;i<6;i++){var f=((t*.11*(v>.5?1:-1)+i/6)%1+1)%1,r=50+f*260;g.globalAlpha=(1-f)*Math.min(1,f*5)*.28*Math.abs(v-.5)*2;g.strokeStyle=v>.5?C.mint:C.gold;g.lineWidth=1.6;g.beginPath();g.arc(x,y,r,0,7);g.stroke()}
    g.globalAlpha=1;
    POSS.forEach(function(n,i){
      var a=i/8*Math.PI*2-.4+(1-e)*3.4+Math.sin(t*.5+i)*.05,rr=(i%2?176:142)*e,wob=e*7;
      var q=S.lag[i],z=1-Math.exp(-A.dt*(1.6+i%4*1.1));q[0]+=(S.x-q[0])*z;q[1]+=(S.y-q[1])*z;var bx=mix(x,300+q[0]*.75,e),by=mix(y,220+q[1]*.75,e);
      var px=bx+Math.cos(a)*rr*1.28+Math.sin(t*.8+i*2)*wob,py=by+Math.sin(a)*rr*.98+Math.cos(t*.7+i*1.7)*wob,al=smooth(.12,.6,v);
      var b=a-.5*(1.2-e);
      g.globalAlpha=al*.5;g.strokeStyle=C.mint;g.lineWidth=1.5;g.setLineDash([4,6]);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(b)*rr*.7,y+Math.sin(b)*rr*.7,px,py);g.stroke();g.setLineDash([]);
      icon(g,n,px,py,.55+e*.85,al);
    });
    /* 中央的蛋 */
    var s=1-smooth(.15,.75,v),R=44;
    var gl=g.createRadialGradient(x,y,8,x,y,150);gl.addColorStop(0,'rgba(224,185,90,'+.5*s+')');gl.addColorStop(1,'rgba(224,185,90,0)');g.fillStyle=gl;g.fillRect(x-160,y-160,320,320);
    g.globalAlpha=(1-s)*.75;egg(g,x,y,30);g.fillStyle='#1c2c23';g.fill();g.setLineDash([5,6]);g.strokeStyle=C.cream;g.lineWidth=2;g.stroke();g.setLineDash([]);
    if(s>.01){
      var rr=mix(170,104,s);g.globalAlpha=s*.9;g.strokeStyle=C.gold;g.lineWidth=2.5;g.beginPath();g.arc(x,y,rr,0,7);g.stroke();
      LIFE.forEach(function(n,i){var a=-Math.PI/2+i*Math.PI*2/3,m=a+Math.PI/3,on=i===0,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;
        g.globalAlpha=s;g.fillStyle='#2a4034';g.beginPath();g.arc(px,py,on?30:25,0,7);g.fill();g.strokeStyle=C.gold;g.lineWidth=on?3:1.5;g.stroke();icon(g,n,px,py,on?1.05:.85,s);
        var ax=x+Math.cos(m)*rr,ay=y+Math.sin(m)*rr,d=m+Math.PI/2;g.save();g.translate(ax,ay);g.rotate(d);line(g,[[-6,-7],[4,0],[-6,7]],C.gold,2.5,s);g.restore()});
      text(g,'過去',x-rr*.87-50,y+rr*.5+4,21,C.gold,s);text(g,'未來',x+rr*.87+50,y+rr*.5+4,21,C.gold,s);text(g,'現在',x,y-rr-44,21,C.gold,s);
      g.globalAlpha=s;egg(g,x,y,R);var eg=g.createRadialGradient(x-14,y-22,4,x,y,62);eg.addColorStop(0,'#fff6d8');eg.addColorStop(.6,'#e0b95a');eg.addColorStop(1,'#8f6a26');g.fillStyle=eg;g.fill();g.globalAlpha=1;
      for(i=1;i<4;i++){g.globalAlpha=s*.35;egg(g,x,y+2,R-i*10);g.strokeStyle='#5d431a';g.lineWidth=1.3;g.stroke()}g.globalAlpha=1;
    }
  }});

/* ================= Ni－Se =================
   同一批立體碎片，由三個視角看過去，分別落在三個圖形的輪廓裡；其他角度只像雜訊。
   在畫面上向上、向左、向右拖，各自轉到一個視角（view：yaw 左右轉、pitch 上下轉）。
   水條和按鈕由 Ni 到 Se，拉回 Ni 之後，下一次換另一個圖形。 */
var RAD=Math.PI/180,SPAN=50,MY=230,FORMS=[
  {n:'一朵海浪',yaw:0,pitch:-52,dir:[0,-1],body:'M90 330Q170 320 214 250Q262 150 362 138Q446 140 462 214Q430 180 390 196Q424 214 416 246Q384 222 352 240Q330 288 372 312Q430 334 510 330Z',l:[
    ['M90 330Q170 320 214 250Q262 150 362 138Q446 140 462 214Q430 180 390 196Q424 214 416 246Q384 222 352 240Q330 288 372 312Q430 334 510 330Z',['#8fd3cf','#2f7f8c']],
    ['M140 326Q216 306 252 236Q286 176 350 164M196 326Q262 304 290 244Q312 204 354 196M262 324Q306 306 318 268',0,'#d8f2ec',3],
    ['M318 148Q330 126 352 136Q366 116 388 130Q410 118 424 140Q448 136 454 160Q478 168 472 196Q480 214 462 222Q452 196 424 186Q392 176 384 192Q352 160 318 148Z','#f6f3e6','#cfe3dc',2],
    ['M404 236A7 7 0 1 0 418 236A7 7 0 1 0 404 236ZM482 232A5 5 0 1 0 492 232A5 5 0 1 0 482 232ZM442 246A4 4 0 1 0 450 246A4 4 0 1 0 442 246Z','#f6f3e6']]},
  {n:'一個水壺',yaw:-52,pitch:0,dir:[-1,0],body:'M214 196Q300 156 386 196Q418 254 370 308H230Q182 254 214 196ZM236 184Q250 160 284 156Q286 128 300 128Q314 128 316 156Q350 160 364 184ZM210 250Q176 240 162 190L134 196Q148 276 214 288ZM380 198Q456 184 452 248Q442 298 374 294L380 274Q426 276 432 246Q434 208 384 218Z',l:[
    ['M382 206Q452 192 444 248Q436 290 378 286',0,'#4b2417',19],['M382 206Q452 192 444 248Q436 290 378 286',0,'#a9583a',12],
    ['M210 250Q176 240 162 190L138 196Q150 272 212 284Z','#a9583a','#4b2417',3],
    ['M214 196Q300 156 386 196Q418 254 370 308H230Q182 254 214 196Z',['#c87450','#7d3a24'],'#4b2417',3],
    ['M236 184Q300 128 364 184Q300 204 236 184Z','#b9643f','#4b2417',3],['M286 146A14 12 0 1 0 314 146A14 12 0 1 0 286 146Z','#c87450','#4b2417',3],
    ['M232 220Q222 254 244 288',0,'#e8a583',7],['M228 310H372',0,'#4b2417',6]]},
  {n:'一條河流',yaw:52,pitch:0,dir:[1,0],body:'M292 112Q236 136 300 160Q386 188 296 222Q168 264 226 318Q246 338 226 366H420Q446 318 366 290Q316 262 396 226Q480 180 366 146Q318 130 330 112Z',l:[
    ['M84 190Q150 92 232 128Q266 96 306 112H326Q392 78 440 122Q520 120 530 210Q540 366 420 366H226Q70 366 84 190Z',['#5b7d5a','#2f4a38']],
    ['M96 150Q160 92 232 128Q200 136 186 164M440 122Q404 130 392 152',0,'#8fb08a',3],
    ['M292 112Q236 136 300 160Q386 188 296 222Q168 264 226 318Q246 338 226 366H420Q446 318 366 290Q316 262 396 226Q480 180 366 146Q318 130 330 112Z',['#bfe6e2','#3b8fa0'],'#d9c58d',6],
    ['M300 130Q280 142 330 156M350 176Q404 194 340 220M280 250Q234 276 276 304M318 296Q366 318 344 350M262 330Q276 344 268 360',0,'#f0fbf8',3.5],
    ['M150 250L170 206L190 250ZM160 284L184 232L208 284ZM452 270L474 222L496 270ZM430 214L444 184L458 214Z','#24402f']]}];
/* 把立體的點投影到某個視角，回傳畫面上的 x、y 和深度 */
function look(p,ya,pi){var c=Math.cos(ya*RAD),s=Math.sin(ya*RAD),C2=Math.cos(pi*RAD),S2=Math.sin(pi*RAD),x=p.x*c+p.z*s,z=-p.x*s+p.z*c;return[x,p.y*C2+z*S2,-p.y*S2+z*C2]}
function unlook(x,y,d,ya,pi){var C2=Math.cos(pi*RAD),S2=Math.sin(pi*RAD),Y=y*C2-d*S2,z=y*S2+d*C2,c=Math.cos(ya*RAD),s=Math.sin(ya*RAD);return{x:x*c-z*s,y:Y,z:x*s+z*c}}
FORMS.forEach(function(f){f.b=new Path2D(f.body);f.l.forEach(function(a){a.p=new Path2D(a[0])})});
make('nise',{ends:[['Ni','意味'],['Se','存在']],start:0,pair:['讓它散開','轉到看得懂的角度'],alt:'一片浮動的碎片，在三個視角分別拼出海浪、水壺和河流',
  zone:function(A){var q=A.S.al||0;return q>.96?1:q>.25?.5:0},
  say:function(z,A){var f=FORMS[A.S.k||0];return z===1?'<b>由這個角度看，碎片成了'+f.n+'。</b>在 Se 眼中，它的形狀、顏色、光澤，全都實實在在擺在眼前。':z===.5?'<b>好像有什麼正在浮現……</b>再拖一點看看。碎片還是剛才那些碎片，只是彼此的關係改變了。':'<b>眼前只有浮動的碎片。</b>單看哪一片都沒有意思。Ni 留意的是它們怎樣互相牽動，正在湊向什麼意象。'},
  init:function(A){
    var S=A.S,M=FORMS.map(function(f){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d',{willReadFrequently:true});g.fill(f.b);return g.getImageData(0,0,W,H).data});
    function inside(k,x,y){x=Math.round(x+300);y=Math.round(y+MY);return x>=0&&x<W&&y>=0&&y<H&&M[k][(y*W+x)*4+3]>120}
    S.p=[];S.al=0;S.k=0;S.sol=0;S.ya=S.pi=0;S.free=false;
    FORMS.forEach(function(f,k){for(var n=0;n<560;){var x=Math.random()*W-300,y=Math.random()*H-MY;if(!inside(k,x,y))continue;n++;
      var best=null,bs=-1;
      for(var i=0;i<70;i++){var p=unlook(x,y,(Math.random()-.5)*460,f.yaw,f.pitch),m=FORMS.map(function(h,j){if(j===k)return true;var q=look(p,h.yaw,h.pitch);return inside(j,q[0],q[1])}),sc=m.filter(Boolean).length+Math.random()*.5;if(sc>bs){bs=sc;p.m=m;best=p}}
      S.p.push(best)}});
    for(var n=0;n<380;n++)S.p.push({x:(Math.random()-.5)*900,y:(Math.random()-.5)*(H+60),z:(Math.random()-.5)*900,m:[false,false,false]});
    S.p.forEach(function(p,i){p.r=Math.random()*6.28;p.u=(Math.random()-.5)*2;p.v=(Math.random()-.5)*2;p.w=(Math.random()-.5)*1.6;p.s=3.4+Math.random()*4.6;p.q=.4+Math.random()*.8;p.f=Math.random()*6.28;p.e=Math.random()*6.28;p.c=[C.mint,C.cream,'#5fa5a6',C.mint,C.gold,'#8fc4c0'][i%6]});
  },
  to:function(A,z){var S=A.S;S.again=!!z&&S.seen;A.go(z&&!S.again?1:0)},
  snap:function(A){if(A.goal>.93)A.go(1);else if(A.goal<.06)A.go(0)},
  hit:function(){return true},
  grip:function(A,x,y){return Math.hypot(x-300,y-MY)<165},
  grab:function(A){var S=A.S;S.again=false;S.free=true;S.gx=S.gy=0;S.way=-1},
  /* 先認出拖動的方向，再讓那個方向的圖形成形；手上已有別的圖形就先散開它 */
  drag:function(A,x,y,dx,dy){var S=A.S;S.gx+=dx;S.gy+=dy;
    if(S.way<0||Math.hypot(S.gx,S.gy)>26){var b=-1,bd=.62,m=Math.hypot(S.gx,S.gy);if(m<9)return;FORMS.forEach(function(f,i){var c=(S.gx*f.dir[0]+S.gy*f.dir[1])/m;if(c>bd){bd=c;b=i}});S.way=b<0?3:b;S.gx*=.3;S.gy*=.3}
    var v=A.goal,w=S.way;
    if(w<3&&w!==S.k&&v<=.02){S.k=w;S.seen=false;v=0}
    if(w===S.k){var f=FORMS[w];v+=(dx*f.dir[0]+dy*f.dir[1])/185}else v-=Math.hypot(dx,dy)/(w===3?170:85);
    A.go(clamp(v,0,1))},
  drop:function(A){A.S.free=false;A.go(A.goal>.5?1:0)},
  draw:function(g,A){
    var S=A.S,t=A.t,dt=A.dt;
    if(A.v>.9)S.seen=true;
    if(S.seen&&!S.free&&A.goal<.1&&A.v<.06){S.seen=false;S.k=(S.k+1)%3;A.show();if(S.again){S.again=false;A.go(1)}}
    var k=S.k,f=FORMS[k],ez=1-Math.exp(-dt*7),ay=f.yaw*A.v,ap=f.pitch*A.v;S.ya+=(ay-S.ya)*ez;S.pi+=(ap-S.pi)*ez;
    var b=SPAN*(1-A.v)+Math.abs(ay-S.ya)+Math.abs(ap-S.pi),al=1-smooth(1.5,44,b),old=S.zone;S.al=al;S.zone=al>.96?1:al>.25?.5:0;if(S.zone!==old){A.note=null;A.show()}
    S.sol+=((S.hold>1.1?1:0)-S.sol)*(1-Math.exp(-dt*(al>.985?1.7:9)));S.hold=al>.985?(S.hold||0)+dt:0;
    var bg=g.createLinearGradient(0,A.T,0,A.B);bg.addColorStop(0,'#14303a');bg.addColorStop(1,'#1c2c23');g.fillStyle=bg;g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    var amp=1-al,sol=smooth(.12,.9,S.sol),n=S.p.length;
    for(var i=0;i<n;i++){var p=S.p[i],q3=look(p,S.ya,S.pi),x=q3[0],z=q3[2],bk=i>=n-380,am=bk?1:amp;
      x+=am*(p.u*(bk?0:190)+Math.sin(t*.42*p.q+p.f)*52+Math.sin(t*.23+p.y*.02)*20);var y=q3[1]+MY+am*(p.v*(bk?0:120)+Math.cos(t*.36*p.q+p.e)*40+Math.cos(t*.2+x*.012)*14);
      var dp=clamp(.62+z/900,.3,1),show=p.m[k]?1:1-al*.93,a=dp*show*(1-sol*(p.m[k]?1:.4));if(a<.02)continue;
      var r=p.s*(.75+dp*.55),q=p.r+t*p.w*(.15+am);
      g.globalAlpha=a;g.fillStyle=p.c;g.beginPath();g.moveTo(300+x+Math.cos(q)*r,y+Math.sin(q)*r);g.lineTo(300+x+Math.cos(q+2.3)*r*.8,y+Math.sin(q+2.3)*r*.8);g.lineTo(300+x+Math.cos(q+3.9)*r,y+Math.sin(q+3.9)*r);g.fill()}
    if(sol>.01){g.lineJoin=g.lineCap='round';g.globalAlpha=sol;FORMS[k].l.forEach(function(a){if(a[1]){if(Array.isArray(a[1])){var gr=g.createLinearGradient(0,110,0,350);gr.addColorStop(0,a[1][0]);gr.addColorStop(1,a[1][1]);g.fillStyle=gr}else g.fillStyle=a[1];g.fill(a.p)}if(a[2]){g.strokeStyle=a[2];g.lineWidth=a[3];g.stroke(a.p)}})}
    var hi=(1-smooth(0,.3,A.v))*(S.free?.35:1);if(hi>.01)FORMS.forEach(function(f,i){var bob=Math.sin(t*2.4-i*.7)*6,cx=300+f.dir[0]*(232+bob),cy=MY+f.dir[1]*(176+bob),px=-f.dir[1],py=f.dir[0];g.globalAlpha=hi*.92;g.fillStyle='#16262b';g.strokeStyle=C.gold;g.lineWidth=2.5;g.beginPath();g.arc(cx,cy,27,0,7);g.fill();g.stroke();line(g,[[cx-f.dir[0]*6+px*10,cy-f.dir[1]*6+py*10],[cx+f.dir[0]*7,cy+f.dir[1]*7],[cx-f.dir[0]*6-px*10,cy-f.dir[1]*6-py*10]],C.gold,4,hi)});
    g.globalAlpha=1;
  }});

/* ================= Ti－Fe ================= */
var PART=['語音','語法','詞彙','意義'],NAME=['甲話','乙話'];
make('tife',{ends:[['Ti','身份'],['Fe','表達']],start:1,alt:'兩種話：一端是相同的內在結構，另一端是整個結構被人群抬高或壓低',pair:['拆開看結構','放回人群'],
  extra:[['抬高甲話',function(A){lift(A,0,1)}],['抬高乙話',function(A){lift(A,1,1)}]],
  say:function(z,A){var n=A.S.n;if(z===0)return'<b>兩種話的結構同樣完整。</b>各有自洽的語音、語法、詞彙和意義，分不出高低。'+(n[0]===n[1]?'':'剛才的升降，沒有改動過裡面任何一處。');
    if(z===1){if(n[0]===n[1])return'<b>支持兩邊的人一樣多，</b>還說不上誰是語言、誰是方言。把其中一種話拖高試試。';var u=n[0]>n[1]?0:1;return'<b>'+NAME[u]+'被抬高，成了「語言」；'+NAME[1-u]+'被壓低，成了「方言」。</b>升降的是整個結構在人群中的位置，結構本身沒有變。'}
    return'人群的評價正在淡出或浮現。兩種話的結構，由始至終都沒有動過。'},
  init:function(A){A.S.n=[4,4];A.S.h=[0,0];A.S.j=[0,0];A.S.y=[220,220];A.S.who=[];for(var i=0;i<8;i++)A.S.who.push({k:i%2,x:(i%2?430:170)+((i>>1)-1.5)*23,s:0})},
  hit:function(A,x,y){return pickBox(A,x,y)>=0},
  grab:function(A,x,y){A.S.g=pickBox(A,x,y);A.S.gy=0;if(A.goal<.5)A.say('<b>在 Ti 這邊，它沒有高低可言。</b>拖高了也會回到原位，因為地位不屬於結構本身。')},
  drag:function(A,x,y,dx,dy){var S=A.S,k=S.g;if(A.goal<.5){S.j[k]=clamp(S.j[k]+dy*.5,-46,46);S.gh=true;return}S.gy+=dy;while(S.gy<-22){S.gy+=22;lift(A,k,1)}while(S.gy>22){S.gy-=22;lift(A,k,-1)}},
  drop:function(A){A.S.gh=false;A.S.g=-1},
  draw:function(g,A){
    var v=A.v,t=A.t,S=A.S,e=smooth(.08,.92,v),base=398,i;
    g.fillStyle='#24392d';g.fillRect(A.L,base,A.R-A.L,A.B-base);
    /* 地位的高低 */
    [[72,'權威'],[190,''],[308,'邊緣']].forEach(function(q){g.setLineDash([3,9]);line(g,[[38,q[0]],[562,q[0]]],C.cream,1.5,e*.22);g.setLineDash([]);if(q[1])text(g,q[1],300,q[0]+(q[0]<200?-15:16),19,C.gold,e*.9)});
    S.who.forEach(function(p,i){var m=S.who.filter(function(q,j){return q.k===p.k&&j<i}).length,c=S.n[p.k],gx=(p.k?430:170)+(m-(c-1)/2)*23;p.s=gx-p.x;p.x+=clamp(p.s,-240*A.dt,240*A.dt)});
    [0,1].forEach(function(k){
      if(!S.gh)S.j[k]+=(0-S.j[k])*(1-Math.exp(-A.dt*8));
      S.h[k]+=((S.n[k]-4)*22-S.h[k])*(1-Math.exp(-A.dt*5));
      var x=k?430:170,z=mix(1,.74,e),cy=mix(222,190-S.h[k],e)+S.j[k]+Math.sin(t*1.6+k*2)*2.5*e;S.y[k]=cy;
      /* 人群托起整個結構 */
      var bot=cy+96*z,pw=clamp(S.n[k]/8,.1,1),gr=g.createLinearGradient(0,base,0,bot);gr.addColorStop(0,'rgba(224,185,90,'+(.1+.5*pw)*e+')');gr.addColorStop(1,'rgba(224,185,90,'+.12*e+')');
      if(bot<base){g.fillStyle=gr;g.beginPath();g.moveTo(x-S.n[k]*12,base);g.lineTo(x+S.n[k]*12,base);g.lineTo(x+92*z,bot);g.lineTo(x-92*z,bot);g.fill()}
      g.save();g.translate(x,cy);g.scale(z,z);
      g.fillStyle='#213a30';g.strokeStyle=C.cream;g.lineWidth=3;g.beginPath();g.roundRect(-112,-96,224,192,20);g.fill();g.stroke();
      var N=[[-56,-46],[56,-46],[56,46],[-56,46]];
      for(i=0;i<4;i++)for(var j=i+1;j<4;j++)line(g,[N[i],N[j]],C.mint,2.5,mix(.85,.4,e));
      N.forEach(function(p,i){g.globalAlpha=1;g.fillStyle='#24443a';g.beginPath();g.arc(p[0],p[1],31,0,7);g.fill();g.globalAlpha=mix(1,.6,e);g.strokeStyle=C.mint;g.lineWidth=2.5;g.stroke();text(g,PART[i],p[0],p[1]+1,21,C.cream,mix(1,.65,e))});
      g.restore();
      var d=S.n[k]-S.n[1-k],lab=d>0?'語言':d<0?'方言':'？',ly=cy-96*z-20;
      var w=mix(0,30,e);text(g,NAME[k],x-w,ly,23,C.cream,1);text(g,lab,x+30,ly,23,d>0?C.gold:d<0?C.grey:C.cream,e,'center',700);
    });
    S.who.forEach(function(p,i){if(e<.02)return;var y=base+20+(i%3)*5-Math.abs(Math.sin(t*9+i))*Math.min(4,Math.abs(p.s)*.1);g.globalAlpha=e;g.fillStyle=g.strokeStyle=[C.green,C.gold,C.rose,C.mint][i%4];g.beginPath();g.arc(p.x,y-25,7,0,7);g.fill();g.beginPath();g.roundRect(p.x-7,y-20,14,28,6);g.fill();line(g,[[p.x-9,y-33],[p.x-6,y-13]],g.fillStyle,3.5,e);line(g,[[p.x+9,y-33],[p.x+6,y-13]],g.fillStyle,3.5,e)});
    g.globalAlpha=1;text(g,'＝',300,222,36,C.gold,1-smooth(0,.3,v));
  }});
function pickBox(A,x,y){for(var k=0;k<2;k++)if(Math.abs(x-(k?430:170))<112&&Math.abs(y-A.S.y[k])<98)return k;return -1}
function lift(A,k,d){var S=A.S;if(d<0)k=1-k;if(S.n[1-k]<=1){if(A.goal>.5)A.say('<b>人群幾乎都站到'+NAME[k]+'那邊了。</b>按「拆開看結構」：內在結構跟之前一模一樣。');return}
  for(var i=S.who.length-1;i>=0;i--)if(S.who[i].k!==k){S.who[i].k=k;break}S.n[k]++;S.n[1-k]--;A.go(1)}

/* ================= Fi－Te ================= */
var VAL=['自由','個人','變革','安全','群體','傳統'],SIX=Math.PI/3;
make('fite',{ends:[['Fi','意願'],['Te','行事']],start:0,alt:'歷史的巨輪：每次轉動都舉起一個價值，同時壓下對面的價值',pair:['停下來問自己','推動巨輪'],
  extra:[['試試全部顧全',function(A){var S=A.S;if(S.try>0)return;A.go(1);S.try=2.6;S.home=S.goal;A.say('巨輪正在搖擺，想把每一個價值都舉起來……')}]],
  say:function(z,A){var i=A.S.top;return z===0?'<b>你最認同哪一個價值？</b>點其中一個。這裡沒有客觀的答案，次序來自你自己的認同，也由你自己負責。':z===1?'<b>這一轉舉起了「'+VAL[i]+'」，同時壓下了「'+VAL[(i+3)%6]+'」。</b>實踐總要有先後。再公平的原則，也隱藏著一個價值排序。':'巨輪和內心正在交替。停在哪個位置，取決於你認同什麼；認同什麼，又要靠巨輪轉動才能實現。'},
  init:function(A){var S=A.S;S.top=0;S.rot=S.goal=Math.PI/2;S.road=0;S.try=0},
  to:function(A,z){var S=A.S;if(z&&A.goal>.5){turn(A,1);return}A.go(z);if(z&&S.picked)A.say('<b>你認同「'+VAL[S.top]+'」，巨輪就把它舉了起來，「'+VAL[(S.top+3)%6]+'」被壓在下面。</b>選擇的時候只想著一個，行事的時候卻牽動了兩個。');S.picked=false},
  hit:function(A,x,y){return A.v>.5&&Math.hypot(x-300,y-212)<185},
  over:function(A,x,y){return A.goal<.5&&pickVal(A,x,y)>=0},
  tap:function(A,x,y){var h=A.goal<.5?pickVal(A,x,y):-1;if(h<0)return;choose(A,h);A.S.picked=true;A.say('<b>你選了「'+VAL[h]+'」。</b>在心裡，它可以只是你自己的認同。推動巨輪，看看按它行事會怎樣。')},
  grab:function(A,x,y){A.S.held=true;A.S.try=0;A.S.pa=Math.atan2(212-y,x-300)},
  drag:function(A,x,y){var S=A.S,a=Math.atan2(212-y,x-300),d=Math.atan2(Math.sin(a-S.pa),Math.cos(a-S.pa));S.pa=a;S.goal+=d;S.rot+=d;S.road+=d;var n=near(S);if(n!==S.top){S.top=n;A.note=null;A.show()}},
  drop:function(A){var S=A.S;S.held=false;choose(A,near(S));A.go(1)},
  draw:function(g,A){
    var S=A.S,v=A.v,t=A.t,dt=A.dt,e=smooth(.05,.95,v),i,old=S.rot;
    if(S.try>0){S.try-=dt;S.rot+=(S.home+Math.sin((2.6-S.try)*7.5)*.75*Math.min(1,S.try)-S.rot)*(1-Math.exp(-dt*9));if(S.try<=0){choose(A,S.top);A.say('<b>它始終停不在中間。</b>輪子一停，總有一個價值在上、一個在下。想顧全所有人，最後還是按照心裡的排序，舉起了「'+VAL[S.top]+'」。')}}
    else if(!S.held)S.rot+=(S.goal-S.rot)*(1-Math.exp(-dt*3));
    if(!S.held)S.road+=S.rot-old;
    /* 立體投影 */
    var yaw=.62,pit=.2,Rr=142,wd=34,cy0=222,F=900,cs=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
    function pr(x,y,z){var a=x*cs+z*sn,b=-x*sn+z*cs,c=y*cp+b*sp,d=-y*sp+b*cp,k=F/(F+d);return[300+a*k,cy0-c*k,d,k]}
    function ring(r,z,n){var o=[];for(var j=0;j<n;j++){var a=j/n*6.2832;o.push(pr(Math.cos(a)*r,Math.sin(a)*r,z))}return o}
    function poly(p,f,st,w){g.beginPath();p.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=w||1;g.stroke()}}
    var hz=A.T+(A.B-A.T)*.34,sky=g.createLinearGradient(0,A.T,0,A.B);sky.addColorStop(0,'#1a2b33');sky.addColorStop(.6,'#2c4636');sky.addColorStop(1,'#1c2c23');g.fillStyle=sky;g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    /* 路 */
    var gy=-Rr-12,rw=92;g.globalAlpha=e;
    poly([pr(-620,gy,-rw),pr(620,gy,-rw),pr(620,gy,rw),pr(-620,gy,rw)],'#3b3428');
    var off=((-S.road*Rr)%62+62)%62;for(i=-10;i<10;i++){var rx=i*62+off;poly([pr(rx,gy,-rw),pr(rx+20,gy,-rw),pr(rx+20,gy,rw),pr(rx,gy,rw)],'#4b4232')}
    line(g,[pr(-620,gy,-rw),pr(620,gy,-rw)],C.gold,2,e*.5);line(g,[pr(-620,gy,rw),pr(620,gy,rw)],C.gold,2,e*.5);
    /* 影子 */
    g.globalAlpha=e*.4;poly(ring(1,0,28).map(function(_,j){var a=j/28*6.2832;return pr(Math.cos(a)*118,gy,Math.sin(a)*52)}),'#120f0a');
    /* 巨輪 */
    var op=mix(.07,1,e),M=48,ro=Rr,ri=Rr-30,st=[],zf=-wd,zb=wd;
    g.globalAlpha=op;
    var bo=ring(ro,zb,M),bi=ring(ri,zb,M);g.beginPath();bo.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();bi.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fillStyle='#4f3d1c';g.fill('evenodd');
    function band(r,inner){for(var j=0;j<M;j++){var a=j/M*6.2832+S.rot,b=a+6.2832/M,m=(a+b)/2,nx=Math.cos(m),ny=Math.sin(m),fd=-nx*sn*cp-ny*sp;if((fd<0)===inner)continue;var li=clamp(.5+ny*.35*(inner?-1:1)-nx*.12,0,1);
      poly([pr(Math.cos(a)*r,Math.sin(a)*r,zf),pr(Math.cos(b)*r,Math.sin(b)*r,zf),pr(Math.cos(b)*r,Math.sin(b)*r,zb),pr(Math.cos(a)*r,Math.sin(a)*r,zb)],'rgb('+[mix(62,188,li),mix(47,142,li),mix(22,66,li)].map(Math.round)+')',j%4===0?'#33270f':null,j%4===0?2:0)}}
    band(ri,true);band(ro,false);
    for(i=0;i<6;i++){var a=S.rot+i*SIX,c=Math.cos(a),s=Math.sin(a),px=-s*7,py=c*7;poly([pr(c*20+px,s*20+py,zf+14),pr(c*ri+px,s*ri+py,zf+14),pr(c*ri-px,s*ri-py,zf+14),pr(c*20-px,s*20-py,zf+14)],'#8d6c30','#3b2d12',1.5)}
    var fo=ring(ro,zf,M),fi=ring(ri,zf,M);g.beginPath();fo.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();fi.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fillStyle='#c79c4b';g.fill('evenodd');g.strokeStyle='#4b3916';g.lineWidth=2;g.stroke();
    for(i=0;i<24;i++){var ra=S.rot+(i+.5)/24*6.2832,q=pr(Math.cos(ra)*(ro-15),Math.sin(ra)*(ro-15),zf);g.beginPath();g.arc(q[0],q[1],2.6,0,7);g.fillStyle='#5d4517';g.fill()}
    /* 輪心：Te 的實踐原則，或 Fi 的心 */
    poly(ring(40,zf-4,32),'#8d6c30','#3b2d12',2);var hb=pr(0,0,zf-4);g.globalAlpha=1;
    text(g,'實踐',hb[0],hb[1]-11,19,'#2b2008',e,'center',700);text(g,'原則',hb[0],hb[1]+12,19,'#2b2008',e,'center',700);
    var f=1-smooth(.1,.8,v);
    if(f>.01){var hs=(1+Math.sin(t*2.4)*.04)*1.75*mix(.4,1,f),gl=g.createRadialGradient(300,214,6,300,214,170);gl.addColorStop(0,'rgba(229,143,130,'+.5*f+')');gl.addColorStop(1,'rgba(229,143,130,0)');g.fillStyle=gl;g.fillRect(120,40,360,350);
      g.save();g.translate(300,222);g.scale(hs,hs);g.globalAlpha=f;g.fillStyle='#e58f82';g.beginPath();g.moveTo(0,32);g.bezierCurveTo(-58,-4,-36,-42,-12,-32);g.quadraticCurveTo(-3,-28,0,-18);g.quadraticCurveTo(3,-28,12,-32);g.bezierCurveTo(36,-42,58,-4,0,32);g.fill();g.restore();text(g,'我認同',300,216,22,'#3d1a15',f,'center',700)}
    /* 六個價值 */
    var top=near(S),ord=[0,1,2,3,4,5].map(function(i){var a=S.rot-i*SIX,h=Math.sin(a);return{i:i,a:a,h:h}}).sort(function(p,q){return p.h-q.h});S.at=[];
    ord.forEach(function(o){var c=Math.cos(o.a),s=o.h,up=smooth(.55,1,s),dn=smooth(.55,1,-s),q=pr(c*(Rr+24),Math.max(s*(Rr+24),gy+9),zf-6),fx=300+c*172,fy=214-s*142;
      var x=mix(fx,q[0],e),y=mix(fy,q[1],e),ch=o.i===S.top,r=mix(ch?37:31,30+up*9-dn*2,e),sq=mix(1,1-dn*.38,e);S.at[o.i]=[x,y];
      if(f>.01)line(g,[[300,220],[x,y]],C.rose,ch?5:1.5,f*(ch?.8:.35));
      if(up>0){var gw=g.createRadialGradient(x,y,4,x,y,74);gw.addColorStop(0,'rgba(255,226,150,'+.6*up*e+')');gw.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=gw;g.globalAlpha=1;g.fillRect(x-76,y-76,152,152)}
      g.save();g.translate(x,y);g.scale(1+(1-sq)*.45,sq);g.globalAlpha=1;g.beginPath();g.arc(0,0,r,0,7);
      var lit=mix(1,up>.1?1:dn>.1?.35:.72,e),bg=g.createRadialGradient(-r*.35,-r*.4,2,0,0,r*1.1);bg.addColorStop(0,'rgb('+[mix(120,255,lit),mix(112,232,lit),mix(104,222,lit)].map(Math.round)+')');bg.addColorStop(1,'rgb('+[mix(70,222,lit),mix(64,128,lit),mix(60,112,lit)].map(Math.round)+')');g.fillStyle=bg;g.fill();g.strokeStyle=up>.5||f>.5&&ch?C.gold:'rgba(30,20,15,.5)';g.lineWidth=up>.5||f>.5&&ch?3.5:1.5;g.stroke();
      text(g,VAL[o.i],0,1,21,dn*e>.4?'#e9e0d2':'#3d1a15',1,'center',700);g.restore();g.globalAlpha=1});
    text(g,'舉起',mix(300,S.at[S.top][0]+78,1),S.at[S.top][1]-4,21,C.gold,S.held||S.try>0?0:smooth(.8,1,v));var lo=S.at[(S.top+3)%6];text(g,'壓下',lo[0]+82,lo[1]+4,21,C.rose,S.held||S.try>0?0:smooth(.8,1,v));
  }});
function pickVal(A,x,y){var h=-1,b=46;(A.S.at||[]).forEach(function(p,i){var d=Math.hypot(p[0]-x,p[1]-y);if(d<b){b=d;h=i}});return h}
function near(S){return((Math.round((S.rot-Math.PI/2)/SIX)%6)+6)%6}
function choose(A,i){var S=A.S,w=Math.PI/2+i*SIX,d=w-S.rot;S.top=i;S.goal=S.rot+Math.atan2(Math.sin(d),Math.cos(d))}
function turn(A,n){var S=A.S;if(S.try>0)return;S.top=((S.top-n)%6+6)%6;S.goal-=n*SIX;A.note=null;A.show()}
/* 顏色只代表態度：藍是內傾，橙是外傾。c 是經典榮格的次序，m 是 MBTI 的次序 */
var TYPES={},OPP={T:'F',F:'T',S:'N',N:'S'},ZH={T:'邏輯',F:'情感',S:'感覺',N:'直覺'},AT={I:[111,160,224],E:[232,164,84]},ATN={I:'內傾',E:'外傾'},POSN=['主導','輔助','次弱勢','弱勢'];
'ESTJ ESFJ ENTJ ENFJ ESTP ESFP ENTP ENFP ISTJ ISFJ INTJ INFJ ISTP ISFP INTP INFP'.split(' ').forEach(function(t){
  var a=t[0],b=other(a),p=t[1],j=t[2],jd=t[3]==='J',d=jd?j:p,x=jd?p:j,md=a==='E'?d:x,mx=a==='E'?x:d;
  TYPES[t]={c:[[d,a],[x,a],[OPP[x],b],[OPP[d],b]],m:[[md,a],[mx,b],[OPP[mx],a],[OPP[md],b]]};
});
function other(a){return a==='E'?'I':'E'}
function nm(f){return f[0]+f[1].toLowerCase()}
function stack(q){return q.map(nm).join('-')}
function rgb(c,al){return'rgba('+c.map(Math.round).join(',')+','+(al==null?1:al)+')'}
function mc(a,b,t){return[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]}
function typeGrid(A,box,pick){var d=document.createElement('div');d.className='ax-types';d.setAttribute('role','group');d.setAttribute('aria-label','選擇類型');
  Object.keys(TYPES).forEach(function(t){var b=document.createElement('button');b.type='button';b.className='ax-b';b.textContent=t;b.setAttribute('aria-pressed',String(t===A.S.type));b.addEventListener('click',function(){A.S.type=t;[].forEach.call(d.children,function(e){e.setAttribute('aria-pressed',String(e===b))});pick(t)});d.appendChild(b)});
  box.insertBefore(d,box.querySelector('canvas'));}
function orb(g,x,y,r,c,al){if(al<.01)return;g.globalAlpha=al;var q=g.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r*1.15);q.addColorStop(0,rgb(mc(c,[255,255,255],.8)));q.addColorStop(.45,rgb(c));q.addColorStop(1,rgb(mc(c,[20,24,32],.5)));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(255,250,235,.55)';g.lineWidth=1.5;g.stroke();g.globalAlpha=1}

/* ================= 理性與非理性 ================= */
var BAND=30;
make('ratio',{ends:[['非理性','感知'],['理性','歸納']],start:0,alt:'一堆有明顯走向的經驗：非理性保留每一個，理性用一條線穿過大部分，總有幾個留在外面',pair:['原樣接收','用線歸納'],
  extra:[['替我調到最準',function(A){A.S.used=true;best(A.S);A.note=null;A.show()},function(A,z){return z===1}]],
  say:function(z,A){var S=A.S,n=S.n,o=S.p.length-n;
    if(z===0)return'<b>每一個都是獨特的經驗，原樣保留。</b>有些聚在一起，有些遠遠落在一旁，非理性全部接收，不問它們合不合規律。';
    if(z===.5)return'同一堆經驗，可以原樣接收，也可以歸納成秩序。';
    if(!S.used)return'<b>上下拖動線兩端的圓點，調整角度。</b>試試用這條線把所有經驗都串起來。';
    if(n<S.main*.7)return'<b>這條線穿過了 '+n+' 個。</b>這些經驗好像有更明顯的走向，再調一下兩端的圓點。';
    return'<b>一條線穿過了 '+n+' 個，看起來就是規律。</b>可是外面還剩下 '+o+' 個。再怎樣調整，總有幾個穿不過去，理性便把它們當成偶然排除。'},
  init:function(A){var S=A.S,i,k=0;S.n=0;S.used=false;S.p=[];S.main=27;
    function add(x,y,out){S.p.push({x:x,y:y,cx:x,cy:y,out:out,k:k++%6,r:9+Math.random()*5,a:Math.random()*6.28,h:(k*137)%360,f:Math.random()*6.28,g:0})}
    for(i=0;i<S.main;i++){var u=(i+.5)/S.main,x=56+u*488,y=350-u*262,d=(i%2?1:-1)*(5+Math.random()*19);add(x+d*.47+(Math.random()-.5)*8,y+d*.88,false)}
    [[120,120],[214,92],[300,64],[86,214],[262,352],[372,322],[452,372],[520,268],[444,236]].forEach(function(q){add(q[0]+(Math.random()-.5)*22,q[1]+(Math.random()-.5)*22,true)});S.line=[[34,150],[566,270]];count(S)},
  hit:function(A,x,y){return A.goal>.5&&grip(A.S,x,y)>=0},
  grab:function(A,x,y){A.S.g=grip(A.S,x,y)},
  drag:function(A,x,y,dx,dy){var S=A.S,l=S.line;if(S.g<2)l[S.g][1]=clamp(y,24,416);else{var d=clamp(dy,24-Math.min(l[0][1],l[1][1]),416-Math.max(l[0][1],l[1][1]));l[0][1]+=d;l[1][1]+=d}S.used=true;count(S);A.note=null;A.show()},
  drop:function(A){A.S.g=-1},
  draw:function(g,A){var S=A.S,v=A.v,t=A.t,e=smooth(.1,.9,v),L=S.line,i;
    g.fillStyle='#1d2a30';g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    line(g,[[26,18],[26,418],[580,418]],C.cream,2,e*.45);for(i=1;i<10;i++){line(g,[[26+i*54,418],[26+i*54,410]],C.cream,2,e*.45);line(g,[[26,418-i*40],[34,418-i*40]],C.cream,2,e*.45)}
    if(L){var dx=L[1][0]-L[0][0],dy=L[1][1]-L[0][1],m=Math.hypot(dx,dy),a=[L[0][0]-dx/m*1200,L[0][1]-dy/m*1200],b=[L[0][0]+dx/m*1200,L[0][1]+dy/m*1200];g.save();g.beginPath();g.rect(A.L,A.T,A.R-A.L,A.B-A.T);g.clip();line(g,[a,b],C.gold,BAND*2,e*.13);line(g,[a,b],C.gold,4,e);g.restore()}
    S.shown=L;
    S.p.forEach(function(p){var inn=L&&p.in,z=1-Math.exp(-A.dt*6),tx=p.x+Math.sin(t*.6+p.f)*4*(1-e),ty=p.y+Math.cos(t*.5+p.f*2)*4*(1-e);
      if(inn){tx=mix(tx,p.lx,e);ty=mix(ty,p.ly,e)}p.cx+=(tx-p.cx)*z;p.cy+=(ty-p.cy)*z;p.g+=((inn?1:0)-p.g)*z;
      var uni=p.g*e,out=L?(1-p.g)*e:0;
      if(uni<.98){g.save();g.translate(p.cx,p.cy);g.rotate(p.a+t*.15*(1-e));g.globalAlpha=(1-uni)*(.85+.15*Math.sin(t*1.7+p.f));g.fillStyle='hsl('+p.h+','+Math.round(mix(64,5,out))+'%,'+Math.round(mix(68,42,out))+'%)';g.strokeStyle='hsl('+p.h+','+Math.round(mix(75,10,out))+'%,'+Math.round(mix(86,72,out))+'%)';g.lineWidth=2;if(out>.5)g.setLineDash([3,4]);shape(g,p.k,p.r);g.restore();g.setLineDash([])}
      if(uni>.02){g.globalAlpha=uni;g.fillStyle='#f6e3b4';g.beginPath();g.arc(p.cx,p.cy,7.5,0,7);g.fill()}g.globalAlpha=1});
    L.forEach(function(q,i){var bob=S.used?0:Math.sin(t*3.2+i*Math.PI)*5,y=q[1]+bob,on=S.g===i;
      if(!S.used){g.globalAlpha=e*(.35+.25*Math.sin(t*3.2));g.fillStyle=C.gold;g.beginPath();g.arc(q[0],y,31,0,7);g.fill()}
      g.globalAlpha=e;g.fillStyle='#fff6dc';g.strokeStyle=C.gold;g.lineWidth=4;g.beginPath();g.arc(q[0],y,on?20:17,0,7);g.fill();g.stroke();
      line(g,[[q[0]-5,y-4],[q[0],y-9],[q[0]+5,y-4]],'#7a5c1e',2.5,e);line(g,[[q[0]-5,y+4],[q[0],y+9],[q[0]+5,y+4]],'#7a5c1e',2.5,e);g.globalAlpha=1});
  }});
function grip(S,x,y){var l=S.line;for(var i=0;i<2;i++)if(Math.hypot(x-l[i][0],y-l[i][1])<38)return i;var u=(x-l[0][0])/(l[1][0]-l[0][0]);return u>0&&u<1&&Math.abs(y-mix(l[0][1],l[1][1],u))<24?2:-1}
function shape(g,k,r){g.beginPath();if(k===0)g.arc(0,0,r,0,7);else if(k===1){g.moveTo(0,-r*1.2);g.lineTo(r*1.1,r*.8);g.lineTo(-r*1.1,r*.8);g.closePath()}else if(k===2)g.rect(-r*.85,-r*.85,r*1.7,r*1.7);else if(k===3){g.moveTo(0,-r*1.4);g.quadraticCurveTo(r*1.2,0,0,r*1.4);g.quadraticCurveTo(-r*1.2,0,0,-r*1.4)}else if(k===4){for(var i=0;i<10;i++){var a=i*Math.PI/5,q=i%2?r*.55:r*1.3;g.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}g.closePath()}else{g.arc(0,0,r*1.1,.6,5.2);g.quadraticCurveTo(-r*.1,0,Math.cos(.6)*r*1.1,Math.sin(.6)*r*1.1)}g.fill();g.stroke()}
function count(S){var l=S.line,dx=l[1][0]-l[0][0],dy=l[1][1]-l[0][1],m=Math.hypot(dx,dy);dx/=m;dy/=m;S.n=0;S.p.forEach(function(p){var ax=p.x-l[0][0],ay=p.y-l[0][1],s=ax*dx+ay*dy;p.in=Math.abs(ax*dy-ay*dx)<BAND;p.lx=l[0][0]+dx*s;p.ly=l[0][1]+dy*s;if(p.in)S.n++})}
function best(S){var b=null,n=-1;for(var i=0;i<60;i++){S.line=[[34,300+Math.random()*110],[566,30+Math.random()*100]];count(S);if(S.n>n){n=S.n;b=S.line}}S.line=b;count(S)}

/* ================= 四位一體的圓：上半是意識，下半是無意識；直的是主導—弱勢軸，橫的是可以輕微浮動的輔助軸 ================= */
var PY=222,PR=178,T0=.3,TMAX=.42;
function onLeft(k){return k==='S'||k==='T'}
function seat(i,k,tau){if(i===0)return[300,PY-110];if(i===3)return[300,PY+112];var d=onLeft(k)?-1:1;return[300+d*Math.cos(tau)*120,PY+d*Math.sin(tau)*120]}
function psyche(g,al,ca,cb,a,b){if(al<.01)return;g.save();g.beginPath();g.arc(300,PY,PR,0,7);g.clip();g.globalAlpha=al;g.fillStyle=rgb(mc(ca,[20,30,36],.52));g.fillRect(300-PR,PY-PR,PR*2,PR);g.fillStyle=rgb(mc(cb,[14,16,26],.74));g.fillRect(300-PR,PY,PR*2,PR);g.globalAlpha=1;
  text(g,a,388,PY-76,120,rgb(mc(ca,[255,255,255],.3)),al*.2,'center',700);text(g,b,388,PY+82,120,rgb(mc(cb,[255,255,255],.2)),al*.17,'center',700);g.restore()}
function cross(g,av,ah,tau){line(g,[[300,PY-PR],[300,PY+PR]],C.cream,3,av*.8);var x=Math.cos(tau)*PR,y=Math.sin(tau)*PR;line(g,[[300-x,PY-y],[300+x,PY+y]],C.cream,3,ah*.8)}
function rim(g,al,hz){g.globalAlpha=al;g.strokeStyle=C.cream;g.lineWidth=3;g.beginPath();g.arc(300,PY,PR,0,7);g.stroke();g.globalAlpha=1;g.setLineDash([3,8]);line(g,[[300-PR,PY],[300+PR,PY]],C.gold,2,hz*.9);g.setLineDash([])}
function plate(g,s,al){if(al<.01)return;g.globalAlpha=al;g.fillStyle='#efe3bf';g.beginPath();g.roundRect(252,PY-20,96,40,8);g.fill();text(g,s,300,PY+2,25,'#26372e',al,'center',700)}
function seatName(g,i,k,o,al,full){var n=POSN[i],x,al2,y=full?o.y-11:o.y;if(i===0||i===3){x=o.x+o.r+10;al2='left'}else if(onLeft(k)){x=300-PR-9;al2='right'}else{x=300+PR+9;al2='left'}text(g,n,x,y,20,C.cream,al,al2,700);if(full)text(g,full,x,o.y+13,17,C.cream,al*.85,al2,500)}
function halves(g,ca,cb,a,b,al){text(g,'意識',62,52,24,C.cream,al,'center',700);text(g,ATN[a],62,83,22,rgb(ca),al,'center',700);text(g,'無意識',62,366,24,C.cream,al,'center',700);text(g,ATN[b],62,397,22,rgb(cb),al,'center',700)}
function lean(t){return onLeft(TYPES[t].c[1][0])?T0:-T0}

/* ================= MBTI 與經典榮格 ================= */
make('mbti',{ends:[['MBTI','八維'],['經典','榮格']],start:0,alt:'MBTI 和八維有八個獨立的功能，從中選出四個排成功能疊；經典榮格上半是意識、下半是無意識，輔助軸可以輕微浮動',pair:['看 MBTI','換成經典榮格'],
  extra:[['換掉輔助功能',function(A){var S=A.S,k=TYPES[S.type].m[1][0];S.flip[k]=!S.flip[k];told(A,k)},function(A,z){return z===0}],
    ['讓輔助軸浮動',function(A){A.S.want=-lean(A.S.type)},function(A,z){return z===1}]],
  say:function(z,A){var S=A.S,t=S.type,q=TYPES[t],e=t[0]==='E',a=t[0],b=other(a),x=q.c[1][0],y=OPP[x];
    if(z===0)return'<b>MBTI 的 '+t+'：'+stack(q.m)+'。</b>在 MBTI 和八維的概念裡，八個功能是八個各自獨立的維度，內傾或外傾是每個功能附帶的屬性。功能疊就是從八個之中選出四個，按次序排列。';
    if(z===.5)return'八個獨立的功能，正在併回四個功能；內外傾改由意識和無意識決定。';
    if(S.was)return'<b>'+S.was+' 轉成了 '+t+'。</b>'+ZH[y]+'沉了下去，'+ZH[x]+'浮了上來，跟著意識變成'+ATN[a]+'，所以是 '+nm(q.c[0])+'-'+nm([x,a])+'，不是 '+nm(q.c[0])+'-'+nm([x,b])+'。輔助功能未必完全分化穩定，也沒有主導那種絕對地位，所以這兩個類型之間本來就有互換的彈性。';
    return'<b>經典榮格的 '+t+'：'+stack(q.c)+'。</b>整個意識是'+ATN[a]+'的，整個無意識是'+ATN[b]+'的。主導在最上面，弱勢被壓在最深處；中間的輔助軸可以輕微浮動，浮上意識的一端就是輔助功能。'+(e?'':'主導功能也由 '+nm(q.m[0])+' 變成 '+nm(q.c[0])+'，因為榮格的 '+t[3]+' 說的就是主導功能。')},
  init:function(A){var S=A.S;S.type='ENFJ';S.o={};S.flip={};S.held=null;S.was=null;S.want=S.tau=lean(S.type);S.dy=0;S.ca=AT.E.slice();S.cb=AT.I.slice();'TFSN'.split('').forEach(function(k){S.o[k]={x:300,y:220,r:38,c:AT.E.slice()}})},
  setup:function(A,box){typeGrid(A,box,function(){var S=A.S;S.flip={};S.was=null;S.want=S.tau=lean(S.type);A.note=null;A.show()})},
  hit:function(A,x,y){return pickOrb(A,x,y)!=null},
  grab:function(A,x,y){var S=A.S;S.held=pickOrb(A,x,y);S.hy=null;S.role=TYPES[S.type].c.findIndex(function(f){return f[0]===S.held})},
  drag:function(A,x,y,dx,dy){var S=A.S;if(A.goal<.5){S.hy=clamp(y,100,340);return}
    if(S.role===1||S.role===2){var d=onLeft(S.held)?-1:1,v=S.tau+d*dy/120;if(Math.abs(v)>TMAX+.05)A.say('<b>不能轉得太過。</b>再轉過去，輔助功能就會越過主導的位置。它可以浮動，卻取代不了主導。');S.tau=S.want=clamp(v,-TMAX,TMAX);float(A)}
    else{S.dy=clamp(S.dy+dy*.35,-26,26);A.say('<b>主導和弱勢這條軸比較固定，</b>推它一下，很快就回到原位。可以浮動的是中間的輔助軸。')}},
  drop:function(A){var S=A.S,k=S.held,y=S.hy;S.held=null;S.hy=null;S.want=lean(S.type);if(A.goal>.5||!k||y==null)return;var f=TYPES[S.type].m.filter(function(q){return q[0]===k})[0],now=S.flip[k]?other(f[1]):f[1],want=y<220?'E':'I';if(want===now)return;S.flip[k]=!S.flip[k];told(A,k)},
  draw:function(g,A){var S=A.S,t=A.t,e=smooth(0,1,A.v),q,X=[105,235,365,495],Y={E:142,I:298},P=[],z8=1-Math.exp(-A.dt*8);
    if(A.goal>.5)S.flip={};else{S.was=null;S.want=lean(S.type)}
    if(!(S.held&&A.goal>.5)){S.tau+=(S.want-S.tau)*(1-Math.exp(-A.dt*2.6));if(A.goal>.5)float(A);S.dy+=-S.dy*(1-Math.exp(-A.dt*6))}
    q=TYPES[S.type];var a=S.type[0],b=other(a),tau=S.tau+(S.held?0:Math.sin(t*1.2)*.035);S.ca=mc(S.ca,AT[a],z8);S.cb=mc(S.cb,AT[b],z8);
    g.fillStyle='#20282b';g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    psyche(g,e,S.ca,S.cb,a,b);rim(g,e,e);cross(g,e,e,tau);halves(g,S.ca,S.cb,a,b,e);
    text(g,'八個獨立的功能，選出其中四個',300,34,22,C.cream,(1-e)*.85);
    [['E','外傾'],['I','內傾']].forEach(function(r){var al=1-e;g.setLineDash([2,10]);line(g,[[54,Y[r[0]]],[560,Y[r[0]]]],rgb(AT[r[0]]),2,al*.6);g.setLineDash([]);text(g,r[1],24,Y[r[0]],19,rgb(AT[r[0]]),al)});
    plate(g,Math.abs(tau)<.1?S.type.replace(q.c[1][0],'X'):S.type,e);
    'TFSN'.split('').forEach(function(k){var mi=q.m.findIndex(function(f){return f[0]===k}),ci=q.c.findIndex(function(f){return f[0]===k}),ma=S.flip[k]?other(q.m[mi][1]):q.m[mi][1],p=seat(ci,k,tau),held=S.held===k&&S.hy!=null&&A.goal<.5,gy=p[1]+(ci===0||ci===3?S.dy:0),x=mix(X[mi],p[0],e),y=mix(held?S.hy:Y[ma],gy,e);
      if(held)ma=S.hy<220?'E':'I';
      var o=S.o[k],z=1-Math.exp(-A.dt*(S.held&&e>.95?24:8)),at=e<.5?ma:(ci<2?a:b),r=mix(45-mi*4.7,[46,38,33,30][ci],e);o.x+=(x-o.x)*z;o.y+=(y-o.y)*(held?.6:z);o.r+=(r-o.r)*z8;o.c=mc(o.c,AT[at],z8);P.push({k:k,m:mi,c:ci,o:o,at:at})});
    /* 八維：沒有選中的四個功能也各自存在 */
    if(e<.99)q.m.forEach(function(f,i){var k=f[0],at=S.flip[k]?other(f[1]):f[1],o=S.o[k],gh=Math.abs(o.y-Y[other(at)])<60?0:1,r=33-i*2;S.gh=S.gh||{};S.gh[k]=(S.gh[k]||0)+(gh-(S.gh[k]||0))*z8;orb(g,X[i],Y[other(at)],r,AT[other(at)],.2*(1-e)*S.gh[k]);text(g,k+other(at).toLowerCase(),X[i],Y[other(at)]+1,21,C.cream,.5*(1-e)*S.gh[k],'center',700)});
    var ord=P.slice().sort(function(p,r){return p.m-r.m}),pts=ord.map(function(p){return[p.o.x,p.o.y]});line(g,pts,C.cream,3,.35*(1-e));
    var u=(t*.55)%4,s=Math.min(2.999,u),i=Math.floor(s),fr=smooth(0,1,s-i);if(u<3&&e<.5){var p0=pts[i],p1=pts[i+1],jump=ord[i].at!==ord[i+1].at,hx=mix(p0[0],p1[0],fr),hy=mix(p0[1],p1[1],fr)-Math.sin(fr*Math.PI)*(jump?52:8);g.fillStyle='#fff8e2';g.globalAlpha=1-e*2;g.beginPath();g.arc(hx,hy,7,0,7);g.fill();g.globalAlpha*=.25;g.beginPath();g.arc(hx,hy,15,0,7);g.fill();g.globalAlpha=1}
    P.forEach(function(p){orb(g,p.o.x,p.o.y,p.o.r,p.o.c,1);text(g,p.k+p.at.toLowerCase(),p.o.x,p.o.y+1,p.o.r>36?27:22,'#1a222d',1,'center',700);seatName(g,p.c,p.k,p.o,e*e)});
    ['主導','輔助','第三','弱勢'].forEach(function(n,i){text(g,n,X[i],408,20,C.cream,(1-e)*.95)});
  }});
/* 輔助軸的另一端浮上意識：換成另一個類型 */
function float(A){var S=A.S;if(S.tau*lean(S.type)>=0)return;var old=S.type,x=TYPES[old].c[1][0];S.type=old.replace(x,OPP[x]);S.was=old;if(S.held)S.role=3-S.role;else S.want=lean(S.type);
  [].forEach.call(document.querySelectorAll('[data-ax="mbti"] .ax-types button'),function(b){b.setAttribute('aria-pressed',String(b.textContent===S.type))});A.note=null;A.show()}
function pickOrb(A,x,y){var r=null;Object.keys(A.S.o).forEach(function(k){var o=A.S.o[k];if(Math.hypot(o.x-x,o.y-y)<46)r=k});return r}
function told(A,k){var S=A.S,f=TYPES[S.type].m.filter(function(p){return p[0]===k})[0],n=S.flip[k]?other(f[1]):f[1];A.say('<b>你把 '+nm([k,other(n)])+' 換成了 '+nm([k,n])+'。</b>在八維的概念裡，這是兩個各自獨立的功能，不是同一個功能換了態度。內外傾是它們本身的屬性，不需要用意識或無意識來解釋。')}

/* ================= 意識與功能的分化 ================= */
make('split',{ends:[['',''],['','']],start:0,nobar:true,alt:'內傾和外傾先分開，各自同化整個意識和無意識，四個功能再逐步歸位',pair:[],
  say:function(z,A){var n=A.S.n,c=A.S.type,q=TYPES[c].c,a=c[0],b=other(a),f=q.map(function(x){return ZH[x[0]]});
    return['<b>起點：內傾和外傾還混在一起。</b>分不出意識和無意識，更談不上有哪些功能。','<b>第一步：態度先分化。</b>'+ATN[a]+'同化了整個意識，'+ATN[b]+'同化了整個無意識，替意識作出補償。功能仍然是一片混沌，介乎意識與無意識之間，認不出來。',
      '<b>第二步：'+f[0]+'升上意識，成為主導功能。</b>它一進入意識，就被同化成'+ATN[a]+'，由 '+q[0][0]+' 變成 '+q[0][0]+a.toLowerCase()+'。','<b>第三步：'+f[3]+'被壓到最深處，成為弱勢功能。</b>它跟'+f[0]+'直接相對，一上一下。有些人的發展會停在這裡，其餘兩個功能仍未分清。',
      '<b>第四步：'+f[1]+'也浮上意識，成為輔助功能。</b>它跟'+f[0]+'沒有直接衝突，同樣被意識同化成'+ATN[a]+'，由 '+q[1][0]+' 變成 '+q[1][0]+a.toLowerCase()+'。','<b>第五步：'+f[2]+'留在無意識，成為次弱勢功能。</b>四個功能都歸位了，這就是 '+c+'：'+stack(q)+'。小寫的 i 和 e 來自它所在的意識或無意識，不是功能自己帶著的。橫著的輔助軸可以輕微浮動，不像直的那條軸般固定。'][n]},
  init:function(A){var S=A.S;S.type='ISTJ';S.n=0;S.sp=0;S.o={};S.ca=AT.I.slice();S.cb=AT.E.slice();S.tau=lean(S.type);'TFSN'.split('').forEach(function(k){S.o[k]={x:300,y:300,r:30,a:0,l:0,c:[150,150,150]}});S.d=[];
    for(var i=0;i<420;i++)S.d.push({r:Math.sqrt(Math.random()),q:Math.random()*6.28,s:i%2,w:.12+Math.random()*.25,z:5+Math.random()*13,hx:Math.random(),hy:Math.random()*2-1})},
  setup:function(A,box,button){var S=A.S;typeGrid(A,box,function(){upd()});
    var p=button('上一步',function(){S.n=Math.max(0,S.n-1);upd()}),n=button('下一步',function(){S.n=S.n>=5?0:S.n+1;upd()});n.className+=' ax-go';
    function upd(){p.disabled=S.n===0;n.textContent=S.n>=5?'重新開始':'下一步';A.note=null;A.show()}upd()},
  hit:function(){return false},drag:function(){},
  draw:function(g,A){var S=A.S,t=A.t,q=TYPES[S.type].c,n=S.n,k=1-Math.exp(-A.dt*3.4),a=S.type[0],b=other(a);
    g.fillStyle='#1a2320';g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    S.sp+=((n>0?1:0)-S.sp)*(1-Math.exp(-A.dt*2.2));S.ca=mc(S.ca,AT[a],k);S.cb=mc(S.cb,AT[b],k);S.tau+=(lean(S.type)-S.tau)*k;
    var sp=S.sp,fl=smooth(.35,1,sp),mv=smooth(0,1,sp),tau=S.tau+Math.sin(t*1.2)*.035;
    g.fillStyle='#27302f';g.beginPath();g.arc(300,PY,PR,0,7);g.fill();psyche(g,fl,S.ca,S.cb,a,b);
    /* 內傾和外傾的微粒：先混在一起，再各自充滿上半或下半 */
    g.save();g.beginPath();g.arc(300,PY,PR,0,7);g.clip();
    S.d.forEach(function(d){var an=d.q+t*d.w,up=(d.s===0)===(a==='I')?-1:1,xx=d.hy*PR*.96,w=Math.sqrt(Math.max(0,PR*PR-xx*xx)),px=300+mix(Math.cos(an)*d.r*PR,xx,mv)+Math.sin(t*.7+d.q*3)*4,py=PY+mix(Math.sin(an)*d.r*PR,up*(5+d.hx*(w-8)),mv)+Math.cos(t*.6+d.q*5)*4;g.globalAlpha=mix(.5,.17,fl);g.fillStyle=rgb(d.s===0?AT.I:AT.E);g.beginPath();g.arc(px,py,d.z*mix(1,.8,fl),0,7);g.fill()});g.restore();g.globalAlpha=1;
    S.pu=(S.pu||0)+((n>=3?1:0)-(S.pu||0))*k;S.pv=(S.pv||0)+((n>=4?1:0)-(S.pv||0))*k;
    rim(g,1,fl);cross(g,S.pu,S.pv,tau);halves(g,S.ca,S.cb,a,b,fl);
    S.nl=S.nl||[0,0,0,0];var need=[2,4,5,3];
    plate(g,n>=4?S.type:S.type.replace(q[1][0],'X'),S.pu);
    q.forEach(function(f,i){var o=S.o[f[0]],on=n>=need[i],x=300+Math.cos(t*.55+i*1.57)*84,y=PY+Math.sin(t*.65+i*1.57)*34,r=28,p=seat(i,f[0],tau);
      if(on&&!o.w)o.t0=t;o.w=on;if(on){x=p[0];y=p[1];r=[48,40,36,33][i];if(i<2&&t-o.t0<1.1&&A.dt<.2){y=PY;x=mix(300,p[0],.5)}}else if(n>=3){x=mix(300,p[0],n>=4?1:.95)+Math.sin(t*.6+i*2)*5;y=PY+(n>=4?p[1]-PY:0)+Math.cos(t*.7+i*2)*5}
      o.x+=(x-o.x)*k;o.y+=(y-o.y)*k;o.r+=(r-o.r)*k;o.l+=((on?1:0)-o.l)*(1-Math.exp(-A.dt*9));o.a+=((n>0?1:0)-o.a)*k;
      o.c=mc(o.c,on?mc(o.y<PY?S.ca:i<2?[150,150,150]:S.cb,[255,255,255],.12):[128,134,142],k);S.nl[i]+=((on?1:0)-S.nl[i])*k;
      orb(g,o.x,o.y,o.r,o.c,o.a*mix(.6,1,o.l));text(g,'？',o.x,o.y+1,22,C.cream,(1-o.l)*o.a*.85);var ad=o.y<PY?a:i<2?'':b;text(g,f[0]+ad.toLowerCase(),o.x,o.y+1,o.r>44?30:o.r>37?27:24,'#1a222d',o.l,'center',700);seatName(g,i,f[0],o,S.nl[i],(ATN[ad]||'')+ZH[f[0]])});
    for(var s=0;s<6;s++){g.globalAlpha=s<=n?1:.3;g.fillStyle=C.gold;g.beginPath();g.arc(300+(s-2.5)*22,424,s===n?6:4,0,7);g.fill()}g.globalAlpha=1;
  }});
})();
