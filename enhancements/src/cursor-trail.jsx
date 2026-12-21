import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import GlowCursor from './upgrades/GlowCursor.jsx';
const q=s=>document.querySelector(s);
const root=createRoot;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const accent=()=>getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#b52448';
const mount=(parent,cls)=>{const host=document.createElement('div');host.className=cls;parent.append(host);return host};
const glowHost=mount(document.body,'kx-glow-pro');
glowHost.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:14';
glowHost.setAttribute('aria-hidden','true');
function Cursor(){
  const [state,setState]=useState({enabled:false,color:'#b52448',theme:'dark'});
  useEffect(()=>{
    const pointer=matchMedia('(pointer:fine)'), checkbox=q('#kxTrail');
    const sync=()=>{
      const enabled=!document.hidden&&!reduce.matches&&pointer.matches&&!!checkbox?.checked;
      const color=accent(), theme=document.body.classList.contains('dark')?'dark':'light';
      setState(old=>old.enabled===enabled&&old.color===color&&old.theme===theme?old:{enabled,color,theme});
    };
    const cleanup=[];
    const listen=(target,event)=>{target?.addEventListener(event,sync);cleanup.push(()=>target?.removeEventListener(event,sync))};
    listen(checkbox,'input');listen(document,'change');listen(document,'visibilitychange');listen(document,'kx-look-change');
    listen(window,'kx-glow-change');listen(pointer,'change');listen(reduce,'change');
    const appearance=new MutationObserver(sync);
    appearance.observe(document.body,{attributes:true,attributeFilter:['data-palette','class']});
    sync();
    return()=>{appearance.disconnect();cleanup.forEach(stop=>stop())};
  },[]);
  const ready=useRef(value=>document.documentElement.classList.toggle('kx-react-glow-active',value));
  return state.enabled?<GlowCursor onReady={ready.current} color={state.color} theme={state.theme} quality="high" maxDevicePixelRatio={.85} linger={1.4} trailWidth={5} glow={1.25} followSpeed={.72} style={{width:'100%',height:'100%'}}/>:null
}
root(glowHost).render(<Cursor/>);
