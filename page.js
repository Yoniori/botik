/* בוטיק, דף הבית. הגלילה היא של הדפדפן בלבד: שום אזור לא ננעץ, ושום דבר לא מחכה לגלילה כדי להיקרא.
   הסצנה (scene.js) מציירת מעל הדף את המחט, הסוכן, גלגל המדריכים והחתימה, ורק כשמשהו זז. */
"use strict";
(()=>{
  const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],root=document.documentElement,me=$("#dorjs");
  const clamp=(t,a=0,b=1)=>Math.min(b,Math.max(a,t)),seg=(t,a,b)=>clamp((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3),narrow=matchMedia("(max-width:820px)"),mobile=()=>narrow.matches||root.classList.contains("zoom");
  root.classList.add("js3");
  const chips=$$(".wchips a"),n=chips.length,slots={hero:$("#slot-hero"),say:$("#slot-say"),dori:$("#slot-dori"),works:$("#slot-works"),fin:$("#slot-fin"),sign:$("#slot-sign")};
  const D=window.DOR={math:{clamp,seg,mix,io,out},mobile,still:false,tilt:.0524,photo:{w:1,h:1},works:chips.map(a=>({name:a.textContent.trim(),url:a.href,title:a.dataset.t,kind:a.dataset.p})),redraw(){},pick:()=>-1,
    rect:k=>slots[k].getBoundingClientRect(),fail(){root.classList.add("no3d");root.classList.remove("is3d");D.failed=true;sewn("hero");sewn("say");upd()}};

  /* תפרים: אותו מסלול משמש את הקו המקווקו שבדף ואת המחט שבסצנה. מתחיל בצד שמאל, יורד, ומקיף. n תפרים שווים באורך d, ורווח g מתחת לבד */
  const seams={};
  function seam(k,box,inset,r,d0,g0,sw){
    const svg=$("svg.seam",box),w=box.offsetWidth,h=box.offsetHeight,a=inset,W=w-2*a,H=h-2*a,q=Math.PI/2*r,y0=h*.3,L=[h-a-r-y0,q,W-2*r,q,H-2*r,q,W-2*r,q,y0-a-r],len=L.reduce((x,y)=>x+y,0),n=Math.round(len/(d0+g0)),P=len/n;
    svg.setAttribute("viewBox",`0 0 ${w} ${h}`);
    const d=`M${a} ${y0}V${h-a-r}A${r} ${r} 0 0 0 ${a+r} ${h-a}H${w-a-r}A${r} ${r} 0 0 0 ${w-a} ${h-a-r}V${a+r}A${r} ${r} 0 0 0 ${w-a-r} ${a}H${a+r}A${r} ${r} 0 0 0 ${a} ${a+r}V${y0}`;
    $$("path",svg).forEach(p=>{p.setAttribute("d",d);if(!p.matches(".cut")){p.style.strokeWidth=sw;p.style.strokeDasharray=`${d0-sw} ${P-d0+sw}`;p.style.strokeDashoffset=-sw/2}});const cut=$(".cut",svg);cut.style.strokeDasharray=`${len} ${len}`;
    seams[k]={len,cut,n,P,d:d0,g:P-d0,at(s){const o=s>len?4:0;if(o)s-=len;let i=0;while(i<8&&s>L[i])s-=L[i++];const c=[[a+r,h-a-r],[w-a-r,h-a-r],[w-a-r,a+r],[a+r,a+r]],Q=Math.PI/2,z=o*Q;
      if(i%2){const g=(i-1)/2,f=s/r,x=g*Q+f;return{x:c[g][0]-r*Math.cos(x),y:c[g][1]+r*Math.sin(x),a:x+z}}
      return i===0?{x:a,y:y0+s,a:z}:i===2?{x:a+r+s,y:h-a,a:Q+z}:i===4?{x:w-a,y:h-a-r-s,a:2*Q+z}:i===6?{x:w-a-r-s,y:a,a:3*Q+z}:{x:a,y:a+r+s,a:4*Q+z}}};
    seams[k].v=-1;
  }
  /* c = כמה תפרים כבר תפורים. בלי מספר: הכול תפור */
  const sewn=D.sewn=(k,c)=>{const s=seams[k];if(!s)return;if(!(c<s.n))c=s.n;if(s.v===c)return;s.v=c;s.cut.style.strokeDashoffset=(s.len-(c===s.n?s.len:c*s.P-s.g/2)).toFixed(1)};
  D.seam=k=>seams[k];
  /* את התפרים האחרונים במסגרת התמונה ובטלאי המחט תופרת מול העיניים, ולכן הדף מגיע בלעדיהם */
  D.last=k=>mobile()?5:k==="hero"?6:5;

  /* מידות: נמדדות פעם אחת, ולא בכל פריים */
  const probe=Object.assign(document.createElement("div"),{className:"probe"});document.body.append(probe);
  let W=0,H=0,ih=0,top={},edges=[],heroB=0;
  D.measure=()=>{W=root.clientWidth;H=probe.offsetHeight||innerHeight;ih=innerHeight;const y=scrollY;
    for(const k of["dori","works","fin"]){const r=$("#s-"+k).getBoundingClientRect();top[k]={y:r.top+y,h:r.height}}
    const st=$(".steps").getBoundingClientRect();top.steps={y:st.top+y,h:st.height};edges=$$("[data-cloth]").map(e=>[e.getBoundingClientRect().top+y,e.dataset.cloth]);
    heroB=root.classList.contains("zoom")?$(".herotx").getBoundingClientRect().bottom+y:0;D.photo={w:slots.hero.offsetWidth,h:slots.hero.offsetHeight};const m=mobile(),left=k=>seams[k]?seams[k].n-seams[k].v:k==="hero"&&!D.failed&&!D.settled&&!D.still?D.last(k):0,hl=left("hero"),sl=left("say");
    seam("hero",slots.hero,m?8:11,m?20:26,m?15:20,m?11:13,m?4.5:5);seam("say",slots.say,m?12:18,m?16:24,m?15:20,m?11:13,m?4.5:5);sewn("hero",seams.hero.n-hl);sewn("say",seams.say.n-sl);return{W,H}};
  /* הסצנה נבנית מחדש רק כשהמידות שהיא צוירה בהן השתנו. גובה המסך הגדול לא זז כשסרגל הדפדפן בטלפון נעלם */
  let fw=0,fh=0;D.fitted=()=>{fw=W;fh=H};D.resized=()=>root.clientWidth!==fw||(probe.offsetHeight||innerHeight)!==fh;
  D.tone=v=>{const y=v+scrollY;let c="light";for(const[t,k]of edges)if(y>=t)c=k;return c};

  /* גלגל המדריכים: חצים, גרירה, לחיצה על כרטיס או מעבר במקלדת */
  let cur=0,to=0,shown=-1;const cap={n:$(".wname"),k:$(".wkind"),a:$(".wgo")};
  D.ringAngle=()=>cur*2*Math.PI/n;
  const label=()=>{const i=(Math.round(to)%n+n)%n;if(i===shown)return;shown=i;const w=D.works[i],box=cap.n.parentElement;cap.n.textContent=w.name;cap.k.textContent=w.kind;cap.a.href=w.url;cap.a.setAttribute("aria-label","לפתיחת המדריך: "+w.title);box.classList.remove("sw");void box.offsetWidth;box.classList.add("sw");chips.forEach((c,j)=>c.classList.toggle("on",j===i))};
  const go=t=>{to=t;label();D.redraw()},near=i=>{const k=Math.round((to-i)/n);return i+k*n};

  const P={e:{},live:false};
  D.tick=dt=>{P.live=false;if(cur!==to){cur=D.still?to:cur+(to-cur)*(1-Math.exp(-dt*11));if(Math.abs(to-cur)<.002)cur=to;else P.live=true}
    const y=scrollY;for(const k in top)P.e[k]=clamp((y-top[k].y+H)/H);return P};

  /* מה משתנה עם הגלילה: צבע ראש הדף, החוט של שלושת הצעדים */
  const hd=$("#hd"),bar=$(".bar"),sew=$(".sew");let last=scrollY,pp=-1;
  function upd(){
    const y=scrollY;const c=D.tone(42);hd.classList.toggle("scrolled",y>8);hd.classList.toggle("onor",c==="orange");hd.classList.toggle("ondark",c==="ink");/* בהגדלה הפס מחכה שהכותרת וההסבר יעלו מעליו */bar.classList.toggle("off",y+ih*.65>top.fin.y||y+ih-90<heroB);
    const p=D.still?1:+clamp((y+ih*.82-top.steps.y)/(top.steps.h+ih*.2)).toFixed(3);if(p!==pp){pp=p;sew.style.setProperty("--pp",p)}
  }
  let due=false;
  addEventListener("scroll",()=>{const y=scrollY;if(Math.abs(y-last)>6){hd.classList.toggle("away",y>last&&y>120&&!hd.contains(document.activeElement));last=y}
    D.redraw();if(!due){due=true;requestAnimationFrame(()=>{due=false;upd();cad.pass()})}},{passive:true});
  hd.addEventListener("focusin",()=>hd.classList.remove("away"));

  const slot=slots.works;let drag=null;
  slot.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button)return;drag={x:e.clientX,y:e.clientY,q:to,m:0};if(e.pointerType==="mouse")slot.setPointerCapture(e.pointerId)});
  slot.addEventListener("pointermove",e=>{if(!drag){if(e.pointerType==="mouse")slot.style.cursor=D.pick(e.clientX,e.clientY)>=0?"pointer":"grab";return}
    const dx=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.hypot(dx,e.clientY-drag.y));if(Math.abs(dx)>5){slot.style.cursor="grabbing";go(drag.q+dx/(W*(mobile()?.62:.36)))}});
  slot.addEventListener("pointerup",e=>{const g=drag;drag=null;slot.style.cursor="";if(!g)return;const dx=e.clientX-g.x;
    if(Math.abs(dx)>8){go(Math.abs(dx)>34&&Math.round(to)===Math.round(g.q)?g.q+Math.sign(dx):Math.round(to));return}
    if(g.m>8){go(Math.round(to));return}
    const i=D.pick(e.clientX,e.clientY);if(i<0)return;if(i!==shown)go(near(i));else if(e.metaKey||e.ctrlKey||e.shiftKey)open(D.works[i].url,"_blank","noopener");else{mem();location.href=D.works[i].url}});
  slot.addEventListener("pointercancel",()=>{if(drag)go(Math.round(to));drag=null});
  $$(".wnav").forEach(b=>{b.addEventListener("focus",()=>cap.n.setAttribute("aria-live","polite"));b.addEventListener("click",()=>go(Math.round(to)+ +b.dataset.d))});
  chips.forEach((c,i)=>c.addEventListener("focus",()=>{if(c.matches(":focus-visible"))go(near(i))}));
  label();

  /* הלילה: הדף נטען עם הכול גלוי. אם מותר להזיז, השורות נתפרות פעם אחת כשמגיעים לאזור */
  const night=$("#night"),clock=$(".nclock"),again=$(".nagain");let run=0;
  const hm=t=>{const m=Math.round(19*60+t*750)%1440;return String(m/60|0).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
  const DUR=1800;
  function play(){if(D.still)return;cancelAnimationFrame(run);night.classList.remove("play");void night.offsetWidth;night.classList.add("play");const t0=performance.now();const f=t=>{const k=clamp((t-t0)/DUR);clock.textContent=hm(k);if(k<1)run=requestAnimationFrame(f);else clock.textContent="בלילה"};run=requestAnimationFrame(f)}
  /* בטלפון הכפתור נמצא מסך וחצי מתחת לשעון. קודם עולים לתחילת הלילה, והלילה מתחיל כשרואים אותה */
  const head=$(".ncols",night);let wait=null;
  again.addEventListener("click",()=>{yes.forEach(b=>mark(b,false));sum();wait?.disconnect();if(head.getBoundingClientRect().top>=70){play();return}
    cancelAnimationFrame(run);night.classList.remove("play");night.classList.add("wait");clock.textContent=hm(0);
    wait=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){wait.disconnect();night.classList.remove("wait");play()}},{rootMargin:"-70px 0px 0px",threshold:.9});wait.observe(head);head.scrollIntoView({block:"start"})});
  const yes=$$(".nyes",night),say=$(".nsay",night);
  const mark=(b,on)=>{b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",(on?"אושר: ":"לאשר ולשלוח את ")+b.dataset.w);$("span",b).textContent=on?"אושר":b.dataset.t};
  const sum=()=>{const left=yes.filter(x=>x.getAttribute("aria-pressed")!=="true").length;
    /* כשהכול אושר הסוכן כבר שולח, ואין מה לבטל */yes.forEach(b=>left?b.removeAttribute("aria-disabled"):b.setAttribute("aria-disabled","true"));
    say.textContent=left===0?"זהו. שניהם אושרו, והסוכן שולח.":left===1?"נשאר אישור אחד.":"שני אישורים מחכים לכם.";$(".nleft",night).textContent=left===2?"2 משימות טופלו, 2 מחכות לאישור":left?"3 משימות טופלו, אחת מחכה לאישור":"כל המשימות טופלו."};
  yes.forEach(b=>b.addEventListener("click",()=>{if(b.getAttribute("aria-disabled")==="true")return;mark(b,b.getAttribute("aria-pressed")!=="true");sum()}));

  /* אוטוקאד: כל סוכן משרטט שכבה אחת מתוכנית אמיתית. העיפרון קובע הכול: קו קיים רק איפה שהחוד כבר עבר.
     הדף נטען עם התוכנית השלמה, והיא משורטטת פעם אחת כשמגיעים אליה. הגלילה חופשית: מי שממשיך הלאה משאיר מאחוריו תוכנית שלמה */
  const cad=(()=>{
    const box=$(".cadp"),art=$(".cadpl",box),cam=$(".cadc",art),view=$(".cadv",box),rows=$$(".cadl button",box),NS=art.namespaceURI,el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
    /* לכל סוכן: התחלה וסוף בשניות, וכמה לאט הוא מתחיל. שכבה עם שתי שורות: שני סוכנים */
    const WHEN={w:[[.5,6.7,0],[2.8,6.9,1.35]],g:[[4.2,6.4,1.3]],s:[[6.8,7.9,1.2]],d:[[7.2,9.2,1.4],[7.4,9.4,1.4]],e:[[8.15,8.85,1.1]],f:[[9.7,11.5,1.3],[9.9,11.7,1.3]],b:[[9.45,11.25,1]],m:[[11.6,13.5,1]],a:[[11.95,13.6,1],[11.95,13.45,1]]},END=13.95,IN=.3,OUT=.25;
    /* פותחים בתקריב על הפינה הראשונה, ומתרחקים לתוכנית כולה */
    const BOX=cam.getAttribute("viewBox"),FAR=BOX.split(" ").map(Number),NEAR=[11.45,-19.6,11.4,11.4*FAR[3]/FAR[2]],ZOOM=[2.5,3.9];
    const BOT='<path d="M5 0h2v1H5zM1 1h10v6H1zM0 3h1v2H0zM11 3h1v2h-1z"/><path fill="#0b0b0d" d="M3 3h2v2H3zM7 3h2v2H7z"/>',LEG=['<path d="M3 7h2v3H3zM7 7h2v2H7z"/>','<path d="M3 7h2v2H3zM7 7h2v3H7z"/>'];
    let A=null,over=null,cam2=null,raf=0,mode="",io=null;
    rows.forEach(b=>{b.disabled=false;$("i",b).innerHTML=`<svg viewBox="0 0 12 10" fill="currentColor" shape-rendering="crispEdges">${BOT+LEG[0]}</svg>`});
    const group=k=>$(`[data-l=${k}]`,art),show=(b,on)=>{b.setAttribute("aria-pressed",on);group(b.dataset.k).style.display=on?"":"none"},look=v=>{const s=v.map(n=>n.toFixed(3)).join(" ");cam.setAttribute("viewBox",s);cam2&&cam2.setAttribute("viewBox",s)};
    /* איבר: אורך, נקודות קצה, ואיך מגלים אותו עד המקום שבו החוד נמצא */
    function part(e,k,da){
      const o={e,k,v:-1,d:da[0],g:da[1]},at=l=>{const p=e.getPointAtLength(l);return[p.x,p.y]};
      if(e.matches(".n")){/* ספרות: איקס אחרי איקס */
        const m=e.getAttribute("d").match(/^M[^m]*|m[^m]*/g);let[x,y]=m[0].slice(1).match(/-?[\d.]+/g).map(Number);o.m=m;o.at=[];
        for(let i=1;i<m.length;i++){const n=m[i].match(/-?(?:\d+\.?\d*|\.\d+)/g).map(Number);if(i%2)o.at.push([x+n[0]+n[2]/2,y+n[1]+n[3]/2]);x+=n[0]+n[2];y+=n[1]+n[3]}
        o.cost=o.at.length*.2;o.tip=q=>o.at[Math.min(o.at.length-1,Math.floor(q*o.at.length))]}
      else{o.len=e.getTotalLength();o.cost=o.len;
        if(k==="g"){o.len/=2;o.cost=o.len;const a=at(0),b=at(o.len+.002),c=[(b[0]-a[0])/2,(b[1]-a[1])/2];o.tip=q=>{const p=at(Math.min(o.len-.002,q*o.len));return[p[0]+c[0],p[1]+c[1]]}}
        else if(k==="a"){const s=e.getAttribute("d"),a=at(0),X=+s.match(/H([-\d.]+)/)[1],Y=+s.match(/V([-\d.]+)/)[1];o.cost*=1.45;o.tip=q=>{q=q*1.45-1;return q>0?[mix(a[0],X,clamp(q/.45)),mix(a[1],Y,clamp(q/.45))]:at((q+1)*o.len)}}
        else o.tip=q=>at(q*o.len);o.at2=at}
      o.a=o.tip(0);o.b=o.tip(1);return o}
    function draw(o,q){if(q===o.v)return;o.v=q;const s=o.e.style;s.visibility=q>0?"":"hidden";
      if(o.m){o.e.setAttribute("d",q<1?o.m.slice(0,1+2*Math.ceil(q*o.at.length)).join(""):o.m.join(""));return}
      if(o.k==="a"){s.fillOpacity=q<1?0:"";o.in=q*1.45-1;if(q<1)q=Math.min(.9999,q*1.45)}
      if(q>=1||q<=0){s.strokeDasharray="";return}
      let l=q*o.len,r="";if(o.k==="w")l=Math.max(0,l-Math.min(1.1,o.len*.4)*(1-q));/* המילוי של הקיר נכנס מיד אחרי הקו */
      o.last=0;if(o.d){for(;l>o.d+o.g;l-=o.d+o.g){r+=`${o.d} ${o.g} `;o.last+=o.d+o.g}o.last+=Math.min(l,o.d)}s.strokeDasharray=r+(o.d&&l>o.d?`${o.d} `:l.toFixed(3)+" ")+(o.len*2+9)}
    function build(){
      over=el("svg",{class:"cadbt",viewBox:art.getAttribute("viewBox"),"aria-hidden":"true"},view);cam2=el("svg",{viewBox:FAR.join(" "),x:FAR[0],y:FAR[1],width:FAR[2],height:FAR[3]},over);A=[];
      for(const k in WHEN){const g=group(k),r=rows.find(b=>b.dataset.k===k),c=r.style.getPropertyValue("--c"),da=(g.getAttribute("stroke-dasharray")||"").split(/[ ,]+/).map(Number),all=[...g.children],n=+g.dataset.n||all.length;
        WHEN[k].forEach((t,i)=>{const els=(i?all.slice(n):all.slice(0,n)).map(e=>part(e,k,da));let u=0;
          els.forEach((o,j)=>{o.hop=j?Math.hypot(o.a[0]-els[j-1].b[0],o.a[1]-els[j-1].b[1]):0;u+=o.hop*.5;o.s=u;u+=o.cost;o.z=u});
          const pool=k==="a"?el("path",{stroke:"none"}):null;pool&&g.prepend(pool);
          const line=el("path",{fill:"none",stroke:c,"stroke-width":k==="w"?.13:.06,"stroke-linecap":k==="w"?"butt":"round"},cam2),bot=el("g",{class:"cadm"},cam2);
          const pen=el("g",{},bot);pen.innerHTML=`<path d="M0 0L.5-.24H2.2V.24H.5z" fill="#0b0b0d" stroke="#0b0b0d" stroke-width=".2"/><path d="M.5-.24H1.85V.24H.5z" fill="${k==="w"||k==="b"||k==="s"?"#ff5a1f":"#f7f1e8"}"/><path d="M1.85-.24H2.2V.24H1.85z" fill="#8f919c"/><path d="M0 0L.5-.24V.24z" fill="#ecd9b4"/><path d="M0 0L.24-.115V.115z" fill="${c}"/>`;
          const man=el("g",{fill:c},bot);man.innerHTML=BOT;const legs=LEG.map(h=>{const q=el("g",{},man);q.innerHTML=h;return q});bot.append(pen);
          A.push({k,i,g,r,t,els,C:u,line,bot,pen,man,legs,pool,x:0,y:0,g:0,w:0})})}
    }
    /* הקצב: הסוכן הראשון מתחיל לאט ובקצב קבוע, ואז מאיץ. השאר מאיצים מהאיבר הראשון */
    const pace=(l,t)=>{const T=l.t[1]-l.t[0];t=clamp(t,0,T);if(l.t[2])return l.C*Math.pow(t/T,l.t[2]);const v=3.3,S=2,R=1.4,V=(l.C-v*S-v*R/2)/(T-S-R/2);return t<S?v*t:t<S+R?v*t+(V-v)*(t-S)*(t-S)/R/2:v*S+(v+V)/2*R+V*(t-S-R)};
    const ease=q=>q*q*(3-2*q);
    function frame(t,dt){
      const z=ease(clamp((t-ZOOM[0])/(ZOOM[1]-ZOOM[0]))),v=NEAR.map((n,i)=>mix(n,FAR[i],z));look(v);const big=Math.pow(v[2]/FAR[2],.42)*(narrow.matches?1.22:1),lit={};
      for(const l of A){const[a,e]=l.t,u=t<a?-1:pace(l,t-a),n=l.els.length,come=clamp((t-a+IN)/IN),gone=clamp((t-e)/OUT),on=come>0&&gone<1;lit[l.k]=[Math.max(lit[l.k]?.[0]||0,come),(lit[l.k]?.[1]||0)+(on&&t<e)];
        let i=0;for(let j=0;j<n;j++){const o=l.els[j];draw(o,u<=o.s?0:u>=o.z?1:(u-o.s)/o.cost);if(u>=o.s)i=j}
        l.bot.style.display=on?"":"none";if(!on){l.line.style.display="none";l.pool&&l.pool.setAttribute("d","");continue}
        /* איפה החוד: על הקו, או מורם באוויר בדרך לאיבר הבא */
        const o=l.els[i],m=l.els[i+1];let p,up=0,down=u>=o.s&&u<=o.z&&u>=0;
        if(u<0||come<1){const q=ease(come);p=[o.a[0]+(o.a[0]>v[0]+v[2]/2?-3:3)*(1-q),o.a[1]-1.6*(1-q)];up=1-q*q;down=false}
        else if(gone){p=[o.b[0],o.b[1]-gone];up=1;down=false}
        else if(down)p=o.tip(o.v);
        else{const q=(u-o.z)/(m.s-o.z||1);p=[mix(o.b[0],m.a[0],q),mix(o.b[1],m.a[1],q)];up=Math.sin(q*Math.PI)*clamp(m.hop/1.2)}
        /* הגוף: מעל הקו, בצד של מרכז התוכנית, כדי שיראו מה שורטט */
        const top=l.k==="m"&&p[1]<-18,X=top?p[0]>6?-2.35:2.35:p[0]>11?-1.75:1.75,Y=top?.9:-1.95,f=l.x?1-Math.exp(-dt*9):1,go=Math.atan2(Y,X)-(l.x?l.g:0);l.g=(l.x?l.g:0)+Math.atan2(Math.sin(go),Math.cos(go))*f;
        l.w+=l.x?Math.hypot(p[0]-l.x,p[1]-l.y):0;l.x=p[0];l.y=p[1];const step=Math.floor(l.w/1.1)%2;l.legs[0].style.display=step?"none":"";l.legs[1].style.display=step?"":"none";
        l.bot.setAttribute("transform",`translate(${p[0].toFixed(3)} ${p[1].toFixed(3)})scale(${big.toFixed(3)})`);l.bot.style.opacity=Math.min(come,1-gone);
        l.pen.setAttribute("transform",`translate(0 ${(-.55*up).toFixed(2)})rotate(${(l.g*57.296).toFixed(1)})`);l.man.setAttribute("transform",`translate(${(2.92*Math.cos(l.g)-1.5).toFixed(2)} ${(2.92*Math.sin(l.g)-1.25-.2*up).toFixed(2)})scale(.25)`);
        /* מה שיוצא מהחוד עכשיו: הקו הדק של הקיר לפני המילוי, החוט בין התפר האחרון לחוד, ובדלת גם הזרוע של המחוגה, מהציר אל החוד */
        let D="";if(down&&!o.m&&o.v<1){if(l.k==="w")D=`M${o.a}L${p}`;else if(l.k!=="g"&&o.d&&!(o.in>0))D=`M${o.at2(o.last)}L${p}`;if(l.k==="d"&&o.v*o.len>Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1])/Math.SQRT2+.02)D+=`M${o.a}L${p}`}l.line.style.display=D?"":"none";l.line.setAttribute("d",D);
        /* השטח: אחרי שמקיפים את הדירה, החוד חוצה אותה והמילוי נפתח אחריו מהפינה */
        if(l.pool)l.pool.setAttribute("d",down&&o.in>0&&o.v<1?`M${o.a}H${p[0]}V${p[1]}H${o.a[0]}z`:"")}
      for(const b of rows){const[c,w]=lit[b.dataset.k];b.classList.toggle("todo",!c);b.classList.toggle("now",!!w)}
    }
    function done(){cancelAnimationFrame(raf);io&&(io.disconnect(),io=null);if(!mode)return;mode="";box.classList.remove("wait","play");rows.forEach(b=>b.classList.remove("todo","now"));cam.setAttribute("viewBox",BOX);if(!A)return;over.style.display="none";for(const l of A){l.pool&&l.pool.setAttribute("d","");l.x=l.y=l.w=0;for(const o of l.els){draw(o,1);o.v=-1;o.e.removeAttribute("style")}}}
    function play(){if(D.still)return;done();if(!A)build();rows.forEach(b=>show(b,true));mode="play";over.style.display="";let t=0,l=performance.now();frame(0,0);box.classList.add("play");
      const f=n=>{const dt=Math.min(.05,(n-l)/1000);l=n;t+=dt;if(t>=END){done();watch();return}frame(t,dt);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);watch()}
    /* יצאו מהקטע באמצע: גומרים מיד */
    let eye=null;const watch=()=>{eye?.disconnect();eye=null;if(mode!=="play")return;eye=new IntersectionObserver(e=>{if(!e[e.length-1].isIntersecting){done();watch()}});eye.observe(box)};
    rows.forEach(b=>b.addEventListener("click",()=>{done();watch();show(b,b.getAttribute("aria-pressed")!=="true")}));$(".cadr",box).addEventListener("click",play);
    return{done,
      wait(){mode="wait";look(NEAR);rows.forEach(b=>b.classList.add("todo"));box.classList.add("wait");io=new IntersectionObserver(e=>{const x=e[e.length-1];if(x.intersectionRatio>=.55||x.intersectionRect.height>innerHeight*.5)play()},{threshold:[.2,.4,.55,.7],rootMargin:"0px 0px -80px"});io.observe(view)},
      pass(){if(mode==="wait"&&box.getBoundingClientRect().bottom<0)done()}}
  })();

  const talk=$(".talk"),lines=JSON.parse(talk.dataset.lines);let li=0;
  $(".doribtn").addEventListener("click",()=>{li=(li+1)%lines.length;talk.classList.remove("pop");void talk.offsetWidth;talk.textContent=lines[li];talk.classList.add("pop");D.redraw()});
  const still=$("[data-still]");
  function setStill(v){D.still=v;root.classList.toggle("still",v);still.setAttribute("aria-pressed",v);if(v){cancelAnimationFrame(run);wait?.disconnect();night.classList.remove("wait","play");clock.textContent="בלילה";sewn("hero");sewn("say");cad.done()}upd();D.redraw()}
  /* הכפתור בראש הדף ו"עצירת אנימציות" בתפריט הנגישות הם אותה בחירה. a11y.js שומר אותה ומודיע כאן */
  addEventListener("botik-still",e=>{if(e.detail!==D.still)setStill(e.detail)});
  still.addEventListener("click",()=>window.botikStill?botikStill(!D.still):setStill(!D.still));
  const WA="NzE3Mjk3NDQ1Mjc5",MSG="אהלן, הגעתי דרך האתר של בוטיק. הפנייה שלי: ";
  /* במחשב WhatsApp נפתח בלשונית חדשה, והאתר נשאר. בטלפון נפתחת האפליקציה */
  const pc=matchMedia("(hover:hover) and (pointer:fine)").matches;$$("[data-contact]").forEach(a=>{a.href="https://wa.me/"+[...atob(WA)].reverse().join("")+"?text="+encodeURIComponent(a.dataset.msg||MSG);if(pc){a.target="_blank";a.rel="noopener"}});

  /* מי שנכנס למדריך וחוזר אחורה חוזר לאותו מקום: הרשימה פתוחה, והגלגל על אותו מדריך */
  const all=$("#s-all details"),was=history.state,mem=()=>{try{history.replaceState({...history.state,all:all.open,y:scrollY,g:shown},"")}catch{}};
  /* גם הגלגל חוזר לאותו מדריך. "כל המדריכים" מדף אחר מגיע לרשימה כשהיא פתוחה */
  if(was&&was.g>0&&was.g<n){cur=to=was.g;label()}[cap.a,...chips,...$$(".cadk a")].forEach(a=>a.addEventListener("click",mem));if(location.hash==="#s-all"&&!was)all.open=true;
  if(was&&was.y!=null){if(was.all)all.open=true;if((performance.getEntriesByType("navigation")[0]||{}).type!=="navigate"){let own=false;["wheel","touchstart","keydown","pointerdown"].forEach(t=>addEventListener(t,()=>own=true,{passive:true,once:true}));const back=()=>{if(!own&&Math.abs(scrollY-was.y)>2)scrollTo({top:was.y,behavior:"instant"})};addEventListener("load",()=>{back();requestAnimationFrame(back);setTimeout(back,250)})}}
  let mt=0;addEventListener("scroll",()=>{if(all.open||history.state?.y!=null){clearTimeout(mt);mt=setTimeout(mem,400)}},{passive:true});all.addEventListener("toggle",mem);all.addEventListener("click",e=>{if(e.target.closest("li a"))mem()});

  D.measure();{let p={};try{p=JSON.parse(localStorage.getItem("botik-a11y")||"{}")}catch{}if(p.s||(!p.m&&!matchMedia("(prefers-reduced-motion: no-preference)").matches))setStill(true)}
  if(!D.still){cad.wait();night.classList.add("wait");const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){o.disconnect();night.classList.remove("wait");play()}}),{rootMargin:"0px 0px -22% 0px"});o.observe($(".nboard"))}
  const again2=()=>{D.measure();upd();D.redraw()};upd();addEventListener("load",again2);document.fonts?.ready.then(again2);
  if("ResizeObserver"in window)new ResizeObserver(again2).observe(document.body);else addEventListener("resize",again2);

  /* הסצנה נטענת אחרי שהדף כבר מוכן. בלי תלת ממד, או אם היא מתעכבת, הדף שלם גם בלעדיה */
  const gl=$("#gl"),ok=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return false}})();
  const late=setTimeout(()=>{D.settled=true;sewn("hero")},2600);
  if(ok)import(new URL(me.dataset.scene,document.baseURI).href).then(m=>m.start(gl)).then(()=>{clearTimeout(late);root.classList.add("is3d")}).catch(e=>{console.error(e);D.fail()});else D.fail();
})();
