(() => {
 "use strict";
 const byId=id=>document.getElementById(id);
 const open=byId("kxRitualOpen"),dialog=byId("kxRitual");
 const close=byId("kxRitualClose"),status=byId("kxRitualStatus"),reward=byId("kxRitualReward");
 const chapter=byId("after-hours"),title=byId("kxAfterHoursTitle"),enter=byId("kxRitualEnter"),end=byId("kxRitualEnd");
 const tools=byId("kxHeroTools"),share=byId("kxShareDock");
 if(tools&&share)tools.append(share);
 if(!open||!dialog||!chapter||typeof dialog.showModal!=="function")return;
 const choices=[...dialog.querySelectorAll("[data-ritual-sigil]")],order=["star","thorn","heart"];
 let step=0,unsealed=false,jump=false;
 const label=open.lastElementChild;
 function setUnsealed(active){
  unsealed=active;document.body.toggleAttribute("data-after-hours",active);
  chapter.hidden=!active;label.textContent=active?"After Hours is open":"Hidden ritual";
 }
 function reset(message){
  step=0;reward.hidden=true;dialog.classList.remove("kx-ritual-unsealed");
  for(const button of choices)button.classList.remove("is-lit");
  status.textContent=message;
 }
 function visit(){title.focus({preventScroll:true});chapter.scrollIntoView({block:"start",behavior:"instant"})}
 open.addEventListener("click",()=>{
  if(document.body.dataset.look==="classic")return;
  if(unsealed){visit();return}
  if(dialog.open)return;
  reset("The seal is closed.");dialog.showModal();close.focus()
 });
 document.addEventListener("kx-look-change",()=>{if(document.body.dataset.look==="classic"&&dialog.open){jump=false;dialog.close()}});
 close.addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener("close",()=>{if(jump){jump=false;visit()}else if(document.body.dataset.look!=="classic")open.focus()});
 enter.addEventListener("click",()=>{jump=true;dialog.close()});
 end.addEventListener("click",()=>{setUnsealed(false);open.focus()});
 for(const button of choices)button.addEventListener("click",()=>{
  if(step>=order.length)return;
  if(button.dataset.ritualSigil!==order[step]){reset("The marks fade. Begin again.");return}
  button.classList.add("is-lit");step++;
  if(step===order.length){
   setUnsealed(true);reward.hidden=false;dialog.classList.add("kx-ritual-unsealed");
   status.textContent="The seal is open. The page has changed.";enter.focus()
  }else status.textContent=step+" of "+order.length+" marks lit.";
 });
})();
