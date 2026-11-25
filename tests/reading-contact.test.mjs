import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
const render = async path => {
  const response = await worker.fetch(new Request('https://vietnamlawyer.ai' + path), {ASSETS:{fetch:async()=>new Response('',{status:404})}}, {waitUntil(){}});
  assert.equal(response.status,200,path); return (await response.text()).replace(/<script(?! type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g,'');
};
test('both contact pages offer a direct email without requiring a social account',async()=>{
  for(const path of ['/contact','/vi/lien-he']){
    const html=await render(path),hero=html.match(/<header class="page-hero">([\s\S]*?)<\/header>/)?.[1];
    assert.ok(hero?.includes('mailto:Franc.f.LIU@Gmail.com'),path);
    assert.match(hero,/linkedin.com\/in\/francliu/);
    assert.doesNotMatch(html,/>Continue<|>Tiếp tục</);
  }
  const vi=await render('/vi/lien-he');assert.match(vi,/<h1>[^<]*AI[^<]*dữ liệu/);assert.match(vi,/không phải cam kết rằng mọi chức năng đã sẵn có/);
});
test('all detail pages have matching breadcrumb schema and working section links',async()=>{
  const xml=await render('/sitemap.xml');
  const paths=[...xml.matchAll(/<loc>https:\/\/vietnamlawyer.ai([^<]*)<\/loc>/g)].map(m=>m[1]).filter(p=>p!=='/'&&p!=='/vi');
  assert.equal(paths.length,32);
  for(const path of paths){
    const html=await render(path);
    const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));
    const crumb=schemas.find(s=>s['@type']==='BreadcrumbList');assert.equal(crumb.itemListElement.at(-1).item,'https://vietnamlawyer.ai'+path);
    for(const link of html.matchAll(/href="#(section-\d+)"/g))assert.ok(html.includes(`id="${link[1]}"`),path);
    assert.match(html,/class="page-cta"/);
  }
});
