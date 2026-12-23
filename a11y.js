(function(){
var h=document.documentElement,btn=document.querySelector('.a11y-btn'),pn=document.getElementById('a11y-panel');if(!btn||!pn)return;
btn.hidden=false;
var p;try{p=JSON.parse(localStorage.getItem('botik-a11y')||'{}')}catch(e){p={}}
function save(){try{var any=p.t||p.c||p.l||p.s;if(any)localStorage.setItem('botik-a11y',JSON.stringify(p));else localStorage.removeItem('botik-a11y')}catch(e){}}
function paint(){h.classList.remove('a11y-t1','a11y-t2');if(p.t)h.classList.add('a11y-t'+p.t);
 h.classList.toggle('a11y-contrast',!!p.c);h.classList.toggle('a11y-links',!!p.l);h.classList.toggle('a11y-still',!!p.s);
 pn.querySelectorAll('[data-a11y-size]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.a11ySize===(p.t||0)))});
 pn.querySelectorAll('[data-a11y-opt]').forEach(function(b){b.setAttribute('aria-pressed',String(!!p[b.dataset.a11yOpt]))});}
function open(){pn.hidden=false;btn.setAttribute('aria-expanded','true');(pn.querySelector('[aria-pressed="true"]')||pn.querySelector('button')).focus()}
function close(back){pn.hidden=true;btn.setAttribute('aria-expanded','false');if(back)btn.focus()}
btn.addEventListener('click',function(){pn.hidden?open():close(true)});
pn.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-a11y-close')){close(true);return}
 if(b.hasAttribute('data-a11y-size'))p.t=+b.dataset.a11ySize||0;
 else if(b.hasAttribute('data-a11y-opt')){var k=b.dataset.a11yOpt;p[k]=p[k]?0:1;if(k==='s')p.reload=1}
 else if(b.hasAttribute('data-a11y-reset')){var was=p.s;p={};if(was)p.reload=1}
 var rl=p.reload;delete p.reload;paint();save();
 if(rl){location.reload()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden)close(true)});
document.addEventListener('click',function(e){if(!pn.hidden&&!pn.contains(e.target)&&!btn.contains(e.target))close(false)});
paint();})();
