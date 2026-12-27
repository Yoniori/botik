/* בוטיק, הדפים הפנימיים: פנייה, ראש הדף, החוט, תוכן עניינים וכפתורי העתקה */
/* אותו קוד כמו בראש index.html. הגדלה בדפדפן. מזהים אותה באמת, ולא לפי גודל החלון: חלון קטן נשאר כמו שהוא. בהגדלה גדולה הכללים שמסומנים בקבצי העיצוב ב-(max-width:0) נכנסים לתוקף.
   ספארי מחשב גודל אות שתלוי במסך לפי המסך שלפני ההגדלה. לכן מודדים שם את ההגדלה לפי זה, והמידות לאותיות מגיעות מכאן בפיקסלים */
(function(){try{var h=document.documentElement,p=document.createElement('i'),on=[],was;p.style.cssText='position:absolute;visibility:hidden;font-size:10vw';document.head.appendChild(p);
[].forEach.call(document.styleSheets,function(s){try{[].forEach.call(s.cssRules,function(r){var t=r.media&&r.media.mediaText;if(t&&/max-width:\s*0(px)?\)/.test(t))on.push([r.media,t])})}catch(e){}});
function fit(){var w=innerWidth,H=innerHeight,z=1;
if(w&&H&&matchMedia('(hover:hover) and (pointer:fine)').matches){z=parseFloat(getComputedStyle(p).fontSize)*10/w;if(!(z>1.05))z=Math.min(outerWidth/w,outerHeight/H)||1;
if('MozAppearance' in h.style&&outerHeight>H&&screen.width<=980)z=2}
var some=z>1.05,big=z>=1.4&&w<=980;h.classList.toggle('zoomf',some);h.classList.toggle('zoom',big);
if(some){h.style.setProperty('--vw',w/100+'px');h.style.setProperty('--vh',H/100+'px')}else{h.style.removeProperty('--vw');h.style.removeProperty('--vh')}
if(big!==was){was=big;on.forEach(function(x){x[0].mediaText=big?x[1].replace(/max-width:\s*0(px)?\)/,'max-width:980px)'):x[1]})}}
/* בלשונית חדשה גודל החלון מגיע לפעמים כמה רגעים אחרי הדף, ובלי אירוע */
var n=0;function again(){var b=was;fit();if(b!==was)dispatchEvent(new Event('resize'));if(!outerWidth&&n++<60)setTimeout(again,50)}
fit();addEventListener('resize',fit);addEventListener('load',again);document.addEventListener('visibilitychange',again);if(!outerWidth)setTimeout(again,20)}catch(e){}})();
(function(){
  var $=function(s,e){return (e||document).querySelector(s)},$$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
  var WA='NzE3Mjk3NDQ1Mjc5',MSG='אהלן, הגעתי דרך האתר של בוטיק. הפנייה שלי: ';
  /* במדריך, המילה שבטלאי הכתום נכנסת להודעה */
  var KW=$('.kw'),CAN=$('link[rel=canonical]');
  if(KW&&CAN&&/\/guides\/[\w-]+\.html$/.test(CAN.href)&&!/\/index\.html$/.test(CAN.href))MSG='אהלן, הגעתי דרך האתר של בוטיק, מהמדריך "'+KW.textContent.trim()+'". הפנייה שלי: ';
  $$('[data-contact="whatsapp"]').forEach(function(a){a.href='https://wa.me/'+atob(WA).split('').reverse().join('')+'?text='+encodeURIComponent(a.dataset.msg||MSG);if(matchMedia('(hover:hover) and (pointer:fine)').matches){a.target='_blank';a.rel='noopener'}});

  var hd=$('.hd'),thr=$('.thr'),bar=$('.bar'),main=$('#main'),end=$('.end'),foot=$('.dfoot'),h1=$('h1'),last=scrollY;
  /* תוכן עניינים מהכותרות של הדף */
  var links=[],heads=$$('h2',main).filter(function(h){return !h.closest('.end,.needs,details')});
  $$('p',main).slice(0,2).forEach(function(p){if(/^\s*קפיצה ל/.test(p.textContent))p.classList.add('jump')});
  var tw=null;
  if(heads.length>2){
    tw=document.createElement('div');tw.className='tocw';var nav=document.createElement('nav');nav.className='toc';nav.setAttribute('aria-label','בדף הזה');var ul=document.createElement('ul');
    heads.forEach(function(h,i){if(!h.id)h.id='s'+(i+1);var li=document.createElement('li'),a=document.createElement('a'),t=document.createElement('span');a.href='#'+h.id;t.innerHTML=h.innerHTML;$$('[id]',t).forEach(function(x){x.removeAttribute('id')});$$('.exp,.idea',t).forEach(function(x){x.remove()});a.appendChild(t);li.appendChild(a);ul.appendChild(li);links.push(a)});
    nav.appendChild(ul);tw.appendChild(nav);main.insertBefore(tw,main.firstElementChild);/* ראשון גם במקלדת, כמו שהוא נראה */document.documentElement.classList.add('hastoc');
  }
  function fit(){if(tw){var e=end||null,m=main.getBoundingClientRect();tw.style.height=Math.max(0,(e?e.getBoundingClientRect().top-120:m.bottom-90)-m.top)+'px'}if(sew)sew();upd()}

  /* המחט שתופרת לאורך השוליים. תפר אחד הוא מחזור אחד: המחט נמשכת דרך הבד, החוט נמתח לתפר, המחט חוזרת אל החור הבא וננעצת.
     h = כמה תפרים כבר נתפרו. מספר שלם הוא מנוחה: המחט תחובה בבד, החוד והקוף בחוץ והאמצע מתחתיו. בגלילה למעלה אותו מחזור רץ הפוך.
     לאורך הקו: d אורך תפר, g הרווח שמתחת לבד, N אורך המחט, B חור הכניסה, C חור היציאה. הסצנה של דף הבית לוקחת מכאן את אותה פונקציה בזמן הבנייה */
  /*<sew>*/function sewAt(h,o,f){
    /* h הוא מספר התפרים. במספר שלם המחט בחוץ, אחרי תפר מהודק, והחוט יוצא מהחור האחרון אל הקוף. בין לבין: חוזרת אל החור הבא, נכנסת, יוצאת, ומושכת */
    var k=Math.floor(h+1e-6),u=Math.max(0,h-k),P=o.d+o.g,A=k*P,B=A+o.d,C=A+P,N=o.N,mix=function(a,b,t){return a+(b-a)*t},ez=function(a,b){var t=Math.max(0,Math.min(1,(u-a)/(b-a)));return t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2};
    var back=ez(0,.32),down=ez(.27,.56),pull=ez(.52,1),end=ez(.84,1),r=N*.3,T0=A+r+N*.9,t0=N*.36;
    var T=mix(mix(mix(T0,B,back),C+t0,down),T0+P,pull),th=mix(mix(mix(mix(.17,.35,back),.13,down),.05,ez(.5,.75)),.17,end),len=N*(1-.03*(1-down)-.2*back*(1-down)-.03*end);
    var lift=(.2+.8*Math.sin(Math.PI*Math.min(1,u/.44)))*(1-down)+.2*end,pv=mix(mix(mix(T0,B,back),B+o.g/2,down),T0+P,end),s0=mix(mix(mix(A+r,B,back),B+o.g/2,down),C+r,end);
    /* בגלילה מהירה (f) המחט רצה מעל הבד ולא קופצת הלוך וחזור */
    if(f>0){var q=h*P+r+N*.9;T=mix(T,q,f);pv=mix(pv,q,f);s0=mix(s0,h*P+r,f);th=mix(th,.17,f);len=mix(len,N*.97,f);lift=mix(lift,.35,f)}
    var c=Math.cos(th),n=Math.sin(th),x=-(T-pv)*n/c,E=T-len*.915*c,Ex=x+len*.915*n,on=u<.4||E<=B,out=u>.6&&E>=C,near=u>.4?Math.max(0,Math.min(1,(E-A)/o.d)):0,w=on?back*(1-.45*down):0,q1=N*.3*w,g1=on?1-back:ez(.8,1),d=o.d;
    /* E הקוף. from החור שממנו יוצא החוט, c1 ו-c2 כיפוף החוט, ten התפר שנמתח עכשיו, loop כמה החוט רפוי */
    return{k:k,T:T,x:x,th:th,len:len,lift:lift,s0:s0,E:E,Ex:Ex,B:B,C:C,in:!(f>.4)&&T>B&&!out&&u>=.3,done:k,from:on?A:C,loop:on||out?Math.max(w,.25*g1):-1,
      c1:[mix(q1*1.1+d*.5*g1,d*.55,near),mix(-q1*.15,-d*.3,near)],c2:[mix(q1*.6+d*.15*g1,d*.6,near),mix(-q1*.35-d*.75*g1,-d*.15,near)],ten:!on&&u>.4&&u<1?1-ez(.74,.96):-1}
  }
  /* מקום המחט לאורך השוליים. בהתחלה התפרים מצטברים מאחוריה, ואחר כך הבד זז מתחתיה כדי שהסוף ייפול בסוף הדף */
  function sewPos(h,n,P,len){return Math.min(Math.max(0,h)*P,h/n*len+4.5*P*(1-Math.exp(-Math.max(0,h)/4.5))*(1-h/n))}
  /* הקצב. כל גלילה מזיזה את המחט מיד, וכשעוצרים היא מסיימת את התפר ונחה. S.h המצב, q מקום הגלילה בתפרים, S.g היעד, S.dir הכיוון, mv האם גוללים עכשיו.
     המחט יכולה להקדים את הגלילה בתפר בערך, וההפרש נסגר בהדרגה תוך כדי גלילה */
  function sewTo(S,q,n,dt,mv,lo){
    lo=lo||0;if(S.o!==S.h||S.q==null){S.g=S.h;if(S.q==null)S.q=q}
    var dq=q-S.q,g,d,a,st;S.q=q;
    if(dq){g=q+(S.g-q+dq)*Math.exp(-.6*Math.abs(dq));S.g=dq>0?Math.max(S.g,g):Math.min(S.g,g)}
    S.g=Math.max(q-1.6,Math.min(q+1.6,S.g));if(!mv)S.g=S.dir>0?Math.ceil(S.g-.12):Math.floor(S.g+.12);
    if(q<=lo+.01)S.g=lo;else if(q>=n-.01)S.g=n;S.g=Math.max(lo,Math.min(n,S.g));
    var h=S.h,to=S.g;d=to-h;a=Math.abs(d);st=Math.min(a,Math.max(1.3,Math.min(a*9,3+a*1.7))*dt);S.o=S.h=Math.abs(d)<1e-4?to:h+(d<0?-st:st);S.rate+=(st/dt-S.rate)*(1-Math.exp(-dt*8));
    a=Math.max(0,Math.min(1,(S.rate-6)/6));S.f=a*a*(3-2*a);return mv||S.h!==to||S.f>0
  }/*</sew>*/
  function sewer(){
    var cv=document.createElement('canvas'),g=cv.getContext&&cv.getContext('2d');if(!g||!thr)return;
    thr.appendChild(cv);thr.classList.add('on');
    var dpr=1,O,W,H,X,y0,L,yx,n,S={h:-1,dir:1,rate:0,f:0},lastY=scrollY,moved=-1e9,prev=0,raf=0,off=0,len=0,OR=['#e8551e','#a8340a','#ff9a63'],lone=false;
    function size(){
      var r=thr.getBoundingClientRect(),m=innerWidth<=880;dpr=Math.min(devicePixelRatio||1,3);if(!r.height)return;
      O=m?{d:16,g:12,N:62,w:3.8,th:2.4,nw:5.4}:{d:20,g:14,N:90,w:4.6,th:2.8,nw:7};X=r.left+r.width/2;W=Math.ceil(X)+(m?25:50);H=innerHeight;
      var P=O.d+O.g;y0=r.top+P;yx=r.bottom+(m?16:15);L=Math.max(P*3,yx-y0-O.N*1.2-(m?16:20));if(!len)len=L;
      var w=Math.round(W*dpr),q=Math.round(H*dpr);if(cv.width!==w||cv.height!==q){cv.width=w;cv.height=q}cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(dpr,0,0,dpr,0,0);
      var max=document.documentElement.scrollHeight-innerHeight;lone=max<40;n=lone?3:Math.max(Math.floor(L/P),Math.round(max/240));
    }
    function goal(){var max=document.documentElement.scrollHeight-innerHeight;return lone?0:Math.max(0,Math.min(1,scrollY/max))*n}
    function paint(){
      var h=S.h,p=sewAt(h,O,S.f),P=O.d+O.g,feed=lone?0:h*P-sewPos(h,n,P,len),dk=(end||foot).getBoundingClientRect().top,i,a;
      function mix(a,b,t){return a+(b-a)*t}function Y(s){return y0+s-feed}function dark(s){return Y(s)>dk}
      var cs=Math.cos(p.th),sn=Math.sin(p.th),inn=p['in'];
      g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
      function hole(s,al){if(Y(s)<y0-P-2)return;g.fillStyle='rgba(0,0,0,'+al+')';g.beginPath();g.ellipse(X,Y(s),O.w*.62,O.w*.42,0,0,7);g.fill()}
      function cord(path,w,sh,dk){g.save();g.translate(sh*.7,sh);g.strokeStyle='rgba(0,0,0,'+(dk?.5:.2)+')';g.lineWidth=w*1.15;g.beginPath();path();g.stroke();g.restore();
        g.strokeStyle=OR[1];g.lineWidth=w;g.beginPath();path();g.stroke();g.strokeStyle=OR[0];g.lineWidth=w*.74;g.beginPath();path();g.stroke();g.save();g.translate(-w*.14,0);g.strokeStyle=OR[2];g.globalAlpha*=.7;g.lineWidth=w*.2;g.beginPath();path();g.stroke();g.restore()}
      /* נקודות סימון לתפרים שעוד לא נתפרו */
      for(i=p.done+(p.ten>=0?1:0);;i++){a=i*P+O.d/2;if(Y(a)>yx-12)break;g.fillStyle=dark(a)?'rgba(255,255,255,.3)':'rgba(60,60,70,.34)';g.beginPath();g.arc(X,Y(a),1.4,0,7);g.fill()}
      /* התפרים שנתפרו. בדף ארוך הבד זז קצת למעלה מתחת למחט, והתפרים הישנים נעלמים בקצה */
      for(i=p.done-1;i>=-1;i--){a=i*P;if(Y(a)<y0-P-1)break;g.globalAlpha=Math.max(0,Math.min(1,(Y(a)-(y0-P)+20*Math.max(0,1-feed/12))/20));hole(a,.35);hole(a+O.d,.35);cord(function(){g.moveTo(X,Y(a)+O.w*.35);g.lineTo(X,Y(a+O.d)-O.w*.35)},O.w,1.3,dark(a))}
      g.globalAlpha=1;
      /* סוף הקו: כשמגיעים לתחתית הדף נתפר איקס */
      a=O.w*1.25;if(h>=n-.6&&!lone){g.lineWidth=O.w;g.strokeStyle=OR[0];g.beginPath();g.moveTo(X-a,yx-a);g.lineTo(X+a,yx+a);g.moveTo(X+a,yx-a);g.lineTo(X-a,yx+a);g.stroke()}
      /* התפר שנמתח עכשיו */
      if(p.ten>=0){var A=p.k*P,b=p.ten*O.d*.55;hole(A,.45);cord(function(){g.moveTo(X,Y(A));g.bezierCurveTo(X+b,Y(A)-b*.5,X+b*1.25,Y(A+O.d)-O.d*.2,X,Y(A+O.d))},mix(O.w,O.th,p.ten),1.3+p.ten*2,dark(A))}
      if(inn){hole(p.B,.7);if(p.T>p.C)hole(p.C,.7)}hole(p.from,.4);
      function at(t){return[X+p.x+p.len*t*sn,Y(p.T)-p.len*t*cs]}
      function above(){if(inn){g.beginPath();g.rect(0,-99,W,Y(p.B)+99);g.rect(0,Y(p.C),W,H);g.clip()}}
      var t=at(0),d=dark(p.B),v=O.nw/2*(1+p.lift*.12),z=p.len,tb=Math.min(1,(p.T-p.B)/z/cs),tc=Math.max(0,(p.T-p.C)/z/cs);
      /* החוט, מהחור האחרון אל הקוף */
      if(p.loop>=0){var fy=Y(p.from),ex=X+p.Ex,ey=Y(p.E),e2=Math.min(ex+p.c2[0],W-4+(ex>W-8?2:0));
        cord(function(){g.moveTo(X,fy);g.bezierCurveTo(X+p.c1[0],fy+p.c1[1],e2,ey+p.c2[1],ex,ey)},O.th,1.5+p.loop*2,dark(p.from))}
      /* המחט. הצל שלה מתרחק ומתרכך ככל שהיא גבוהה */
      function body(){g.translate(t[0],t[1]);g.rotate(p.th);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(v*.55,-z*.14,v*.9,-z*.34,v,-z*.78);g.bezierCurveTo(v*1.25,-z*.86,v*1.2,-z,0,-z);g.bezierCurveTo(-v*1.2,-z,-v*1.25,-z*.86,-v,-z*.78);g.bezierCurveTo(-v*.9,-z*.34,-v*.55,-z*.14,0,0);g.ellipse(0,-z*.905,v*.46,z*.055,0,0,7)}
      function shade(cy,ch,py,r){g.save();g.beginPath();g.rect(0,cy,W,ch);g.clip();g.shadowColor='rgba(0,0,0,'+(d?.6:.32)+')';g.shadowBlur=(2+p.lift*8)*dpr;var l=inn?.6:1.6+p.lift*6;g.shadowOffsetX=(l+999)*dpr;g.shadowOffsetY=l*dpr;g.translate(X-999,py);g.rotate(r);g.translate(-X,-py);body();g.fillStyle='#000';g.fill('evenodd');g.restore()}
      if(inn){shade(-99,Y(p.B)+99,Y(p.B),.1);if(p.T>p.C)shade(Y(p.C),H,Y(p.C),-.12)}else shade(-99,H+199,Y(p.T),0);
      g.save();above();body();
      var G=g.createLinearGradient(-v,0,v,0);G.addColorStop(0,'#4b4b54');G.addColorStop(.3,'#fff');G.addColorStop(.55,'#c3c5cf');G.addColorStop(1,'#3e3e47');g.fillStyle=G;g.fill('evenodd');g.strokeStyle='rgba(20,20,26,.6)';g.lineWidth=.5;g.stroke();g.restore();
      /* החלק שמתחת לבד: רואים את הצורה שלו דרך הבד */
      if(inn){g.save();g.beginPath();g.rect(0,Y(p.B),W,O.g);g.clip();g.save();g.translate(0,.6);body();g.fillStyle=d?'rgba(255,255,255,.3)':'rgba(30,30,40,.4)';g.fill();g.restore();g.beginPath();g.moveTo(at(tc)[0]-v*.35,Y(Math.min(p.C,p.T)));g.lineTo(at(tb)[0]-v*.35,Y(p.B));g.lineWidth=v*.7;g.lineCap='butt';g.strokeStyle=d?'rgba(255,255,255,.2)':'rgba(255,255,255,.7)';g.stroke();g.restore()}
    }
    function run(now){
      raf=0;var dt=Math.min(.034,Math.max(.001,(now-prev)/1000||.016));prev=now;if(document.hidden)return;
      var q=goal(),mv=now-moved<140,live;
      if(S.h<0||off){S.h=lone?(off?n:0):Math.round(q);S.rate=S.f=0;len=L;paint();if(off||!lone)return}
      live=sewTo(S,lone?n:q,n,dt,mv);len+=(L-len)*(1-Math.exp(-dt*7));if(Math.abs(L-len)<.3)len=L;
      paint();if(live||len!==L)ask()
    }
    function ask(){if(!raf&&!document.hidden){if(performance.now()-prev>200)prev=performance.now()-16;raf=requestAnimationFrame(run)}}
    function isOff(){var p={};try{p=JSON.parse(localStorage.getItem('botik-a11y')||'{}')||{}}catch(e){}return !!p.s||!p.m&&!matchMedia('(prefers-reduced-motion: no-preference)').matches}
    size();off=isOff();run(performance.now());
    addEventListener('scroll',function(){var y=scrollY;if(y===lastY)return;S.dir=y>lastY?1:-1;lastY=y;moved=performance.now();ask()},{passive:true});
    addEventListener('botik-still',function(e){off=e.detail;size();ask()});document.addEventListener('visibilitychange',ask);
    return function(){size();ask()}
  }
  var sew=sewer();
  var cur=-1;
  function upd(){
    var y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    if(!sew)thr.style.setProperty('--p',(max>0?Math.max(0,Math.min(1,y/max)):0).toFixed(4));
    var dk=(end||foot).getBoundingClientRect().top;
    hd.classList.toggle('scrolled',y>8);hd.classList.toggle('ondark',dk<42);if(bar)bar.classList.toggle('off',dk<innerHeight*(end?.65:1)||/* בהגדלה הפס מחכה שהכותרת תעלה מעליו */document.documentElement.classList.contains('zoom')&&!!h1&&h1.getBoundingClientRect().bottom>innerHeight-90);
    var c=-1;heads.forEach(function(h,i){if(h.getBoundingClientRect().top<200)c=i});
    if(c!==cur){cur=c;links.forEach(function(a,i){a.classList.toggle('on',i===c);if(i===c)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  }
  addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-last)>6){hd.classList.toggle('away',y>last&&y>120&&!hd.contains(document.activeElement));last=y}upd()},{passive:true});
  hd.addEventListener('focusin',function(){hd.classList.remove('away')});
  addEventListener('resize',fit);if('ResizeObserver' in window)new ResizeObserver(fit).observe(main);fit();

  /* העתקה */
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',toast=$('.toast'),t;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(t);t=setTimeout(function(){toast.classList.remove('show')},1800)}
  function fallback(x){var a=document.createElement('textarea');a.value=x;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:-1000px;opacity:0';document.body.appendChild(a);a.focus();a.select();a.setSelectionRange(0,x.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(a);return ok}
  function copy(b){
    var pre=b.closest('.block').querySelector('pre'),x=pre.textContent.replace(/\n$/,'');
    function done(){b.classList.add('done');b.innerHTML=ICON+'הועתק';say('הועתק. עכשיו מדביקים');setTimeout(function(){b.classList.remove('done');b.innerHTML=ICON+'העתקה'},2000)}
    function fail(){var r=document.createRange();r.selectNodeContents(pre);var s=getSelection();s.removeAllRanges();s.addRange(r);say('סימנתי את הטקסט. לוחצים עליו ארוכות ובוחרים "העתק"')}
    if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(x).then(done,function(){fallback(x)?done():fail()});else fallback(x)?done():fail();
  }
  $$('.block .copy').forEach(function(b){b.innerHTML=ICON+'העתקה';b.addEventListener('click',function(){copy(b)})});
  function openHash(){var d=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
  openHash();addEventListener('hashchange',openHash);
})();
