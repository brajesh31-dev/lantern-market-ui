import '../../time-budget/time-budget.js';
import '../../shopping-allocation/shopping-allocation.js';

const time=document.querySelector('lantern-time-budget');
const allocation=document.querySelector('lantern-shopping-allocation');
const plan=document.querySelector('#plan');
const print=document.querySelector('#print');
function render(){
  const {remaining}=time.value;
  const {total,parts:[pantry,prints,keepsakes]}=allocation.value;
  const text=`${remaining} min free · ${total} tokens: ${pantry} pantry / ${prints} prints / ${keepsakes} keepsakes`;
  if(plan.value!==text)plan.value=text;
  print.disabled=false;
}
for(const tool of [time,allocation])tool.addEventListener('lantern-change',render);
print.addEventListener('click',()=>window.print());
render();
