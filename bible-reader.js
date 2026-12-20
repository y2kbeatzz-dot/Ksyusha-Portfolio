(() => {
 "use strict";
 const byId=id=>document.getElementById(id);
 const open=byId("kxBibleOpen"), reader=byId("kxBibleReader");
 if(!open||!reader||typeof reader.showModal!=="function")return;
 const chapel=byId("kxChapel"), book=byId("kxBibleBook"), chapter=byId("kxBibleChapter");
 const prev=byId("kxBiblePrev"),next=byId("kxBibleNext"),play=byId("kxBiblePlay"),stop=byId("kxBibleStop");
 const page=byId("kxBiblePage"),heading=byId("kxBibleHeading"),verseHost=byId("kxBibleVerses"),status=byId("kxBibleStatus");
 const synth=window.speechSynthesis, speakable=!!synth&&typeof SpeechSynthesisUtterance==="function";
 const key="kx-chapel-bible-v1", data="assets/kjv/";
 const cache=new Map();
 let manifest=null,listPromise, controller=null, generation=0, speechRun=0,speaking=false,pageReady=false,activeUtterance=null;
 let current={book:"19",chapter:119,verses:[]};
 const title=()=>manifest?.find(b=>b.number===current.book)?.title||"";
 const at=()=>manifest?.findIndex(b=>b.number===book.value)??-1;
 function last(){return manifest?.[at()]?.chapters||1}
 function clearMarked(){
  const marked=verseHost.querySelector("[data-speaking]");if(marked)marked.removeAttribute("data-speaking");
 }
 function controls(){
  prev.disabled=!pageReady||(at()===0&&Number(chapter.value)===1);
  next.disabled=!pageReady||(at()===manifest.length-1&&Number(chapter.value)===last());
  play.disabled=!speakable||!pageReady||speaking;stop.disabled=!speaking;
 }
 function endSpeech(){
  speechRun++;
  if(speaking||activeUtterance)synth?.cancel();
  activeUtterance=null;speaking=false;clearMarked();controls();
 }
 function chapterOptions(value){
  chapter.replaceChildren(...Array.from({length:last()},(_,i)=>new Option(String(i+1),String(i+1))));
  chapter.value=String(Math.max(1,Math.min(Number(value)||1,last())));
 }
 async function getManifest(){
  if(manifest)return manifest;
  try{
   listPromise||=fetch(data+"books.json").then(r=>{if(!r.ok)throw Error("Could not load book list.");return r.json()});
   manifest=await listPromise;
   return manifest;
  }catch(e){listPromise=null;throw e}
 }
 async function getBook(number,signal){
  if(cache.has(number))return cache.get(number);
  const r=await fetch(data+number+".json.gz",{signal});
  if(!r.ok)throw Error("Could not load that book.");
  const bytes=new Uint8Array(await r.arrayBuffer());
  let raw=bytes;
  if(bytes[0]===0x1f&&bytes[1]===0x8b){
   if(typeof DecompressionStream!=="function")throw Error("This browser can’t open the on-site edition.");
   raw=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  }
  const chapters=await new Response(raw).json();
  cache.set(number,chapters);if(cache.size>5)cache.delete(cache.keys().next().value);
  return chapters;
 }
 async function render(){
  endSpeech();pageReady=false;controls();
  controller?.abort();controller=new AbortController();
  const run=++generation,number=book.value,n=Number(chapter.value);
  const ref=manifest[at()].title+" "+n;
  heading.textContent=ref;
  status.textContent="Loading chapter…";verseHost.replaceChildren();page.scrollTop=0;
  try{
   const chapters=await getBook(number,controller.signal);if(run!==generation||!reader.open)return;
   const verses=chapters[n-1];if(!Array.isArray(verses)||!verses.length)throw Error("Could not load that chapter.");
   const frag=document.createDocumentFragment();
   verses.forEach((text,i)=>{
    const p=document.createElement("p");p.dataset.verse=String(i+1);
    const mark=document.createElement("sup");mark.textContent=String(i+1);mark.setAttribute("aria-label","Verse "+String(i+1));
    p.append(mark,document.createTextNode(" "+text));frag.append(p)
   });
   verseHost.append(frag);current={book:number,chapter:n,verses};pageReady=true;controls();
   status.textContent=speakable?"":"Read aloud is unavailable in this browser.";
   try{localStorage.setItem(key,JSON.stringify([number,n]))}catch{}
  }catch(e){if(run!==generation||e.name==="AbortError")return;status.textContent=e.message+" You can use the full-text link below.";controls()}
 }
 function changeChapter(step){
  let i=at(),n=Number(chapter.value)+step;
  if(n<1){if(i===0)return;i--;n=manifest[i].chapters}
  else if(n>last()){if(i===manifest.length-1)return;i++;n=1}
  book.value=manifest[i].number;chapterOptions(n);void render();
 }
 function playChapter(){
  if(!pageReady||!speakable||speaking)return;
  const verses=current.verses,run=++speechRun;
  speaking=true;controls();status.textContent="Reading "+title()+" "+current.chapter+" aloud.";
  function say(i){
   if(run!==speechRun||!reader.open)return;
   if(i>=verses.length){endSpeech();status.textContent="Chapter finished.";return}
   clearMarked();
   const p=verseHost.children[i];
   if(p){
    p.setAttribute("data-speaking","");
    const bounds=page.getBoundingClientRect(),line=p.getBoundingClientRect();
    if(line.bottom>bounds.bottom||line.top<bounds.top)page.scrollTop+=line.top-bounds.top-8;
   }
   const utterance=new SpeechSynthesisUtterance(verses[i]);utterance.lang="en-US";utterance.rate=.9;
   activeUtterance=utterance;
   utterance.onend=()=>{if(run===speechRun){activeUtterance=null;say(i+1)}};
   utterance.onerror=()=>{if(run!==speechRun)return;endSpeech();status.textContent="Read aloud couldn’t continue. Try again or check your device’s speech settings."};
   try{synth.speak(utterance)}catch{endSpeech();status.textContent="Read aloud couldn’t start on this device."}
  }
  synth.cancel();say(0);
 }
 open.addEventListener("click",async()=>{
  if(reader.open||document.body.dataset.look!=="angels")return;
  reader.showModal();status.textContent="Loading Bible…";
  try{
   const entries=await getManifest();if(!reader.open)return;
   if(!book.options.length){
    let saved=[current.book,current.chapter];try{const v=JSON.parse(localStorage.getItem(key));if(Array.isArray(v)&&v.length===2)saved=v}catch{}
    book.replaceChildren(...entries.map(e=>new Option(e.title,e.number)));
    book.value=entries.some(e=>e.number===saved[0])?saved[0]:"19";
    chapterOptions(saved[1]);book.disabled=false;chapter.disabled=false;
   }
   void render();
  }catch{status.textContent="Couldn’t load the book list. Reopen the reader to try again, or use the full-text link below."}
 });
 book.addEventListener("change",()=>{chapterOptions(1);void render()});
 chapter.addEventListener("change",()=>void render());
 prev.addEventListener("click",()=>changeChapter(-1));next.addEventListener("click",()=>changeChapter(1));
 play.addEventListener("click",playChapter);stop.addEventListener("click",()=>{endSpeech();status.textContent="Reading stopped.";play.focus()});
 byId("kxBibleClose").addEventListener("click",()=>reader.close());
 reader.addEventListener("close",()=>{generation++;controller?.abort();endSpeech();if(chapel?.open)open.focus({preventScroll:true})});
 document.addEventListener("kx-look-change",()=>{if(reader.open&&document.body.dataset.look!=="angels")reader.close()});
})();
