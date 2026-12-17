/* 四個功能對軸的互動圖：sine、nise、tife、fite。由 _includes/function-axis.html 放進文章。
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
  var A={v:conf.start,goal:conf.start,t:0,S:{},w:0,h:0,k:1,ox:0,oy:0,note:null},bt=[];
  A.say=function(s){A.note=s;show()};
  A.go=function(v){A.goal=v;range.value=v*100;A.note=null;show()};
  var last='';
  function show(){var z=conf.zone?conf.zone(A):A.goal<.3?0:A.goal>.7?1:.5;ends[0].classList.toggle('on',z===0);ends[1].classList.toggle('on',z===1);bt.forEach(function(b,i){b.setAttribute('aria-pressed',String(z===i))});var s=A.note||conf.say(z,A);if(s!==last){last=s;say.innerHTML=s}}
  A.show=show;
  function to(z){if(conf.to)conf.to(A,z);else A.go(z)}
  range.addEventListener('input',function(){A.goal=range.value/100;A.note=null;show()});
  range.addEventListener('change',function(){conf.snap&&conf.snap(A)});
  if(conf.slider)range.setAttribute('aria-label',conf.slider);
  ends.forEach(function(b){b.addEventListener('click',function(){to(+b.dataset.to)})});
  function button(label,fn){var e=document.createElement('button');e.type='button';e.className='ax-b';e.textContent=label;e.addEventListener('click',fn);box.querySelector('.ax-btns').appendChild(e);return e}
  conf.pair.forEach(function(n,i){bt.push(button(n,function(){to(i)}))});
  (conf.extra||[]).forEach(function(b){button(b[0],function(){b[1](A)})});
  /* 按住畫面裡的東西可以拖動；切換兩端只用按鈕和上方的軸 */
  var P=null;
  function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left-A.ox)/A.k,(e.clientY-r.top-A.oy)/A.k]}
  cv.addEventListener('touchstart',function(e){var q=at(e.touches[0]);if(!conf.sideways&&conf.hit(A,q[0],q[1]))e.preventDefault()},{passive:false});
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

/* ================= Ni－Se =================
   同一批立體碎片，由三個視角看過去，分別落在三個圖形的輪廓裡；其他角度只像雜訊。
   水條由 Ni 到 Se：視角越接近，碎片越成形；拉回 Ni 之後，下一次換另一個圖形。 */
var RAD=Math.PI/180,SPAN=50,FORMS=[
  {n:'一朵海浪',a:30,body:'M90 330Q170 320 214 250Q262 150 362 138Q446 140 462 214Q430 180 390 196Q424 214 416 246Q384 222 352 240Q330 288 372 312Q430 334 510 330Z',l:[
    ['M90 330Q170 320 214 250Q262 150 362 138Q446 140 462 214Q430 180 390 196Q424 214 416 246Q384 222 352 240Q330 288 372 312Q430 334 510 330Z',['#8fd3cf','#2f7f8c']],
    ['M140 326Q216 306 252 236Q286 176 350 164M196 326Q262 304 290 244Q312 204 354 196M262 324Q306 306 318 268',0,'#d8f2ec',3],
    ['M318 148Q330 126 352 136Q366 116 388 130Q410 118 424 140Q448 136 454 160Q478 168 472 196Q480 214 462 222Q452 196 424 186Q392 176 384 192Q352 160 318 148Z','#f6f3e6','#cfe3dc',2],
    ['M404 236A7 7 0 1 0 418 236A7 7 0 1 0 404 236ZM482 232A5 5 0 1 0 492 232A5 5 0 1 0 482 232ZM442 246A4 4 0 1 0 450 246A4 4 0 1 0 442 246Z','#f6f3e6']]},
  {n:'一個水壺',a:90,body:'M214 196Q300 156 386 196Q418 254 370 308H230Q182 254 214 196ZM236 184Q250 160 284 156Q286 128 300 128Q314 128 316 156Q350 160 364 184ZM210 250Q176 240 162 190L134 196Q148 276 214 288ZM380 198Q456 184 452 248Q442 298 374 294L380 274Q426 276 432 246Q434 208 384 218Z',l:[
    ['M382 206Q452 192 444 248Q436 290 378 286',0,'#4b2417',19],['M382 206Q452 192 444 248Q436 290 378 286',0,'#a9583a',12],
    ['M210 250Q176 240 162 190L138 196Q150 272 212 284Z','#a9583a','#4b2417',3],
    ['M214 196Q300 156 386 196Q418 254 370 308H230Q182 254 214 196Z',['#c87450','#7d3a24'],'#4b2417',3],
    ['M236 184Q300 128 364 184Q300 204 236 184Z','#b9643f','#4b2417',3],['M286 146A14 12 0 1 0 314 146A14 12 0 1 0 286 146Z','#c87450','#4b2417',3],
    ['M232 220Q222 254 244 288',0,'#e8a583',7],['M228 310H372',0,'#4b2417',6]]},
  {n:'一條河流',a:150,body:'M292 112Q236 136 300 160Q386 188 296 222Q168 264 226 318Q246 338 226 366H420Q446 318 366 290Q316 262 396 226Q480 180 366 146Q318 130 330 112Z',l:[
    ['M84 190Q150 92 232 128Q266 96 306 112H326Q392 78 440 122Q520 120 530 210Q540 366 420 366H226Q70 366 84 190Z',['#5b7d5a','#2f4a38']],
    ['M96 150Q160 92 232 128Q200 136 186 164M440 122Q404 130 392 152',0,'#8fb08a',3],
    ['M292 112Q236 136 300 160Q386 188 296 222Q168 264 226 318Q246 338 226 366H420Q446 318 366 290Q316 262 396 226Q480 180 366 146Q318 130 330 112Z',['#bfe6e2','#3b8fa0'],'#d9c58d',6],
    ['M300 130Q280 142 330 156M350 176Q404 194 340 220M280 250Q234 276 276 304M318 296Q366 318 344 350M262 330Q276 344 268 360',0,'#f0fbf8',3.5],
    ['M150 250L170 206L190 250ZM160 284L184 232L208 284ZM452 270L474 222L496 270ZM430 214L444 184L458 214Z','#24402f']]}];
FORMS.forEach(function(f){f.b=new Path2D(f.body);f.l.forEach(function(a){a.p=new Path2D(a[0])})});
make('nise',{ends:[['Ni','意味'],['Se','存在']],start:0,sideways:true,pair:['讓它散開','轉到看得懂的角度'],alt:'一片浮動的碎片，在三個視角分別拼出海浪、水壺和河流',
  zone:function(A){var q=A.S.al||0;return q>.96?1:q>.25?.5:0},
  say:function(z,A){var f=FORMS[A.S.k||0];return z===1?'<b>由這個角度看，碎片成了'+f.n+'。</b>在 Se 眼中，它的形狀、顏色、光澤，全都實實在在擺在眼前。':z===.5?'<b>好像有什麼正在浮現……</b>再轉一點看看。碎片還是剛才那些碎片，只是彼此的關係改變了。':'<b>眼前只有浮動的碎片。</b>單看哪一片都沒有意思。Ni 留意的是它們怎樣互相牽動，正在湊向什麼意象。'},
  init:function(A){
    var S=A.S,M=FORMS.map(function(f){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d',{willReadFrequently:true});g.fill(f.b);return g.getImageData(0,0,W,H).data});
    function inside(k,x,y){x=Math.round(x+300);y=Math.round(y);return x>=0&&x<W&&y>=0&&y<H&&M[k][(y*W+x)*4+3]>120}
    S.p=[];S.al=0;S.k=0;S.sol=0;S.th=FORMS[0].a-SPAN;
    FORMS.forEach(function(f,k){for(var n=0;n<560;){var x=Math.random()*W-300,y=Math.random()*H;if(!inside(k,x,y))continue;n++;
      var c=Math.cos(f.a*RAD),s=Math.sin(f.a*RAD),best=null,bs=-1;
      for(var i=0;i<60;i++){var d=(Math.random()-.5)*480,X=x*c-d*s,Z=x*s+d*c,m=FORMS.map(function(h,j){return j===k||inside(j,X*Math.cos(h.a*RAD)+Z*Math.sin(h.a*RAD),y)}),sc=m.filter(Boolean).length+Math.random()*.5;if(sc>bs){bs=sc;best={x:X,y:y,z:Z,m:m}}}
      S.p.push(best)}});
    for(var n=0;n<380;n++)S.p.push({x:(Math.random()-.5)*900,y:Math.random()*(H+40)-20,z:(Math.random()-.5)*900,m:[false,false,false]});
    S.p.forEach(function(p,i){p.r=Math.random()*6.28;p.u=(Math.random()-.5)*2;p.v=(Math.random()-.5)*2;p.w=(Math.random()-.5)*1.6;p.s=3.4+Math.random()*4.6;p.q=.4+Math.random()*.8;p.f=Math.random()*6.28;p.e=Math.random()*6.28;p.c=[C.mint,C.cream,'#5fa5a6',C.mint,C.gold,'#8fc4c0'][i%6]});
  },
  to:function(A,z){var S=A.S;S.again=!!z&&S.seen;A.go(z&&!S.again?1:0)},
  snap:function(A){if(A.goal>.93)A.go(1);else if(A.goal<.06)A.go(0)},
  hit:function(){return true},
  drag:function(A,x,y,dx){A.S.again=false;A.go(clamp(A.goal+dx/420,0,1))},
  drop:function(A){this.snap(A)},
  draw:function(g,A){
    var S=A.S,t=A.t,dt=A.dt;
    if(A.v>.9)S.seen=true;
    if(S.seen&&A.goal<.1&&A.v<.06){S.seen=false;S.k=(S.k+1)%3;A.show();if(S.again){S.again=false;A.go(1)}}
    var k=S.k,aim=FORMS[k].a-SPAN*(1-A.v);S.th+=(aim-S.th)*(1-Math.exp(-dt*7));
    var b=SPAN*(1-A.v)+Math.abs(aim-S.th),c=Math.cos(S.th*RAD),s=Math.sin(S.th*RAD),al=1-smooth(1.5,44,b),old=S.zone;S.al=al;S.zone=al>.96?1:al>.25?.5:0;if(S.zone!==old){A.note=null;A.show()}
    S.sol+=((S.hold>1.1?1:0)-S.sol)*(1-Math.exp(-dt*(al>.985?1.7:9)));S.hold=al>.985?(S.hold||0)+dt:0;
    var bg=g.createLinearGradient(0,A.T,0,A.B);bg.addColorStop(0,'#14303a');bg.addColorStop(1,'#1c2c23');g.fillStyle=bg;g.fillRect(A.L,A.T,A.R-A.L,A.B-A.T);
    var amp=1-al,sol=smooth(.12,.9,S.sol),n=S.p.length;
    for(var i=0;i<n;i++){var p=S.p[i],x=p.x*c+p.z*s,z=-p.x*s+p.z*c,bk=i>=n-380,am=bk?1:amp;
      x+=am*(p.u*(bk?0:190)+Math.sin(t*.42*p.q+p.f)*52+Math.sin(t*.23+p.y*.02)*20);var y=p.y+am*(p.v*(bk?0:120)+Math.cos(t*.36*p.q+p.e)*40+Math.cos(t*.2+x*.012)*14);
      var dp=clamp(.62+z/900,.3,1),show=p.m[k]?1:1-al*.93,a=dp*show*(1-sol*(p.m[k]?1:.4));if(a<.02)continue;
      var r=p.s*(.75+dp*.55),q=p.r+t*p.w*(.15+am);
      g.globalAlpha=a;g.fillStyle=p.c;g.beginPath();g.moveTo(300+x+Math.cos(q)*r,y+Math.sin(q)*r);g.lineTo(300+x+Math.cos(q+2.3)*r*.8,y+Math.sin(q+2.3)*r*.8);g.lineTo(300+x+Math.cos(q+3.9)*r,y+Math.sin(q+3.9)*r);g.fill()}
    if(sol>.01){g.lineJoin=g.lineCap='round';g.globalAlpha=sol;FORMS[k].l.forEach(function(a){if(a[1]){if(Array.isArray(a[1])){var gr=g.createLinearGradient(0,110,0,350);gr.addColorStop(0,a[1][0]);gr.addColorStop(1,a[1][1]);g.fillStyle=gr}else g.fillStyle=a[1];g.fill(a.p)}if(a[2]){g.strokeStyle=a[2];g.lineWidth=a[3];g.stroke(a.p)}})}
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
