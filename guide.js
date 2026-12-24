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
  $$('[data-contact="whatsapp"]').forEach(function(a){a.href='https://wa.me/'+atob(WA).split('').reverse().join('')+'?text='+encodeURIComponent(MSG)});

  var hd=$('.hd'),thr=$('.thr'),bar=$('.bar'),main=$('#main'),end=$('.end'),foot=$('.dfoot'),h1=$('h1'),last=scrollY;
  /* תוכן עניינים מהכותרות של הדף */
  var links=[],heads=$$('h2',main).filter(function(h){return !h.closest('.end,.needs,details')});
  $$('p',main).slice(0,2).forEach(function(p){if(/^\s*קפיצה ל/.test(p.textContent))p.classList.add('jump')});
  var tw=null;
  if(heads.length>2){
    tw=document.createElement('div');tw.className='tocw';var nav=document.createElement('nav');nav.className='toc';nav.setAttribute('aria-label','בדף הזה');var ul=document.createElement('ul');
    heads.forEach(function(h,i){if(!h.id)h.id='s'+(i+1);var li=document.createElement('li'),a=document.createElement('a'),t=document.createElement('span');a.href='#'+h.id;t.innerHTML=h.innerHTML;$$('[id]',t).forEach(function(x){x.removeAttribute('id')});$$('.exp,.idea',t).forEach(function(x){x.remove()});a.appendChild(t);li.appendChild(a);ul.appendChild(li);links.push(a)});
    nav.appendChild(ul);tw.appendChild(nav);main.appendChild(tw);document.documentElement.classList.add('hastoc');
  }
  function fit(){if(tw){var e=end||null,m=main.getBoundingClientRect();tw.style.height=Math.max(0,(e?e.getBoundingClientRect().top-120:m.bottom-90)-m.top)+'px'}if(sew)sew();upd()}

  /* המחט שתופרת לאורך השוליים. תפר אחד הוא מחזור אחד: המחט נמשכת דרך הבד, החוט נמתח לתפר, המחט חוזרת אל החור הבא וננעצת.
     h = כמה תפרים כבר נתפרו. מספר שלם הוא מנוחה: המחט תחובה בבד, החוד והקוף בחוץ והאמצע מתחתיו. בגלילה למעלה אותו מחזור רץ הפוך.
     לאורך הקו: d אורך תפר, g הרווח שמתחת לבד, N אורך המחט, B חור הכניסה, C חור היציאה. הסצנה של דף הבית לוקחת מכאן את אותה פונקציה בזמן הבנייה */
  /*<sew>*/function sewAt(h,o,f){
    var k=Math.floor(h+1e-6),u=Math.max(0,h-k),P=o.d+o.g,a=k*P,B=a+o.d,C=a+P,N=o.N,mix=function(a,b,t){return a+(b-a)*t},ez=function(a,b){var t=Math.max(0,Math.min(1,(u-a)/(b-a)));return t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2};
    var pull=ez(0,.34),up=ez(.27,.5),back=ez(.44,.74),down=ez(.72,1),next=u>=.735,lift=up*(1-ez(.55,.78)),c0=C+o.d,t0=N*.36;
    var len=N*(1-.1*up*(1-down)-.14*back*(1-down)),T=mix(mix(mix(C+t0,C+N+o.g*.4,pull)+up*N*.12,c0,back),C+P+t0,down),th=mix(mix(mix(.13,.03,pull),.4,back),.13,down);
    var s0=mix(mix(mix(B+o.g/2,C,pull),c0,back),c0+o.g/2,down),c=Math.cos(th),n=Math.sin(th),x=lift*o.d*.42-(T-s0)*n/c,E,early;
    /* בגלילה מהירה (f) המחט רצה מעל הבד ולא קופצת הלוך וחזור */
    if(f>0){T=mix(T,h*P+P+N*.7,f);th=mix(th,.1,f);x=mix(x,2,f);len=mix(len,N*.95,f);lift=mix(lift,.35,f);c=Math.cos(th);n=Math.sin(th)}
    E=T-len*.915*c;early=u<.5&&E<=B;
    /* E הקוף. from החור שממנו יוצא החוט, loop כמה הוא רפוי, ten התפר שנמתח עכשיו */
    return{k:k,T:T,x:x,th:th,len:len,lift:lift,s0:s0,E:E,Ex:x+len*.915*n,B:next?c0:B,C:next?C+P:C,in:(u<=.3||next)&&!(f>.4),done:k+(u>=.5?1:0),from:early?a:C,loop:early?1:E>C||u>=.5?ez(.5,.95):-1,near:early?Math.max(0,Math.min(1,(E-a)/o.d)):0,ten:u<.5&&!early?1-ez(.16,.5):-1}
  }
  /* הקצב. בזמן גלילה המחט צמודה לגלילה, וכשעוצרים היא מסיימת את התפר ונחה. S.h המצב, q היעד, S.dir הכיוון, mv האם גוללים עכשיו */
  function sewTo(S,q,n,dt,mv){
    var h=S.h,to=mv?(S.dir>0?Math.max(q,Math.min(h,Math.ceil(q))):Math.min(q,Math.max(h,Math.floor(q)))):S.dir>0?Math.ceil(q-.12):Math.floor(q+.12),d,a,st;
    to=Math.max(0,Math.min(n,to));d=to-h;a=Math.abs(d);st=Math.min(a,Math.max(1.3,Math.min(a*9,3+a*1.7))*dt);S.h=Math.abs(d)<1e-4?to:h+(d<0?-st:st);S.rate+=(st/dt-S.rate)*(1-Math.exp(-dt*8));
    a=Math.max(0,Math.min(1,(S.rate-6)/6));S.f=a*a*(3-2*a);return mv||S.h!==to||S.f>0
  }/*</sew>*/
  function sewer(){
    var cv=document.createElement('canvas'),g=cv.getContext&&cv.getContext('2d');if(!g||!thr)return;
    thr.appendChild(cv);thr.classList.add('on');
    var O,W,H,X,y0,L,yx,n,S={h:-1,dir:1,rate:0,f:0},lastY=scrollY,moved=-1e9,prev=0,raf=0,off=0,len=0,OR=['#e8551e','#a8340a','#ff9a63'],lone=false;
    function size(){
      var r=thr.getBoundingClientRect(),m=innerWidth<=880,dpr=Math.min(devicePixelRatio||1,3);if(!r.height)return;
      O=m?{d:16,g:12,N:62,w:3.8,th:2.4,nw:5.4}:{d:20,g:14,N:90,w:4.6,th:2.8,nw:7};X=r.left+r.width/2;W=Math.ceil(X)+(m?25:50);H=innerHeight;
      var P=O.d+O.g;y0=r.top+P;yx=r.bottom+(m?16:15);L=Math.max(P*3,yx-y0-P-O.N*.36-14);if(!len)len=L;
      var w=Math.round(W*dpr),q=Math.round(H*dpr);if(cv.width!==w||cv.height!==q){cv.width=w;cv.height=q}cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(dpr,0,0,dpr,0,0);
      var max=document.documentElement.scrollHeight-innerHeight;lone=max<40;n=lone?3:Math.max(Math.floor(L/P),Math.round(max/240));
    }
    function goal(){var max=document.documentElement.scrollHeight-innerHeight;return lone?0:Math.max(0,Math.min(1,scrollY/max))*n}
    function paint(){
      var h=S.h,p=sewAt(h,O,S.f),P=O.d+O.g,feed=lone?0:h*P-h/n*len,dk=(end||foot).getBoundingClientRect().top,i,a;
      function mix(a,b,t){return a+(b-a)*t}function Y(s){return y0+s-feed}function dark(s){return Y(s)>dk}
      var cs=Math.cos(p.th),sn=Math.sin(p.th),inn=p['in'];
      g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
      function hole(s,al){if(Y(s)<y0-P-2)return;g.fillStyle='rgba(0,0,0,'+al+')';g.beginPath();g.ellipse(X,Y(s),O.w*.62,O.w*.42,0,0,7);g.fill()}
      function cord(path,w,sh,dk){g.save();g.translate(sh*.7,sh);g.strokeStyle='rgba(0,0,0,'+(dk?.5:.2)+')';g.lineWidth=w*1.15;g.beginPath();path();g.stroke();g.restore();
        g.strokeStyle=OR[1];g.lineWidth=w;g.beginPath();path();g.stroke();g.strokeStyle=OR[0];g.lineWidth=w*.74;g.beginPath();path();g.stroke();g.save();g.translate(-w*.14,0);g.strokeStyle=OR[2];g.globalAlpha*=.7;g.lineWidth=w*.2;g.beginPath();path();g.stroke();g.restore()}
      /* נקודות סימון לתפרים שעוד לא נתפרו */
      for(i=p.done+(p.ten>=0?1:0);;i++){a=i*P+O.d/2;if(Y(a)>yx-12)break;g.fillStyle=dark(a)?'rgba(255,255,255,.3)':'rgba(60,60,70,.34)';g.beginPath();g.arc(X,Y(a),1.4,0,7);g.fill()}
      /* התפרים שנתפרו. בדף ארוך הבד זז קצת למעלה מתחת למחט, והתפרים הישנים נעלמים בקצה */
      for(i=p.done-1;i>=-1;i--){a=i*P;if(Y(a)<y0-P-1)break;g.globalAlpha=Math.max(0,Math.min(1,(Y(a)-(y0-P)+(feed<1?99:0))/20));hole(a,.35);hole(a+O.d,.35);cord(function(){g.moveTo(X,Y(a)+O.w*.35);g.lineTo(X,Y(a+O.d)-O.w*.35)},O.w,1.3,dark(a))}
      g.globalAlpha=1;
      /* סוף הקו: איקס, שנתפר כשמגיעים לתחתית */
      g.lineWidth=O.w;g.strokeStyle=h>=n-.4&&!lone?OR[0]:'#8b8b93';g.beginPath();a=O.w*1.35;g.moveTo(X-a,yx-a);g.lineTo(X+a,yx+a);g.moveTo(X+a,yx-a);g.lineTo(X-a,yx+a);g.stroke();
      /* התפר שנמתח עכשיו */
      if(p.ten>=0){var A=p.k*P,b=p.ten*O.d*.8;hole(A,.45);cord(function(){g.moveTo(X,Y(A));g.bezierCurveTo(X+b,Y(A)-b*.5,X+b*1.25,Y(A+O.d)-O.d*.2,X,Y(A+O.d))},mix(O.w,O.th,p.ten),1.3+p.ten*2,dark(A))}
      if(inn){hole(p.B,.7);if(p.T>p.C)hole(p.C,.7)}hole(p.from,.4);
      function at(t){return[X+p.x+p.len*t*sn,Y(p.T)-p.len*t*cs]}
      function above(){if(inn){g.beginPath();g.rect(0,-99,W,Y(p.B)+99);g.rect(0,Y(p.C),W,H);g.clip()}}
      /* הצל נוגע בבד ליד החור, ומתרחק ככל שהמחט גבוהה */
      var t=at(0),e=at(1),d=dark(p.B),l=p.lift*7,j,tb=Math.max(0,Math.min(1,(p.T-p.B)/p.len/cs)),tc=Math.max(0,(p.T-p.C)/p.len/cs),hb=at(tb),hc=at(tc);
      g.save();above();g.fillStyle='rgba(0,0,0,'+(d?.22:.09)+')';
      for(j=0;j<3;j++){var w=1.2+j*.9;g.beginPath();if(inn){g.moveTo(hb[0]-.5,hb[1]);g.lineTo(e[0]+6.5-w,e[1]+6);g.lineTo(e[0]+6.5+w,e[1]+6);g.lineTo(hb[0]+1,hb[1]);if(p.T>p.C){g.moveTo(hc[0]-.5,hc[1]);g.lineTo(t[0]+4,t[1]+2.5);g.lineTo(hc[0]+1+w*.5,hc[1])}}else{g.moveTo(t[0]+3+l,t[1]+2+l);g.lineTo(e[0]+3+l-w,e[1]+2+l);g.lineTo(e[0]+3+l+w,e[1]+2+l)}g.fill()}
      g.restore();
      /* החוט, מהחור האחרון אל הקוף */
      if(p.loop>=0){var q=Math.min(p.loop*O.N*.34,W-X-9),fy=Y(p.from),ex=X+p.Ex,ey=Y(p.E),r=p.near;
        cord(function(){g.moveTo(X,fy);g.bezierCurveTo(X+mix(q*1.15,O.d*.8,r),fy-mix(q*.15,O.d*.4,r),ex+mix(q*.95,O.d,r),ey-mix(q*1.15,O.d*.2,r),ex,ey)},O.th,1.5+p.loop*2,dark(p.from))}
      /* המחט */
      g.save();above();g.translate(t[0],t[1]);g.rotate(p.th);var v=O.nw/2*(1+p.lift*.12),z=p.len,G=g.createLinearGradient(-v,0,v,0);G.addColorStop(0,'#4b4b54');G.addColorStop(.3,'#fff');G.addColorStop(.55,'#c3c5cf');G.addColorStop(1,'#3e3e47');g.fillStyle=G;
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(v*.55,-z*.14,v*.9,-z*.34,v,-z*.78);g.bezierCurveTo(v*1.25,-z*.86,v*1.2,-z,0,-z);g.bezierCurveTo(-v*1.2,-z,-v*1.25,-z*.86,-v,-z*.78);g.bezierCurveTo(-v*.9,-z*.34,-v*.55,-z*.14,0,0);g.ellipse(0,-z*.905,v*.46,z*.055,0,0,7);g.fill('evenodd');g.strokeStyle='rgba(20,20,26,.6)';g.lineWidth=.5;g.stroke();g.restore();
      /* הבד מתרומם מעט מעל המחט שמתחתיו */
      if(inn&&p.T>p.B){var f=Math.min(1,(p.T-p.B)/O.g)*Math.max(0,Math.min(1,(p.C+4-p.E)/8)),my=(Y(p.B)+Y(p.C))/2;g.save();g.beginPath();g.rect(0,Y(p.B)+1,W,O.g-2);g.clip();
        [[-O.nw*.28,d?'255,255,255':'255,255,255',d?.17:.95],[O.nw*.5,'0,0,0',d?.5:.17]].forEach(function(c){g.save();g.translate(X+c[0],my);g.scale(O.nw*.62,O.g*.72);var R=g.createRadialGradient(0,0,0,0,0,1);R.addColorStop(0,'rgba('+c[1]+','+c[2]*f+')');R.addColorStop(1,'rgba('+c[1]+',0)');g.fillStyle=R;g.fillRect(-1,-1,2,2);g.restore()});g.restore()}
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
    var c=-1;heads.forEach(function(h,i){if(h.getBoundingClientRect().top<170)c=i});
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
