'use strict';
const get = selector => document.querySelector(selector);
const canvas = get('#classic-canvas'), pen = canvas.getContext('2d');
const audio = get('audio'), video = get('video'), statusLine = get('#track');
const effects = ['Disco tiles','Rave lasers','Bass rings','Spectrum bars','Oscilloscope','Star tunnel','Aurora waves','Orbit sparks'];
let mode = 1, player = audio, context, analyser, bins, wave, objectUrl, demoUrl, version = 0;
const sources = new Map();
function pick(index) {
  mode = index;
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
  const token = ++version;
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
const names=['Laser Cathedral','Liquid Chrome','Neon Transit','Prism Bloom','Spiral Nebula','Silk Aurora'];
const gl=fxCanvas.getContext('webgl',{alpha:false,antialias:false});
function buildRenderer(){
 if(!gl) return null;
 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,'attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'],[gl.FRAGMENT_SHADER,"precision highp float;\nuniform vec2 resolution;\nuniform vec3 music;\nuniform float clock;\nuniform int scene;\nconst float PI=3.14159265;\nmat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}\nfloat cloud(vec2 p){float s=0.,w=.54;for(int i=0;i<4;i++){s+=w*noise(p);p=rot(.64)*p*2.03+7.;w*=.5;}return s;}\nvec3 palette(float x){return .55+.45*cos(6.283*(x+vec3(.04,.32,.57)));}\nfloat glow(float d,float k){return exp(-abs(d)*k);}\nvoid main(){\n vec2 p=(2.*gl_FragCoord.xy-resolution)/resolution.y;\n float t=clock,b=music.x,m=music.y,h=music.z,r=length(p),a=atan(p.y,p.x+.00001);\n vec3 c=vec3(.009,.022,.034);\n if(scene==0){ // light shafts scattering in drifting fog\n  float fog=cloud(p*2.+vec2(t*.14,t*.08));\n  for(int i=0;i<9;i++){float j=float(i),side=mod(j,2.)*2.-1.;\n   vec2 v=p-vec2(side*1.25,-.88);\n   float beam=atan(v.x,max(.002,v.y))+.55*side+sin(t*.47+j*2.4)*(.47+m*.33);\n   c+=palette(j*.09+t*.018)*(.62*glow(beam,95.)+(.12+b*.25)*glow(beam,15.))*(.28+fog)*smoothstep(0.,.23,v.y);\n  }\n  c+=vec3(.06,.025,.11)*fog;\n }else if(scene==1){ // flowing metallic contours\n  vec2 q=p*1.45;float n=cloud(q+vec2(cloud(q+vec2(t*.14,0.)),cloud(q-vec2(0.,t*.12)))* (2.7+m));\n  float ridge=sin(n*(27.+b*4.)+p.y*2.);\n  c+=mix(vec3(.015,.14,.16),vec3(.62,.98,.75),pow(.5+.5*ridge,5.))*(.43+n)+vec3(.83,.59,.91)*glow(ridge-.8,22.)*(.58+h);\n }else if(scene==2){ // perspective tunnel with luminous ribs\n  float z=1./max(.035,r*(1.+b*.12)),ang=a+.26*sin(z*.65+t*.4);\n  vec2 cell=fract(vec2(ang*8./PI,z*.9-t*.64))-.5;\n  float seam=min(.5-abs(cell.x),.5-abs(cell.y));\n  c+=palette(z*.05+ang*.12+t*.025)*(.13+glow(seam,31.)*(1.+h))*smoothstep(.04,.44,r);\n }else if(scene==3){ // folded crystal facets\n  vec2 q=r*vec2(cos(abs(mod(a+t*.12,PI/3.)-PI/6.)),sin(abs(mod(a+t*.12,PI/3.)-PI/6.)));\n  for(int i=0;i<5;i++){q=abs(rot(.53+m*.12)*q)-vec2(.46+b*.08,.24);q*=1.54;\n   float d=abs(q.x+.33*q.y);c+=palette(float(i)*.17+.09*t)*(.24*glow(d,9.)+.64*glow(d,70.));}\n }else if(scene==4){ // spiral galaxy and parallax dust\n  float arm=a-r*4.+t*.18, dust=cloud(p*3.+t*.05);\n  float ribbon=exp(-abs(sin(arm*2.))*3.8)*exp(-r*1.25);\n  c+=mix(vec3(.56,.14,.91),vec3(.04,.77,.93),dust)*(ribbon*(1.+m)+dust*.23);\n  c+=vec3(1.,.72,.43)*exp(-r*(9.-3.*b));\n  for(int i=0;i<3;i++){vec2 q=rot(t*.015*float(i+1))*p*(24.+float(i)*18.);vec2 cell=floor(q);\n   float seed=hash(cell+float(i));vec2 v=fract(q)-vec2(seed,hash(cell+19.));c+=vec3(.72,.85,1.)*step(.77,seed)*exp(-dot(v,v)*170.)*(.34+h);}\n }else{ // moving interference sheets\n  for(int i=0;i<7;i++){float j=float(i),y=.19*sin(p.x*2.+t*.55+j*.49)+(.21+b*.16)*sin(p.x*3.1-t*.38+j*.32)+.08*j-.24;\n   float d=p.y-y-.09*sin(p.x*7.+j+m*2.);c+=palette(.27+j*.028+t*.018)*(.25*glow(d,23.)+(.53+h)*glow(d,125.));}\n }\n c=1.-exp(-c*1.55);c*=1.-.23*smoothstep(.35,1.9,r);gl_FragColor=vec4(pow(c,vec3(.86)),1.);\n}\n"]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
  gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const [res,scene,time,music]=['resolution','scene','clock','music'].map(key=>gl.getUniformLocation(program,key));
 return function render(w,h,index,t,levels){
  if(fxCanvas.width!==w||fxCanvas.height!==h){fxCanvas.width=w;fxCanvas.height=h;}
  gl.viewport(0,0,w,h);gl.uniform2f(res,w,h);gl.uniform1i(scene,index);gl.uniform1f(time,t);gl.uniform3fv(music,levels);gl.drawArrays(gl.TRIANGLES,0,3);
 };
}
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
 renderFX(Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)),mode-8,player.paused?1.1:player.currentTime,levels());
 fxCanvas.style.mixBlendMode=video.hidden?'normal':'screen';
 fxCanvas.style.opacity=video.hidden?'1':'.84';
}
const fxMenu=get('#shader-menu');
if(renderFX){
 names.forEach((name,i)=>{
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
pick(renderFX?8:mode);
