import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
async function render(path) {
  const response=await worker.fetch(new Request('https://vietnamlawyer.ai'+path),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){}});
  assert.equal(response.status,200,path);
  return (await response.text()).replace(/<script(?! type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g,'');
}
test('homepages distinguish business legal support from law-firm deployment and internal Ops access',async()=>{
  const en=await render('/'),vi=await render('/vi');
  assert.match(en,/href="\/contact#legal"/);
  assert.match(en,/lawyer works with AI in our internal operations system/);
  assert.match(vi,/Dịch vụ triển khai|DỊCH VỤ TRIỂN KHAI/);
  assert.match(vi,/href="\/vi\/lien-he#deployment"/);
  assert.match(vi,/đang sử dụng và kiểm chứng nội bộ/);
  assert.match(vi,/Ops đã được triển khai tại công ty luật ở Việt Nam/);
  assert.match(vi,/triển khai tại chỗ/);
  for(const html of [en,vi]) {
    assert.doesNotMatch(html,/href="https:\/\/ops\.vietnamlawyer\.ai\/(?:signup|register|trial)/);
    assert.doesNotMatch(html,/Start free trial|Buy now|Dùng thử miễn phí|Mua ngay/);
    assert.doesNotMatch(html,/<link rel="alternate"[^>]*hrefLang=/i);
  }
});
test('both contact routes provide all intent anchors and correctly encoded email drafts',async()=>{
  for(const route of ['/contact','/vi/lien-he']) {
    const html=await render(route);
    const choices=html.match(/<section class="contact-routing">([\s\S]*?)<\/section>/)[1];
    for(const id of ['legal','deployment','inhouse'])assert.ok(choices.includes(`id="${id}"`));
    const mails=[...choices.matchAll(/href="(mailto:[^"]+)"/g)].map(m=>new URL(m[1].replaceAll('&amp;','&')));
    const templates=mails.filter(u=>u.searchParams.has('subject'));
    assert.equal(templates.length,3);
    assert.equal(new Set(templates.map(u=>u.searchParams.get('subject'))).size,3);
    for(const mail of templates){assert.equal(mail.pathname,'Franc.f.LIU@Gmail.com');assert.ok(mail.searchParams.get('body').includes('\n'));}
    assert.match(html,/future development|kế hoạch cho giai đoạn sau/);
  }
});
test('new service paths exist and distinguish deployment work from access to Ops',async()=>{
  for(const route of ['/legal-services','/how-it-works','/scope-and-fees','/vi/trien-khai-ai-cong-ty-luat'])assert.match(await render(route),/<h1>/);
  assert.match(await render('/vi/trien-khai-ai-cong-ty-luat'),/Quyền truy cập hoặc sử dụng Ops cần xác nhận riêng/);
  assert.match(await render('/scope-and-fees'),/separate scope, fee arrangement and contracting party/);
});
