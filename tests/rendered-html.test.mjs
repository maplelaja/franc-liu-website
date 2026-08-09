import assert from "node:assert/strict";
import test from "node:test";

const routes = [
  "/", "/about-franc-liu", "/experience-credentials", "/vietnam-expansion",
  "/finance-ma-investment", "/ai-enabled-business-solutions", "/ai-forward-deployment",
  "/data-ai-governance", "/book-publications", "/insights", "/speaking-media", "/contact",
  "/vi", "/vi/gioi-thieu-franc-liu", "/vi/kinh-nghiem-chung-chi",
  "/vi/phat-trien-tai-viet-nam", "/vi/tai-chinh-ma-dau-tu", "/vi/giai-phap-ai-doanh-nghiep",
  "/vi/ai-forward-deployment", "/vi/quan-tri-du-lieu-ai", "/vi/sach-an-pham",
  "/vi/goc-nhin", "/vi/dien-thuyet-dao-tao", "/vi/lien-he",
];

async function worker() {
  const url = new URL("../dist/server/index.js", import.meta.url);
  url.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(url.href)).default;
}

async function fetchRoute(app, path) {
  return app.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders all English and Vietnamese routes", async () => {
  const app = await worker();
  for (const route of routes) {
    const response = await fetchRoute(app, route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.match(html, /Franc Liu/, route);
    assert.doesNotMatch(html, /Feng Liu|Win global|Yingdong/, route);
  }
});

test("homepage carries approved positioning and CTAs", async () => {
  const app = await worker(); const response = await fetchRoute(app, "/"); const html = await response.text();
  assert.match(html, /Better Vietnam expansion decisions/);
  assert.match(html, /Explore AI Solutions to Aid Enterprises/);
  assert.match(html, /Promote Your Growth in Vietnam and South-East Asia/);
  assert.match(html, /Core CFO\/COO Leadership/);
  assert.match(html, /U\.S\. CPA \(AICPA\)/);
  assert.doesNotMatch(html, /15 years|two foreign lawyers|two Vietnamese lawyers/i);
});

test("AI and credentials pages contain production proof", async () => {
  const app = await worker();
  const ai = await (await fetchRoute(app, "/ai-enabled-business-solutions")).text();
  assert.match(ai, /Forward Deployment/); assert.match(ai, /Skill libraries/); assert.match(ai, /MCP/); assert.match(ai, /controlled budgets/);
  const credentials = await (await fetchRoute(app, "/experience-credentials")).text();
  assert.match(credentials, /Shanghai Winglobal Law Firm/); assert.match(credentials, /Ministry of Justice of Vietnam/); assert.match(credentials, /U\.S\. CPA \(AICPA\)/);
  const book = await (await fetchRoute(app, "/book-publications")).text();
  assert.match(book, /3659394726/); assert.match(book, /978-3659394720/);
});

test("robots and sitemap use the singular personal domain", async () => {
  const app = await worker();
  const robots = await (await app.fetch(new Request("http://localhost/robots.txt"), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {} })).text();
  assert.match(robots, /https:\/\/vietnamlawyer\.ai\/sitemap\.xml/);
  const sitemap = await (await app.fetch(new Request("http://localhost/sitemap.xml"), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {} })).text();
  assert.match(sitemap, /https:\/\/vietnamlawyer\.ai\/vi\/giai-phap-ai-doanh-nghiep/);
  assert.doesNotMatch(sitemap, /vietnamlawyers\.ai/);
});
