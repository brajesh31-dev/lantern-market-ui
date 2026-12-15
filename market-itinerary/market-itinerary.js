export const STALLS=Object.freeze({gate:'East gate',tea:'Tea window',print:'Print stall',cloth:'Cloth arcade',sweet:'Sweet counter',court:'Music court',steps:'Canal steps'});
const optional=['tea','print','cloth','sweet','court'];
const layout={gate:[56,145],tea:[131,115],print:[225,151],cloth:[301,104],sweet:[373,125],court:[450,87],steps:[517,135]};
export function checkItinerary(v){
 if(!Array.isArray(v)||v.length<2||v.length>7||v[0]!=='gate'||v.at(-1)!=='steps'||[...v].some(s=>typeof s!=='string'||!Object.hasOwn(STALLS,s))||new Set(v).size!==v.length)throw new RangeError('Use distinct known stops, with East gate first and Canal steps last.');
 return [...v];
}
export function setStop(v,id,slot){
 const w=checkItinerary(v);
 if(!optional.includes(id)||!Number.isInteger(slot)||slot<0||slot>w.length-1)return null;
 const from=w.indexOf(id);if(from!==-1)w.splice(from,1);
 if(slot>0){if(slot>=w.length)return null;w.splice(slot,0,id);}
 return w;
}
const names={tea:['TEA','sencha'],print:['PRINT','wood type'],cloth:['CLOTH','wovens'],sweet:['SWEET','sugar glass'],court:['COURT','night music']};
function facade(id,x,y,i){
 if(id==='gate')return `<g transform="translate(${x} ${y})"><path d="M-29 32 22 16 45 28-5 46z" fill="#080b12" opacity=".88"/><path d="M-24 27 23 11l16 9-46 17z" fill="url(#slate)" stroke="#776258"/><path d="M-23 25V-9L-9-36 14-44l13 13V8l-8 4v-37l-8-8-17 6-10 20v35z" fill="url(#metal)" stroke="#a9805f"/><path d="M-23-9 -9-36 14-44l13 13M-20 7l6-2m32-31 6-1" fill="none" stroke="#e4ba87" stroke-opacity=".54"/><path d="M-11-13 13-22l2 6-24 9Z" fill="#2d3033" stroke="#91745c"/><text x="1" y="-13" font-size="5" fill="#efc6a1" text-anchor="middle" transform="rotate(-20)">EAST</text></g>`;
 if(id==='steps')return `<g transform="translate(${x} ${y})"><path d="M-35 11 4-6 38 8-1 27Z" fill="#121727" stroke="#86695b"/><path d="M-32 9 7-8l7 5-39 18m2 1 38-17 8 4-40 18m4 2L26 6l8 5-42 19" stroke="#8a7666" fill="none" stroke-width="2.5"/><path d="M27 5V-13l7-4 8 5v20" fill="none" stroke="#a6977a" stroke-width="2"/><g fill="none" stroke="#bd8c69" stroke-opacity=".35"><path d="M-20 35q14 5 30 0m-25 6q12 4 21 0m-7 5q19 3 27-1"/></g></g>`;
 const [label,sub]=names[id], skew=[-5,0,3,-3,4][i], colors=['#734734','#694146','#504737','#613b35','#534459'];
 const tall=[0,7,3,10,0][i];
 const marks=Array.from({length:8},(_,n)=>`<path d="M${-31+n*6} ${-39-2.2*n-tall} l14 4 10 9" fill="none" stroke="#e3b89c" stroke-opacity="${.11+(n%3)*.065}"/>`).join('');
 const trim=Array.from({length:8},(_,n)=>`<path d="M${-31+n*5} ${-14-1.7*n} l1 17" stroke="#301c20" stroke-opacity=".6"/>`).join('');
 return `<g transform="translate(${x} ${y}) skewX(${skew})">
 <path d="M-31 12 20-7 56 8 4 33z" fill="#080b10" opacity=".83"/>
 <path d="M-35-13 11-30 33-19 34 1-12 23-34 13z" fill="${colors[i]}" stroke="#927161"/>
 <path d="M11-30 33-19 34 1 11-7z" fill="#261c25" stroke="#604347"/><path d="M-34-10v23l22 10V-2z" fill="#392525"/>
 <path d="M-33-12 11-28v19L-33 12z" fill="url(#wall)" opacity=".68"/>${trim}
 <path d="M-40 ${-29-tall} 9 ${-46-tall} 38 ${-32-tall} 44-20 1-1-36 6-47-11z" fill="#1a141a" stroke="#7a5f63"/>
 <path d="M-40 ${-29-tall} 9 ${-46-tall} 38 ${-32-tall} 12-24-36-7-47-11z" fill="url(#tile)" stroke="#a67d70"/>
 <path d="M-40 ${-29-tall} 9 ${-46-tall} 38 ${-32-tall} 12-24-36-7-47-11z" fill="url(#terracotta)" opacity=".43"/><clipPath id="roof-${id}"><path d="M-40 ${-29-tall} 9 ${-46-tall} 38 ${-32-tall} 12-24-36-7-47-11z"/></clipPath><g clip-path="url(#roof-${id})">${marks}</g>
 <path d="M-47-11-36-7 12-24 38 ${-32-tall}M-37 0 12-18 44-20" fill="none" stroke="#e4aa86" stroke-opacity=".41"/>
 <path d="M-31-5 2-17v17l-33 13z" fill="#1f181e" stroke="#aa7656" stroke-width="2"/><path d="M-30-4 1-15v13l-31 12z" fill="url(#glass)"/>
 <path d="M-29 0 1-11m-24 6v11m8-14v11m8-14v11" stroke="#523637" opacity=".76"/>
 <path d="M-29 1-16-5l-1 2-12 6z" fill="#ffdaa0" opacity=".54"/>
 <path class="shopGlow" data-stop="${id}" d="M-35-8 7-22v24l-43 17z" fill="#ffc16c" opacity="0" filter="url(#smallBloom)"/>
 <path d="M-29 13 4 1l15 4-36 15z" fill="url(#brass)" opacity=".66"/>
 <path class="shutter" data-stop="${id}" d="M-32-6 4-19 4-13-32 1Z" fill="url(#brass)" stroke="#cb9a73" stroke-width=".55"/>
 <path d="M-24 24 5 13l15 4-31 13z" fill="#231d23" stroke="#755c54"/>
 <text x="-6" y="23" transform="rotate(-18 -6 23)" text-anchor="middle" fill="#e8bd9a" font-family="monospace" font-size="5.9" letter-spacing=".45">${label}</text><text x="-6" y="31" text-anchor="middle" fill="#bd9383" font-family="Georgia" font-style="italic" font-size="4.8">${sub}</text>
 </g>`;
}
const stage=`<div class="relief"><svg viewBox="0 0 570 258" aria-hidden="true"><defs>
 <linearGradient id="night" x2=".3" y2="1"><stop stop-color="#100d18"/><stop offset=".48" stop-color="#2a2634"/><stop offset="1" stop-color="#10141e"/></linearGradient>
 <linearGradient id="slate" x2=".45" y2="1"><stop stop-color="#756366"/><stop offset=".5" stop-color="#392f35"/><stop offset="1" stop-color="#1f2632"/></linearGradient>
 <linearGradient id="tile" x2=".3" y2="1"><stop stop-color="#a17466"/><stop offset=".49" stop-color="#633c48"/><stop offset="1" stop-color="#2d2834"/></linearGradient>
 <linearGradient id="wall" x2=".1" y2="1"><stop stop-color="#ad8666"/><stop offset="1" stop-color="#2a1e27"/></linearGradient>
 <linearGradient id="water" x2=".35" y2="1"><stop stop-color="#233044"/><stop offset="1" stop-color="#111a27"/></linearGradient>
 <linearGradient id="metal" x2=".33" y2="1"><stop stop-color="#e6b982"/><stop offset=".31" stop-color="#7a523e"/><stop offset=".62" stop-color="#a17754"/><stop offset="1" stop-color="#332430"/></linearGradient>
 <linearGradient id="brass" x2=".17" y2="1"><stop stop-color="#e6bc82"/><stop offset=".32" stop-color="#8d5c3f"/><stop offset=".54" stop-color="#ad7953"/><stop offset="1" stop-color="#3b2b30"/></linearGradient>
 <linearGradient id="glass" x2=".37" y2="1"><stop stop-color="#ffdf9a"/><stop offset=".32" stop-color="#e99b5f"/><stop offset=".8" stop-color="#ac664e"/><stop offset="1" stop-color="#713f3d"/></linearGradient>
 <linearGradient id="wood" x2=".4" y2="1"><stop stop-color="#a17158"/><stop offset=".24" stop-color="#643f35"/><stop offset=".65" stop-color="#4d2e2a"/><stop offset="1" stop-color="#301f27"/></linearGradient>
 <linearGradient id="reflect" x2="0" y2="1"><stop stop-color="#ffbb79" stop-opacity=".46"/><stop offset="1" stop-color="#ff8f5d" stop-opacity="0"/></linearGradient>
 <radialGradient id="cast"><stop stop-color="#ffcb8a" stop-opacity=".8"/><stop offset=".39" stop-color="#e79961" stop-opacity=".34"/><stop offset="1" stop-color="#ffad76" stop-opacity="0"/></radialGradient>
 <radialGradient id="vignette"><stop offset=".4" stop-color="#100917" stop-opacity="0"/><stop offset="1" stop-color="#07060d" stop-opacity=".69"/></radialGradient>
 <pattern id="terracotta" width="13" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><path d="M0 0h13m-13 4h13M5 0v4m6 0v5" stroke="#392531" stroke-width=".65" fill="none"/></pattern>
 <pattern id="blocks" width="22" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><path d="M1 2h17M2 8h18M8 2v6m7 0v6" stroke="#191922" stroke-width="1.3"/><path d="M1 3h16M3 9h14" stroke="#b49787" stroke-opacity=".4" stroke-width=".6"/></pattern>
 <pattern id="grain" width="110" height="35" patternUnits="userSpaceOnUse"><path d="M-3 2q16 4 43 0T115 2M-3 6q14 6 45 0t71 0M-4 10q31 5 52 0t68 1M-3 17q20 6 49 1t66 0M-2 22q35 5 55 0t62 2M-2 32q35 2 58-1t62 2" fill="none" stroke="#e2aa7b" stroke-width=".5" opacity=".37"/></pattern>
 <filter id="smallBloom" x="-60%" y="-80%" width="220%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="lanternShadow" x="-90%" y="-100%" width="280%" height="320%"><feGaussianBlur stdDeviation="4.3"/></filter>
 <clipPath id="paving"><path d="M20 175 124 119l104 41 68-51 82 24 68-43 102 39-46 46-54-14-75 49-84-35-61 35-112-30L20 211Z"/></clipPath>
 </defs><path d="M0 0H570V258H0z" fill="url(#night)"/>
 <path d="M0 144l47-18 32-53 74-32 47 45 54-20 33-41 59-13 37 24 59-19 36 11 92-5v135H0Z" fill="#201925" stroke="#4d3947"/><path d="M0 123l41-21 51-71 56-20 59 36 60-27 41-6 64 19 71-22 38 5 89-9" fill="none" stroke="#866068" stroke-opacity=".36"/>
 <path d="M20 175 124 119l104 41 68-51 82 24 68-43 102 39-46 46-54-14-75 49-84-35-61 35-112-30L20 211Z" fill="url(#slate)" stroke="#8b6e65"/>
 <g clip-path="url(#paving)"><path d="M0 70h570v166H0z" fill="url(#blocks)"/><path d="M22 185 125 140l105 39 66-51 82 31 70-45 94 34" fill="none" stroke="#b89883" stroke-opacity=".4" stroke-width="5"/><ellipse class="groundLight" cx="60" cy="178" rx="90" ry="42" fill="url(#cast)" opacity=".22"/></g>
 <path d="M545 139 512 178l-63-12-74 49 17 22h178v-83Z" fill="url(#water)"/><path d="M483 183q26 3 51-4m-84 18q23 2 40-2m-65 16q34 2 51-3m-23 11q21 4 38-2m9-12q28 5 49-2" fill="none" stroke="#ac8e83" stroke-opacity=".38"/>
 <path d="M30 218 111 185l46 18-65 26zM142 229l85-40 51 19-19 23H142Z" fill="#1b141c" stroke="#795353"/><path d="M22 224 109 189l41 15-57 27m64-2 71-34 43 16" fill="none" stroke="#9a6e60" stroke-opacity=".59"/>
 <g class="streetStalls">${Object.entries(layout).map(([id,[x,y]])=>facade(id,x,y,optional.indexOf(id))).join('')}</g>
 <path class="waterLight" d="M-20 3q14 4 41 0m-48 6q21 5 56 0m-49 6q19 6 38 0m-35 8q20 5 32 0" fill="none" stroke="url(#reflect)" stroke-width="2.3" opacity="0"/>
 <path class="guide" fill="none" stroke="#f0b188" opacity=".52" stroke-width="1.4" stroke-dasharray="4 5" stroke-linecap="round" stroke-linejoin="round"/><path class="ray" pathLength="1" fill="none" stroke="#ffdca1" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M0 219h570v39H0z" fill="url(#wood)" stroke="#9f6e58"/><path d="M0 219h570v39H0z" fill="url(#grain)"/><path d="M0 221h570m-570 31h570" stroke="#e0aa7e" stroke-opacity=".43"/><path d="M0 228h570m-570 18h570" stroke="#231821" stroke-opacity=".7"/>
 <g stroke="#c59168" fill="#523735"><circle cx="16" cy="235" r="4.5"/><circle cx="554" cy="235" r="4.5"/><path d="M13 236l6-2m532 2 6-2"/></g>
 <path d="M153 234h264" stroke="#d1a17a" stroke-opacity=".39"/><text x="285" y="242" text-anchor="middle" fill="#dbad83" font-family="Georgia" font-size="7" letter-spacing="2.5">B L U E S T O N E   R O W</text>
 <path d="M0 0H570V258H0z" fill="url(#vignette)" pointer-events="none"/>
 <ellipse class="castShadow" cx="55" cy="178" rx="19" ry="7" fill="#08070b" opacity=".62" filter="url(#lanternShadow)"/>
 <g class="lantern">
  <ellipse cx="2" cy="12" rx="38" ry="30" fill="url(#cast)" class="halo"/>
  <g class="handle"><path d="M-8-13v-13q0-11 8-12q9 1 9 12v13" fill="none" stroke="#30202a" stroke-width="4"/><path d="M-8-13v-13q0-11 8-12q9 1 9 12v13" fill="none" stroke="url(#metal)" stroke-width="2.2"/><path d="M-5-30q3-7 8-5" fill="none" stroke="#ffdaa4" opacity=".69"/></g>
  <path d="M-12-5-7-18H7l6 13-3 24H-9Z" fill="#271b24" stroke="#d4a077" stroke-width="1.5"/>
  <path d="M-10-5-5-15H5l5 11-2 19H-8Z" fill="url(#glass)"/><path d="M-7-2h12L2 9l-7 2Z" fill="#ffd698" opacity=".78"/>
  <path d="M-6-13-7 14M6-13l2 27M0-16v33" stroke="#654139" stroke-width="1.45"/><path d="M-8-10v16" stroke="#fff0b2" stroke-opacity=".7"/>
  <path d="M-13-5h26m-24 22h22l3 4H-14Z" fill="url(#metal)" stroke="#a77755" stroke-width=".7"/>
  <path d="M-10 20h20" stroke="#f2be91" stroke-opacity=".68"/>
  <ellipse class="impact" cy="19" rx="14" ry="5" fill="none" stroke="#ffe0a3" stroke-width="1" opacity="0"/>
  <rect class="grab" x="-31" y="-42" width="62" height="70" fill="transparent"/>
 </g>
 <text x="25" y="29" fill="#d5a998" opacity=".78" font-family="Georgia" font-size="8.8" letter-spacing="1.8">M A R K E T   R E L I E F  /  I</text>
 </svg></div>`;
const Base=globalThis.HTMLElement??class{};
class MarketItinerary extends Base{
 #r;#route=['gate','tea','cloth','sweet','steps'];#frame;#position=0;#settled=0;#draft=null;#drag=null;#length=1;#distances=[];#samples=[];#running=false;#media=matchMedia('(prefers-reduced-motion: reduce)');
 constructor(){
  super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
  :host{display:block;padding:clamp(.8rem,3vw,1.6rem);border:1px solid #89585b;border-radius:22px;background:linear-gradient(145deg,#44252d,#251b2b 70%);box-shadow:inset 0 0 0 4px #2c1d28;color:#fff0cf;font:15px/1.5 system-ui}*{box-sizing:border-box}h2{font:650 2.1rem Georgia;margin:.2em 0}small{color:#fab687;letter-spacing:.18em}.relief{background:#15111b;border:1px solid #9a7b68;box-shadow:0 11px 21px #140b18,inset 0 1px #e0ad8760;border-radius:13px;overflow:hidden}svg{display:block;width:100%;max-height:390px;touch-action:none}.grab{cursor:grab;touch-action:none}.grab:active{cursor:grabbing}.seek{width:100%;min-height:44px;accent-color:#f8c88f;touch-action:pan-y}.lightTools{margin-top:.4em}.lightTools label{min-width:9em}ol{display:flex;flex-wrap:wrap;gap:.3em 2.25em;padding-left:1.5em;margin:.8em 0}li::marker{color:#ffbd78;font-weight:bold}.tools{display:flex;align-items:end;flex-wrap:wrap;gap:.4em}label{display:grid;flex:1 1 8rem}select,button{min-height:44px;border:1px solid #9b6966;border-radius:.55em;padding:.45em;font:inherit;background:#4a3037;color:#fff1d5}button:not(:disabled){cursor:pointer}button:disabled{opacity:.55}:focus-visible{outline:3px solid #ffd78c;outline-offset:2px}output{display:block;margin-top:.65em;color:#ffe2a3}
  </style><small>MARKET SURVEY / AFTER DUSK</small><h2>Market itinerary</h2><p>Drag the metal lantern across the relief, or set and latch its position below. The gate and canal steps stay fixed when you edit the walk.</p>
  ${stage}<ol aria-label="Committed visit order"></ol><div class="tools"><label>Optional stop<select class="stop">${optional.map(s=>`<option value="${s}">${STALLS[s]}</option>`).join('')}</select></label><label>Visit position<select class="position"></select></label><button class="apply">Apply stop</button><button class="preview">Preview walk</button></div><div class="tools lightTools"><label>Lantern position<input type="range" class="seek" min="0" max="100" step="1" value="0"></label><button class="latch">Latch lantern</button><button class="return">Reset lantern</button></div><output aria-live="polite"></output>`;
  const r=this.#r;
  r.querySelector('.stop').onchange=()=>this.#positions();
  r.querySelector('.apply').onclick=()=>{const id=r.querySelector('.stop').value,p=+r.querySelector('.position').value, next=setStop(this.#route,id,p);
   if(!next||next.every((n,i)=>n===this.#route[i])&&next.length===this.#route.length){this.#summary('No change');return;}this.#route=next;this.#draw();this.#preview('Itinerary saved');this.dispatchEvent(new CustomEvent('lantern-change',{detail:this.value,bubbles:true,composed:true}));};
  r.querySelector('.preview').onclick=()=>this.#preview('Walk preview complete');
  const range=r.querySelector('.seek'),svg=r.querySelector('svg');
  range.oninput=()=>{this.#stop();this.#draft=+range.value/100;this.#paint(this.#draft,this.#media.matches?'reduced':'aim',0);this.#summary('Lantern position preview. Latch to keep it');};
  r.querySelector('.latch').onclick=()=>this.#latch(this.#draft??this.#position);
  r.querySelector('.return').onclick=()=>{this.#cancelDrag();this.#stop();this.#settled=0;this.#draft=null;this.#paint(0,'rest',0);this.#summary('Lantern returned to the gate');};
  svg.addEventListener('pointerdown',this.#begin);svg.addEventListener('pointermove',this.#move);svg.addEventListener('pointerup',this.#release);
  for(const event of ['pointercancel','lostpointercapture'])svg.addEventListener(event,e=>{if(this.#drag?.id===e.pointerId)this.#cancelDrag(true);});
  this.#draw();
 }
 connectedCallback(){this.#media.addEventListener('change',this.#refresh);this.ownerDocument.addEventListener('keydown',this.#key);}
 disconnectedCallback(){this.#media.removeEventListener('change',this.#refresh);this.ownerDocument.removeEventListener('keydown',this.#key);this.#cancelDrag();this.#stop();}
 #refresh=()=>{this.#cancelDrag();this.#stop();this.#draft=null;this.#paint(this.#settled,this.#media.matches?'reduced':'rest',0);};
 #key=e=>{if(e.key!=='Escape'||(!this.#drag&&this.#draft===null&&!this.#running)||(!this.#drag&&!this.#r.activeElement))return;e.preventDefault();this.#cancelDrag(true);};
 #stop(){cancelAnimationFrame(this.#frame);this.#running=false;}
 #point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(this.#r.querySelector('svg').getScreenCTM().inverse());}
 #nearest({x,y}){let best=null,cost=Infinity;for(const q of this.#samples){const c=(q.x-x)**2+(q.y-y)**2+Math.abs(q.a-this.#position)*100;if(c<cost){cost=c;best=q;}}return best.a;}
 #begin=e=>{
  if(e.button!==0||this.#drag||!e.target.matches('.grab'))return;
  const svg=this.#r.querySelector('svg'),point=this.#point(e),along=this.#at(this.#position);
  this.#stop();this.#drag={id:e.pointerId,dx:point.x-along.x,dy:point.y-along.y,last:this.#position};
  this.#draft=this.#position;svg.setPointerCapture(e.pointerId);this.#paint(this.#position,this.#media.matches?'reduced':'press',.95);
 };
 #probe(e){const p=this.#point(e);return this.#nearest({x:p.x-this.#drag.dx,y:p.y-this.#drag.dy});}
 #move=e=>{if(this.#drag?.id!==e.pointerId)return;const n=this.#probe(e),speed=n-this.#drag.last;this.#drag.last=n;this.#draft=n;this.#paint(n,this.#media.matches?'reduced':'drag',Math.min(.55,Math.abs(speed)*9),speed);};
 #release=e=>{if(this.#drag?.id!==e.pointerId)return;const n=this.#probe(e);this.#cancelDrag();this.#latch(n);};
 #cancelDrag(announce=false){const id=this.#drag?.id,svg=this.#r.querySelector('svg');this.#drag=null;if(id!==undefined&&svg.hasPointerCapture(id))svg.releasePointerCapture(id);
 if(announce){this.#stop();this.#draft=null;this.#paint(this.#settled,this.#media.matches?'reduced':'rest',0);this.#summary('Lantern preview canceled');}}
 #positions(){const r=this.#r,id=r.querySelector('.stop').value,n=this.#route.indexOf(id),count=this.#route.length-(n>0?3:2);
  r.querySelector('.position').innerHTML='<option value="0">Skip this stop</option>'+Array.from({length:count+1},(_,i)=>`<option value="${i+1}">Visit ${i+2}</option>`).join('');r.querySelector('.position').value=Math.max(0,n);}
 #coords(){return this.#route.map(id=>[layout[id][0],layout[id][1]+23]);}
 #at(progress){return this.#r.querySelector('.ray').getPointAtLength(this.#length*progress);}
 #draw(){
  this.#cancelDrag();this.#stop();this.#settled=0;this.#draft=null;
  const r=this.#r,pts=this.#coords(),d=pts.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  r.querySelector('.guide').setAttribute('d',d);r.querySelector('.ray').setAttribute('d',d);this.#length=r.querySelector('.ray').getTotalLength();
  this.#distances=[0];for(let i=1;i<pts.length;i++)this.#distances.push(this.#distances[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])/this.#length);
  this.#samples=Array.from({length:141},(_,i)=>{const a=i/140,{x,y}=this.#at(a);return {a,x,y};});
  r.querySelector('ol').innerHTML=this.#route.map(id=>`<li>${STALLS[id]}</li>`).join('');this.#positions();this.#paint(0,'rest',0);this.#summary();
 }
 #summary(prefix=''){this.#r.querySelector('output').textContent=(prefix?prefix+' · ':'')+this.#route.length+' stops · '+(this.#route.length-2)+' optional visits';}
 #paint(p,state,power,velocity=0){
  const r=this.#r,point=this.#at(p), {x,y}=point, active=state==='drag'||state==='travel'||state==='press'||state==='impact'||state==='settle', hit=state==='impact'?power:0;
  const lift=state==='travel'?8+6*power:state==='press'?-2*power:state==='drag'?9:state==='settle'?2*power:0;
  const lean=state==='drag'?Math.max(-15,Math.min(15,-velocity*160)):state==='travel'?5*power:state==='press'?-5*power:state==='impact'?4*power:state==='settle'?-2*power:0;
  this.#position=p;r.querySelector('svg').dataset.phase=state;
  const lantern=r.querySelector('.lantern'),ray=r.querySelector('.ray'),seek=r.querySelector('.seek');
  lantern.setAttribute('transform',`translate(${x.toFixed(2)} ${(y-13-lift).toFixed(2)}) rotate(${lean.toFixed(2)})`);lantern.style.opacity='1';
  r.querySelector('.handle').setAttribute('transform',`rotate(${-lean*1.7} 1 -14)`);
  r.querySelector('.halo').setAttribute('opacity',String(active?.55+power*.29:.34));r.querySelector('.impact').setAttribute('opacity',String(hit));
  const shadow=r.querySelector('.castShadow');shadow.setAttribute('cx',String(x+6));shadow.setAttribute('cy',String(y+8));shadow.setAttribute('opacity',String(.66-Math.max(0,lift)*.026));
  const glow=r.querySelector('.groundLight');glow.setAttribute('cx',String(x));glow.setAttribute('cy',String(y));glow.setAttribute('opacity',String(.22+(active?.37:0)+hit*.24));
  const water=r.querySelector('.waterLight');water.setAttribute('transform',`translate(${x} ${y+21})`);water.setAttribute('opacity',String(Math.max(0,(x-413)/123)*(.46+hit*.36)));
  ray.style.strokeDasharray=`${p} ${1-p}`;ray.style.opacity=active?'.9':'.65';
  for(const g of r.querySelectorAll('.shopGlow')){
   const id=g.dataset.stop,i=this.#route.indexOf(id),[sx,sy]=layout[id],fall=Math.max(0,1-Math.hypot(x-sx,y-sy-16)/88),passed=i>=0&&p+.0005>=this.#distances[i],ember=passed?.27:0;
   g.setAttribute('opacity',String(Math.min(.93,ember+fall**2*(active?.71:.26)+(passed?hit*fall*.16:0))));
   const shutter=r.querySelector(`.shutter[data-stop="${id}"]`);
   shutter.setAttribute('transform',`translate(0 ${(-fall*(active?3+power*3:1)-(passed?1.8:0)).toFixed(2)})`);
  }
  seek.value=String(Math.round(p*100));seek.setAttribute('aria-valuetext',Math.round(p*100)+' percent along saved itinerary');
 }
 #latch(p){
  const target=Math.max(0,Math.min(1,p));this.#draft=null;
  this.#animate(this.#position,target,'Lantern latched at '+Math.round(target*100)+'%',true);
 }
 #preview(done){this.#cancelDrag();this.#draft=null;this.#animate(0,1,done,false);}
 #animate(from,to,done,announce){
  this.#stop();const settle=()=>{this.#running=false;this.#settled=to;this.#paint(to,this.#media.matches?'reduced':'rest',0);this.#summary(done);
  if(announce)this.dispatchEvent(new CustomEvent('lantern-position',{detail:{position:to},bubbles:true,composed:true}));};
  if(this.#media.matches){settle();return;}
  this.#running=true;this.#summary(announce?'Latching lantern':'Lantern in transit');this.#paint(from,'press',.18);
  const start=performance.now(),duration=announce?560:1570;
  const step=now=>{const t=Math.max(0,(now-start)/duration);if(t>=1){settle();return;}
   if(t<.17){this.#paint(from,'press',Math.sin(t/.17*Math.PI*.5));}
   else if(t<.78){const u=(t-.17)/.61,f=u*u*(3-2*u);this.#paint(from+(to-from)*f,'travel',Math.sin(Math.PI*u));}
   else if(t<.88){const u=(t-.78)/.1;this.#paint(to,'impact',Math.sin((.2+u*.8)*Math.PI));}
   else{this.#paint(to,'settle',Math.max(0,(1-t)/.12));}
   this.#frame=requestAnimationFrame(step);};this.#frame=requestAnimationFrame(step);
 }
 get lanternPosition(){return this.#settled;}
 get value(){return [...this.#route];}
 set value(v){this.#route=checkItinerary(v);this.#draw();}
}
if(globalThis.customElements&&!customElements.get('lantern-market-itinerary'))customElements.define('lantern-market-itinerary',MarketItinerary);
