export const STALLS=Object.freeze({gate:'East gate',tea:'Tea window',print:'Print stall',cloth:'Cloth arcade',sweet:'Sweet counter',court:'Music court',steps:'Canal steps'});
const optional=['tea','print','cloth','sweet','court'];
const layout={gate:[46,120],tea:[127,62],print:[194,113],cloth:[270,57],sweet:[335,96],court:[382,42],steps:[454,98]};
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
const Base=globalThis.HTMLElement??class{};
class MarketItinerary extends Base{
 #r;#route=['gate','tea','cloth','sweet','steps'];#frame;#media=matchMedia('(prefers-reduced-motion: reduce)');
 constructor(){
  super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
  :host{display:block;padding:clamp(.8rem,3vw,1.6rem);border:1px solid #89585b;border-radius:22px;background:linear-gradient(145deg,#44252d,#251b2b 70%);box-shadow:inset 0 0 0 4px #2c1d28;color:#fff0cf;font:15px/1.5 system-ui}*{box-sizing:border-box}h2{font:650 2.1rem Georgia;margin:.2em 0}small{color:#fab687;letter-spacing:.18em}svg{display:block;width:100%;max-height:280px;border:1px solid #856372;border-radius:13px}ol{display:flex;flex-wrap:wrap;gap:.3em 2.25em;padding-left:1.5em;margin:.8em 0}li::marker{color:#ffbd78;font-weight:bold}.tools{display:flex;align-items:end;flex-wrap:wrap;gap:.4em}label{display:grid;flex:1 1 8rem}select,button{min-height:44px;border:1px solid #9b6966;border-radius:.55em;padding:.45em;font:inherit;background:#4a3037;color:#fff1d5}button:not(:disabled){cursor:pointer}button:disabled{opacity:.55}:focus-visible{outline:3px solid #ffd78c;outline-offset:2px}output{display:block;margin-top:.65em;color:#ffe2a3}
  </style><small>MARKET SURVEY / AFTER DUSK</small><h2>Market itinerary</h2><p>Keep the gate and canal steps fixed. Add, move or skip any other stop, then preview the ordered walk.</p>
  <svg viewBox="0 0 500 200" aria-hidden="true"><defs>
   <linearGradient id="street" x2=".45" y2="1"><stop stop-color="#5c4750"/><stop offset="1" stop-color="#272339"/></linearGradient>
   <linearGradient id="roof" x2=".35" y2="1"><stop stop-color="#85606a"/><stop offset="1" stop-color="#38293c"/></linearGradient>
   <linearGradient id="window" x2="0" y2="1"><stop stop-color="#fee48f"/><stop offset=".55" stop-color="#ed9c56"/><stop offset="1" stop-color="#955044"/></linearGradient>
   <linearGradient id="water" x2=".5" y2="1"><stop stop-color="#42425e"/><stop offset="1" stop-color="#25263d"/></linearGradient>
   <pattern id="cobbles" width="24" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)"><path d="M0 0h24M0 6h24M6 0v6m12 0v6" fill="none" stroke="#ce9b8c" stroke-opacity=".18"/></pattern>
   <pattern id="awning" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4h8" stroke="#ef9c8a" stroke-width="3" opacity=".38"/></pattern>
   <filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs><path fill="#271d31" d="M0 0H500V200H0z"/><path d="M-20 93 128 29 195 80 273 25 332 62 390 7 509 55v82l-76-25-54-24-41 57-68-45-75 51-67-47-149 52Z" fill="url(#street)" stroke="#a17c80"/><path d="M-20 93 128 29 195 80 273 25 332 62 390 7 509 55v82l-76-25-54-24-41 57-68-45-75 51-67-47-149 52Z" fill="url(#cobbles)"/>
  <path d="M500 133 430 104l-94 96h164Z" fill="url(#water)"/><path d="M456 135h35m-56 15h21m-47 14h52m-77 20h50" stroke="#bbb3bb" opacity=".22"/><path d="M8 153 109 110 172 156l-90 44H8zM126 200l110-68 70 43-39 25ZM296 198l43-43 49 21-26 24Z" fill="url(#roof)" stroke="#775460"/><path d="M5 161 104 118l45 36-90 46M165 189l69-48 59 35" fill="none" stroke="#aa7680" opacity=".57"/>
  ${Object.entries(layout).map(([id,[x,y]],i)=>id==='gate'||id==='steps'?`<g transform="translate(${x} ${y})"><path d="M-21 6l39-15 8 7L-12 14z" fill="#80646d" stroke="#c59d87"/><path d="M-16 3V-8L-8-19 8-24 17-17v7" fill="none" stroke="#c8a48e" stroke-width="3"/><text x="3" y="23" text-anchor="middle" font-family="monospace" font-size="8" fill="#fbdec3">${i===0?'GATE':'CANAL'}</text></g>`:`<g transform="translate(${x} ${y})"><path d="M-21-13 10-23 23-14 23 2-9 13-21 3Z" fill="#5c3b49" stroke="#ad7475"/><path d="M-23-14 9-26 26-16-7-5Z" fill="url(#roof)" stroke="#bb8483"/><path d="M-23-14 9-26 26-16-7-5Z" fill="url(#awning)"/><path d="M-15-4 11-12V-2L-15 7Z" fill="url(#window)"/><path d="M-7-6v9m9-12v10" stroke="#714543"/><ellipse cx="-5" cy="3" rx="26" ry="15" class="shopGlow" data-stop="${id}" opacity="0" fill="#ffae62" filter="url(#soft)"/><path d="M-12-15 10-23" stroke="#ffca96" opacity=".65"/><text x="-1" y="24" text-anchor="middle" font-family="monospace" font-size="8" fill="#ffdec0">${id.toUpperCase()}</text></g>`).join('')}
  <path class="guide" fill="none" stroke="#f2b98e" opacity=".67" stroke-width="1.4" stroke-dasharray="3 4" stroke-linejoin="round"/><path class="ray" pathLength="1" fill="none" stroke="#ffe4a5" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><g class="lantern" opacity="0"><ellipse cy="3" rx="25" ry="16" fill="#ffaf64" filter="url(#soft)"/><path d="M-5 2v-9l5-4 5 4v9l-5 3Z" fill="url(#window)" stroke="#ffedb1"/><path d="M0-7v10" stroke="#cb744d"/></g><text x="18" y="20" fill="#ffd0a0" font-family="monospace" font-size="9" letter-spacing="2">BLUESTONE ROW / EVENING</text>
  </svg><ol aria-label="Committed visit order"></ol><div class="tools"><label>Optional stop<select class="stop">${optional.map(s=>`<option value="${s}">${STALLS[s]}</option>`).join('')}</select></label><label>Visit position<select class="position"></select></label><button class="apply">Apply stop</button><button class="preview">Preview walk</button></div><output aria-live="polite"></output>`;
  const r=this.#r;
  r.querySelector('.stop').onchange=()=>this.#positions();
  r.querySelector('.apply').onclick=()=>{const id=r.querySelector('.stop').value,p=+r.querySelector('.position').value, next=setStop(this.#route,id,p);
   if(!next||next.every((n,i)=>n===this.#route[i])&&next.length===this.#route.length){this.#summary('No change');return;}this.#route=next;this.#draw();this.#preview('Itinerary saved');this.dispatchEvent(new CustomEvent('lantern-change',{detail:this.value,bubbles:true,composed:true}));};
  r.querySelector('.preview').onclick=()=>this.#preview('Walk preview complete');
  this.#draw();
 }
 connectedCallback(){this.#media.addEventListener('change',this.#refresh);}
 disconnectedCallback(){this.#media.removeEventListener('change',this.#refresh);cancelAnimationFrame(this.#frame);}
 #refresh=()=>this.#draw();
 #positions(){const r=this.#r,id=r.querySelector('.stop').value,n=this.#route.indexOf(id),count=this.#route.length-(n>0?3:2);
  r.querySelector('.position').innerHTML='<option value="0">Skip this stop</option>'+Array.from({length:count+1},(_,i)=>`<option value="${i+1}">Visit ${i+2}</option>`).join('');r.querySelector('.position').value=Math.max(0,n);}
 #coords(){return this.#route.map(id=>[layout[id][0],layout[id][1]+13]);}
 #draw(){
  cancelAnimationFrame(this.#frame);const r=this.#r,d=this.#coords().map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  r.querySelector('.guide').setAttribute('d',d);r.querySelector('.ray').setAttribute('d',d);r.querySelector('.ray').style.strokeDasharray='0 1';r.querySelector('.lantern').setAttribute('opacity',0);
  for(const glow of r.querySelectorAll('.shopGlow'))glow.setAttribute('opacity',this.#route.includes(glow.dataset.stop)?'.19':'0');
  r.querySelector('ol').innerHTML=this.#route.map(id=>`<li>${STALLS[id]}</li>`).join('');this.#positions();this.#summary();
 }
 #summary(prefix=''){this.#r.querySelector('output').textContent=(prefix?prefix+' · ':'')+this.#route.length+' stops · '+(this.#route.length-2)+' optional visits';}
 #preview(done){
  const r=this.#r,ray=r.querySelector('.ray'),lamp=r.querySelector('.lantern'),glows=[...r.querySelectorAll('.shopGlow')];cancelAnimationFrame(this.#frame);
  const finish=()=>{ray.style.strokeDasharray='1 0';ray.style.opacity='.62';lamp.setAttribute('opacity',0);for(const g of glows)g.setAttribute('opacity',this.#route.includes(g.dataset.stop)?'.38':'0');this.#summary(done);};
  if(this.#media.matches){finish();return;}this.#summary('Lantern in transit');const start=performance.now(), coords=this.#coords(), length=ray.getTotalLength(), passes=[0];
  for(let i=1;i<coords.length;i++)passes.push(passes[i-1]+Math.hypot(coords[i][0]-coords[i-1][0],coords[i][1]-coords[i-1][1]));
  const ms=870+this.#route.length*86;
  const draw=now=>{const t=(now-start)/ms;if(t>=1){finish();return;}const u=Math.max(0,Math.min(1,(t-.15)/.68)),q=u*u*(3-2*u),p=ray.getPointAtLength(length*q);ray.style.strokeDasharray=`${q} ${1-q}`;ray.style.opacity='.88';lamp.setAttribute('transform',`translate(${p.x} ${p.y-9*Math.sin(Math.PI*u)})`);lamp.setAttribute('opacity',Math.min(1,t/.15)*Math.max(0,1-(t-.83)/.17));for(const g of glows){const i=this.#route.indexOf(g.dataset.stop),along=i<0?-1:q-passes[i]/length;g.setAttribute('opacity',along<0?0:Math.max(.37,1-along*4));}this.#frame=requestAnimationFrame(draw);};this.#frame=requestAnimationFrame(draw);
 }
 get value(){return [...this.#route];}
 set value(v){this.#route=checkItinerary(v);this.#draw();}
}
if(globalThis.customElements&&!customElements.get('lantern-market-itinerary'))customElements.define('lantern-market-itinerary',MarketItinerary);
