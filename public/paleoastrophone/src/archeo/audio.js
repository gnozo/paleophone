import {clamp,randomGenerator} from './core.js';

// All sources are synthesized locally. Grains use seeded, physically inspired material buffers.
export class SoundEngine {
  constructor(){this.ctx=null;this.buses=new Map();this.buffers=new Map();this.sources=new Set();this.pads=new Map();this.meters=new Map();this.activeVoices=0;this.recording=null;this.capture=null;this.workletReady=null;}
  async init(){
    if(!this.ctx){
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('Ce navigateur ne propose pas Web Audio.');
      this.ctx=new Audio({latencyHint:'interactive'});const c=this.ctx;
      this.input=c.createGain();this.input.gain.value=1.6;
      this.compressor=c.createDynamicsCompressor();this.compressor.threshold.value=-12;this.compressor.knee.value=12;this.compressor.ratio.value=4;this.compressor.attack.value=.005;this.compressor.release.value=.18;
      this.master=c.createGain();this.master.gain.value=.65*.95;this.input.connect(this.compressor);this.compressor.connect(this.master);this.master.connect(c.destination);
      this.reverb=c.createConvolver();const len=c.sampleRate*2.8,imp=c.createBuffer(2,len,c.sampleRate),r=randomGenerator(3841);
      for(let ch=0;ch<2;ch++){const a=imp.getChannelData(ch);let low=0;for(let i=0;i<len;i++){low=low*.55+(r()*2-1)*.45;a[i]=low*Math.pow(1-i/len,3)*.7;}}
      this.reverb.buffer=imp;const wet=c.createGain();wet.gain.value=.62;this.reverb.connect(wet);wet.connect(this.input);
      this.analyser=c.createAnalyser();this.analyser.fftSize=128;this.master.connect(this.analyser);
    }
    if(this.ctx.state!=='running')await this.ctx.resume();
    return this.ctx;
  }
  bus(layer){
    if(!this.ctx)return null;let b=this.buses.get(layer.id);if(b)return b;
    const c=this.ctx,gain=c.createGain(),dry=c.createGain(),send=c.createGain(),pan=c.createStereoPanner();
    const analyser=c.createAnalyser();analyser.fftSize=256;gain.connect(analyser);gain.connect(pan);pan.connect(dry);dry.connect(this.input);pan.connect(send);send.connect(this.reverb);b={gain,dry,send,pan,analyser};this.buses.set(layer.id,b);this.updateBus(layer);return b;
  }
  updateBus(layer,audible=true){if(!this.ctx)return;const b=this.buses.get(layer.id);if(!b)return;const t=this.ctx.currentTime;b.gain.gain.setTargetAtTime(audible?layer.volume*.63:0,t,.022);b.pan.pan.setTargetAtTime(layer.genome.pan||0,t,.05);b.dry.gain.setTargetAtTime(1-layer.genome.space*.2,t,.05);b.send.gain.setTargetAtTime(layer.genome.space*.8,t,.05);}
  removeBus(id){this.releasePad(id);const b=this.buses.get(id);if(!b)return;const t=this.ctx.currentTime;b.gain.gain.cancelScheduledValues(t);b.gain.gain.setTargetAtTime(0,t,.01);setTimeout(()=>Object.values(b).forEach(n=>n.disconnect()),350);this.buses.delete(id);this.meters.delete(id);}
  setMaster(v){if(this.ctx)this.master.gain.setTargetAtTime(clamp(v)*.95,this.ctx.currentTime,.03);}
  materialBuffer(genome){
    const key=genome.seed;if(this.buffers.has(key))return this.buffers.get(key);
    const c=this.ctx,length=Math.floor(c.sampleRate*1.8),buffer=c.createBuffer(1,length,c.sampleRate),a=buffer.getChannelData(0),r=randomGenerator(key);let low=0,mid=0,phase=0;
    const kind=genome.grainType;for(let i=0;i<length;i++){
      const t=i/c.sampleRate,noise=r()*2-1;low=low*.975+noise*.025;mid=mid*.65+noise*.35;
      if(kind==='glass'){a[i]=(.25*Math.sin(t*2*Math.PI*261.626)+.17*Math.sin(t*2*Math.PI*525)+.11*Math.sin(t*2*Math.PI*1371)+noise*.13)*(.55+.45*Math.sin(t*9)**2);}
      else if(kind==='wood'){const p=t%.113;a[i]=(Math.sin(p*2*Math.PI*181)*Math.exp(-p*48)+mid*.6)*.55;}
      else if(kind==='water'){phase+=2*Math.PI*(261.626+Math.sin(t*8)*160+low*600)/c.sampleRate;a[i]=Math.sin(phase)*(.16+Math.pow(Math.sin(t*13),8)*.5)+mid*.16;}
      else if(kind==='air'){a[i]=low*3+mid*.25+Math.sin(t*2*Math.PI*261.626)*.12;}
      else if(kind==='string'){a[i]=(.3*Math.sin(t*2*Math.PI*261.626)+.17*Math.sin(t*2*Math.PI*523.25)+.08*Math.sin(t*2*Math.PI*784.9)+noise*.08)*(.7+.3*Math.sin(t*17));}
      else if(kind==='pollen'){a[i]=(Math.sin(t*2*Math.PI*261.626+Math.sin(t*2*Math.PI*791)*2)*.35+mid*.4)*(.5+Math.sin(t*37)**4*.5);}
      else if(kind==='stone'){a[i]=(mid-low)*1.3+Math.sin(t*2*Math.PI*369)*.18+Math.sin(t*2*Math.PI*620)*.12;}
      else {const p=t%.19;a[i]=Math.sin(p*2*Math.PI*(105+160*Math.exp(-p*35)))*Math.exp(-p*19)*.5+low*.7;}
    }
    if(this.buffers.size>40)this.buffers.delete(this.buffers.keys().next().value);this.buffers.set(key,buffer);return buffer;
  }
  track(source){this.sources.add(source);source.addEventListener('ended',()=>{this.sources.delete(source);source.disconnect();},{once:true});return source;}
  trigger(layer,midi,when,duration,accent=1,bol=null){
    if(!this.ctx||this.ctx.state!=='running'||this.activeVoices>78||this.sources.size>1700)return;
    const c=this.ctx,g=layer.genome,time=Math.max(c.currentTime,when),freq=440*2**((midi-69)/12),b=this.bus(layer),rhythmic=layer.character==='rhythmic';
    const bass=bol&&['dha','dhin','ge'].includes(bol),dry=bol&&['ti','ra','ki','ka','kat','ta'].includes(bol);const attack=rhythmic?.003:g.attack,tail=rhythmic?(dry?.11:bass?.65:.3):clamp(duration*.76+g.decay*.35,.16,3.8),end=time+attack+tail;
    this.activeVoices++;const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(clamp(g.filter*(rhythmic?(dry?1.6:bass?.6:1):1),150,16000),time);filter.Q.value=g.resonance??.35;
    const env=c.createGain();env.gain.setValueAtTime(0,time);env.gain.linearRampToValueAtTime(.3*accent,time+attack);env.gain.exponentialRampToValueAtTime(.0001,end);filter.connect(env);env.connect(b.gain);
    const r=randomGenerator((g.seed+Math.round(time*371)+midi)>>>0);
    if(g.sine>.005){
      const osc=this.track(c.createOscillator()),level=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(rhythmic?freq*(bass?.7:dry?2:1.6):freq,time);if(rhythmic)osc.frequency.exponentialRampToValueAtTime(freq*(bass?.4:dry?1.5:1.2),time+.08);osc.detune.setValueAtTime((r()-.5)*g.drift,time);level.gain.value=g.sine*.88;osc.connect(level);level.connect(filter);osc.start(time);osc.stop(end+.015);osc.addEventListener('ended',()=>level.disconnect(),{once:true});
    }
    if(g.poly>.005){
      for(let j=0;j<3;j++){
        const osc=this.track(c.createOscillator()),level=c.createGain(),ratio=g.ratios[j];osc.type='sine';osc.frequency.setValueAtTime(freq*ratio,time);osc.detune.value=(r()-.5)*g.drift*2;level.gain.value=g.poly*(j===0?.46:.27/(j+1));osc.connect(level);level.connect(filter);
        if(j===0){const mod=this.track(c.createOscillator()),depth=c.createGain();mod.frequency.value=freq*(rhythmic?1.73:1.002+g.family*.11);depth.gain.setValueAtTime(freq*g.fm*.25,time);depth.gain.exponentialRampToValueAtTime(.01,end);mod.connect(depth);depth.connect(osc.frequency);mod.start(time);mod.stop(end);mod.addEventListener('ended',()=>depth.disconnect(),{once:true});}
        osc.start(time);osc.stop(end+.015);osc.addEventListener('ended',()=>level.disconnect(),{once:true});
      }
    }
    if(g.grain>.005){
      const buffer=this.materialBuffer(g),count=rhythmic?3:g.density;
      for(let j=0;j<count;j++){
        const source=this.track(c.createBufferSource()),grain=c.createGain(),offset=r()*(buffer.duration-.35),size=g.grainSize*(.6+r()*.8),start=time+j*Math.min(.055,tail/count),rate=clamp(freq/261.626*(.97+r()*.06),.15,8);source.buffer=buffer;source.playbackRate.value=rate;
        grain.gain.setValueAtTime(0,start);grain.gain.linearRampToValueAtTime(g.grain*(rhythmic?.38:.3)/Math.sqrt(count),start+size*.22);grain.gain.linearRampToValueAtTime(0,start+size);source.connect(grain);grain.connect(filter);source.start(start,offset);source.stop(start+size+.01);source.addEventListener('ended',()=>grain.disconnect(),{once:true});
      }
    }
    // A silent clock source releases graph nodes after the complete voice, including its grains.
    const cleanup=this.track(c.createConstantSource()),silent=c.createGain();silent.gain.value=0;cleanup.connect(silent);silent.connect(c.destination);cleanup.start(time);const cleanupEnd=Math.max(end,time+g.density*.055+g.grainSize*1.4+.03);cleanup.stop(cleanupEnd+.05);cleanup.addEventListener('ended',()=>{filter.disconnect();env.disconnect();silent.disconnect();this.activeVoices=Math.max(0,this.activeVoices-1);},{once:true});
  }

  level(id){const b=this.buses.get(id);if(!b)return 0;let data=this.meters.get(id);if(!data){data=new Float32Array(256);this.meters.set(id,data);}b.analyser.getFloatTimeDomainData(data);let sum=0;for(const v of data)sum+=v*v;return Math.sqrt(sum/data.length);}
  ensurePad(layer){if(this.pads.has(layer.id))return this.pads.get(layer.id);const c=this.ctx,b=this.bus(layer),filter=c.createBiquadFilter(),amp=c.createGain();filter.type='lowpass';filter.frequency.value=layer.genome.filter;filter.Q.value=.5;filter.connect(amp);amp.gain.value=0;amp.gain.setTargetAtTime(.7,c.currentTime,.6);amp.connect(b.gain);const voices=[];for(let j=0;j<12;j++){const osc=this.track(c.createOscillator()),gain=c.createGain();osc.type='sine';osc.frequency.value=220;gain.gain.value=0;osc.connect(gain);gain.connect(filter);osc.start();voices.push({osc,gain});}const p={voices,filter,amp,nextGrain:c.currentTime,counter:0,frame:null};this.pads.set(layer.id,p);return p;}
  updatePad(layer,frame){if(!this.ctx||this.ctx.state!=='running')return;const c=this.ctx,p=this.ensurePad(layer),g=layer.genome,t=c.currentTime,smooth=layer.pad?.smooth??3;if(!layer.pad?.freeze||!p.frame)p.frame=frame;frame=p.frame;p.filter.frequency.setTargetAtTime(g.filter,t,.18);p.filter.Q.setTargetAtTime(g.resonance??.5,t,.3);for(let j=0;j<p.voices.length;j++){const v=p.voices[j],pitch=frame.pitches[j%4],partial=Math.floor(j/4),ratio=partial===0?1:g.ratios[partial]||partial+1,f=clamp(440*2**((pitch-69)/12)*ratio,22,15000);v.osc.frequency.setTargetAtTime(f,t,smooth);v.osc.detune.setTargetAtTime(Math.sin(t*.11+j)*g.drift,t,1);const mix=partial===0?g.sine*.14:g.poly*.075/(partial+1),cloud=layer.texture==='cloud'?.4:1;v.gain.gain.setTargetAtTime(mix*cloud,t,.25);}const density=layer.texture==='cloud'?12:6,size=clamp(.18+g.grainSize*2,.2,.85),buffer=this.materialBuffer(g);p.nextGrain=Math.max(p.nextGrain,t-.015);while(p.nextGrain<t+.14){if(g.grain>.005&&this.sources.size<1500){const r=randomGenerator(g.seed+(p.counter++)),source=this.track(c.createBufferSource()),gain=c.createGain(),at=p.nextGrain;source.buffer=buffer;source.playbackRate.value=clamp(440*2**((frame.pitches[Math.floor(r()*frame.pitches.length)]-69)/12)/261.626,.18,5);source.loop=true;gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(g.grain*(layer.texture==='cloud'?.12:.075)/Math.sqrt(density*size),at+size*.5);gain.gain.linearRampToValueAtTime(0,at+size);source.connect(gain);gain.connect(p.filter);source.start(at,r()*(buffer.duration-.1));source.stop(at+size+.01);source.addEventListener('ended',()=>gain.disconnect(),{once:true});}p.nextGrain+=1/density;}}
  releasePad(id){const p=this.pads.get(id);if(!p)return;this.pads.delete(id);const t=this.ctx.currentTime;p.amp.gain.setTargetAtTime(0,t,.06);for(const v of p.voices){try{v.osc.stop(t+.35);}catch{}}setTimeout(()=>{for(const v of p.voices)v.gain.disconnect();p.filter.disconnect();p.amp.disconnect();},400);}
  hush(){if(!this.ctx)return;for(const id of [...this.pads.keys()])this.releasePad(id);const t=this.ctx.currentTime;for(const source of this.sources){try{source.stop(t+.015);}catch{}}for(const b of this.buses.values()){b.gain.gain.cancelScheduledValues(t);b.gain.gain.setTargetAtTime(0,t,.008);}this.activeVoices=0;}
  // Capture des échantillons de la sortie (AudioWorklet, repli ScriptProcessor) : sert à l’enregistrement libre et à l’export d’un tour.
  async startCapture(){
    const c=this.ctx;if(!c)throw new Error('Le moteur audio n’est pas démarré.');if(this.capture)throw new Error('Une capture est déjà en cours.');
    const chunks=[],capture={chunks,first:null,node:null,kind:'worklet',stop:null};
    const sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
    try{
      if(!c.audioWorklet)throw new Error('worklet');
      if(!this.workletReady){const code=`class ArcheoCapture extends AudioWorkletProcessor{constructor(){super();this.l=[];this.r=[];this.n=0;this.first=-1;this.port.onmessage=()=>{this.flush();this.port.postMessage({done:true});};}flush(){const L=new Float32Array(this.n),R=new Float32Array(this.n);let o=0;for(let k=0;k<this.l.length;k++){L.set(this.l[k],o);R.set(this.r[k],o);o+=this.l[k].length;}this.port.postMessage({L,R,first:this.first},[L.buffer,R.buffer]);this.l=[];this.r=[];this.n=0;}process(inputs){const i=inputs[0];if(!i||!i.length)return true;const l=i[0],r=i[1]||i[0];if(this.first<0)this.first=currentTime;this.l.push(new Float32Array(l));this.r.push(new Float32Array(r));this.n+=l.length;if(this.n>=8192)this.flush();return true;}}registerProcessor('archeo-capture',ArcheoCapture);`;
        this.workletReady=c.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));}
      await this.workletReady;
      const node=new AudioWorkletNode(c,'archeo-capture',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});
      node.port.onmessage=e=>{if(e.data.done){capture.flushed?.();return;}if(capture.first===null&&e.data.first>=0)capture.first=e.data.first;if(e.data.L.length)chunks.push([e.data.L,e.data.R]);};
      this.master.connect(node);node.connect(sink);capture.node=node;
    }catch{
      this.workletReady=null;capture.kind='script';
      const node=c.createScriptProcessor(4096,2,2);node.onaudioprocess=e=>{if(capture.first===null)capture.first=e.playbackTime;chunks.push([new Float32Array(e.inputBuffer.getChannelData(0)),new Float32Array(e.inputBuffer.getChannelData(1))]);};
      this.master.connect(node);node.connect(sink);capture.node=node;
    }
    capture.startedAt=c.currentTime;
    capture.stop=async()=>{if(this.capture!==capture)return null;this.capture=null;try{this.master.disconnect(capture.node);}catch{}if(capture.kind==='worklet'){await new Promise(r=>{capture.flushed=r;setTimeout(r,500);capture.node.port.postMessage('flush');});}try{capture.node.disconnect();sink.disconnect();}catch{}let n=0;for(const [L]of chunks)n+=L.length;const L=new Float32Array(n),R=new Float32Array(n);let o=0;for(const [l,r]of chunks){L.set(l,o);R.set(r,o);o+=l.length;}return {L,R,sampleRate:c.sampleRate,first:capture.first??capture.startedAt,kind:capture.kind};};
    this.capture=capture;return capture;
  }
  // Repli : enregistrement par MediaRecorder (WebM) quand la capture d’échantillons échoue.
  startRecording(onDone){
    if(!window.MediaRecorder)throw new Error('L’enregistrement audio n’est pas disponible sur ce navigateur.');
    if(!this.recDestination){this.recDestination=this.ctx.createMediaStreamDestination();this.master.connect(this.recDestination);}
    const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t));
    const recorder=new MediaRecorder(this.recDestination.stream,mime?{mimeType:mime}:{}),chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=()=>{onDone(new Blob(chunks,{type:recorder.mimeType}),recorder.mimeType.includes('mp4')?'m4a':recorder.mimeType.includes('ogg')?'ogg':'webm');this.recording=null;};recorder.start(250);this.recording=recorder;
  }
  stopRecording(){if(this.recording?.state==='recording')this.recording.stop();}
}
