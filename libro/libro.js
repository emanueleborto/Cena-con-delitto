/* Navigazione nativa e ciclo di vita della scena */
window.Libro=(()=>{
 const base=new URL("./",document.currentScript.src);
 const episodes=[
  [0,"Prologo","Cena con delitto","Ogni storia nasconde un segreto."],
  [.102,"I","Il risveglio","Tra le pagine filtra una luce."],
  [.269,"II","La dimora","Nei Carpazi, un conte vi aspetta per la cena di Ognissanti."],
  [.386,"III","Oltre le pagine","Superate l’arco. Qualcuno ha lasciato la porta aperta."],
  [.5,"IV","Il banchetto degli dèi","Sull’Olimpo, Zeus sta per incidere un decreto nel bronzo."],
  [.578,"IV","Le tre lune","A Valdombra il cielo si ripete una volta ogni cento anni."],
  [.707,"V","La parte che vi spetta","Una marchesa, un professore, una regina. Quale segreto difenderete?"],
  [.823,"VI","Arcana","Un potere a testa. Con Visione puoi scoprire in privato un indizio della prossima portata."],
  [.916,"VII","Il ritorno","Il mondo torna sulla carta. A tavola resta un posto per voi."],
  [1,"Epilogo","La prossima storia la scrivi tu.",""]
 ];
 const end='<div class="lbEnd"><a href="#storie">Scegli la tua storia</a><a href="#regole">Scopri come si gioca</a></div>';
 const image=(file)=>new URL(file,base).href;
 function panorama(){
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const pine=(x,y,h)=>`<path transform="translate(${x} ${y}) scale(${h/100})" d="M-1 0v-12Q-10 -19 -6 -49L0 -100Q5 -74 6 -51Q11 -20 1 -12V0Z"/>`;
  function house(x,y,w,h,tower=false){
   return `<g transform="translate(${x} ${y})"><path d="M0 10V-${h}h${w}V10M-4 -${h}l${w/2+4} -${tower?50:14} ${w/2+4} ${tower?50:14}Z"/>
    ${rep(Math.floor(w/11),i=>`<path d="M${6+11*i} -${h-16}v-7a2 2 0 0 1 4 0v7" fill="#ffce87" opacity="${i%3===0?.34:.95}"/>`)}</g>`
  }
  return `<div class="notte" aria-hidden="true"><svg viewBox="0 0 600 760" xmlns="http://www.w3.org/2000/svg">
   <defs>
    <linearGradient id="sipSky" x2="0" y2="1">
     <stop stop-color="#172240"/><stop offset=".31" stop-color="#564263"/><stop offset=".57" stop-color="#dc7861"/><stop offset=".69" stop-color="#ffbf79"/><stop offset="1" stop-color="#44263e"/>
    </linearGradient>
    <linearGradient id="sipLake" x2="0" y2="1"><stop stop-color="#ea9778"/><stop offset="1" stop-color="#271d37"/></linearGradient>
    <clipPath id="sipFrame"><path d="M34 728V302a266 266 0 0 1 532 0V728Z"/></clipPath>
   </defs>
   <g clip-path="url(#sipFrame)">
    <path d="M0 0H600V760H0Z" fill="url(#sipSky)"/>
    ${rep(90,i=>`<circle cx="${(i*337)%581}" cy="${(i*i*17)%380}" r="${i%3*.45+.45}" fill="#fbe7be" opacity="${.22+.14*(i%5)}"/>`)}
    <circle cx="352" cy="325" r="155" fill="#ffdfaa"/>
    <g fill="none" stroke="#ffe0a0" opacity=".56"><circle cx="352" cy="325" r="169"/><circle cx="352" cy="325" r="178" stroke-dasharray="1 6" stroke-width="4"/>
    ${rep(60,i=>`<path transform="rotate(${i*6} 352 325)" d="M352 139v-${i%5?7:35}"/>`)}</g>
    <g fill="#f9b084" opacity=".65"><path d="M0 324L208 312 123 323 310 330H0ZM600 368L482 354 345 368H600ZM600 300L519 289 444 298Z"/></g>
    <path fill="#92526a" d="M0 420L99 381 227 440 382 461 532 370 600 402V600H0Z"/>
    <path fill="#533652" d="M0 458L128 431 238 488 310 510 508 433 600 408V600H0Z"/>
    <path fill="url(#sipLake)" d="M0 520H600V760H0Z"/>
    ${rep(52,i=>`<path d="M${40+(i*61)%520} ${524+i*3}h${i%6*7+6}" stroke="#ffdaad" stroke-width="1.7" opacity=".38"/>`)}
    <g fill="#31233e">${house(78,515,60,55)}${house(121,513,31,104,true)}${house(147,520,45,38)}${house(445,515,75,60)}${house(462,483,25,84,true)}${house(413,520,36,39)}
    <path d="M0 491Q131 487 245 534H0ZM600 457Q500 498 380 531L600 542Z"/></g>
    <g fill="#1e1932">${pine(49,569,250)}${pine(85,560,158)}${pine(551,556,282)}${pine(520,556,147)}
    <path d="M0 515Q59 499 188 575L0 610M600 516Q533 513 423 568L600 589Z"/></g>
    <g fill="#0c1020"><path d="M0 534Q160 610 344 695Q475 620 600 542V780H0Z"/>
     ${rep(12,i=>pine(i<6?44+i*26:556-(i-6)*26,625+i%6*13,206-(i%6)*24+(i%3)*22))}
     <g class="stormo">${[[119,270,1],[147,243,.66],[98,227,.52],[474,210,.67]].map(([x,y,d])=>`<path transform="translate(${x} ${y}) scale(${d})" d="M-22 -8Q-4 -6 0 0Q7 -10 23 -10Q9 -6 0 6Z"/>`).join("")}</g>
    </g>
   </g>
   <g fill="none" stroke="#d7ae75"><path d="M24 730V302a276 276 0 0 1 552 0V730Z"/><path opacity=".52" d="M12 741V302a288 288 0 0 1 576 0V741Z"/></g>
   <g fill="#efcb90"><path d="M300 0l6 19 14 2-14 3-6 22-6-22-14-3 14-2Z"/>
    ${[18,582].map(x=>`<path transform="translate(${x} 413)" d="M0 -46L4 -6 16 0 4 5 0 46 -4 5 -16 0 -4 -6Z"/>`).join("")}</g>
  </svg></div>`
 }
 function html(){
  return `<section class="lb" aria-label="Il libro delle storie">
   <div class="lbScene">
    ${panorama()}<div class="lbAir" aria-hidden="true"></div>
    <div class="orbita" aria-hidden="true"><i>✦</i><i>✧</i></div>
    <canvas aria-hidden="true"></canvas>
    <div class="lbStatic"><img src="${image('cuoio.webp')}" alt="Il libro dei misteri, rilegato in pelle con una chiave dorata"></div>
    <div class="lbHead"><span>Il libro delle storie</span><h1>Cena <em>con</em> <br>Delitto</h1><p>Ogni storia nasconde un segreto.</p></div>
    <div class="lbStart"><a href="#storie">Scegli la tua storia ↗</a><button data-lb="1"><span aria-hidden="true">↓</span> Scorri per aprire</button></div>
    <button class="toccaLibro" data-lb="1" aria-label="Apri il libro"></button>
    <div class="lbCaption" hidden><span></span><h2></h2><p></p></div>
    <div class="lbFinal" hidden>${end}</div>
    <label class="sfoglia"><input type="range" min="0" max="1000" value="0" aria-label="Sfoglia il libro"></label>
    <a class="varco" hidden></a>
    <nav class="lbNav" aria-label="Capitoli"><button data-lb="prev" aria-label="Capitolo precedente">←</button><span aria-live="polite"></span><button data-lb="next" aria-label="Capitolo successivo">→</button><a href="#storie">Catalogo ↗</a></nav>
    <div class="lbFallback"><a href="#storie">Scegli la tua storia</a> · <a href="#regole">Come si gioca</a></div>
   </div>
   <div class="lbSummary"><ol>${episodes.slice(1).map(([v,n,title,desc],i)=>'<li><span>'+n+'</span><h2>'+title+'</h2><p>'+desc+'</p>'+(i===5?'<img loading="lazy" src="'+image('ritratti.webp')+'" alt="La marchesa Isabella di Belfiore, il professor Van Hellen e Persefone">':'')+'</li>').join("")}</ol>${end}</div>
  </section>`;
 }
 let dispose=()=>{};
 function mount(opt){
  dispose();
  const root=document.querySelector(".lb");if(!root)return;
  const abort=new AbortController(),signal=abort.signal;
  const q=s=>root.querySelector(s),stage=q(".lbScene"),canvas=q("canvas"),cap=q(".lbCaption");
  let g,raf=0,live=false,shown=true,progress=0,goal=0,clock=0,previous=-1,last=0,slow=0,frames=0;
  let quality=navigator.connection?.saveData||navigator.hardwareConcurrency<=2?0:innerWidth<800?1:2;
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
  dispose=()=>{stop();abort.abort();g?.dispose();g=null};
  function simple(){
    stop();stage.style.removeProperty("--intro");live=false;root.classList.remove("enhanced","running","ending");q(".lbHead").hidden=false;
    q(".lbStart").hidden=true;cap.hidden=true;q(".lbFinal").hidden=true;q(".varco").hidden=true;g?.dispose();g=null;
  }
  media.addEventListener("change",()=>{simple();mount(opt)},{signal});
  if(opt.reduced()||media.matches||!window.Officina||!window.Regia||!window.Legatoria)return;
  const range=q(".sfoglia input"),link=q(".varco");
  let x=0,y=0,tx=0,ty=0;
  range.addEventListener("input",()=>{
    if(!live)return;
    const pos=Number(range.value)/1000;
    window.scrollTo({top:scrollY+root.getBoundingClientRect().top+span()*pos,behavior:"instant"});
    goal=pos;start()
  },{signal});
  stage.addEventListener("pointermove",ev=>{
    if(ev.pointerType!=="mouse"||!live)return;
    tx=(ev.clientX/innerWidth-.5)*2;ty=1-2*ev.clientY/innerHeight;start()
  },{signal,passive:true});
  stage.addEventListener("pointerleave",()=>{tx=ty=0;start()},{signal});
  function show(k){
    if(previous===k)return;
    const [,chapter,title,line]=episodes[k];
    const wasStart=q(".lbStart").contains(document.activeElement)||document.activeElement===q(".toccaLibro");
    const wasNav=q(".lbNav").contains(document.activeElement);
    previous=k;
    q(".lbHead").hidden=k!==0;q(".lbStart").hidden=k!==0;
    cap.hidden=!k;cap.querySelector("span").textContent=chapter;
    cap.querySelector("h2").textContent=title;cap.querySelector("p").textContent=line;
    q(".lbFinal").hidden=k!==9;
    root.classList.toggle("running",k!==0);root.classList.toggle("ending",k===9);
    q(".lbNav span").textContent=chapter+" · "+title;
    q('.lbNav [data-lb=next]').setAttribute("aria-label",k===9?"Vai all’indice":"Capitolo successivo");
    const route=({2:"castello",3:"castello",4:"olimpo",5:"lune",7:"olimpo"})[k];
    link.hidden=!route;
    if(route){link.href="#storia-"+route;link.textContent=k===7?"Scopri il caso arcano ↗":"Apri la storia ↗"}
    stage.dataset.chapter=k;
    if(k&&wasStart)q('[data-lb="next"]').focus({preventScroll:true});
    if(!k&&wasNav)q('[data-lb="1"]').focus({preventScroll:true});
  }
  const span=()=>Math.max(1,root.offsetHeight-stage.offsetHeight);
  const position=()=>Math.min(1,Math.max(0,-root.getBoundingClientRect().top/span()));
  function size(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    const d=Math.min(devicePixelRatio||1,[1,1.45,1.8][quality],Math.sqrt([610000,1300000,2350000][quality]/(w*h)));
    const width=Math.round(w*d),height=Math.round(h*d);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
    root.dataset.quality=quality;
  }
  const tick=now=>{
    raf=0;if(!live||!shown||document.hidden||signal.aborted)return;
    const dt=last?now-last:16;last=now;
    if(dt<200){frames++;if(dt>32)slow++}
    if(frames>=60){if(slow>23&&quality){quality--;size()}slow=frames=0}
    clock+=Math.min(dt,60)*.001;
    const delta=goal-progress;
    progress=Math.abs(delta)<.00008?goal:progress+delta*(1-Math.exp(-Math.min(dt,80)/(Math.abs(delta)>.13?53:103)));
    const k=[.049,.174,.322,.435,.539,.647,.761,.879,.956].reduce((i,v)=>i+(progress>=v),0);
    show(k);
    const f=1-Math.exp(-Math.min(dt,70)/150);
    x+=(tx-x)*f;y+=(ty-y)*f;
    range.value=Math.round(goal*1000);
    range.setAttribute("aria-valuetext",episodes[k][2]);
    const intro=String(1-Regia.ease(0,.049,progress));
    if(stage.style.getPropertyValue("--intro")!==intro)stage.style.setProperty("--intro",intro);
    stage.style.setProperty("--turn",progress*420+"deg");
    Regia.render(g,progress,clock,canvas.width/canvas.height,x,y);
    
    if(Math.abs(tx-x)+Math.abs(ty-y)>.004||progress!==goal||progress<.085||progress>.75&&progress<.915||quality>0&&progress>.195&&progress<.64)start();
  };
  function start(){if(!raf&&live&&shown&&!document.hidden)raf=requestAnimationFrame(tick)}
  function scroll(){goal=position();start()}
  function jump(key){
   const i=key==="next"?previous+1:key==="prev"?previous-1:Number(key);
   if(i>=episodes.length){document.querySelector("#porte")?.scrollIntoView();return}
   const target=scrollY+root.getBoundingClientRect().top+span()*episodes[Math.max(0,i)][0];
   window.scrollTo({top:target,behavior:opt.transition()?"smooth":"auto"});
  }
  root.addEventListener("click",ev=>{const el=ev.target.closest("[data-lb]");if(el)jump(el.dataset.lb)},{signal});
  window.addEventListener("keydown",ev=>{
   if(!live||!shown||ev.altKey||ev.ctrlKey||ev.metaKey||!opt.free()||ev.target.closest("input,textarea,select")||stage.getBoundingClientRect().bottom<innerHeight*.45)return;
   if(["ArrowLeft","ArrowRight"].includes(ev.key)){ev.preventDefault();jump(ev.key==="ArrowLeft"?"prev":"next")}
  },{signal});
  const load=async file=>{const i=new Image();i.src=image(file);await i.decode();return i};
  async function boot(){
   try{
    const [img,people,editions]=await Promise.all(["cuoio.webp","ritratti.webp","edizioni.webp"].map(load));if(signal.aborted)return;
    g=Officina.create(canvas,quality);if(!g)return;g.texture("cover",img);
    g.texture("people",people);g.texture("end",editions);
    root.classList.add("enhanced");size();progress=goal=position();live=true;start();
    const observer=new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;if(shown){scroll()}else stop()});
    observer.observe(stage);signal.addEventListener("abort",()=>observer.disconnect());
    window.addEventListener("scroll",scroll,{passive:true,signal});
    window.addEventListener("resize",()=>{size();scroll()},{signal});
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else scroll()},{signal});
    canvas.addEventListener("webglcontextlost",ev=>{ev.preventDefault();simple()},{signal});
    canvas.addEventListener("webglcontextrestored",()=>mount(opt),{signal});

   }catch(error){if(!signal.aborted){simple();console.warn("Libro in lettura statica",error.message)}}
  }
  boot();
 }
 return {html,mount};
})();