const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const base='http://127.0.0.1:3007',origin='https://vietnamlawyer.ai';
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
  fs.mkdirSync(out,{recursive:true});fs.cpSync(path.join(repo,'dist/client'),out,{recursive:true});
  for(const [route,html] of pages){
    const dest=local(route),directory=path.dirname(dest);fs.mkdirSync(directory,{recursive:true});
    let snapshot=html.replace(/<script(?! type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g,'').replace(/<link\b[^>]*rel="(?:modulepreload|preload)"[^>]*>/g,'');
    snapshot=snapshot.replace(/(href|src)="(\/[^\"]*)"/g,(match,attr,value)=>{
      const url=new URL(decode(value),origin),target=pages.has(url.pathname)?local(url.pathname):path.join(out,url.pathname.replace(/^\//,''));
      let relative=path.relative(directory,target).replaceAll('\\','/');return `${attr}="${relative+url.search+url.hash}"`;
    });
    snapshot=snapshot.replace('</head>','<meta name="robots" content="noindex,nofollow"/></head>');
    fs.writeFileSync(dest,snapshot);
  }
  fs.writeFileSync(path.join(out,'start.html'),'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>vietnamlawyer.ai 第一阶段审核预览</title><style>body{font:18px/1.8 Arial;max-width:900px;margin:60px auto;padding:24px;background:#f5f7fb;color:#132a46}a{display:block;margin:16px 0;color:#1b51bd}h1{font-size:32px}</style><h1>vietnamlawyer.ai 第一阶段审核预览</h1><p>2026年11月26日 · 本地静态审核快照，尚未发布正式网站。页面与邮件链接可以打开；此快照不含在线系统或客户数据。</p><a href="index.html">英语首页</a><a href="vi/index.html">越南语首页</a><a href="vi/trien-khai-ai-cong-ty-luat/index.html">越南语部署服务页</a><a href="contact/index.html#legal">英语联系路径</a><a href="vi/lien-he/index.html#deployment">越南语部署联系路径</a></html>');
  const report={checkedAt:new Date().toISOString(),pages:pages.size,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,internalLinksAndAnchors:true,errors,passed:true,reviewDirectory:out};
  fs.writeFileSync(path.join(__dirname,'preview','crawl-validation.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
})();
