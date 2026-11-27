const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const base='https://vietnamlawyer.ai',out=path.join(__dirname,'production');
fs.mkdirSync(out,{recursive:true});
const routes=['/','/vi','/contact','/vi/lien-he','/legal-services','/how-it-works','/scope-and-fees','/legal-fde','/vi/legal-fde','/vi/trien-khai-ai-cong-ty-luat','/vi/quan-tri-du-lieu-ai','/vi/dao-tao-ai'];
(async()=>{
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
  const report={base,checkedAt:new Date().toISOString(),routes:[],screenshots:[],errors:[]};
  try {
    for(const route of routes){
      const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript({path:path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout/node_modules/axe-core/axe.min.js')});
      assert.equal((await page.goto(base+route,{waitUntil:'networkidle'})).status(),200,route);
      assert.equal(await page.locator('h1').count(),1,route);
      if(route==='/'||route==='/vi'){
        assert.equal(await page.locator('#videos').count(),1);
        assert.equal(await page.locator('#videos a').count(),0);
        assert.ok((await page.locator('#videos .channel-status').textContent()).includes(route==='/vi'?'tiếng Việt':'English-language'));
        if(route==='/'){
          assert.equal(await page.locator('#international-examples .service-card').count(),2);
          assert.ok(await page.locator('#international-examples a[href="https://lawhive.com/about"]').count());
          assert.ok(await page.locator('#international-examples a[href="https://www.normlaw.com/"]').count());
        }else assert.ok((await page.locator('.phase-hero .lede').textContent()).includes('triển khai tại chỗ'));
        if(route==='/')await page.locator('#international-examples').screenshot({path:path.join(out,'en-international-examples.png')});
        await page.locator('#videos').screenshot({path:path.join(out,(route==='/vi'?'vi':'en')+'-youtube-plan.png')});
      }
      const widths=[];
      for(const width of [1440,768,390,320]){
        await page.setViewportSize({width,height:1000});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow at '+width);
        widths.push(width);
        if(['/','/vi'].includes(route)&&[1440,390].includes(width)){
          await page.locator('.phase-person img').scrollIntoViewIfNeeded();
          await page.waitForFunction(()=>{const img=document.querySelector('.phase-person img');return img.complete&&img.naturalWidth>0;});
          await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
          const filename=(route==='/vi'?'vi':'en')+'-home-'+width+'.png';
          await page.screenshot({path:path.join(out,filename),fullPage:true});report.screenshots.push(filename);
          if(width===1440)await page.screenshot({path:path.join(out,(route==='/vi'?'vi':'en')+'-hero-1440.png')});
        }
      }
      const audit=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));});
      assert.deepEqual(audit,[],route+' accessibility');
      const menu=page.locator('.mobile-nav');
      await menu.locator('summary').focus();await page.keyboard.press('Enter');assert.notEqual(await menu.getAttribute('open'),null);
      const menuLinks=await menu.locator('nav a').count();assert.ok(menuLinks>=6);
      await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('open'),null);
      assert.ok(await menu.locator('summary').evaluate(n=>document.activeElement===n));
      if(route==='/contact'||route==='/vi/lien-he'){
        for(const id of ['legal','deployment','inhouse']){
          const link=page.locator('#'+id+' a[href^="mailto:"]');
          const url=new URL(await link.getAttribute('href'));assert.ok(url.searchParams.get('subject'));assert.ok(url.searchParams.get('body').includes('\n'));
        }
      }
      assert.deepEqual(errors,[],route+' JS errors');
      report.routes.push({route,widths,keyboardMenu:true,emailTemplates:route.includes('contact')||route.includes('lien-he'),axeViolations:audit.length,scriptErrors:errors.length});
      await page.close();
    }
    const page=await browser.newPage();
    for(const [home,cta,target] of [['/','.phase-hero a.button--primary','/contact#legal'],['/vi','.phase-hero a.button--primary','/vi/lien-he#deployment']]){
      await page.goto(base+home,{waitUntil:'networkidle'});await page.locator(cta).click();await page.waitForURL(base+target);
      const id=new URL(page.url()).hash;await page.locator(id).scrollIntoViewIfNeeded();assert.ok(await page.locator(id+' a[href^="mailto:"]').isVisible());
    }
    report.navigation=[];
    for(const home of ['/','/vi']){
      await page.setViewportSize({width:1440,height:1000});
      await page.goto(base+home,{waitUntil:'networkidle'});
      const hrefs=await page.locator('.site-header > nav a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
      assert.equal(hrefs.length,6);
      for(const href of hrefs){
        await page.goto(base+home,{waitUntil:'networkidle'});
        await page.locator('.site-header > nav a[href="'+href+'"]').click();
        await page.waitForURL(base+href);assert.ok(await page.locator('h1').isVisible());
      }
      await page.goto(base+home,{waitUntil:'networkidle'});
      await page.locator('.header-actions .language').click();await page.waitForURL(base+(home==='/vi'?'/':'/vi'));
      await page.setViewportSize({width:390,height:900});await page.goto(base+home,{waitUntil:'networkidle'});
      await page.locator('.mobile-nav summary').click();
      const contact=home==='/vi'?'/vi/lien-he':'/contact';
      await page.locator('.mobile-nav nav a[href="'+contact+'"]').click();await page.waitForURL(base+contact);
      assert.ok(await page.locator('.contact-routing').isVisible());
      for(const id of ['legal','deployment','inhouse']){
        const href=await page.locator('#'+id+' a[href^="mailto:"]').getAttribute('href');
        assert.equal(new URL(href).pathname.toLowerCase(),'franc.f.liu@gmail.com');
      }
      report.navigation.push({home,desktopLinks:hrefs,languageSwitch:true,mobileContact:true,correctEmailRecipient:true});
    }
    const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}});
    for(const route of ['/','/vi']){const p=await nojs.newPage();await p.goto(base+route);assert.ok(await p.locator('h1').isVisible());await p.locator('.mobile-nav summary').click();assert.ok(await p.locator('.mobile-nav nav a').first().isVisible());await p.close();}
    await nojs.close();await page.close();report.passed=true;
  } catch(e) {report.passed=false;report.errors.push(e.stack);process.exitCode=1;}
  finally {await browser.close();fs.writeFileSync(path.join(out,'browser-validation.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));}
})();

