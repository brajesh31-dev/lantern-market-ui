const baskets=['Pantry','Prints','Keepsakes'];
export function allocateUnits(total,weights){
 if(!Number.isInteger(total)||total<0||total>1000000||!Array.isArray(weights)||weights.length!==3||[...weights].some(w=>!Number.isInteger(w)||w<0||w>1000000))throw new RangeError('Use whole numbers from 0 to 1,000,000.');
 const sum=weights.reduce((a,b)=>a+b,0);
 if(!sum){if(total===0)return [0,0,0];throw new RangeError('At least one weight must be positive.');}
 const numerators=weights.map(w=>w*total),parts=numerators.map(n=>Math.floor(n/sum)),left=total-parts.reduce((a,b)=>a+b,0);
 const order=[0,1,2].sort((a,b)=>(numerators[b]%sum)-(numerators[a]%sum)||a-b);
 for(let i=0;i<left;i++)parts[order[i]]++;
 return parts;
}
const Base=globalThis.HTMLElement??class{};
class ShoppingAllocation extends Base {
 #r;#fields;#v=[17,5,3,2];
 constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>:host{display:block;padding:clamp(.8rem,3vw,1.6rem);border:1px solid #94616a;border-radius:22px;background:linear-gradient(145deg,#492a3d,#251d2e);color:#fff1d3;font:15px/1.5 system-ui}h2{font:600 2rem Georgia;margin:.2em 0}small{color:#ffc498;letter-spacing:.18em}svg{display:block;width:100%;max-height:150px;margin:.5em 0}.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5em}label{display:grid}input{width:100%;box-sizing:border-box;min-height:44px;border-radius:.5em;border:1px solid #a97978;padding:.35em .55em;background:#453039;color:#fff1d4;font:inherit}:focus-visible{outline:3px solid #ffdb92;outline-offset:2px}output{display:block;margin-top:.65em;color:#ffe1a1}.fill{transition:transform .4s cubic-bezier(.2,.8,.3,1)}@media(prefers-reduced-motion:reduce){.fill{transition:none}}</style><small>MARKET SURVEY / LEDGER TOKENS</small><h2>Weighted shopping allocation</h2><p>Split a fixed number of illustration tokens by three weights. Leftover tokens follow largest remainder; ties follow the displayed basket order.</p>
 <svg viewBox="0 0 414 111" aria-hidden="true"><defs><pattern id="thread" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0l6 6M-2 2l6 6" stroke="#ffdb9a" opacity=".34" stroke-width="1"/></pattern></defs>
 ${baskets.map((n,i)=>`<g transform="translate(${19+i*130} 7)"><path d="M3 33 14 86h89l11-53Z" fill="#623c4a" stroke="#d0a484"/><path d="M25 34q11-32 35-30q26 1 34 30" fill="none" stroke="#cb9d80" stroke-width="4"/><path d="M8 42h101l-10 37H18Z" fill="url(#thread)"/><rect class="fill" x="18" y="59" height="7" width="80" style="transform-origin:18px 62px" fill="${['#ffce89','#e9a3a7','#dac2dd'][i]}"/><text x="60" y="104" text-anchor="middle" fill="#f7d9af" font-family="monospace" font-size="9">${n.toUpperCase()}</text></g>`).join('')}</svg>
 <div class="form">${['Total units',...baskets.map(n=>n+' weight')].map((n,i)=>`<label>${n}<input type="number" min="0" max="1000000" step="1" required value="${this.#v[i]}"></label>`).join('')}</div><output aria-live="polite"></output>`;this.#fields=[...this.#r.querySelectorAll('input')];this.#r.addEventListener('input',()=>{try{this.value=this.#fields.map(f=>f.valueAsNumber);}catch(err){this.#r.querySelector('output').textContent=err.message;return;}this.dispatchEvent(new CustomEvent('lantern-change',{detail:this.value,bubbles:true,composed:true}));});this.#draw();}
 #draw(){const {total,parts}=this.value;this.#r.querySelectorAll('.fill').forEach((f,i)=>f.style.transform=`scaleX(${total?parts[i]/total:0})`);this.#r.querySelector('output').textContent=parts.map((n,i)=>baskets[i]+' '+n).join(' · ')+' · '+total+' total';}
 get value(){return {total:this.#v[0],weights:this.#v.slice(1),parts:allocateUnits(this.#v[0],this.#v.slice(1))};}
 set value(v){if(!Array.isArray(v)||v.length!==4)throw new RangeError('Provide a total and three weights.');allocateUnits(v[0],v.slice(1));this.#v=[...v];this.#fields.forEach((f,i)=>{if(f.valueAsNumber!==v[i])f.value=v[i];});this.#draw();}
}
if(globalThis.customElements&&!customElements.get('lantern-shopping-allocation'))customElements.define('lantern-shopping-allocation',ShoppingAllocation);
