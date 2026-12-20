(() => {
 "use strict";
 const open=document.getElementById("kxRitualOpen"),dialog=document.getElementById("kxRitual");
 if(!open||!dialog||typeof dialog.showModal!=="function")return;
 const close=document.getElementById("kxRitualClose"), status=document.getElementById("kxRitualStatus");
 const reward=document.getElementById("kxRitualReward"), choices=[...dialog.querySelectorAll("[data-ritual-sigil]")];
 const order=["star","thorn","heart"];
 let step=0;
 function reset(message){
  step=0;reward.hidden=true;dialog.classList.remove("kx-ritual-unsealed");
  for(const button of choices) button.classList.remove("is-lit");
  status.textContent=message;
 }
 open.addEventListener("click",()=>{if(dialog.open)return;reset("The seal is closed.");dialog.showModal();close.focus()});
 close.addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener("close",()=>open.focus());
 for(const button of choices) button.addEventListener("click",()=>{
  if(step>=order.length)return;
  if(button.dataset.ritualSigil!==order[step]){reset("The marks fade. Try the star first.");return}
  button.classList.add("is-lit");step++;
  if(step===order.length){reward.hidden=false;dialog.classList.add("kx-ritual-unsealed");status.textContent="The seal is open."}
  else status.textContent=step+" of "+order.length+" marks lit.";
 });
})();
