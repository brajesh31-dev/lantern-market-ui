const fields=["Change due", "Denomination A", "Stock A", "Denomination B", "Stock B", "Denomination C", "Stock C"],kind=["number", "number", "number", "number", "number", "number", "number"],limits=[10000, 1000, 10000, 1000, 10000, 1000, 10000];
export function calculate(v){
 if(!Array.isArray(v)||v.length!==fields.length||[...v].some((n,i)=>kind[i]==='number'?(!Number.isInteger(n)||n<0||n>limits[i]):kind[i]==='checkbox'?typeof n!=='boolean':typeof n!=='string'))throw new RangeError('Enter all values using the specified units and limits.');
 const [due,...inventory]=v;const denominations=[inventory[0],inventory[2],inventory[4]],stocks=[inventory[1],inventory[3],inventory[5]];
 if(denominations.some(n=>n<1)||new Set(denominations).size!==3)throw new RangeError('Use three different positive denominations.');
 // Bounded row DP with monotonic queues; tie keeps earlier denominations.
 let row=Array(due+1).fill(null);row[0]={n:0,counts:[]};
 function compare(a,b){if(a.score!==b.score)return a.score-b.score;for(let k=0;k<a.entry.counts.length;k++)if(a.entry.counts[k]!==b.entry.counts[k])return b.entry.counts[k]-a.entry.counts[k];return a.j-b.j;}
 denominations.forEach((d,i)=>{const next=Array(due+1).fill(null);
  for(let r=0;r<d&&r<=due;r++){const deque=[];let head=0;
   for(let j=0,running=r;running<=due;j++,running+=d){
    while(head<deque.length&&deque[head].j<j-stocks[i])head++;
    const entry=row[running];if(entry){const cand={j,score:entry.n-j,entry};while(deque.length>head&&compare(cand,deque.at(-1))<=0)deque.pop();deque.push(cand);}
    if(head<deque.length){const best=deque[head];next[running]={n:best.score+j,counts:[...best.entry.counts,j-best.j]};}
   }
  }row=next;
 });
 const result=row[due];return {counts:result?.counts??null,summary:result?'Tokens A '+result.counts[0]+' · B '+result.counts[1]+' · C '+result.counts[2]+' · '+result.n+' total':'Exact change unavailable with these stocks.'};
}
function graphic(data){return (data.counts??[0,0,0]).map((n,i)=>Array.from({length:Math.min(n,8)},(_,k)=>'<ellipse cx="'+(91+i*126)+'" cy="'+(85-k*5)+'" rx="22" ry="7" fill="'+['#e5b46d','#e4a1a1','#cbb2da'][i]+'" stroke="#4d2d3b"/>').join('')).join('');}
const Base=globalThis.HTMLElement??class{};
class Instrument extends Base{
 #r;#v=[63, 25, 2, 10, 4, 1, 20];#fields;
 constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>:host{display:block;padding:clamp(.8rem,3vw,1.6rem);border:1px solid #906370;border-radius:22px;background:linear-gradient(141deg,#4d3144,#2c2434);color:#fff0d7;font:15px/1.5 system-ui}h2{font:600 2rem Georgia;margin:.15em 0}small{color:#f4bb94;letter-spacing:.175em}svg{display:block;width:100%;max-height:140px;background:#272031;border-radius:10px;margin:.75em 0}.mark{animation:imprint .32s cubic-bezier(.2,.8,.4,1);transform-origin:50% 50%}@keyframes imprint{0%{opacity:.25;transform:translateY(-13px)}64%{opacity:1;transform:translateY(2px)}82%{transform:translateY(-2px)}100%{opacity:1;transform:none}}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.2rem,1fr));gap:.45em}label{display:grid;gap:.22em;align-content:start}input{width:100%;box-sizing:border-box;min-height:44px;border:1px solid #a77b87;border-radius:7px;background:#442f3e;color:#fff4e1;color-scheme:dark;font:inherit;padding:.4em}input[type=checkbox]{width:23px;margin:0;accent-color:#f4c88e}input:focus-visible{outline:3px solid #ffe1a0;outline-offset:2px}output{display:block;margin-top:.65em;color:#ffe2a1}@media(prefers-reduced-motion:reduce){.mark{animation:none}}</style>
 <small>COUNTER / BRASS DIVIDERS</small><h2>Change tray</h2><p>Find exact change for a token amount from finite stocks of three denominations. Uses the fewest tokens; equal counts favour earlier fields.</p><svg viewBox="0 0 430 117" aria-hidden="true"><path d="M34 24h360l-15 75H49Z" fill="#543443" stroke="#c38e78"/><path d="M149 27v69m125-69v69" stroke="#d7a479" stroke-width="2"/><path d="M45 42h337" stroke="#d7a479" opacity=".43"/><g class="paint"></g></svg><div class="fields">${fields.map((label,i)=>`<label>${label}<input type="${kind[i]}" ${kind[i]==='number'?'step="1" min="0" max="'+limits[i]+'" required':kind[i]==='time'?'step="60" required':''}></label>`).join('')}</div><output aria-live="polite"></output>`;
 this.#fields=[...this.#r.querySelectorAll('input')];this.value=this.#v;
 this.#r.addEventListener('input',()=>{const v=this.#fields.map((f,i)=>kind[i]==='number'?f.valueAsNumber:kind[i]==='checkbox'?f.checked:f.value);try{this.value=v;}catch(e){this.#r.querySelector('output').textContent=e.message;return;}this.dispatchEvent(new CustomEvent('lantern-change',{detail:this.value,bubbles:true,composed:true}));});}
 get value(){return {inputs:[...this.#v],...calculate(this.#v)};}
 set value(v){const data=calculate(v);this.#v=[...v];this.#fields.forEach((f,i)=>{if(kind[i]==='checkbox')f.checked=v[i];else if(f.value!==String(v[i]))f.value=v[i];});this.#r.querySelector('.paint').innerHTML='<g class="mark">'+graphic(data)+'</g>';this.#r.querySelector('output').textContent=data.summary;}
}
if(globalThis.customElements&&!customElements.get('lantern-change-tray'))customElements.define('lantern-change-tray',Instrument);
