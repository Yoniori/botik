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
  function fit(){if(tw){var e=end||null,m=main.getBoundingClientRect();tw.style.height=Math.max(0,(e?e.getBoundingClientRect().top-120:m.bottom-90)-m.top)+'px'}upd()}
  var cur=-1;
  function upd(){
    var y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    thr.style.setProperty('--p',(max>0?Math.max(0,Math.min(1,y/max)):0).toFixed(4));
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
