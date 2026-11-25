import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
async function render(path){const r=await worker.fetch(new Request('https://vietnamlawyer.ai'+path),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){}});return{status:r.status,html:await r.text()};}
test('all sitemap pages provide correct language, self canonical and social URL',async()=>{
 const map=(await render('/sitemap.xml')).html;const urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,34);
 for(const url of urls){const path=new URL(url).pathname,{status,html}=await render(path);assert.equal(status,200,path);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);assert.match(html,new RegExp(`<html lang="${path==='/vi'||path.startsWith('/vi/')?'vi':'en'}"`));const canonical=path==='/'?url.replace(/\/$/,''):url;assert.ok(html.includes(`rel="canonical" href="${canonical}"`),path);assert.ok(html.includes(`property="og:url" content="${canonical}"`),path);}
});
test('Vietnamese channel points to the law firm and alumni sources remain attributable',async()=>{
 const vi=(await render('/vi')).html;for(const href of ['https://vietnamlawyers.ai/vi','https://vietnamlawyers.ai/vi/thi-thuc-lao-dong-trung-quoc','/vi/legal-fde'])assert.ok(vi.includes(`href="${href}"`));
 for(const route of ['/usc-alumni-vietnam','/vi/cuu-sinh-vien-usc-viet-nam']){const {status,html}=await render(route);assert.equal(status,200);assert.match(html,/https:\/\/alumni\.usc\.edu\/alumni-near-you\//);assert.match(html,/https:\/\/today\.usc\.edu\//);assert.match(html,/2017/);assert.doesNotMatch(html,/chat\.whatsapp\.com/);}
 assert.match((await render('/')).html,/Tiếng Việt/);assert.equal((await render('/vi/not-published')).status,404);
});
test('new legal-counsel positioning is consistent across metadata and public identity',async()=>{
 const {html}=await render('/');assert.match(html,/<h1>AI-powered legal support for your business in Vietnam\.<\/h1>/);assert.match(html,/og-phase-one-en\.png/);assert.match(html,/href="\/contact#legal"/);assert.doesNotMatch(html,/Vietnam Business · Responsible AI|Better Vietnam expansion decisions/);
 const schema=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));const person=schema.find(s=>s['@type']==='Person');assert.equal(person.alumniOf.name,'University of Southern California');assert.equal(person.affiliation.url,'https://vietnamlawyers.ai/');
 for(const route of ['/about-franc-liu','/vietnam-expansion','/finance-ma-investment','/ai-enabled-business-solutions','/ai-training','/contact']){const page=(await render(route)).html;assert.match(page,/<title>[^<]*(?:Legal|legal|Law)/,route);}
});
