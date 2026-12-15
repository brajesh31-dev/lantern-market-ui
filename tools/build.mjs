import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['market-itinerary','time-budget','shopping-allocation','opening-overlap','change-tray','group-settlement','queue-waves','priority-board','coupon-threshold','bag-fit'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','market.css','lantern-market-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','SECURITY.md','SUPPORT.md','CODE_OF_CONDUCT.md','CHANGELOG.md','CONTRIBUTING.md','RELEASE.md','NOTICE'])await copyFile(file,'dist/'+file);
await mkdir('dist/docs/visuals',{recursive:true});
for(const file of ['ARCHITECTURE.md','INTERACTION.md','VERIFICATION.md','PLANNING-MATH.md','INSTALL.md','visuals/lantern-study.png','visuals/lantern-relief.png','visuals/lantern-phases.png','visuals/field-instruments.png'])await copyFile('docs/'+file,'dist/docs/'+file);
await mkdir('dist/examples/market-pocket-card',{recursive:true});
for(const file of ['index.html','card.css','card.js'])await copyFile('examples/market-pocket-card/'+file,'dist/examples/market-pocket-card/'+file);
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
