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
      if(rim&&entry.target!==page.firstElementChild) rim.classList.toggle("is-live",entry.isIntersecting);
    }
  },{rootMargin:"32px 0px",threshold:0}):null;
  function decorate(host){
    if(!host||rims.has(host)) return;
    const rim=document.createElement("div");
    rim.className="kx-blood-rim";
    rim.setAttribute("aria-hidden","true");
    rims.set(host,rim); host.prepend(rim);
    if(!host.matches(".hero")){
      host.classList.add("kx-blood-host");
      if(observer) observer.observe(host);else rim.classList.add("is-live");
    }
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
