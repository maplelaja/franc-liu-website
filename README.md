# vietnamlawyer.ai — Franc Liu

个人网站完整源码与维护文档。正式站：[英语](https://vietnamlawyer.ai/) · [越南语](https://vietnamlawyer.ai/vi)。

## 定位与维护入口

- 英语面向欧美客户的越南业务法律服务，律师主导，AI辅助提高效率与控制成本。
- 越南语优先面向越南律所的运营AI Agent及部署服务，保留企业法务需求与客户数据自主控制。
- Ops已在越南本土律所实施，目前内部使用和验证；可按律所及其客户要求定制流程、接入知名LLM或提供Ops本地部署。具体配置按项目约定，应用本地部署不等于模型全部离线。
- 网站提供联系律师和部署需求接洽入口；客户问题自动接入Ops及双语YouTube频道仍为后续规划。

维护前阅读[AGENTS.md](AGENTS.md)、[POSITIONING.md](POSITIONING.md)和[SEO.md](SEO.md)。

| 文档 | 用途 |
| --- | --- |
| [英语持续优化参照](docs/restructure-2026-11-26/English-Phase1-Reference.md) | 英语文案、导航、联系路径及后续工作 |
| [越南语持续优化参照](docs/restructure-2026-11-26/Vietnamese-Phase1-Reference.md) | 律所部署、数据控制及后续工作 |
| [正式发布验收](docs/phase-one-production-2026-11-26.json) | Sites第8版和正式域名检查 |
| [建设与验收归档](docs/workspace-history/README.md) | 实现脚本、报告与代表性截图 |
| [本轮仓库检查](docs/repository-sync-2026-11-27/validation.json) | 构建、回归、文档及归档检查 |

## 仓库与同步

- GitHub：[maplelaja/franc-liu-website](https://github.com/maplelaja/franc-liu-website)，主分支`main`。
- Gitee：[SynergyConsulting/AI_lawfirm_website](https://gitee.com/SynergyConsulting/AI_lawfirm_website)，同步分支`main`。
- 律所站`vietnamlawyers.ai`由[HNQD-website](https://github.com/maplelaja/HNQD-website)独立维护。

同步前核对远端分支，保留已有历史；正常推送后核对两端提交一致。源码同步不等于部署。`.openai/hosting.json`保留既有Sites项目身份，不因新增Gitee仓库创建新站。

## 本地运行和检查

需要Node.js >=22.13.0及npm。按锁文件安装：

```sh
npm ci
npm run dev
```

完整检查：

```sh
npm test
npx tsc --noEmit
node scripts/check-repository-docs.mjs
```

`npm test`先构建，再运行`tests/*.test.mjs`全部14项回归，覆盖英越页面、联系分流、SEO和阶段边界。`npm run build`可单独构建，`npm run start`运行构建结果。不要提交依赖缓存、构建产物、凭据或客户资料。

## 文件分工

- `app/phase-one.ts`：英越首页、导航、服务及联系文案，行业案例和YouTube配置。
- `app/home-content.tsx`、`app/site-pages.tsx`、`app/globals.css`：页面展示、导航与样式。
- `app/content.ts`：原有内容及第一阶段覆盖配置，修改时检查实际生效值。
- `app/seo.ts`、`app/layout.tsx`、`app/sitemap.ts`、`app/robots.ts`：元数据、结构化数据及抓取入口。
- `public/`：公开照片、分享图片及图标；`tests/`：回归测试。
- `worker/`、`build/`、`vite.config.ts`：Vinext／Cloudflare Worker构建与托管接入。
- `db/`、`examples/d1/`及`app/chatgpt-auth.ts`：可选基础能力，不代表已启用数据库、公开Ops账号或客户自动提问。
- `docs/`：持续执行参照及验收材料；历史脚本含原工作区路径，不直接重跑。

## 当前发布与边界

生产为2026-11-26发布的Sites第8版，英越34页；本次2026-11-27整理没有重新部署。邮件按钮打开预填草稿，不自动发送。Ops内部功能未由网站验收独立审计。

第三方案例不构成本站合作或背书；模型配置、数据保留、安全能力和量化效果须有证据。频道URL未确认前保持待上线。无GSC／GA4新数据，不把代码同步写成SEO效果提升。
