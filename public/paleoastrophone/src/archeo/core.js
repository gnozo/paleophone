import {SCALES} from './scales.js';
export {SCALES} from './scales.js';
export const COLORS=['#d5ee9c','#e8af8c','#a7ccd5','#c4b0de','#e2d08a','#8dc5a1','#da9ca7','#aebfe4'];
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export function randomGenerator(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
export function newSeed(){return crypto.getRandomValues(new Uint32Array(1))[0];}
const NAMES=['Do','Do ♯','Ré','Mi ♭','Mi','Fa','Fa ♯','Sol','La ♭','La','Si ♭','Si'];
export function noteName(midi,octave=true){const rounded=Math.round(midi),cents=Math.round((midi-rounded)*100);return NAMES[((rounded%12)+12)%12]+(octave?Math.floor(rounded/12)-1:'')+(Math.abs(cents)>1?(cents>0?' +':' −')+Math.abs(cents)+'c':'');}
export function scalePeriod(scale){return Number(SCALES[scale]?.period)>0?Number(SCALES[scale].period):12;}
export function degreeMidi(degree,settings){const s=SCALES[settings.scale],notes=s.notes,period=Number(s.period)>0?Number(s.period):12;return settings.root+Math.floor(degree/notes.length)*period+notes[degree%notes.length];}
export function maxDegree(settings){return SCALES[settings.scale].notes.length*settings.octaves;}
export function radiusDegree(r,settings){return Math.round(clamp(r)*maxDegree(settings));}
export function euclidean(k,n){k=Math.round(clamp(k,1,n));return Array.from({length:n},(_,i)=>i).filter(i=>(i*k)%n<k);}
export function interpolateRadius(raw,t){if(!raw.length)return .5;if(t<=raw[0].t)return raw[0].r;let lo=0,hi=raw.length-1;while(lo<hi){const mid=Math.floor((lo+hi)/2);if(raw[mid].t<t)lo=mid+1;else hi=mid;}const b=raw[lo],a=raw[Math.max(0,lo-1)];return a.r+(b.r-a.r)*clamp((t-a.t)/Math.max(.000001,b.t-a.t));}
// pencil : chaque point du raw (t = phase) donne exactement un événement, sans interpolation entre points.
export function buildSequence(raw,duration,settings,tempo=88,pencil=false){
  const beats=[1,2,3,4,6,8,12,16,24,32,48,64].reduce((a,b)=>Math.abs(b-duration*tempo/60)<Math.abs(a-duration*tempo/60)?b:a,1);
  let steps=settings.resolution==='auto'?[8,12,16,24,32,48,64].reduce((a,b)=>Math.abs(b-beats*4)<Math.abs(a-beats*4)?b:a,8):Number(settings.resolution);
  let events=[];
  if(pencil){const points=raw.filter(p=>p.t>=0&&p.t<1);if(settings.placement==='euclid')steps=Math.max(steps,points.length);events=points.map(p=>({step:p.t*steps,degree:radiusDegree(p.r,settings)}));}
  else{const degrees=Array.from({length:steps},(_,i)=>radiusDegree(interpolateRadius(raw,i/steps),settings));for(let i=0;i<steps;i++){if(i===0||degrees[i]!==degrees[i-1])events.push({step:i,degree:degrees[i]});}}
  if(settings.placement==='euclid'){const positions=euclidean(events.length,steps);events=events.map((e,i)=>({...e,step:positions[i]}));}
  events=events.map((e,i)=>({...e,midi:degreeMidi(e.degree,settings),length:(i+1<events.length?events[i+1].step:steps)-e.step}));
  return {steps,beats,events,raw:raw.map(p=>({t:p.t,r:p.r,x:p.x,y:p.y})),duration,...(pencil?{pencil:true}:{})};
}
// Crayon : points {phase 0–1 (0 en haut, sens horaire), r, x, y} → raw trié par phase.
export function pointsToRaw(points){return (points||[]).filter(p=>[p?.phase,p?.r].every(Number.isFinite)).map(p=>{const phase=((p.phase%1)+1)%1,r=clamp(p.r);return {t:phase,r,x:Number.isFinite(p.x)?clamp(p.x,-1,1):Math.sin(phase*Math.PI*2)*r,y:Number.isFinite(p.y)?clamp(p.y,-1,1):-Math.cos(phase*Math.PI*2)*r};}).sort((a,b)=>a.t-b.t);}
export function phaseOf(x,y){return ((Math.atan2(x,-y)/(Math.PI*2))%1+1)%1;}
export const FAMILIES=[
  {name:'Verre vivant',category:'CRISTALLIN',ratios:[1,2.01,3.98,5.23],decay:1.3,attack:.012,filter:8500,grainType:'glass',fm:1.8},
  {name:'Bois humide',category:'ORGANIQUE',ratios:[1,1.49,2.76,4.11],decay:.58,attack:.007,filter:2400,grainType:'wood',fm:.7},
  {name:'Brume lente',category:'AÉRIEN',ratios:[1,1.003,2,3.005],decay:2.2,attack:.25,filter:1900,grainType:'air',fm:.25},
  {name:'Pollen électrique',category:'VÉGÉTAL',ratios:[1,2,3.01,6],decay:.45,attack:.014,filter:5000,grainType:'pollen',fm:3.2},
  {name:'Corde souple',category:'FIBREUX',ratios:[1,2,3,4.005],decay:1.1,attack:.025,filter:4700,grainType:'string',fm:1.1},
  {name:'Eau magnétique',category:'LIQUIDE',ratios:[1,1.998,4.03,7.12],decay:1.65,attack:.014,filter:6500,grainType:'water',fm:2.8},
  {name:'Pierre tendre',category:'MINÉRAL',ratios:[1,1.41,2.37,3.75],decay:.85,attack:.006,filter:3100,grainType:'stone',fm:1.3},
  {name:'Peau d’ambre',category:'MEMBRANE',ratios:[1,1.58,2.14,2.92],decay:.7,attack:.008,filter:1700,grainType:'skin',fm:.6},
  {name:'Nappe de soie',category:'PAD / FIBREUX',ratios:[1,2.002,3.001,4],decay:4,attack:1.1,filter:2800,grainType:'string',fm:.2},
  {name:'Halo spectral',category:'PAD / HARMONIQUE',ratios:[1,1.501,2.003,3],decay:5,attack:1.6,filter:4500,grainType:'glass',fm:.15},
  {name:'Nuage de pollen',category:'PAD / GRANULAIRE',ratios:[1,1.004,2,2.996],decay:4.5,attack:.9,filter:3200,grainType:'pollen',fm:.35},
  {name:'Basse de brume',category:'PAD / AÉRIEN',ratios:[1,.5,1.002,2],decay:5.5,attack:2,filter:1400,grainType:'air',fm:.1}
];
export function makeGenome(seed=newSeed(),family){const r=randomGenerator(seed),choice=Math.floor(r()*FAMILIES.length);const index=family??choice,f=FAMILIES[index];return {seed,family:index,name:f.name,category:f.category,ratios:[...f.ratios],grainType:f.grainType,sine:.24+r()*.56,grain:.2+r()*.55,poly:.22+r()*.6,space:.35+r()*.4,attack:f.attack*(.6+r()*.8),decay:f.decay*(.65+r()*.75),filter:f.filter*(.75+r()*.5),fm:f.fm*(.5+r()),drift:1+r()*9,density:3+Math.floor(r()*5),pan:r()*.5-.25,grainSize:.03+r()*.11,resonance:.3+r()*.7};}
export function rhythmAllowed(layers,editingId=null){const other=layers.filter(l=>l.id!==editingId);return other.filter(l=>l.character==='melodic').length >= (other.filter(l=>l.character==='rhythmic').length+1)*4;}

export const GENOME_BOUNDS={sine:[0,1],grain:[0,1],poly:[0,1],space:[0,1],attack:[.003,4],decay:[.1,8],filter:[160,16000],fm:[.01,12],drift:[0,45],density:[2,14],pan:[-.9,.9],grainSize:[.015,.4],resonance:[.1,8]};
export function cleanGenome(raw){const family=Number.isInteger(raw?.family)?clamp(raw.family,0,FAMILIES.length-1):undefined,genome=makeGenome(Number(raw?.seed)>>>0,family);for(const [key,[a,b]]of Object.entries(GENOME_BOUNDS))if(Number.isFinite(raw?.[key]))genome[key]=clamp(raw[key],a,b);genome.density=Math.round(genome.density);return genome;}
export const TALA_KEYS=['dadra','rupak','keherwa','jhaptal','ektal','teental','clave32','aksak223','aksak3222','bembe'];
export const SPACE_GAPS=[0,.125,.25,.5,1,2];
const ID_RE=/^[a-zA-Z0-9_-]{1,96}$/;
export function validateLineage(raw,genome,index=0){
  const fallback=()=>{const id='taxon-root-'+index+'-'+(Number(genome.seed)>>>0).toString(36);return {nodes:[{id,parent:null,genome:structuredClone(genome),label:genome.name,confirmed:true,at:''}],current:id};};
  if(!raw||!Array.isArray(raw.nodes)||!raw.nodes.length)return fallback();
  if(raw.nodes.length>64)throw new Error('Une lignée contient au plus 64 taxons.');
  const ids=new Set();const nodes=raw.nodes.map((n,j)=>{let id=typeof n?.id==='string'&&ID_RE.test(n.id)?n.id:'taxon-'+index+'-'+j;while(ids.has(id))id+='-x';ids.add(id);return {id,parent:typeof n?.parent==='string'&&ID_RE.test(n.parent)?n.parent:null,genome:cleanGenome(n?.genome),label:String(n?.label||'Taxon').slice(0,80),confirmed:n?.confirmed!==false,at:typeof n?.at==='string'?n.at.slice(0,40):'',...(Array.isArray(n?.parents)?{parents:n.parents.filter(p=>typeof p==='string'&&ID_RE.test(p)).slice(0,2)}:{})};});
  for(const n of nodes){if(n.parent&&(!ids.has(n.parent)||n.parent===n.id))n.parent=null;if(n.parents)n.parents=n.parents.filter(p=>ids.has(p));}
  const current=typeof raw.current==='string'&&ids.has(raw.current)?raw.current:nodes.at(-1).id;return {nodes,current};
}
export function validateMidiIn(raw){const bindings=Array.isArray(raw?.bindings)?raw.bindings.slice(0,128).filter(b=>typeof b?.key==='string'&&/^(\d{1,2}):(\d{1,3})$/.test(b.key)&&typeof b?.target==='string'&&ID_RE.test(b.target)).map(b=>({key:b.key,target:b.target,label:String(b.label||b.target).slice(0,60)})):[];return {enabled:!!raw?.enabled,bindings};}
export function serializeSession(state){return {format:'archeophone',version:3,tempo:state.tempo,master:state.master,eruptions:state.eruptions,eruption:state.eruption,midiMonitor:state.midiMonitor,fiveRule:state.fiveRule===true,midiIn:state.midiIn?validateMidiIn(state.midiIn):{enabled:false,bindings:[]},layers:state.layers.map(({bus,...l})=>l)};}
const finite=(value,fallback,a=0,b=1)=>Number.isFinite(Number(value))?clamp(Number(value),a,b):fallback;
function cleanSequence(sequence,settings,tempo){
  if(!sequence||!Array.isArray(sequence.raw)||sequence.raw.length<2||sequence.raw.length>5000)throw new Error('Une cellule est incomplète.');
  let prev=-1;const raw=sequence.raw.map(p=>{if(![p.r,p.t,p.x,p.y].every(Number.isFinite)||p.t<prev||p.t<0||p.t>1)throw new Error('Le dessin contient des valeurs invalides.');prev=p.t;return{t:p.t,r:clamp(p.r),x:clamp(p.x,-1,1),y:clamp(p.y,-1,1)};});
  const out=buildSequence(raw,finite(sequence.duration,2,.15,44),settings,tempo,sequence.pencil===true);out.beats=finite(sequence.beats,out.beats,.25,64);return out;
}
export function validateSession(data){
  const known=data&&((data.format==='orbe'&&[1,2].includes(data.version))||(data.format==='archeophone'&&data.version===3));
  if(!known||!Array.isArray(data.layers)||data.layers.length>24)throw new Error('Ce fichier n’est pas une session Archéophone compatible.');
  const tempo=finite(data.tempo,88,40,180),usedIds=new Set();
  const layers=data.layers.map((l,i)=>{
    if(!l.settings||!Object.hasOwn(SCALES,l.settings.scale))throw new Error('La gamme d’une strate est inconnue.');
    const settings={root:Math.round(finite(l.settings.root,50,48,59)),scale:l.settings.scale,octaves:Math.round(finite(l.settings.octaves,2,1,3)),resolution:['auto','2','3','4','6','8','12','16','24','32','48','64'].includes(String(l.settings.resolution))?String(l.settings.resolution):'auto',placement:l.settings.placement==='euclid'?'euclid':'gesture'};
    const genome=cleanGenome(l.genome),lineage=validateLineage(l.lineage,genome,i);
    const sequence=cleanSequence(l.sequence,settings,tempo);
    if(l.cells&&(!Array.isArray(l.cells)||l.cells.length>32))throw new Error('Une strate peut contenir au plus 32 cellules.');
    const cells=l.cells?.length?l.cells.map((c,j)=>({id:typeof c.id==='string'&&/^[a-zA-Z0-9_-]{1,96}$/.test(c.id)?c.id:'cell-'+j,label:String(c.label||String.fromCharCode(65+j%26)).slice(0,24),beats:finite(c.beats,4,.25,64),sequence:cleanSequence(c.sequence,settings,tempo)})):[{id:'cell-0',label:'A',beats:sequence.beats,sequence}];
    let stableId=typeof l.id==='string'&&/^[a-zA-Z0-9_-]{1,96}$/.test(l.id)&&l.id!=='_draft'?l.id:'layer-'+Date.now()+'-'+i;while(usedIds.has(stableId))stableId+='-x';usedIds.add(stableId);
    const selectedCell=Math.round(finite(l.selectedCell,0,0,cells.length-1)),m=l.macros||{},r=l.rhythm||{},p=l.pad||{};
    return {id:stableId,lineage,historyKey:typeof l.historyKey==='string'?l.historyKey.slice(0,100):'draft-'+(Number(l.genome?.seed)>>>0),color:COLORS[i%COLORS.length],settings,sequence:cells[selectedCell].sequence,cells,selectedCell,genome,volume:finite(l.volume,.7),character:l.character==='rhythmic'?'rhythmic':'melodic',muted:!!l.muted,solo:!!l.solo,speed:finite(l.speed,1,.0625,16),texture:['notes','pad','cloud'].includes(l.texture)?l.texture:'notes',macros:{color:finite(m.color,.42),evolution:finite(m.evolution,0),mutation:finite(m.mutation,.45),adaptation:finite(m.adaptation,.35)},pad:{smooth:finite(p.smooth,3,.15,8),spread:finite(p.spread,.6),freeze:!!p.freeze},midi:{enabled:!!l.midi?.enabled,channel:Math.round(finite(l.midi?.channel,i%16+1,1,16)),bend:!!l.midi?.bend},rhythm:{mode:['gesture','theka','tihai'].includes(r.mode)?r.mode:'gesture',tala:TALA_KEYS.includes(r.tala)?r.tala:'teental',subdivision:Math.round(finite(r.subdivision,1,1,4)),phrase:Math.round(finite(r.phrase,5,2,12)),gap:finite(r.gap,.5,0,4),mask:Array.isArray(r.mask)?r.mask.slice(0,16).map(v=>v!==false):[]},space:{silence:finite(l.space?.silence,0,0,.9),tenue:finite(l.space?.tenue,1,.1,2),gap:SPACE_GAPS.includes(Number(l.space?.gap))?Number(l.space.gap):0}};
  });
  const fiveRule=data.fiveRule===true;
  if(fiveRule){let rhythm=layers.filter(l=>l.character==='rhythmic');while(layers.filter(l=>l.character==='melodic').length<rhythm.length*4)rhythm.pop().character='melodic';}
  const e=data.eruption||{};
  return {tempo,fiveRule,midiIn:validateMidiIn(data.midiIn),midiMonitor:data.midiMonitor!==false,master:finite(data.master,.65),eruptions:data.eruptions!==false,eruption:{probability:finite(e.probability,.55),level:finite(e.level,.8),sensitivity:finite(e.sensitivity,.55),cooldown:finite(e.cooldown,1.2,.2,6),type:['bloom','grain','bass'].includes(e.type)?e.type:'bloom'},layers};
}
