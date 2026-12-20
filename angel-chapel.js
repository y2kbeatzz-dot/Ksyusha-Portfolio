(() => {
 "use strict";
 const byId=id=>document.getElementById(id);
 const door=byId("kxChapelOpen"),chapel=byId("kxChapel"),close=byId("kxChapelClose"),candle=byId("kxChapelCandle"),verse=byId("kxChapelVerse");
 if(!door||!chapel||typeof chapel.showModal!=="function")return;
 const isAngels=()=>document.body.dataset.look==="angels";
 function light(lit){
  chapel.toggleAttribute("data-lit",lit);
  verse.hidden=!lit;
  candle.setAttribute("aria-expanded",String(lit));
  candle.textContent=lit?"Put out the candle":"Light the candle";
 }
 door.addEventListener("click",()=>{if(isAngels()&&!chapel.open){light(false);chapel.showModal()}});
 close.addEventListener("click",()=>chapel.close());
 candle.addEventListener("click",()=>light(verse.hidden));
 chapel.addEventListener("click",e=>{if(e.target===chapel)chapel.close()});
 chapel.addEventListener("close",()=>{light(false);if(isAngels())door.focus({preventScroll:true})});
 document.addEventListener("kx-look-change",()=>{if(!isAngels()&&chapel.open)chapel.close()});
})();
