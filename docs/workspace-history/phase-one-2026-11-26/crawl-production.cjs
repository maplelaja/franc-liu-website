const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const base='https://vietnamlawyer.ai',origin='https://vietnamlawyer.ai';
const out=path.join(__dirname,'review-site'),repo=path.resolve(__dirname,'../vietnamlawyer-site/.sites-checkout');
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#x27;',"'");
const local=(route)=>path.join(out,route.replace(/^\//,''),'index.html');
(async()=>{
  const xml=await(await fetch(base+'/sitemap.xml')).text();
  const routes=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  assert.equal(routes.length,34);const pages=new Map();
  await Promise.all(routes.map(async route=>{const response=await fetch(base+route);assert.equal(response.status,200,route);pages.set(route,await response.text());}));
  const errors=[],titles=new Map(),descriptions=new Map();
  for(const [route,html] of pages){
    const clean=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''),title=html.match(/<title>(.*?)<\/title>/)?.[1],description=html.match(/<meta name="description" content="([^"]*)"/)?.[1];
    if((clean.match(/<h1[ >]/g)||[]).length!==1)errors.push(route+': H1');
    if(!title||titles.has(title))errors.push(route+': title');titles.set(title,route);
    if(!description||descriptions.has(description))errors.push(route+': description');descriptions.set(description,route);
    const lang=route==='/vi'||route.startsWith('/vi/')?'vi':'en';if(!clean.includes(`<html lang="${lang}"`))errors.push(route+': language');
    const canonical=html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];if(!canonical||new URL(canonical).pathname!==route)errors.push(route+': canonical');
    for(const m of clean.matchAll(/<a\b[^>]*href="([^"]*)"/g)){
      const href=decode(m[1]);if(/^(mailto:|tel:)/.test(href))continue;
      const url=new URL(href,origin+route);if(url.origin!==origin)continue;
      const dest=pages.get(url.pathname);if(!dest){errors.push(route+': unlisted '+href);continue;}
      if(url.hash&&!dest.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`))errors.push(route+': missing anchor '+href);
    }
    for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
  }
  assert.deepEqual(errors,[]);
  const report={base,checkedAt:new Date().toISOString(),pages:pages.size,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,internalLinksAndAnchors:true,errors,passed:true}; fs.mkdirSync(path.join(__dirname,'production'),{recursive:true}); fs.writeFileSync(path.join(__dirname,'production','crawl-validation.json'),JSON.stringify(report,null,2)); console.log(JSON.stringify(report));
})();

