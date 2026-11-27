const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),personal=path.join(root,'vietnamlawyer-site/.sites-checkout'),firm=path.join(root,'vietnamlawyers-site/.sites-checkout');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,t)=>fs.writeFileSync(p,t);
const browser=JSON.parse(read(path.join(__dirname,'production/browser-validation.json'))),crawl=JSON.parse(read(path.join(__dirname,'production/crawl-validation.json')));
assert.equal(browser.passed,true);assert.equal(crawl.passed,true);assert.equal(browser.navigation.length,2);
const deployment=JSON.parse(read(path.join(__dirname,'production/deployment.json')));
assert.equal(deployment.status,'succeeded');
const sha='bb5bb140612c1507bd06e77e8702757a74f8b440';
const evidence={localDate:'2026-11-26',timezone:'Asia/Saigon',status:'published-and-production-verified',domain:'https://vietnamlawyer.ai',implementationCommit:sha,sitesVersion:8,deployment,browser,crawl,github:{repository:'https://github.com/maplelaja/franc-liu-website',branch:'main',implementationPushed:true,implementationCommit:sha},scope:['English and Vietnamese homepages','desktop and mobile navigation','contact routing and mailto drafts','law-firm deployment services','independent international examples','planned bilingual YouTube channels'],limits:['No email was sent; mailto recipient, subject and body were checked.','Ops internal functionality was not audited.','YouTube channel URLs remain pending.','No production website changes to vietnamlawyers.ai.','No new GSC/GA4 performance evidence.']};
write(path.join(personal,'docs/phase-one-production-2026-11-26.json'),JSON.stringify(evidence,null,2)+'\n');
const release=`2026-11-26（Asia/Saigon）：用户审核认可并明确授权后，英语版和越南语版已正式发布。Sites第8版，发布源码提交\`${sha}\`，部署\`${deployment.id}\`成功。正式域名34页均返回200，标题和摘要各34个且唯一，语言、canonical、内链及锚点检查通过；12个重点页面×4种宽度共48组布局、手机自动可访问性及脚本检查通过。英越桌面各6个导航逐项点击、双向语言切换、手机联系入口、菜单键盘操作、首页主按钮至对应联系锚点、三类邮件收件人／主题／正文以及无JavaScript读取检查通过。未真实发送邮件。`;
for(const [locale,file] of [['en','English-Phase1-Reference.md'],['vi','Vietnamese-Phase1-Reference.md']]){
 const p=path.join(personal,'docs/restructure-2026-11-26',file);let t=read(p);
 t=t.replace(/^状态：.*$/m,'状态：第一阶段已获用户审核认可，2026-11-26正式发布并通过线上验收。页面实现已同步GitHub，本文是后续优化的已发布基线；发布前预览证据保留。');
 const vi=locale==='vi';
 t=t.replace(/## 2\. 审核入口[\s\S]*?(?=## 3\.)/,`## 2. 正式入口与验收证据\n\n- [正式首页](https://vietnamlawyer.ai/${vi?'vi':''})\n- [正式联系路径](https://vietnamlawyer.ai/${vi?'vi/lien-he#deployment':'contact#legal'})\n${vi?'- [律所AI部署服务](https://vietnamlawyer.ai/vi/trien-khai-ai-cong-ty-luat)\n':''}- [正式发布及验收记录](../phase-one-production-2026-11-26.json)\n- [GitHub实现提交](https://github.com/maplelaja/franc-liu-website/commit/${sha})\n- [发布前预览验收](../phase-one-validation-2026-11-26.json)\n\n${release}\n\n`);
 t=t.replace('- 本次仅本地预览，正式站未发布，GitHub与Sites版本未同步。','- 正式站已发布并复验；GitHub已同步发布源码。上述构建、类型与14项回归为发布前检查，正式浏览器及34页复验见第2节。');
 t=t.replace('### 审核后发布前','### 第一阶段发布与项目接洽');
 t=t.replace('- [ ] 审核首屏、品牌名称、服务描述、部署范围与联系措辞。','- [x] 用户审核认可首屏、品牌名称、服务描述、部署范围与联系措辞。');
 t=t.replace('- [ ] 确认法律服务与部署服务的实际合同主体、支持方式和费用口径。','- [ ] 每个具体委托／部署项目开始前确认合同主体、支持方式和费用；页面保留按项目约定的表述。');
 t=t.replace('- [ ] 根据审核意见更新页面与本文；有改动时只重验受影响范围。','- [x] 已落实本轮审核补充并更新页面与本文；后续改动重新验收受影响范围。');
 t=t.replace('- [ ] 获得发布指示后同步托管源码、保存版本并发布，记录正式域名复验与版本。','- [x] 获得发布指示，已同步托管源码、保存Sites第8版并发布，正式域名复验通过；GitHub已同步实现。');
 write(p,t);
}
let positioning=read(path.join(personal,'POSITIONING.md'));
positioning=positioning.replace('用户已认可重构方向并要求实施第一阶段、提供预览审核；首页、导航和联系路径已在本地实现，尚未正式发布。','用户已审核认可第一阶段并于2026-11-26授权正式发布；英越首页、导航和联系路径已上线，正式域名复验通过，发布源码已同步GitHub。');
positioning=positioning.replace('新首屏、导航、部署服务页和联系分流已在本地实现，待用户预览审核后再发布','新首屏、导航、部署服务页和联系分流已于2026-11-26正式发布并验收');
positioning=positioning.replace('## 本次状态\n','## 本次状态\n\n'+release+' 两份Markdown已更新为正式发布基线；两站定位文档保持一致，律所站页面未修改。\n\n### 发布前过程（历史）\n');
for(const repo of [personal,firm])write(path.join(repo,'POSITIONING.md'),positioning);
let seo=read(path.join(personal,'SEO.md'));
seo=seo.replace('第一阶段本地预览使用 **AI-powered legal support for your business in Vietnam**；此前已发布主题作为历史记录保留，正式站尚未发布本轮改版。','第一阶段正式首页使用 **AI-powered legal support for your business in Vietnam**；2026-11-26已获审核并发布，旧主题保留为历史记录。');
seo=seo.replace('本次从其现有第4版源码继续。','本轮从既有第7版源码继续，现已发布第8版；此前第4版为历史起点。');
seo=seo.replace('### 2026-11-26第一阶段改版：当前状态为本地预览待审核',`### 2026-11-26第一阶段：正式发布与验收\n\n${release}\n\n- [英语首页](https://vietnamlawyer.ai/)与[越南语首页](https://vietnamlawyer.ai/vi)已上线；英语Lawhive／Norm Law独立案例、越南律所实施及流程定制／LLM／本地部署服务，以及双语YouTube规划均按审核版本呈现。频道URL仍待提供，无虚构可点击链接。\n- Sites版本：\`${deployment.version_id}\`。平台发布地址：${deployment.url}。正式域名为https://vietnamlawyer.ai。\n- 发布源码已推送[GitHub实现提交](https://github.com/maplelaja/franc-liu-website/commit/${sha})；后续记录提交仅更新文档和验收证据，不改变该生产构建。\n- [正式验收证据](docs/phase-one-production-2026-11-26.json)、[英语持续参照](docs/restructure-2026-11-26/English-Phase1-Reference.md)、[越南语持续参照](docs/restructure-2026-11-26/Vietnamese-Phase1-Reference.md)。AGENTS.md、两站POSITIONING.md及SEO记录同步当前状态。\n- 本次没有登录Ops审计、真实发送邮件、公开Ops注册或接入客户自动提问；未修改律所网站页面。没有GSC／GA4或搜索效果新证据。\n\n### 2026-11-26第一阶段改版：发布前预览记录（历史）`);
write(path.join(personal,'SEO.md'),seo);
let firmSeo=read(path.join(firm,'SEO.md'));
firmSeo=firmSeo.replace('## 1. 使用方式与状态口径\n','## 1. 使用方式与状态口径\n\n**最新状态：个人站第一阶段已于2026-11-26正式发布。** '+release+' 发布源码已同步[个人GitHub提交](https://github.com/maplelaja/franc-liu-website/commit/'+sha+')，英越两份执行参照已改为发布基线。详见[个人正式验收](../../vietnamlawyer-site/.sites-checkout/docs/phase-one-production-2026-11-26.json)。本仓库仅同步定位、SEO与维护记录，不发布律所页面或更改其业务功能。以下同日预览描述保留为历史过程。\n');
write(path.join(firm,'SEO.md'),firmSeo);
for(const filename of [path.join(root,'AGENTS.md'),path.join(firm,'AGENTS.md')]){
 let t=read(filename);t+='\n- 2026-11-26发布状态：用户已审核认可并授权个人站英越第一阶段正式发布；现已上线并通过正式域名首页、导航及联系路径检查，发布源码已同步GitHub。以个人SEO.md及docs/phase-one-production-2026-11-26.json为本批次发布证据，旧预览限制为历史。\n';write(filename,t);
}
assert.equal(read(path.join(personal,'POSITIONING.md')),read(path.join(firm,'POSITIONING.md')));
for(const filename of ['English-Phase1-Reference.md','Vietnamese-Phase1-Reference.md']){
 const p=path.join(personal,'docs/restructure-2026-11-26',filename),t=read(p);assert.ok(!t.includes('\uFFFD'));
 for(const m of t.matchAll(/\]\(([^)]+)\)/g))if(!/^(https?:|mailto:|#)/.test(m[1]))assert.ok(fs.existsSync(path.resolve(path.dirname(p),m[1].split('#')[0])),m[1]);
}
console.log(JSON.stringify({productionEvidence:true,referenceDocuments:2,positioningIdentical:true,localDocumentLinks:true}));
