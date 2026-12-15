import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
 const slugs=['market-itinerary','time-budget','shopping-allocation','opening-overlap','change-tray','group-settlement','queue-waves','priority-board','coupon-threshold','bag-fit'],tags=slugs.map(s=>'lantern-'+s);
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:850}:{width:1024,height:900},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
  const faults=[];page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.url());});
  assert.equal((await page.goto(origin+'/')).status(),200);
  for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
  for(const slug of slugs){
   assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
   const tag='lantern-'+slug,el=page.locator(tag);await el.getByRole('heading').waitFor();
   assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),[tag]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.evaluate(()=>{window.events=[];document.addEventListener('lantern-change',e=>events.push({detail:e.detail,composed:e.composed,bubbles:e.bubbles}));});
   const activate=async button=>{if(mobile)await button.tap();else {await button.focus();await page.keyboard.press('Enter');}};
   if(slug==='market-itinerary'){
    const value=()=>el.evaluate(e=>e.value);
    await el.getByLabel('Optional stop').selectOption('cloth');await el.getByLabel('Visit position').selectOption('1');
    await activate(el.getByRole('button',{name:'Apply stop'}));
    assert.deepEqual(await value(),['gate','cloth','tea','sweet','steps']);
    assert.deepEqual(await el.locator('li').allTextContents(),['East gate','Cloth arcade','Tea window','Sweet counter','Canal steps']);
    const scene=el.locator('svg'),pos=()=>el.evaluate(e=>e.lanternPosition);
    if(!mobile)await el.evaluate(e=>{window.stages=[];const svg=e.shadowRoot.querySelector('svg');new MutationObserver(()=>stages.push({
     phase:svg.dataset.phase, at:svg.querySelector('.lantern').getAttribute('transform'),
     strike:+svg.querySelector('.impact').getAttribute('opacity'),cast:+svg.querySelector('.groundLight').getAttribute('opacity'),cloth:+svg.querySelector('.shopGlow[data-stop=cloth]').getAttribute('opacity'),tea:+svg.querySelector('.shopGlow[data-stop=tea]').getAttribute('opacity'),reflection:+svg.querySelector('.waterLight').getAttribute('opacity')
    })).observe(svg,{attributes:true,subtree:true});});
    const preview=el.getByRole('button',{name:'Preview walk'});
    if(!mobile){await activate(preview);await page.keyboard.press('Escape');await el.getByText('Lantern preview canceled',{exact:false}).waitFor();assert.equal(await pos(),0);}
    await activate(preview);
    if(mobile){assert.equal(await scene.getAttribute('data-phase'),'reduced');assert.equal(Number(await el.locator('.impact').getAttribute('opacity')),0);}
    else{
     for(const phase of ['press','travel','impact','rest']){
      if(phase==='travel')await page.waitForFunction(()=>{const s=stages.at(-1);return s?.phase==='travel'&&s.cloth>.4&&s.cloth>s.tea;},{},{timeout:2500});
      else await page.waitForFunction(p=>stages.at(-1)?.phase===p,phase,{timeout:2500});
      if(process.env.CAPTURE_DIR)await scene.screenshot({path:process.env.CAPTURE_DIR+'/'+phase+'.png'});
     }
     assert(await page.evaluate(()=>stages.some(s=>s.phase==='impact'&&s.strike>.6&&s.reflection>.5)&&stages.some(s=>s.phase==='travel'&&s.cast>.5)&&stages.some(s=>s.phase==='settle')));
    }
    await el.getByText('Walk preview complete',{exact:false}).waitFor();assert.equal(await pos(),1);
    assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));
    const slider=el.getByRole('slider',{name:'Lantern position'});
    if(!mobile){await slider.focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');assert.equal(await pos(),1);await page.keyboard.press('Escape');assert.equal(await slider.inputValue(),'100');await slider.press('Home');await slider.press('ArrowRight');await activate(el.getByRole('button',{name:'Latch lantern'}));await el.getByText('Lantern latched at 1%',{exact:false}).waitFor();assert.equal(await pos(),.01);}
    await activate(el.getByRole('button',{name:'Reset lantern'}));assert.equal(await pos(),0);
    await scene.scrollIntoViewIfNeeded();
    const xy=async(x,y)=>scene.evaluate((svg,[a,b])=>{const p=new DOMPoint(a,b).matrixTransform(svg.getScreenCTM());return {x:p.x,y:p.y};},[x,y]);
    const from=await xy(56,155),to=await xy(295,108);
    if(mobile){
     const session=await page.context().newCDPSession(page);
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
     await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[to]});
     assert.notEqual(await slider.inputValue(),'0','mobile raw drag is captured');
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     await session.detach();
    }else{
     await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:12});
     assert.equal(await pos(),0);assert.equal(await scene.getAttribute('data-phase'),'drag');
     await page.keyboard.press('Escape');await page.mouse.up();assert.equal(await pos(),0);
     await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:12});await page.mouse.up();
    }
    await el.getByText('Lantern latched at',{exact:false}).waitFor();assert(await pos()>.08&&await pos()<.9);
    await el.getByLabel('Visit position').selectOption('0');await el.getByRole('button',{name:'Apply stop'}).press('Enter');
    assert.deepEqual(await value(),['gate','tea','sweet','steps']);
   }else if(slug==='time-budget'){
    const save=el.getByRole('button',{name:'Save budget'}),walk=el.getByLabel('Walking (min)');
    await walk.fill('70');await activate(save);assert(await el.getByText('30 min over',{exact:false}).isVisible());
    assert.equal(await el.evaluate(e=>e.value.walking),20);assert.equal(await el.locator('.stripe').getAttribute('data-rejected'),'true');
    await walk.fill('25');await activate(save);assert.equal(await el.evaluate(e=>e.value.remaining),15);assert.equal(await el.locator('.stripe').getAttribute('data-rejected'),'false');
    assert(await page.evaluate(()=>events.length===1));
   }else if(slug==='shopping-allocation'){
    assert(await el.getByText('Pantry 9 · Prints 5 · Keepsakes 3 · 17 total').isVisible());
    await el.getByLabel('Total units').fill('2');
    for(const label of ['Pantry weight','Prints weight','Keepsakes weight'])await el.getByLabel(label).fill('1');
    assert(await el.getByText('Pantry 1 · Prints 1 · Keepsakes 0 · 2 total').isVisible());
    assert.deepEqual(await el.evaluate(e=>[...e.shadowRoot.querySelectorAll('.basketTokens')].map(g=>g.querySelectorAll('[data-present=true]').length)),[1,1,0]);
    for(const label of ['Pantry weight','Prints weight','Keepsakes weight'])await el.getByLabel(label).fill('0');
    assert(await el.getByText('At least one weight must be positive.').isVisible());
    assert.deepEqual(await el.evaluate(e=>e.value.parts),[0,0,2]);
   }else{
    const tests={
     'opening-overlap':['Visit end','00:00','60 min open during visit'],
     'change-tray':['Change due','12','Tokens A 0 · B 1 · C 2 · 3 total'],
     'group-settlement':['Seat A paid (¢)','0','Seat A pay 468¢ · Seat B receive 433¢ · Seat C receive 35¢'],
     'queue-waves':['People ahead','6','Wave 2 · 17 min until entry · position 1 in wave'],
     'priority-board':['Pin Tea',true,'Tea pinned (2) · Prints (5) · Cloth (3)'],
     'coupon-threshold':['Basket (¢)','3000','Eligible · 450¢ discount · 2550¢ after discount'],
     'bag-fit':['Bag inner width (cm)','18','Does not fit either orientation'],
    };
    const [field,input,expected]=tests[slug],control=el.getByLabel(field);
    if(input===true){if(mobile)await control.tap();else{await control.focus();await page.keyboard.press('Space');}}
    else {if(mobile)await control.tap();else await control.focus();await control.fill(input);}
    assert(await el.getByText(expected,{exact:true}).isVisible());
    assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));
    assert.equal(await el.locator('.mark').evaluate(e=>getComputedStyle(e).animationName),mobile?'none':'imprint');
    if(!mobile&&process.env.SEVEN_ART)await el.locator('svg').screenshot({path:process.env.SEVEN_ART+'/'+slug+'.png'});
   }
  }
  assert.equal((await page.goto(origin+'/examples/market-pocket-card/')).status(),200);
  const card=page.locator('#plan'), mt=page.locator('lantern-time-budget'), ma=page.locator('lantern-shopping-allocation');
  const checkpoint=async (s)=>{await page.getByText(s,{exact:true}).waitFor();assert.equal(await card.textContent(),s);};
  const old='20 min free · 17 tokens: 9 pantry / 5 prints / 3 keepsakes';
  await checkpoint(old);
  await mt.getByLabel('Walking (min)').fill('70');
  const save=mt.getByRole('button',{name:'Save budget'});
  if(mobile)await save.tap();else await save.press('Enter');
  await mt.getByText('30 min over',{exact:false}).waitFor();
  await checkpoint(old);
  await mt.getByLabel('Walking (min)').fill('25');
  if(mobile)await save.tap();else await save.press('Enter');
  await checkpoint('15 min free · 17 tokens: 9 pantry / 5 prints / 3 keepsakes');
  await ma.getByLabel('Total units').fill('20');
  await checkpoint('15 min free · 20 tokens: 10 pantry / 6 prints / 4 keepsakes');
  assert.equal(await page.getByRole('button',{name:'Print accepted plan'}).isEnabled(),true);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch + reduced motion: PASS':'1024px keyboard + reordered storefront illumination: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
