(() => {
  "use strict";
  const page=document.querySelector("main"), footer=document.querySelector("body > footer");
  if (!page) return;
  const quiet=matchMedia("(prefers-reduced-motion: reduce)");
  const enabled=()=>document.body.dataset.palette==="blackcherry"&&!quiet.matches&&!document.hidden;
  const ignore="dialog,input,textarea,select,label[for],[contenteditable],iframe,video";
  let field, pool=[], cursor=0, lastMove=0, lastTap=0, highlighted=null;
  const rims=new WeakMap();
  const observer="IntersectionObserver" in window ? new IntersectionObserver(entries=>{
    for(const entry of entries){
      const rim=rims.get(entry.target);
      if(entry.target.matches(".hero")) entry.target.classList.toggle("kx-blood-visible",entry.isIntersecting);
      else if(rim) rim.classList.toggle("is-live",entry.isIntersecting);
    }
  },{rootMargin:"32px 0px",threshold:0}):null;
  function decorate(host){
    if(!host||rims.has(host)) return;
    const rim=document.createElement("div");
    rim.className="kx-blood-rim";
    rim.setAttribute("aria-hidden","true");
    const wall=document.createElement("div");
    wall.className="kx-blood-wall";
    wall.setAttribute("aria-hidden","true");
    rims.set(host,rim);host.prepend(rim,wall);
    if(!host.matches(".hero")){
      host.classList.add("kx-blood-host");
      }
    if(observer) observer.observe(host);
    else if(host.matches(".hero")) host.classList.add("kx-blood-visible");
    else rim.classList.add("is-live");
  }
  function sync(){
    for(const item of page.querySelectorAll(":scope > section, :scope > .section")) decorate(item);
    decorate(footer);
  }
  sync();
  new MutationObserver(sync).observe(page,{childList:true});
  function clearLight(){
    if(highlighted) highlighted.style.removeProperty("--rim-light");
    highlighted=null;
  }
  function poolInit(){
    if(field) return;
    field=document.createElement("div");field.className="kx-blood-splash";
    field.setAttribute("aria-hidden","true");
    for(let i=0;i<28;i++){const dot=document.createElement("i");field.append(dot);pool.push(dot)}
    document.body.append(field);
  }
  function splash(x,y,count,edge){
    poolInit();
    for(let i=0;i<count;i++){
      const dot=pool[cursor++%pool.length],size=2+Math.random()*(edge?4:6);
      const dx=(Math.random()-.5)*(edge?24:102), first= edge?6:-10-Math.random()*22;
      const distance=(edge?40:17)+Math.random()*(edge?80:58);
      const rotate=(Math.random()-.5)*95;
      dot.style.width=size+"px";dot.style.height=(size*1.45)+"px";
      dot.style.left=x+"px";dot.style.top=y+"px";
      dot.getAnimations().forEach(animation=>animation.cancel());
      dot.animate([
        {opacity:.92,transform:"translate(0,0) scale(.65)"},
        {offset:.29,opacity:.89,transform:"translate("+dx*.52+"px,"+first+"px) rotate("+rotate*.5+"deg)"},
        {opacity:0,transform:"translate("+dx+"px,"+distance+"px) rotate("+rotate+"deg) scale(.52,1.22)"}
      ],{duration:480+Math.random()*260,easing:"linear"});
    }
  }
  function rimAt(target){
    if(target.closest("header")) return page.firstElementChild;
    let host=target.closest("section,footer,.section");
    while(host&&!rims.has(host)) host=host.parentElement?.closest("section,footer,.section");
    return host;
  }
  document.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse"||!enabled()||!(e.target instanceof Element)||e.target.closest(ignore)) {clearLight();return}
    const now=performance.now();
    if(now-lastMove<80) return;
    lastMove=now;
    const host=rimAt(e.target), rim=host&&rims.get(host);
    if(!rim) {clearLight();return}
    const box=host.getBoundingClientRect(), depth=e.clientY-box.top;
    if(depth>95||depth<-44) {clearLight();return}
    if(highlighted!==rim) clearLight();
    highlighted=rim;
    const x=Math.max(0,Math.min(box.width,e.clientX-box.left));
    rim.style.setProperty("--rim-x",x+"px");
    rim.style.setProperty("--rim-light",".45");
    splash(e.clientX,Math.max(0,box.top+18)+Math.min(20,Math.max(0,depth)*.25),1,true);
  },{passive:true});
  document.addEventListener("pointerdown",e=>{
    if(!enabled()||!e.isPrimary||e.button!==0||!(e.target instanceof Element)||e.target.closest(ignore)) return;
    if(!e.target.closest("main,footer,header")) return;
    const now=performance.now();
    if(now-lastTap<140) return;
    lastTap=now;
    splash(e.clientX,e.clientY,7,false);
  },{passive:true});
  function reset(){
    clearLight();
    pool.forEach(dot=>dot.getAnimations().forEach(animation=>animation.cancel()));
  }
  addEventListener("blur",reset);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)reset()});
  document.documentElement.addEventListener("pointerleave",clearLight,{passive:true});
  quiet.addEventListener("change",reset);
})();

(() => {
  "use strict";
  const root=document.querySelector("main");if(!root) return;
  const hosts=new Map(), focus=".hero-main, .section-head";
  let frame=0;
  const ro="ResizeObserver" in window?new ResizeObserver(schedule):null;
  const visible="IntersectionObserver" in window?new IntersectionObserver(rows=>{for(const row of rows)row.target.classList.toggle("kx-letters-visible",row.isIntersecting)},{rootMargin:"80px 0px"}):null;
  function sync(){
    for(const host of root.querySelectorAll(focus)){
      if(hosts.has(host)) continue;
      const ink=document.createElement("span");ink.className="kx-letter-blood";ink.setAttribute("aria-hidden","true");
      host.classList.add("kx-letter-host");host.append(ink);hosts.set(host,ink);
      ro?.observe(host);
      if(visible)visible.observe(host);else host.classList.add("kx-letters-visible");
    }
    schedule();
  }
  function draw(){
    frame=0;
    if(document.body.dataset.palette!=="blackcherry") return;
    const rr=document.createRange();
    for(const [host,ink] of hosts){
      if(!host.isConnected) {ro?.unobserve(host);visible?.unobserve(host);hosts.delete(host);continue}
      const base=host.getBoundingClientRect();
      if(!base.width) continue;
      const frag=document.createDocumentFragment();
      for(const heading of host.querySelectorAll("h1,h2,.cyrillic")){
        const bounds=heading.getBoundingClientRect(), font=parseFloat(getComputedStyle(heading).fontSize)||28;
        const chars=[];
        const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
        for(let n=walker.nextNode();n;n=walker.nextNode()){
          if(n.parentElement.closest(".sr,.sr-only,script,style")) continue;
          for(let j=0;j<n.length;j++){
            if(!/[\p{L}\p{N}]/u.test(n.data[j])) continue;
            rr.setStart(n,j);rr.setEnd(n,j+1);
            const b=rr.getBoundingClientRect();
            if(b.width>3&&b.height>4&&b.left>=bounds.left-5&&b.right<=bounds.right+5) chars.push(b);
          }
        }
        if(!chars.length) continue;
        const positions=heading.matches("h1")?[.055,.31,.57,.89]:heading.matches(".cyrillic")?[.3,.82]:[.12,.45,.76];
        positions.forEach((at,i)=>{
          const b=chars[Math.min(chars.length-1,Math.round((chars.length-1)*at))];
          const dot=document.createElement("i");
          dot.style.cssText=[
            "--drip-x:"+(b.left-base.left+b.width*(i%2?.61:.45))+"px",
            "--drip-y:"+(b.bottom-base.top-b.height*.285)+"px",
            "--drip-w:"+Math.max(2,Math.min(6,font/(15+i)))+"px",
            "--drip-l:"+Math.max(6,Math.min(24,font*(.19+(i%3)*.04)))+"px",
            "--drip-time:"+(4.2+i*.62)+"s",
            "--drip-delay:"+(-.55-i*1.13)+"s"
          ].join(";");
          frag.append(dot);
        });
      }
      ink.replaceChildren(frag);
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
  sync();
  document.fonts?.ready.then(schedule);
  addEventListener("resize",schedule,{passive:true});
  new MutationObserver(()=>{sync()}).observe(root,{childList:true});
  new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:["data-palette"]});
})();
