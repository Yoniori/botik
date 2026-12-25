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

  /* אוטוקאד: כל סוכן תופר שכבה אחת מתוכנית אמיתית. הדף נטען עם התוכנית השלמה, והיא נתפרת פעם אחת כשמגיעים אליה.
     הגלילה חופשית: מי שממשיך הלאה משאיר מאחוריו תוכנית שלמה */
  const cad=(()=>{
    const box=$(".cadp"),art=$(".cadpl",box),view=$(".cadv",box),rows=$$(".cadl button",box),NS=art.namespaceURI,el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
    /* שכבה: מתי מתחילים ומתי גומרים, בשניות */
    const WHEN={w:[.7,3],g:[1.9,3.9],d:[3.1,4.7],s:[4.2,5.1],e:[4.7,5.5],b:[5.1,7],f:[6,7.4],m:[6.9,8.2],a:[7.8,9]},END=9.6,IN=.65;
    const BOT='<path d="M5 0h2v1H5zM1 1h10v6H1zM0 3h1v2H0zM11 3h1v2h-1z"/><path fill="#0b0b0d" d="M3 3h2v2H3zM7 3h2v2H7z"/><path class="la" d="M3 7h2v3H3zM7 7h2v2H7z"/><path class="lb" d="M3 7h2v2H3zM7 7h2v3H7z"/>';
    let L=null,over=null,raf=0,mode="",io=null;
    rows.forEach(b=>{b.disabled=false;$("i",b).innerHTML=`<svg viewBox="0 0 12 10" fill="currentColor" shape-rendering="crispEdges">${BOT}</svg>`});
    const row=k=>rows.find(b=>b.dataset.k===k),group=k=>$(`[data-l=${k}]`,art),show=(b,on)=>{b.setAttribute("aria-pressed",on);group(b.dataset.k).style.display=on?"":"none"};
    function build(){
      over=el("svg",{class:"cadbt",viewBox:art.getAttribute("viewBox"),"aria-hidden":"true"},view);const vb=art.viewBox.baseVal;
      L=Object.keys(WHEN).map(k=>{const g=group(k),r=row(k),c=r.style.getPropertyValue("--c"),da=(g.getAttribute("stroke-dasharray")||"").split(/[ ,]+/).map(Number),st=g.dataset.s.split(" ").map(s=>s.split(",").map(Number));
        const th=el("line",{stroke:c,"stroke-width":.07},over),bot=el("g",{fill:c,class:"cadm"},over);bot.innerHTML=BOT;
        const a=st[0],z=st[st.length-1],far=p=>k==="s"||k==="e"?[p[0],vb.y+.8]:[p[0]<9.7?vb.x+.6:vb.x+vb.width-.6,p[1]];
        const n=st.length,gap=st.map((p,i)=>i?Math.hypot(p[0]-st[i-1][0],p[1]-st[i-1][1]):0),K=n*.5/(gap.reduce((s,v)=>s+v)||1),at=[0];for(let i=1;i<n;i++)at[i]=at[i-1]+1+gap[i]*K;
        /* at: מתי מגיעים לכל תפר, כולל זמן ההליכה אליו */
        return{k,r,g,c,st,at,th,bot,from:far(a),to:far(z),t:WHEN[k],x:0,y:0,p:-1,els:[...g.children].map(e=>{const len=e.getTotalLength(),pop=e.matches(".n")||k==="f"&&/M.*M/.test(e.getAttribute("d")),n=da[1]&&!pop?Math.max(1,Math.round(len/(da[0]+da[1]))):0;return{e,len,n,pop,d:da[0],g:da[1],v:-1}})}});
    }
    /* כמה מהאיבר כבר תפור. בקו מקווקו: מספר שלם של תפרים */
    const sew=(o,k)=>{const v=o.pop?+(k>.45):o.n?Math.round(k*o.n):Math.round(k*24)/24;if(v===o.v)return;o.v=v;const s=o.e.style,full=v===(o.n||1);s.visibility=v?"":"hidden";
      s.strokeDasharray=full||!v||o.pop?"":o.n?`${o.d} ${o.g} `.repeat(v-1)+`${o.d} ${o.len+9}`:`${o.len*v} ${o.len+9}`;if(o.fill)s.fillOpacity=v/(o.n||1)*.1};
    function frame(t,dt){
      for(const l of L){const[a,z]=l.t,n=l.els.length,C=l.at[n-1],w=n<9?1.3:Math.min(Math.max(2,n*.16),10),p=clamp((t-a)/(z-a)),u=p*(C+w);
        if(p!==l.p){l.p=p;for(let i=0;i<n;i++)sew(l.els[i],clamp((u-l.at[i])/w));}
        const come=clamp((t-a+IN)/IN),gone=clamp((t-z)/.45),on=come>0&&gone<1;l.r.classList.toggle("todo",!come);l.r.classList.toggle("now",come>0&&p<1);l.bot.style.display=on?"":"none";
        /* הסוכן הולך לאורך המקומות שבהם תופרים, במהירות אחידה ובלי קפיצות */
        const q=clamp(u-w*.5,0,C);let i=0;while(i<n-1&&l.at[i+1]<=q)i++;const A=l.st[i],B=l.st[Math.min(n-1,i+1)],e=i<n-1?(q-l.at[i])/(l.at[i+1]-l.at[i]):0,h=n<9?e*e*(3-2*e):e;let x=mix(A[0],B[0],h),y=mix(A[1],B[1],h);
        if(come<1){x=mix(l.from[0],x,come);y=mix(l.from[1],y,come);l.x=x;l.y=y}else if(gone){x=mix(l.x0,l.to[0],gone);y=mix(l.y0,l.to[1],gone);l.x=x;l.y=y}else{const e=1-Math.exp(-dt*9);l.x+=(x-l.x)*e;l.y+=(y-l.y)*e;l.x0=l.x;l.y0=l.y}
        if(on){l.bot.setAttribute("transform",`translate(${(l.x-1.08).toFixed(2)} ${(l.y-.9).toFixed(2)})scale(.18)`);l.bot.style.opacity=Math.min(1,Math.ceil(come*4)/4,1-Math.floor(gone*4)/4)}
        /* החוט: מהסוכן אל התפר הקרוב שנתפר עכשיו, עד שהוא נגמר. רחוק מדי, אין חוט */
        const live=j=>u>l.at[j]&&u<l.at[j]+w,tip=j=>{const o=l.els[j];return o.e.getPointAtLength(o.len*clamp((u-l.at[j])/w))},far=P=>Math.hypot(P.x-l.x,P.y-l.y);
        if(!(l.o>=0&&live(l.o))){l.o=-1;let m=9;for(let j=0;j<n;j++)if(live(j)){const d=far(tip(j));if(d<m){m=d;l.o=j}}}
        const P=l.o>=0&&p<1&&tip(l.o),v=P?clamp((6.5-far(P))/1.5):0;l.th.style.display=v?"":"none";if(v){l.th.setAttribute("x1",l.x);l.th.setAttribute("y1",l.y);l.th.setAttribute("x2",P.x);l.th.setAttribute("y2",P.y);l.th.style.opacity=v}}
    }
    function done(){cancelAnimationFrame(raf);io&&(io.disconnect(),io=null);if(!mode)return;mode="";box.classList.remove("wait","play");rows.forEach(b=>b.classList.remove("todo","now"));if(!L)return;over.style.display="none";for(const l of L){l.p=-1;for(const o of l.els){o.v=-1;o.e.style.cssText=""}}}
    function play(){if(D.still)return;done();if(!L)build();rows.forEach(b=>show(b,true));mode="play";over.style.display="";let t=0,l=performance.now();for(const o of L.find(x=>x.k==="a").els)o.fill=1;frame(0,0);box.classList.add("play");
      const f=n=>{const dt=Math.min(.05,(n-l)/1000);l=n;t+=dt;if(t>=END){done();watch();return}frame(t,dt);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);watch()}
    /* יצאו מהקטע באמצע: גומרים מיד */
    let eye=null;const watch=()=>{eye?.disconnect();eye=null;if(mode!=="play")return;eye=new IntersectionObserver(e=>{if(!e[e.length-1].isIntersecting){done();watch()}});eye.observe(box)};
    rows.forEach(b=>b.addEventListener("click",()=>{done();watch();show(b,b.getAttribute("aria-pressed")!=="true")}));$(".cadr",box).addEventListener("click",play);
    return{done,
      wait(){mode="wait";rows.forEach(b=>b.classList.add("todo"));box.classList.add("wait");io=new IntersectionObserver(e=>{const x=e[e.length-1];if(x.intersectionRatio>=.55||x.intersectionRect.height>innerHeight*.5)play()},{threshold:[.2,.4,.55,.7],rootMargin:"0px 0px -80px"});io.observe(view)},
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
  if(was&&was.g>0&&was.g<n){cur=to=was.g;label()}[cap.a,...chips,$(".cadk a")].forEach(a=>a.addEventListener("click",mem));if(location.hash==="#s-all"&&!was)all.open=true;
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
