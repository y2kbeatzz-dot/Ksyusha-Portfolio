'use strict';
const get = selector => document.querySelector(selector);
const canvas = get('#classic-canvas'), pen = canvas.getContext('2d');
const audio = get('audio'), video = get('video'), statusLine = get('#track');
const effects = ['Disco tiles','Rave lasers','Bass rings','Spectrum bars','Oscilloscope','Star tunnel','Aurora waves','Orbit sparks'];
let mode = 1, player = audio, context, analyser, bins, wave, objectUrl, demoUrl, version = 0;
const sources = new Map();
function pick(index) {
  mode = index;updateEditor();
  Array.from(get('.effects').children).forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
  Array.from(fxMenu.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i+8===index)));
  draw(performance.now());
}
effects.forEach((name,i) => {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => pick(i);
  get('.effects').append(button);
});
// Render an eight-beat drum and bass loop into a local PCM wave file.
function beat() {
  const rate = 22050, step = 60 / 128, count = Math.round(rate * step * 8);
  const buffer = new ArrayBuffer(44 + 2 * count), view = new DataView(buffer);
  function word(offset,s) { for(let j=0;j<s.length;j++) view.setUint8(offset+j,s.charCodeAt(j)); }
  word(0,'RIFF'); view.setUint32(4,36+count*2,true); word(8,'WAVEfmt ');
  view.setUint32(16,16,true); view.setUint16(20,1,true); view.setUint16(22,1,true);
  view.setUint32(24,rate,true); view.setUint32(28,rate*2,true); view.setUint16(32,2,true); view.setUint16(34,16,true);
  word(36,'data'); view.setUint32(40,count*2,true);
  for(let i=0;i<count;i++) {
    const t=i/rate, n=Math.floor(t/step), p=t%step, h=t%(step/2), noise=Math.random()*2-1;
    const kick=.58*Math.exp(-p*12)*Math.sin(2*Math.PI*(48*p+3*(1-Math.exp(-p*35))));
    const bass=.24*Math.sin(2*Math.PI*[55,55,65.41,49][n>>1]*h)*Math.min(1,h*150)*Math.exp(-h*11);
    const percussion=noise*(.14*Math.exp(-h*75)+(n%2)*.26*Math.exp(-p*26));
    view.setInt16(44+i*2,Math.tanh(kick+bass+percussion)*30000,true);
  }
  return URL.createObjectURL(new Blob([buffer],{type:'audio/wav'}));
}
async function start(file) {
  const token = ++version;resetStems();
  try {
    context ||= new AudioContext();
    const resume = context.resume();
    if(!analyser) {
      analyser = context.createAnalyser(); analyser.fftSize = 1024;
      analyser.connect(context.destination);
      bins = new Uint8Array(analyser.frequencyBinCount); wave = new Uint8Array(analyser.fftSize);
    }
    player.pause(); player.removeAttribute('src'); player.load();
    if(objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = file ? URL.createObjectURL(file) : null;
    const isVideo = file && (file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name));
    player = isVideo ? video : audio;
    audio.hidden = !!isVideo; video.hidden = !isVideo; video.controls = !!isVideo;
    canvas.style.opacity = isVideo ? '.68' : '1';
    if(!sources.has(player)) {
      const source=context.createMediaElementSource(player); source.connect(analyser); sources.set(player,source);
    }
    player.loop = !file; player.src = objectUrl || (demoUrl ||= beat());
    statusLine.textContent = file ? file.name : 'EDM beat · 128 BPM';
    await Promise.all([resume,player.play()]);
  } catch(error) {
    if(token === version) statusLine.textContent = 'Playback could not start. Try the player’s play button or choose another file.';
  }
}
get('#demo').onclick = () => start(null);
get('input[type=file]').onchange = event => { const file=event.target.files[0]; if(file) start(file); event.target.value=''; };
function drawClassic(now) {
  const width=canvas.clientWidth, height=canvas.clientHeight, scale=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.round(width*scale) || canvas.height!==Math.round(height*scale)) {
    canvas.width=Math.round(width*scale); canvas.height=Math.round(height*scale);
  }
  pen.setTransform(scale,0,0,scale,0,0); pen.clearRect(0,0,width,height);
  if(analyser) { analyser.getByteFrequencyData(bins); analyser.getByteTimeDomainData(wave); }
  const active=!player.paused, t=active?player.currentTime:0, gain=Number(get('#intensity').value)/100;
  const energy=i=>active?(bins[i%bins.length]/255)*gain:0;
  const bass=energy(2), cx=width/2, cy=height/2, size=Math.min(cx,cy);
  const color=(i,alpha=1)=>'hsla('+((157+i*3+t*9)%360)+',85%,65%,'+alpha+')';
  function line(x,y,ex,ey){pen.beginPath();pen.moveTo(x,y);pen.lineTo(ex,ey);pen.stroke();}
  function circle(x,y,r,fill){pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);if(fill)pen.fill();else pen.stroke();}
  for(let i=0;i<64;i++) {
    const f=i/64, e=energy(1+Math.floor(f*f*400)), angle=i*2.39996+t*.24;
    pen.lineWidth=1.5+3*e;pen.strokeStyle=color(i,.45+e*.5);pen.fillStyle=color(i,.55+e*.4);
    switch(mode) {
      case 0: { const w=width/8,h=height/8;pen.fillStyle=color(i,.09+.7*e);pen.fillRect((i%8)*w+2,Math.floor(i/8)*h+2,w-4,h-4);break; }
      case 1: if(i%4===0){const x=cx+Math.sin(angle+bass)*width*.65;line(i%8?0:width,height,x,0);}break;
      case 2: if(i%5===0) circle(cx,cy,size*(.06+f*(1+bass*.45)),false);break;
      case 3: {const h=height*(.025+.86*e);pen.fillRect(f*width,height-h,width/70,h);break;}
      case 4: {const sample=j=>active?(wave[Math.min(j*16,1023)]-128)/128:0;line(f*width,cy+sample(i)*cy*gain,(i+1)*width/64,cy+sample(i+1)*cy*gain);break;}
      case 5: {const r=((f+t*.26)%1)**2*width;const x=Math.cos(i*37),y=Math.sin(i*37);line(cx+x*r,cy+y*r,cx+x*r*(1.08+bass),cy+y*r*(1.08+bass));break;}
      case 6: if(i%8===0){pen.beginPath();for(let x=0;x<=width+6;x+=6){const y=height*(.24+f*.55)+Math.sin(x/width*8+f*6+t)*size*(.13+e);if(x===0)pen.moveTo(x,y);else pen.lineTo(x,y);}pen.stroke();}break;
      case 7: {const r=size*(.18+.72*f);circle(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r,2+e*9,true);break;}
    }
  }
}
const fxCanvas=get('#fx'),stage=get('.stage');
const names=['Laser Cathedral','Liquid Chrome','Neon Transit','Prism Bloom','Spiral Nebula','Silk Aurora','Laser Canopy','Moving Heads','Kick Fracture','Signal Noise','Chevron Chase','Cryo Jets','Laser Harp','CRT Storm','Confetti Drop','Floor Cannons','Neon Runway','Crossfire'];
const gl=fxCanvas.getContext('webgl',{alpha:false,antialias:false});
function buildRenderer(){
 if(!gl) return null;
 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,'attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'],[gl.FRAGMENT_SHADER,"precision highp float;\nuniform vec2 resolution;\nuniform vec3 music;\nuniform float clock;\nuniform float hue;\nuniform int scene;\nconst float PI=3.14159265;\nmat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}\nfloat cloud(vec2 p){float s=0.,w=.54;for(int i=0;i<4;i++){s+=w*noise(p);p=rot(.64)*p*2.03+7.;w*=.5;}return s;}\nvec3 palette(float x){return .55+.45*cos(6.283*(x+vec3(.04,.32,.57)));}\nfloat glow(float d,float k){return exp(-abs(d)*k);}\nvoid main(){\n vec2 p=(2.*gl_FragCoord.xy-resolution)/resolution.y;\n float t=clock,b=music.x,m=music.y,h=music.z,r=length(p),a=atan(p.y,p.x+.00001);\n vec3 c=vec3(.009,.022,.034);\n if(scene==0){ // light shafts scattering in drifting fog\n  float fog=cloud(p*2.+vec2(t*.14,t*.08));\n  for(int i=0;i<9;i++){float j=float(i),side=mod(j,2.)*2.-1.;\n   vec2 v=p-vec2(side*1.25,-.88);\n   float beam=atan(v.x,max(.002,v.y))+.55*side+sin(t*.47+j*2.4)*(.47+m*.33);\n   c+=palette(j*.09+t*.018)*(.62*glow(beam,95.)+(.12+b*.25)*glow(beam,15.))*(.28+fog)*smoothstep(0.,.23,v.y);\n  }\n  c+=vec3(.06,.025,.11)*fog;\n }else if(scene==1){ // flowing metallic contours\n  vec2 q=p*1.45;float n=cloud(q+vec2(cloud(q+vec2(t*.14,0.)),cloud(q-vec2(0.,t*.12)))* (2.7+m));\n  float ridge=sin(n*(27.+b*4.)+p.y*2.);\n  c+=mix(vec3(.015,.14,.16),vec3(.62,.98,.75),pow(.5+.5*ridge,5.))*(.43+n)+vec3(.83,.59,.91)*glow(ridge-.8,22.)*(.58+h);\n }else if(scene==2){ // perspective tunnel with luminous ribs\n  float z=1./max(.035,r*(1.+b*.12)),ang=a+.26*sin(z*.65+t*.4);\n  vec2 cell=fract(vec2(ang*8./PI,z*.9-t*.64))-.5;\n  float seam=min(.5-abs(cell.x),.5-abs(cell.y));\n  c+=palette(z*.05+ang*.12+t*.025)*(.13+glow(seam,31.)*(1.+h))*smoothstep(.04,.44,r);\n }else if(scene==3){ // folded crystal facets\n  vec2 q=r*vec2(cos(abs(mod(a+t*.12,PI/3.)-PI/6.)),sin(abs(mod(a+t*.12,PI/3.)-PI/6.)));\n  for(int i=0;i<5;i++){q=abs(rot(.53+m*.12)*q)-vec2(.46+b*.08,.24);q*=1.54;\n   float d=abs(q.x+.33*q.y);c+=palette(float(i)*.17+.09*t)*(.24*glow(d,9.)+.64*glow(d,70.));}\n }else if(scene==4){ // spiral galaxy and parallax dust\n  float arm=a-r*4.+t*.18, dust=cloud(p*3.+t*.05);\n  float ribbon=exp(-abs(sin(arm*2.))*3.8)*exp(-r*1.25);\n  c+=mix(vec3(.56,.14,.91),vec3(.04,.77,.93),dust)*(ribbon*(1.+m)+dust*.23);\n  c+=vec3(1.,.72,.43)*exp(-r*(9.-3.*b));\n  for(int i=0;i<3;i++){vec2 q=rot(t*.015*float(i+1))*p*(24.+float(i)*18.);vec2 cell=floor(q);\n   float seed=hash(cell+float(i));vec2 v=fract(q)-vec2(seed,hash(cell+19.));c+=vec3(.72,.85,1.)*step(.77,seed)*exp(-dot(v,v)*170.)*(.34+h);}\n }else if(scene==5){ // moving interference sheets\n  for(int i=0;i<7;i++){float j=float(i),y=.19*sin(p.x*2.+t*.55+j*.49)+(.21+b*.16)*sin(p.x*3.1-t*.38+j*.32)+.08*j-.24;\n   float d=p.y-y-.09*sin(p.x*7.+j+m*2.);c+=palette(.27+j*.028+t*.018)*(.25*glow(d,23.)+(.53+h)*glow(d,125.));}\n }else{\n  // Stage in audience coordinates. The back wall sits behind the lighting rig.\n  vec2 uv=p;float haze=cloud(uv*2.+vec2(t*.17,0.));int cue=scene-6;\n  vec2 wall=vec2(abs(uv.x)-1.13,abs(uv.y-.04)-.53);\n  float mask=1.-smoothstep(-.02,.012,max(wall.x,wall.y));\n  vec2 pixel=floor(uv*vec2(75.,54.));float dots=.4+.6*glow(length(fract(uv*vec2(75.,54.))-.5),3.);\n  float pat=.5+.5*sin(length(uv)*16.-t*3.+sin(a*4.)*2.);\n  if(cue==2||cue==8)pat=step(.51,noise(floor(uv*vec2(13.,6.))+floor(t*(1.+b))))*(.45+b);\n  if(cue==3||cue==7)pat=noise(pixel+floor(t*12.))*(.28+h)+.43*glow(uv.y-fract(t*.35)+.5,24.);\n  if(cue==4||cue==10)pat=glow(fract(abs(uv.x)*2.+uv.y-t*.4)-.5,10.);\n  c+=mask*dots*palette(pat*.33+t*.034+float(cue)*.07)*(.12+pat*.67);\n  c+=vec3(.1,.15,.24)*glow(max(wall.x,wall.y),100.);\n  for(int i=0;i<10;i++){\n   float j=float(i),x=(j-4.5)*.28;\n   bool floorRig=cue==5||cue==9;\n   vec2 origin=vec2(x,floorRig?-.54:.69+.07*cos(x*2.));\n   vec2 v=uv-origin;float depth=floorRig?v.y:-v.y;\n   float sweep=sin(t*.78+j*.62)*(.48+m*.33);\n   if(cue==0||cue==6)sweep=(j-4.5)*.14+sin(t*.57)*.45;\n   if(cue==1||cue==11)sweep=sin(t*.91+mod(j,2.)*PI)*.72;\n   float d=abs(v.x-depth*sweep);\n   float cone=.012+max(depth,0.)*(cue==0||cue==6?.016:.10);\n   float beam=exp(-d/max(.001,cone))*smoothstep(0.,.06,depth)*exp(-max(depth,0.)*.69);\n   float chase=.48+.52*pow(.5+.5*cos(j*1.6-t*3.),3.);\n   c+=palette(j*.047+float(cue)*.089+t*.012)*(beam*(.30+haze*.94)*chase*(.65+m)+glow(length(v),110.)*(.6+h));\n  }\n  if(cue==3||cue==7)c+=vec3(.5,.7,.9)*noise(gl_FragCoord.xy+floor(t*18.))*(.045+h*.1);\n  if(cue==5||cue==10){vec2 jet=vec2(fract(uv.x*2.+.5)-.5,uv.y+.57);c+=vec3(.54,.89,1.)*exp(-abs(jet.x)*13.)*exp(-abs(jet.y)*4.)*haze*(.45+b*2.);}\n  if(cue==8||cue==9){vec2 dust=uv*20.+vec2(t*.5,t*2.);float speck=hash(floor(dust));c+=palette(speck)*step(.94,speck)*glow(length(fract(dust)-.5),12.)*(.55+h);}\n  // Foreground heads and raised arms mask the stage light.\n  for(int row=0;row<2;row++){float k=float(row),xx=uv.x*(8.+k*2.)+k*.63,id=floor(xx),seed=hash(vec2(id,k));\n   float y=-.91+.12*seed-k*.05+.022*sin(t*2.+id)*b;\n   float head=length(vec2((fract(xx)-.5)*.17,uv.y-y));\n   float crowd=max(1.-smoothstep(.048,.056,head),1.-smoothstep(y-.10,y-.078,uv.y+abs(fract(xx)-.5)*.07));\n   float arm=abs((fract(xx)-.5)*.17-(uv.y-y)*.22-.037);\n   if(seed>.74)crowd=max(crowd,(1.-smoothstep(.006,.013,arm))*step(y-.07,uv.y)*step(uv.y,y+.16));\n   c=mix(c,vec3(.009,.013,.024),crowd);\n  }\n }\n c=1.-exp(-c*1.55);c*=1.-.23*smoothstep(.35,1.9,r);c=mix(c,c.gbr,clamp(hue,0.,1.));c=mix(c,c.brg,clamp(hue-1.,0.,1.));gl_FragColor=vec4(pow(c,vec3(.86)),1.);\n}\n"]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
  gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const [res,scene,time,music]=['resolution','scene','clock','music'].map(key=>gl.getUniformLocation(program,key));
 const hueLoc=gl.getUniformLocation(program,'hue');
 return function render(w,h,index,t,levels,shift=0){
  if(fxCanvas.width!==w||fxCanvas.height!==h){fxCanvas.width=w;fxCanvas.height=h;}
  gl.viewport(0,0,w,h);gl.uniform1f(hueLoc,shift);gl.uniform2f(res,w,h);gl.uniform1i(scene,index);gl.uniform1f(time,t);gl.uniform3fv(music,levels);gl.drawArrays(gl.TRIANGLES,0,3);
 };
}
const stemNames=['bass','drums','vocals','other'];
const envelopes=new Map(),routes=new Map();
let downbeat=0,taps=[],sourceEpoch=0;
const defaultRoute=()=>({mix:true,gains:[1,1,1,1],enabled:[false,false,false,false],hue:0,speed:1});
function route(id){if(!routes.has(id))routes.set(id,defaultRoute());return routes.get(id);}
function selectedLayer(){return get('#editLayer').value==='overlay'&&get('#overlay').value!==''?Number(get('#overlay').value)+8:mode;}
function updateEditor(){
 const cfg=route(selectedLayer());get('#useMix').checked=cfg.mix;get('#hue').value=cfg.hue;get('#speed').value=cfg.speed;
 stemNames.forEach((key,i)=>{get('#on-'+key).checked=cfg.enabled[i];get('#gain-'+key).value=cfg.gains[i];});
}
function resetStems(){
 sourceEpoch++;envelopes.clear();downbeat=0;taps=[];
 document.querySelectorAll('.stem-file').forEach(input=>{input.value='';});
 stemNames.forEach(key=>get('#status-'+key).textContent='No file');
}
function envelope(buffer){
 const rate=50,hop=Math.max(1,Math.round(buffer.sampleRate/rate)),data=new Float32Array(Math.ceil(buffer.length/hop));
 for(let ch=0;ch<buffer.numberOfChannels;ch++){const samples=buffer.getChannelData(ch);
  for(let i=0;i<samples.length;i+=4)data[Math.floor(i/hop)]+=samples[i]*samples[i];
 }
 for(let j=0;j<data.length;j++)data[j]=Math.min(2,4*Math.sqrt(data[j]*4/(hop*buffer.numberOfChannels)));
 return {data,rate:buffer.sampleRate/hop};
}
stemNames.forEach((key,i)=>{
 const row=document.createElement('div');row.className='stem-row';
 row.innerHTML='<label><input type="checkbox" id="on-'+key+'"> '+key+'</label><label>Gain <input type="range" min="0" max="3" step=".05" value="1" id="gain-'+key+'"></label><label class="upload">Load stem<input class="stem-file" type="file" accept="audio/*"></label><small id="status-'+key+'">No file</small>';
 get('#stems').append(row);
 get('#on-'+key).onchange=e=>{route(selectedLayer()).enabled[i]=e.target.checked;draw(performance.now());};
 get('#gain-'+key).oninput=e=>{route(selectedLayer()).gains[i]=Number(e.target.value);draw(performance.now());};
 let revision=0;
 row.querySelector('.stem-file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  const epoch=sourceEpoch,rev=++revision;
  const target=route(selectedLayer());get('#status-'+key).textContent='Reading…';
  try{const decoder=new OfflineAudioContext(1,1,22050);const decoded=await decoder.decodeAudioData(await file.arrayBuffer());
   if(epoch!==sourceEpoch||rev!==revision)return;
   envelopes.set(key,envelope(decoded));target.enabled[i]=true;target.mix=false;
   get('#status-'+key).textContent=file.name;updateEditor();draw(performance.now());
  }catch{if(epoch===sourceEpoch&&rev===revision)get('#status-'+key).textContent='Could not read file';}
 };
});
function routed(id,base,time){
 const cfg=route(id),out=cfg.mix?base.slice():[0,0,0],gain=Number(get('#intensity').value)/100;
 const weights=[[1,.3,.15],[.8,.55,.85],[.3,1,.6],[.55,.65,.85]];
 stemNames.forEach((key,i)=>{const env=envelopes.get(key);if(!env||!cfg.enabled[i]||player.paused)return;
  const v=(env.data[Math.floor(time*env.rate)]||0)*cfg.gains[i]*gain;
  weights[i].forEach((w,j)=>out[j]+=v*w);
 });return out.map(x=>Math.min(2,x));
}
function syncTime(time){
 if(!get('#sync').checked)return time;
 const bpm=Math.max(40,Math.min(260,Number(get('#bpm').value)||128));
 return (time-downbeat)*bpm/60*Number(get('#division').value);
}
get('#align').onclick=()=>{downbeat=player.currentTime;draw(performance.now());};
get('#tap').onclick=()=>{const now=performance.now();if(taps.length&&now-taps.at(-1)>1800)taps=[];taps.push(now);taps=taps.slice(-8);
 if(taps.length>1)get('#bpm').value=Math.round(Math.max(40,Math.min(260,60000*(taps.length-1)/(now-taps[0]))));
 downbeat=player.currentTime;get('#sync').checked=true;};
get('#useMix').onchange=e=>route(selectedLayer()).mix=e.target.checked;
for(const key of ['hue','speed'])get('#'+key).oninput=e=>{route(selectedLayer())[key]=Number(e.target.value);draw(performance.now());};
get('#editLayer').onchange=updateEditor;
get('#overlay').onchange=()=>{updateEditor();draw(performance.now());};

const renderFX=buildRenderer();
function levels(){
 if(!analyser||player.paused)return [0,0,0];
 analyser.getByteFrequencyData(bins);
 const gain=Number(get('#intensity').value)/100;
 function band(low,high){
  const step=context.sampleRate/analyser.fftSize, start=Math.ceil(low/step), end=Math.min(bins.length,Math.ceil(high/step));
  let sum=0;for(let i=start;i<end;i++)sum+=bins[i]*bins[i];
  return Math.sqrt(sum/Math.max(1,end-start))/255*gain*1.65;
 }
 return [band(35,180),band(180,2400),band(2400,12000)];
}
function draw(now){
 if(!renderFX||mode<8){fxCanvas.hidden=true;canvas.hidden=false;drawClassic(now);return;}
 canvas.hidden=true;fxCanvas.hidden=false;
 const w=stage.clientWidth,h=stage.clientHeight,s=Math.min(devicePixelRatio,1440/Math.max(1,w),900/Math.max(1,h));
 const width=Math.max(1,Math.round(w*s)),height=Math.max(1,Math.round(h*s)),at=player.currentTime;
 const clock=player.currentSrc?syncTime(at):1.1,base=levels();
 function paint(id){const cfg=route(id);renderFX(width,height,id-8,clock*cfg.speed,routed(id,base,at),cfg.hue);}
 paint(mode);
 if(get('#overlay').value!==''){
  const alpha=Number(get('#blend').value);gl.enable(gl.BLEND);gl.blendColor(0,0,0,alpha);
  gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);paint(Number(get('#overlay').value)+8);gl.disable(gl.BLEND);
 }
 fxCanvas.style.mixBlendMode=video.hidden?'normal':'screen';
 fxCanvas.style.opacity=video.hidden?'1':'.84';
}
const fxMenu=get('#shader-menu');
if(renderFX){
 names.forEach((name,i)=>{
  get('#overlay').add(new Option(name,String(i)));
  renderFX(192,96,i,1.1,[.35,.24,.19]);
  const button=document.createElement('button'),img=document.createElement('img');
  img.alt='';img.src=fxCanvas.toDataURL();button.append(img,document.createTextNode(name));
  button.onclick=()=>pick(i+8);fxMenu.append(button);
 });
}else{get('#classic').open=true;fxMenu.hidden=true;}
const full=get('#full');
function syncFull(){full.textContent=(document.fullscreenElement||stage.classList.contains('expanded'))?'Exit fullscreen':'Fullscreen';}
function leaveFull(){stage.classList.remove('expanded');syncFull();}
full.onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return;}
 if(stage.classList.contains('expanded')){leaveFull();return;}
 try{await stage.requestFullscreen();}catch{stage.classList.add('expanded');}syncFull();
};
document.addEventListener('fullscreenchange',syncFull);
document.addEventListener('keydown',e=>{if(e.key==='Escape')leaveFull();});

let frame=0;
function animate(now){draw(now);frame=player.paused?0:requestAnimationFrame(animate);}
for(const media of [audio,video]) media.addEventListener('playing',()=>{if(!frame)frame=requestAnimationFrame(animate);});
get('#intensity').oninput=()=>draw(performance.now());
new ResizeObserver(()=>draw(performance.now())).observe(stage);
pick(renderFX?14:mode);
