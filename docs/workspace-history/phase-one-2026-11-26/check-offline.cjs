const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL,fileURLToPath}=require('node:url');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const root=path.join(__dirname,'review-site');
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):[path.join(dir,d.name)]);}
(async()=>{
  let htmlCount=0;
  for(const file of files(root).filter(f=>f.endsWith('.html'))){htmlCount++;const html=fs.readFileSync(file,'utf8');for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const href=m[1].replaceAll('&amp;','&');if(/^(?:https?:|mailto:|tel:|data:)/.test(href))continue;
    const url=new URL(href,pathToFileURL(file));assert.ok(fs.existsSync(fileURLToPath(url)),file+' '+href);
  }}
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
  try{const page=await browser.newPage({viewport:{width:390,height:900}});for(const locale of ['en','vi']){
    const file=path.join(root,locale==='vi'?'vi':'','index.html');await page.goto(pathToFileURL(file).href);
    assert.ok(await page.locator('h1').isVisible());assert.equal(await page.locator('.workflow-panel').evaluate(n=>getComputedStyle(n).backgroundImage.includes('linear-gradient')),true);
    await page.locator('.phase-person img').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('.phase-person img').naturalWidth>0);
    await page.locator('.phase-hero .button--primary').click();assert.ok(page.url().includes(locale==='vi'?'lien-he':'contact'));
    assert.ok(await page.locator(locale==='vi'?'#deployment':'#legal').isVisible());
  }}finally{await browser.close();}
  const report={htmlFiles:htmlCount,localReferencesValid:true,offlineHomeAndContact:true,passed:true};fs.writeFileSync(path.join(__dirname,'preview','offline-validation.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
})();
