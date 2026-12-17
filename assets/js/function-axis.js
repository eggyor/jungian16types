/* 四個功能對軸的互動圖：sine、nise、tife、fite。由 _includes/function-axis.html 放進文章。
   說明文字在各段的 say、grab、drag；六個價值在 VAL（第 1 與第 4、2 與 5、3 與 6 個互相對立）。 */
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
  var A={v:conf.start,goal:conf.start,t:0,S:{},w:0,h:0,k:1,ox:0,oy:0,note:null},bt=[];
  A.say=function(s){A.note=s;show()};
  A.go=function(v){A.goal=v;range.value=v*100;A.note=null;show()};
  var last='';
  function show(){var z=A.goal<.3?0:A.goal>.7?1:.5;ends[0].classList.toggle('on',z===0);ends[1].classList.toggle('on',z===1);bt.forEach(function(b,i){b.setAttribute('aria-pressed',String(z===i))});var s=A.note||conf.say(z,A);if(s!==last){last=s;say.innerHTML=s}}
  A.show=show;
  function to(z){if(conf.to)conf.to(A,z);else A.go(z)}
  range.addEventListener('input',function(){A.goal=range.value/100;A.note=null;show()});
  ends.forEach(function(b){b.addEventListener('click',function(){to(+b.dataset.to)})});
  function button(label,fn){var e=document.createElement('button');e.type='button';e.className='ax-b';e.textContent=label;e.addEventListener('click',fn);box.querySelector('.ax-btns').appendChild(e);return e}
  conf.pair.forEach(function(n,i){bt.push(button(n,function(){to(i)}))});
  (conf.extra||[]).forEach(function(b){button(b[0],function(){b[1](A)})});
  /* 按住畫面裡的東西可以拖動；切換兩端只用按鈕和上方的軸 */
  var P=null;
  function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-A.ox)/A.k,(e.clientY-r.top-A.oy)/A.k]}
  cv.addEventListener('touchstart',function(e){var q=at(e.touches[0]);if(conf.hit(A,q[0],q[1]))e.preventDefault()},{passive:false});
  cv.addEventListener('pointerdown',function(e){if(e.button)return;var q=at(e);P={x:q[0],y:q[1],lx:q[0],ly:q[1],hit:conf.hit(A,q[0],q[1]),on:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',function(e){var q=at(e);if(!P){cv.style.cursor=conf.over&&conf.over(A,q[0],q[1])?'pointer':conf.hit(A,q[0],q[1])?'grab':'default';return}
    if(!P.on&&P.hit&&Math.hypot(q[0]-P.x,q[1]-P.y)>7){P.on=true;cv.style.cursor='grabbing';conf.grab&&conf.grab(A,P.x,P.y)}
    if(P.on)conf.drag(A,q[0],q[1],q[0]-P.lx,q[1]-P.ly,P);P.lx=q[0];P.ly=q[1]});
  cv.addEventListener('pointerup',function(e){var p=P,q=at(e);P=null;if(!p)return;if(p.on){cv.style.cursor='grab';conf.drop&&conf.drop(A);return}
    if(Math.hypot(q[0]-p.x,q[1]-p.y)>12)return;if(conf.tap)conf.tap(A,q[0],q[1])});
  cv.addEventListener('pointercancel',function(){if(P&&P.on&&conf.drop)conf.drop(A);P=null});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);A.w=r.width;A.h=r.height;cv.width=r.width*d;cv.height=r.height*d;A.d=d;A.k=Math.min(r.width/W,r.height/H);A.ox=(r.width-W*A.k)/2;A.oy=(r.height-H*A.k)/2}
  size();A.L0=-A.ox/A.k;A.T0=-A.oy/A.k;new ResizeObserver(size).observe(cv);
  conf.init&&conf.init(A);show();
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

/* ================= Ni－Se ================= */
var FORMS=[
  {n:'茶杯',d:'M205 170H375Q372 268 336 300H244Q208 268 205 170Z',x:'M374 188Q428 184 420 226Q412 262 358 262',water:'M212 196H368Q362 262 334 292H246Q218 262 212 196Z',spec:[['高 8 厘米',150,236,208,236],['水溫 60°C',290,140,290,188],['杯耳溫熱',486,226,424,226]]},
  {n:'茶壺',d:'M222 196Q300 160 378 196Q408 250 366 302H234Q192 250 222 196ZM286 168Q300 150 314 168ZM206 246Q176 240 160 196L146 200Q160 270 216 278Z',x:'M384 206Q446 196 440 246Q434 286 382 284',water:'M214 228H386Q390 262 362 296H238Q210 262 214 228Z',spec:[['壺嘴窄長',100,170,148,194],['表面粗糙',300,330,300,304],['水溫 85°C',300,124,300,160]]},
  {n:'浪花',d:'M90 330Q170 320 214 250Q262 150 362 138Q446 140 462 214Q430 180 390 196Q424 214 416 246Q384 222 352 240Q330 288 372 312Q430 334 510 330Z',x:'',water:'M90 330Q170 320 214 250Q250 180 310 160Q290 270 372 312Q430 334 510 330Z',spec:[['高 2 米',160,180,232,214],['白色泡沫',486,150,444,176],['水溫 18°C',300,364,300,322]]}];
make('nise',{ends:[['Ni','意味'],['Se','存在']],start:0,pair:['讓它散開','擾動這片海'],alt:'一片沒有形體的意象海，另一端凝結成杯、壺、浪花等具體形態',
  say:function(z,A){var n=FORMS[A.S.f||0].n;return z===0?'<b>意象海沒有固定的形體。</b>它不斷變幻，背後也沒有不變的實質。值得留意的是意象怎樣互相牽動，正在朝哪個方向變。':z===1?'<b>它化成了'+n+'。</b>高度、溫度、觸感、線條，每個細節都實實在在，跟別的形態截然不同。':'形體正在浮現，也正在散去。看清了形，就看不見流向；跟著流向走，形就散了。'},
  init:function(A){
    var S=A.S;S.f=0;S.p=[];S.r=[];S.dir=.3;S.turnTo=.3;S.next=6;S.x=S.y=S.vx=S.vy=0;S.f=2;
    var c=document.createElement('canvas').getContext('2d');
    S.sets=FORMS.map(function(f){var q=new Path2D(f.water),o=[];while(o.length<620){var x=80+Math.random()*440,y=120+Math.random()*220;if(c.isPointInPath(q,x,y))o.push([x,y])}return o});
    for(var i=0;i<620;i++)S.p.push({x:A.L0+Math.random()*(W-2*A.L0),y:A.T0+Math.random()*(H-2*A.T0),s:.6+Math.random()*.8,tx:0,ty:0,vx:40,vy:10});
    S.aim=function(){S.p.forEach(function(p,i){p.tx=S.sets[S.f][i][0];p.ty=S.sets[S.f][i][1]})};S.aim();
  },
  to:function(A,z){var S=A.S;if(z){if(S.seen)S.f=(S.f+1)%3;S.seen=1;S.morph=A.v>.6?1:0;S.aim();A.go(1);S.r.push({x:300,y:230,t:0});A.say('<b>海擾動了自己，化成了'+FORMS[S.f].n+'。</b>高度、溫度、觸感、線條，每個細節都實實在在，跟別的形態截然不同。')}
    else{if(A.goal>.3){S.burst=1;S.turnTo=Math.random()*6.28}A.go(0);}},
  hit:function(A,x,y){return A.v<.5||(Math.abs(x-300-A.S.x)<170&&Math.abs(y-240-A.S.y)<110)},
  grab:function(A){A.S.held=true;if(A.goal<.5)A.say('<b>向性跟著你改變了。</b>Ni 留意的不是哪一滴水去了哪裡，而是整片意象開始往哪邊流。');else A.say('<b>它還是同一個'+FORMS[A.S.f].n+'。</b>搬到哪裡，形體都不會變。')},
  drag:function(A,x,y,dx,dy){var S=A.S;if(A.goal<.5){if(Math.hypot(dx,dy)>1.5){S.turnTo=Math.atan2(dy,dx);var d=S.turnTo-S.dir;S.turnTo=S.dir+Math.atan2(Math.sin(d),Math.cos(d));S.next=6;S.push={x:x,y:y,dx:dx,dy:dy,t:.25}}}else{S.x=clamp(S.x+dx,-150,150);S.y=clamp(S.y+dy,-70,70)}},
  drop:function(A){A.S.held=false},
  draw:function(g,A){
    var S=A.S,v=A.v,t=A.t,dt=A.dt*(still?.2:1),L=A.L,R=A.R,f=FORMS[S.f],n=1-v;
    S.next-=dt;if(S.next<0){S.next=5+Math.random()*4;S.turnTo=S.dir+(Math.random()-.5)*3.2}
    S.dir+=(S.turnTo-S.dir)*(1-Math.exp(-dt*.7));
    if(!S.held||A.goal<.5){S.vx+=(-S.x*70-S.vx*8)*A.dt;S.vy+=(-S.y*70-S.vy*8)*A.dt;S.x+=S.vx*A.dt;S.y+=S.vy*A.dt}else S.vx=S.vy=0;
    if(S.push&&(S.push.t-=dt)<0)S.push=null;var bu=S.burst;S.burst=0;
    S.r=S.r.filter(function(r){r.t+=dt;return r.t<2.2});
    var bg=g.createLinearGradient(0,A.T,0,A.B);bg.addColorStop(0,'#14303a');bg.addColorStop(1,'#1c2c23');g.fillStyle=bg;g.fillRect(L,A.T,R-L,A.B-A.T);
    S.r.forEach(function(r){g.globalAlpha=(1-r.t/2.2)*.5;g.strokeStyle=C.mint;g.lineWidth=2;g.beginPath();g.arc(r.x,r.y,r.t*130,0,7);g.stroke()});g.globalAlpha=1;
    var pull=smooth(.35,1,v),w=R-L;
    g.lineCap='round';
    S.p.forEach(function(p,i){
      var a=S.dir+Math.sin(p.x*.011+t*.35)*1.1+Math.cos(p.y*.014-t*.28+p.x*.004)*1.1,sp=62*p.s*(1-pull);
      var ux=Math.cos(a)*sp,uy=Math.sin(a)*sp;
      S.r.forEach(function(r){var dx=p.x-r.x,dy=p.y-r.y,d=Math.hypot(dx,dy)||1,k=Math.exp(-Math.pow((d-r.t*130)/34,2))*230*(1-r.t/2.2);ux+=dx/d*k;uy+=dy/d*k});
      if(S.push){var qx=p.x-S.push.x,qy=p.y-S.push.y,qk=Math.exp(-(qx*qx+qy*qy)/9000)*26;ux+=S.push.dx*qk;uy+=S.push.dy*qk}
      if(bu){var ba=Math.random()*6.28,bs=120+Math.random()*620;p.vx=Math.cos(ba)*bs*(R-L)/W;p.vy=Math.sin(ba)*bs*.6}
      p.vx+=(ux-p.vx)*Math.min(1,dt*2.6);p.vy+=(uy-p.vy)*Math.min(1,dt*2.6);
      p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(pull>0){var z=1-Math.exp(-dt*5*pull);p.x+=(p.tx+S.x-p.x)*z;p.y+=(p.ty+S.y-p.y)*z}
      else{if(p.x<L-12)p.x+=w+24;if(p.x>R+12)p.x-=w+24;if(p.y<A.T-12)p.y+=A.B-A.T+24;if(p.y>A.B+12)p.y-=A.B-A.T+24}
      var len=.42*(1-pull);
      g.globalAlpha=(.35+.45*((i%7)/7))*(1-pull*.55);g.strokeStyle=i%9===0?C.gold:i%3===0?C.cream:C.mint;g.lineWidth=1.3+p.s;
      g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*len+.01,p.y-p.vy*len);g.stroke();
    });g.globalAlpha=1;
    /* 成形 */
    S.morph=Math.max(0,(S.morph||0)-dt*1.3);
    var s=smooth(.68,1,v)*(1-smooth(0,1,S.morph));
    if(s>.01){g.save();g.translate(S.x,S.y);g.globalAlpha=s*.8;g.fillStyle='#5fa5a6';g.fill(new Path2D(f.water));
      g.globalAlpha=s;g.strokeStyle=C.cream;g.lineWidth=4;g.lineJoin='round';g.stroke(new Path2D(f.d));if(f.x){g.lineWidth=9;g.stroke(new Path2D(f.x))}
      if(f.n==='浪花'){g.fillStyle=C.cream;[[462,214,7],[416,246,6],[452,190,10],[430,170,12],[400,152,12],[474,196,4],[440,240,4],[372,150,9]].forEach(function(b){g.beginPath();g.arc(b[0],b[1],b[2],0,7);g.fill()})}
      f.spec.forEach(function(q){line(g,[[q[1],q[2]],[q[3],q[4]]],C.gold,1.5,s);g.globalAlpha=s;g.font='600 19px '+FONT;var tw=g.measureText(q[0]).width+18;g.fillStyle='#1a2b2a';g.fillRect(q[1]-tw/2,q[2]-16,tw,32);g.strokeStyle=C.gold;g.lineWidth=1;g.strokeRect(q[1]-tw/2,q[2]-16,tw,32);text(g,q[0],q[1],q[2]+1,19,C.cream,s)})
      g.restore();
    }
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
})();
