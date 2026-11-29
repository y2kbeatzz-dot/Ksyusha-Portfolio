'use strict';
const get = selector => document.querySelector(selector);
const canvas = get('canvas'), pen = canvas.getContext('2d');
const audio = get('audio'), video = get('video'), statusLine = get('#track');
const effects = ['Disco tiles','Rave lasers','Bass rings','Spectrum bars','Oscilloscope','Star tunnel','Aurora waves','Orbit sparks'];
let mode = 1, player = audio, context, analyser, bins, wave, objectUrl, demoUrl, version = 0;
const sources = new Map();
function pick(index) {
  mode = index;
  Array.from(get('.effects').children).forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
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
function draw(now) {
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
let frame=0;
function animate(now){draw(now);frame=player.paused?0:requestAnimationFrame(animate);}
for(const media of [audio,video]) media.addEventListener('playing',()=>{if(!frame)frame=requestAnimationFrame(animate);});
get('#intensity').oninput=()=>draw(performance.now());
new ResizeObserver(()=>draw(performance.now())).observe(canvas);
pick(mode);
