(()=>{"use strict";
const KEY="kx-holiday-themes-v1",names={off:"Original theme",auto:"Auto seasonal",winter:"Winter / Christmas",halloween:"Halloween",valentine:"Valentine's Day",newyear:"New Year",spring:"Spring / Easter",summer:"Summer",autumn:"Autumn",christmas:"Christmas"};
const info={winter:{colors:["#08745f","#85d3e8","#d6b66d"],icons:["❄","❅","✧","·"],desc:"Frosted emerald, icy blue and warm festive lights."},halloween:{colors:["#e88941","#9e71d8","#432747"],icons:["✦","·","◇","✧"],desc:"Violet dusk, ember orange and floating wisps."},valentine:{colors:["#ad3b68","#ee91b3","#dca892"],icons:["♡","♥","✧","·"],desc:"Rose, pink and soft floating hearts."},newyear:{colors:["#e6c36a","#a7d5bc","#f8efd7"],icons:["✧","✦","⋆","◆"],desc:"Gold, silver and emerald celebration sparkles."}};
Object.assign(info,{spring:{colors:["#8ccf9b","#e9a8d4","#f8d879"],icons:["❀","✿","❁","·"],desc:"Blooming petals and pastel spring light."},summer:{colors:["#68dfcf","#ffe3a0","#8acbff"],icons:["✧","☀","·","✦"],desc:"Golden sunlight and drifting fireflies."},autumn:{colors:["#e7a35c","#c96f45","#f5cf83"],icons:["🍂","🍁","·"],desc:"Warm falling leaves and amber light."},christmas:{colors:["#f7ffff","#76dca6","#e5b76b"],icons:["❄","❅","❆","✧"],desc:"Layered snowfall, twinkling lights and festive emerald glass."}});
const defaults={mode:"off",particles:true,backdrop:true},valid=new Set(Object.keys(names));
let state={...defaults},active="off",lastCount=0,layer,controls,select,status,swatches,particles,backdrop;
try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");if(valid.has(s.mode))state.mode=s.mode;if(typeof s.particles==="boolean")state.particles=s.particles;if(typeof s.backdrop==="boolean")state.backdrop=s.backdrop}catch{}
const reduce=matchMedia("(prefers-reduced-motion: reduce)"),mobile=matchMedia("(max-width: 760px)");
function season(date=new Date()){const m=date.getMonth()+1,d=date.getDate();if((m===12&&d>=27)||(m===1&&d<=7))return "newyear";if(m===12&&d<=26)return "christmas";if(m===11&&d>=25||m===1||m===2&&d>14)return "winter";if(m===10)return "halloween";if(m===2&&d<=14)return "valentine";if(m>=3&&m<=5)return "spring";if(m>=6&&m<=8)return "summer";if(m>=9&&m<=11)return "autumn";return "off"}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}
function buildParticles(theme,count){layer.replaceChildren();const p=info[theme];if(!p)return;const frag=document.createDocumentFragment();for(let i=0;i<count;i++){const e=document.createElement("i");e.textContent=p.icons[i%p.icons.length];const dur=10+Math.random()*20;e.style.setProperty("--holiday-x",((i+.2+Math.random()*.6)/count*100)+"%");e.style.setProperty("--holiday-size",(8+Math.random()*21)+"px");e.style.setProperty("--holiday-duration",dur+"s");e.style.setProperty("--holiday-delay",(-Math.random()*dur)+"s");e.style.setProperty("--holiday-drift",(Math.random()*100-50)+"px");e.style.setProperty("--holiday-particle-color",p.colors[i%3]);e.style.setProperty("--holiday-alpha",(.25+Math.random()*.55).toFixed(2));e.style.setProperty("--holiday-blur",i%5===0?"2px":"0px");frag.append(e)}layer.append(frag)}
function sync(){const theme=state.mode==="auto"?season():state.mode;const old=active;active=theme;
if(theme==="off")delete document.body.dataset.kxHoliday;else document.body.dataset.kxHoliday=theme;
document.body.classList.toggle("kx-holiday-backdrop",theme!=="off"&&state.backdrop);
const show=theme!=="off"&&state.particles&&!reduce.matches, count=mobile.matches?24:56;
layer.hidden=!show;if(show&&(theme!==old||count!==lastCount||!layer.childElementCount)){buildParticles(theme,count);lastCount=count}else if(!show){layer.replaceChildren();lastCount=0}
document.body.classList.toggle("kx-holiday-paused",document.hidden);
select.value=state.mode;particles.checked=state.particles;backdrop.checked=state.backdrop;particles.disabled=theme==="off"||reduce.matches;backdrop.disabled=theme==="off";
status.textContent=state.mode==="auto"?"Auto · "+names[theme]:names[theme];
swatches.replaceChildren();for(const color of info[theme]?.colors||[]){const i=document.createElement("i");i.style.background=color;swatches.append(i)}
controls.querySelector(".holiday-description").textContent=info[theme]?.desc||"Choose a holiday pack or let the season decide. Off restores your original theme.";
}
function init(){const panel=document.querySelector(".appearance-panel"),page=document.querySelector('.kx-page[aria-label="Appearance"]')||panel;if(!page||document.getElementById("kxHolidaySettings"))return;
controls=document.createElement("fieldset");controls.id="kxHolidaySettings";controls.innerHTML='<legend>Holiday themes</legend><p class="holiday-description"></p><label>Seasonal theme <select id="kxHolidaySelect"></select></label><div class="holiday-preview"><span class="holiday-swatches" aria-hidden="true"></span><span class="holiday-status" role="status"></span></div><label>Holiday particles <input type="checkbox" role="switch" id="kxHolidayParticlesToggle"></label><label>Seasonal background <input type="checkbox" role="switch" id="kxHolidayBackdrop"></label><p class="holiday-description">Your custom image or video wallpaper stays in place. Original effects and preferences are retained.</p>';
page.prepend(controls);select=controls.querySelector("select");for(const key of Object.keys(names)){const o=document.createElement("option");o.value=key;o.textContent=key==="off"?"Off / original":names[key];select.append(o)}
particles=controls.querySelector("#kxHolidayParticlesToggle");backdrop=controls.querySelector("#kxHolidayBackdrop");status=controls.querySelector(".holiday-status");swatches=controls.querySelector(".holiday-swatches");
layer=document.createElement("div");layer.id="kxHolidayParticles";layer.setAttribute("aria-hidden","true");layer.hidden=true;document.body.append(layer);
controls.addEventListener("change",()=>{state={mode:valid.has(select.value)?select.value:"off",particles:particles.checked,backdrop:backdrop.checked};save();sync()});
panel?.querySelector("[data-reset]")?.addEventListener("click",()=>{state={...defaults};save();sync()});
for(const q of [reduce,mobile])q.addEventListener?.("change",sync);
document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("kx-holiday-paused",document.hidden);if(!document.hidden&&state.mode==="auto")sync()});
window.addEventListener("storage",e=>{if(e.key!==KEY)return;try{const n=JSON.parse(e.newValue||"{}");state={mode:valid.has(n.mode)?n.mode:"off",particles:n.particles!==false,backdrop:n.backdrop!==false};sync()}catch{}});
setInterval(()=>{if(state.mode==="auto"&&season()!==active)sync()},60000);sync()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
