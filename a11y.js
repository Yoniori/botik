(function(){
var h=document.documentElement,btn=document.querySelector('.a11y-btn'),pn=document.getElementById('a11y-panel');if(!btn||!pn)return;
btn.hidden=false;
var p;try{p=JSON.parse(localStorage.getItem('botik-a11y')||'{}')}catch(e){p={}}
function save(){try{var any=p.t||p.c||p.l||p.s||p.m;if(any)localStorage.setItem('botik-a11y',JSON.stringify(p));else localStorage.removeItem('botik-a11y')}catch(e){}}
/* עצירת תנועה: p.s עצרו, p.m הפעילו למרות הגדרת המכשיר. בלי בחירה קובעת הגדרת המכשיר */
function os(){return !matchMedia('(prefers-reduced-motion: no-preference)').matches}
function still(){return p.s?true:p.m?false:os()}
function tell(){dispatchEvent(new CustomEvent('botik-still',{detail:still()}))}
function setStill(v){p.s=p.m=0;if(v!==os())p[v?'s':'m']=1;paint();save();tell()}
window.botikStill=setStill;
function paint(){h.classList.remove('a11y-t1','a11y-t2');if(p.t)h.classList.add('a11y-t'+p.t);
 h.classList.toggle('a11y-contrast',!!p.c);h.classList.toggle('a11y-links',!!p.l);h.classList.toggle('a11y-still',still());
 pn.querySelectorAll('[data-a11y-size]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.a11ySize===(p.t||0)))});
 pn.querySelectorAll('[data-a11y-opt]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.a11yOpt==='s'?still():!!p[b.dataset.a11yOpt]))});}
function open(){pn.hidden=false;btn.setAttribute('aria-expanded','true');(pn.querySelector('[aria-pressed="true"]')||pn.querySelector('button')).focus()}
function close(back){pn.hidden=true;btn.setAttribute('aria-expanded','false');if(back)btn.focus()}
btn.addEventListener('click',function(){pn.hidden?open():close(true)});
pn.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-a11y-close')){close(true);return}
 if(b.hasAttribute('data-a11y-size'))p.t=+b.dataset.a11ySize||0;
 else if(b.hasAttribute('data-a11y-opt')){var k=b.dataset.a11yOpt;if(k==='s'){setStill(!still());return}p[k]=p[k]?0:1}
 else if(b.hasAttribute('data-a11y-reset')){p={};tell()}
 paint();save()});
/* יוצאים מהתפריט ב-Tab: הוא נסגר, ולא מסתיר את מה שמאחוריו */
document.addEventListener('focusin',function(e){if(!pn.hidden&&!pn.contains(e.target)&&!btn.contains(e.target))close(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden)close(true)});
document.addEventListener('click',function(e){if(!pn.hidden&&!pn.contains(e.target)&&!btn.contains(e.target))close(false)});
paint();})();
