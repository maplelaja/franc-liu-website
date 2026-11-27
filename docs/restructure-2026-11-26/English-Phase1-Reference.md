# vietnamlawyer.ai 英语版重构与持续优化执行参照

日期：2026年11月26日（Asia/Saigon）

状态：第一阶段已获用户审核认可，2026-11-26正式发布并通过线上验收。页面实现已同步GitHub，本文是后续优化的已发布基线；发布前预览证据保留。

## 1. 受众、定位与阶段

主要受众：在越南经营、投资或交易的欧洲及北美企业和决策者。辅助入口面向需要AI部署服务的越南律所。

核心主张：律师主导，AI支持分析与流程协作，减少重复工作，提高交付效率并帮助控制法律成本。以具体成果、范围、费用和律师责任解释服务价值。

最新补充依据：2026年11月26日，用户确认Ops已经在越南本土律所实施，并确认可提供流程定制、知名LLM接入和本地部署。此为所有者确认的实施与服务能力，未公开客户名称、未登录Ops独立审计，不能扩写为多家外部客户成功交付。

当前事实：ops.vietnamlawyer.ai已在越南本土律所实施，初步内部使用和继续验证。验证完成后作为展示品向其他律所推广。部署服务包括按律所及其客户要求定制流程、接入知名模型，以及Ops本地部署；配置、基础设施、实际接入模型、费用和支持范围按项目确定。这不等于已经开放Ops软件注册、试用或购买。

本地部署范围：Ops应用本地部署与LLM推理本地化分别说明。如果选择外部模型API，仍须确认该模型的数据流、保留与供应商条款；不把Ops本地部署写成所有模型均离线、零留存或绝不出境。暂不列举未经逐一确认的具体模型、版本或安全认证。

当前法律服务流程：律师与客户沟通 → 律师初步分析 → 事项录入内部Agent系统 → 律师与LLM协作 → 律师复核并形成最终方案。

后续规划：客户直接在网站提问，问题自动接入系统，再由律师与LLM协作完成；当前未实现直接问题接入。

## 2. 正式入口与验收证据

- [正式首页](https://vietnamlawyer.ai/)
- [正式联系路径](https://vietnamlawyer.ai/contact#legal)
- [正式发布及验收记录](../phase-one-production-2026-11-26.json)
- [GitHub实现提交](https://github.com/maplelaja/franc-liu-website/commit/bb5bb140612c1507bd06e77e8702757a74f8b440)
- [发布前预览验收](../phase-one-validation-2026-11-26.json)

2026-11-26（Asia/Saigon）：用户审核认可并明确授权后，英语版和越南语版已正式发布。Sites第8版，发布源码提交`bb5bb140612c1507bd06e77e8702757a74f8b440`，部署`appgdep_6b0721b0e7b88191a60d84385337bb8d`成功。正式域名34页均返回200，标题和摘要各34个且唯一，语言、canonical、内链及锚点检查通过；12个重点页面×4种宽度共48组布局、手机自动可访问性及脚本检查通过。英越桌面各6个导航逐项点击、双向语言切换、手机联系入口、菜单键盘操作、首页主按钮至对应联系锚点、三类邮件收件人／主题／正文以及无JavaScript读取检查通过。未真实发送邮件。

## 3. 导航与联系路径

| 导航文字 | 路径 |
| --- | --- |
| Legal services | /legal-services |
| How it works | /how-it-works |
| Scope & fees | /scope-and-fees |
| For law firms | /legal-fde |
| About | /about-franc-liu |
| Contact | /contact |

首页主按钮：**Discuss your legal needs** → /contact#legal

首页次按钮：**How our service works** → /how-it-works

联系页分流（均发送给Franc.f.LIU@Gmail.com，由用户在邮件应用中检查后发送；网站没有自动提交表单或自动发送邮件）：

### Legal support for your Vietnam business

锚点：#legal

Tell us your business context, the question, the jurisdiction and the deadline. A lawyer will assess the appropriate next steps.

按钮：Email about a legal matter

预填邮件主题：Vietnam business legal support

预填内容：

```text
Organization and role:
Business context and jurisdiction:
Legal question and desired outcome:
Key deadline:

Brief overview only; no confidential attachments.
```

### AI deployment for a law firm

锚点：#deployment

Describe one workflow, who uses it and your data requirements. Discuss assessment, implementation and training separately from access to Ops.

按钮：Email about law-firm deployment

预填邮件主题：AI deployment for a law firm in Vietnam

预填内容：

```text
Law firm and role:
Workflow to improve:
Users and existing tools:
Data-control requirements:
Desired outcome:

No client files or confidential attachments.
```

### AI workflows for an in-house team

锚点：#inhouse

Discuss an internal legal workflow and the approvals, data controls and training your team needs.

按钮：Email about an in-house workflow

预填邮件主题：AI workflow for an in-house legal team

预填内容：

```text
Organization and role:
Workflow and users:
Data requirements:
Desired outcome and timing:

Brief overview only; no confidential attachments.
```

## 4. 首页正式文案基线

此处来自本轮实现的内容配置，作为后续优化对照。改文案时同时检查按钮落点、元数据、联系页和专业边界。

### 首屏

VIETNAMLAWYER.AI · LAWYER-LED. AI-POWERED.

**AI-powered legal support for your business in Vietnam.**

Work directly with a lawyer who understands your business. AI-assisted analysis and structured workflows help reduce repetitive work, improve delivery efficiency and keep legal costs under better control.

阶段／受众说明：For European and North American businesses entering, operating or investing in Vietnam.

### 协作流程

**From a question to a reviewed solution.**

- **Talk to a lawyer**：Explain the decision, your business context and your deadline.
- **Agree the scope**：A lawyer makes an initial assessment and confirms the next steps.
- **Develop the solution**：The lawyer works with AI in our internal operations system.
- **Review and advise**：The responsible lawyer reviews the work and explains the recommended actions.

Ops is in internal use and validation. Start by speaking with a lawyer.

### 服务入口

**Start with the legal outcome you need.**

#### Contracts & commercial decisions

Define the review scope, identify risks and agree the document changes or negotiation support you need.

Explore contract support → /legal-services#section-1

#### Vietnam entry & ongoing operations

Connect investment, contracts, employment and governance questions with the right professional support.

Explore Vietnam legal support → /vietnam-expansion

#### Transactions & due diligence

Organize the issues, documents and decisions that matter to an investment or transaction.

Explore transaction support → /finance-ma-investment

### Less repetitive work. Better cost control.

AI helps with analysis and workflow coordination. Lawyer time stays focused on judgment, communication and review. We agree the scope and fee arrangements before work starts, and discuss additional work before expanding the engagement.

Understand scope & fees → /scope-and-fees

### Bring AI into the way your firm works.

Ops has been implemented in a law firm in Vietnam and is in internal use and validation. We offer deployment services for other Vietnamese law firms, with workflows tailored to the firm and its clients, connections to leading LLM providers, and on-premises deployment options. Each project agrees its configuration, data handling and training needs; demonstrations follow internal validation.

Discuss a law-firm deployment → /contact#deployment

### Agree how your information is handled.

Start with a brief overview. Before sharing confidential materials, agree the data scope, access, processing services and retention arrangements. Specific controls depend on the confirmed solution.

Data & AI governance → /data-ai-governance

### Legal judgment grounded in business experience.

Franc Liu is a Senior Partner and Co-Managing Partner based primarily in Hanoi. His work combines cross-border legal coordination with technology, finance and operating experience. Vietnam-law advice is handled by appropriately qualified Vietnamese lawyers through the relevant professional entity.

About Franc Liu → /about-franc-liu

### 最后行动入口

**Tell us the decision your business needs to make.**

Begin with a short conversation. Agree the right scope and next steps with a lawyer.

Discuss your legal needs → /contact#legal

### 页脚定位

Lawyer-led legal support for international businesses in Vietnam, with AI-assisted workflows and clearer scope and cost control. AI deployment services for law firms are separately scoped.

### 欧美行业实践案例

**AI-enabled legal services are already in practice.**

Examples from the UK and US show how lawyers are using AI within real legal-service businesses.

#### Lawhive · UK & US

Lawhive describes regulated firms in the UK and US where lawyers deliver legal services supported by its AI operating model. Its UK service combines experienced lawyers with technology and clear pricing.

[Read Lawhive’s own account](https://lawhive.com/about)

#### Norm Law · United States

Norm Law describes AI agents doing first-pass work while attorneys supervise, refine, advise and negotiate. A Blackstone client account published on its website describes efficient transaction review, analysis and drafting with lawyer judgment.

[Read Norm Law’s published example](https://www.normlaw.com/)

Independent industry examples, based on the providers’ own publications. They are not our clients, partners or endorsements, and their results do not establish outcomes for our services.

案例编辑规则：案例来源为2026年11月26日重新读取的官方介绍。Lawhive作为英美AI法律服务运营实践；Norm Law作为美国企业法律服务与客户反馈实践。按来源转述，不添加未核实的节省比例，不使用其标志暗示合作，不把第三方案例归为本网站客户成功案例。

### 英语YouTube栏目

**See lawyers work with Ops.**

Our planned English-language YouTube channel will show how lawyers in a Vietnamese law firm use the agent in real workflows, improve efficiency and progressively strengthen service quality through review and refinement.

- From a client conversation to a lawyer-led work plan
- Workflows tailored to a firm and its clients
- Lawyer–LLM collaboration and deployment choices
- Review, correction and service-quality improvements over time

Demonstrations will use simulated or authorized materials. Results will be presented with their scope and evidence.

当前展示：English-language YouTube channel · Coming soon

频道链接：待所有者提供并确认；当前不显示可点击的频道按钮，也不猜测频道handle。

网站按语言分别连接频道，英语首页连接英语频道，越南语首页连接越南语频道。未来URL确认后配置频道地址，显示对应语言的YouTube入口；暂不嵌入视频播放器、追踪脚本或VideoObject。

## 5. 本轮服务页与联系页内容

### /legal-services

标题：Legal support built around your business decision.

For European and North American businesses entering, operating or investing in Vietnam. Start with the outcome you need, then agree the right lawyer, scope and deliverables.

#### Contracts and commercial decisions

Discuss contract review, risk identification, proposed revisions and negotiation support. The number of documents, relevant laws, complexity and review rounds determine the scope.

#### Vietnam entry and ongoing operations

Coordinate investment structure, licensing, contracts, employment and governance questions. Vietnam-law advice is provided by appropriately qualified Vietnamese lawyers through the relevant professional entity.

#### Transactions and due diligence

Agree the document set, key questions and deliverables: an issue matrix, information requests, document comments or a decision memo. Specialist work and third-party costs are identified separately.

#### Lawyer-led, AI-assisted delivery

A lawyer first discusses and assesses your needs. The matter then enters the internal operations system, where the lawyer works with AI and reviews the final proposed solution. Direct website question intake is planned for a later stage.

### /how-it-works

标题：Start with a lawyer. Move forward with a reviewed solution.

AI supports the work within a lawyer-led process. Your first step is a conversation with a lawyer about your business, your question and the decision you need to make.

#### Talk to a lawyer

Explain the decision, your business context and your deadline.

#### Agree the scope

A lawyer makes an initial assessment and confirms the next steps.

#### Develop the solution

The lawyer works with AI in our internal operations system.

#### Review and advise

The responsible lawyer reviews the work and explains the recommended actions.

#### Before confidential documents are shared

Confirm conflicts checks, the appropriate professional entity, engagement terms and the agreed route for sharing materials. An initial inquiry does not itself establish a lawyer–client relationship.

#### Current stage and future access

Ops is in internal use and validation. Clients currently start with a lawyer, who makes the initial assessment before using the system. Direct questions submitted through the website and routed into the system are a future development; this website does not currently provide that intake function.

### /scope-and-fees

标题：Clear scope. Agreed fees. Changes discussed in advance.

AI-assisted work aims to reduce avoidable effort and improve cost control. The appropriate fee arrangement depends on the matter and is agreed before work begins.

#### Agree the deliverables

- The legal question, relevant jurisdiction and responsible professionals
- Documents, review rounds and outputs included in the scope
- Timing, dependencies, exclusions and any external costs

#### Choose an appropriate fee arrangement

For a defined task, discuss whether a fixed fee or phased budget is suitable. Continuing support can be separately scoped. No standard package price or saving percentage is promised on this website.

#### Confirm additional work

New documents, negotiations, specialist input or a changed deadline can affect the scope. Additional work and fees should be discussed and agreed before the engagement expands.

#### Separate legal services from AI deployment

Legal advice is provided through the relevant licensed professional entity under formal engagement. Law-firm AI assessment, deployment and training have a separate scope, fee arrangement and contracting party to be confirmed in writing.

### /legal-fde

标题：AI operations and deployment for law firms in Vietnam.

Ops has been implemented in a law firm in Vietnam. Our deployment services support custom workflows, connections to leading LLM providers, on-premises Ops deployment and team training, with a scope tailored to the firm and its clients.

#### Start with one workflow

Identify the repeated work, handoffs, responsible people and desired client-service outcome. Agree the data requirements and evaluation criteria before selecting the implementation approach.

#### Deployment services

- Workflow and data assessment, reflecting the firm’s clients and service requirements
- Custom workflows and approval responsibilities
- Connections to leading LLM providers
- On-premises Ops deployment, configuration and team training

#### Already implemented in Vietnam

Ops has been implemented in a law firm in Vietnam and is in internal use and validation. This experience informs deployment services for other Vietnamese firms. It is not presented as multiple external client deployments or a public software release.

#### Current Ops status

Ops is currently used only within the law firm and remains in validation. After validation, it will be presented to other law firms as a demonstration. Deployment services can be discussed now; access to Ops and any specific feature require separate confirmation. There is no public registration or self-service trial.

#### Data and professional responsibility

On-premises Ops deployment is available as a project option. Agree the infrastructure, model connections, access, processing, retention, export and deletion arrangements. On-premises Ops does not automatically mean every LLM runs offline; any model-provider API data flow is separately specified. Lawyers retain professional judgment and approval.

### /contact

标题：Start with your legal needs in Vietnam.

Discuss your legal question with a lawyer, or choose a separate conversation about AI deployment for a law firm or in-house team. Begin with a short overview.

#### What to include in a legal inquiry

- Your organization, role and business context
- The legal question and relevant jurisdiction
- The decision you need to make and key deadline

#### What happens next

A lawyer communicates with you and makes an initial assessment. Scope, fees, responsible professionals and document handling are confirmed before the matter proceeds. The lawyer then works with AI in the internal system and reviews the proposed solution.

#### Before sending confidential materials

Send a brief overview only. Agree the engagement and approved document-sharing route before submitting client files, confidential information or sensitive personal data.

#### Professional engagement

An inquiry does not automatically establish a lawyer–client relationship. Legal services are provided through the relevant licensed professional entity. AI deployment services are separately scoped. Direct website question intake into Ops is a future development.

## 6. SEO与现有内容处理

首页搜索标题：AI-Powered Legal Support in Vietnam | Franc Liu

首页摘要：Lawyer-led legal support for European and North American businesses in Vietnam. AI-assisted workflows, reviewed advice and clearer scope and legal costs.

- 首页、联系页和主要运营入口同步新标题、摘要、社交信息与语言版本分享图片。
- 既有页面网址保留；新增服务页承接新导航，未增加整站跳转。
- 英越首页、联系页和运营入口受众不同，继续不互标为等价译本。
- 既有实际等价内容保留原有语言关系；没有对应译本的新页面不虚构对应页。
- sitemap保留原30页并增加4页，共34页；只更新本轮实际变更页面日期。
- 律师资质、执业范围、USC经历、律所协作和授权照片保留，不新增未核实背书。
- 越南语律所转介及中国签证资料继续作为辅助资源。

## 7. 本轮验证与限制

- 网站构建与TypeScript检查通过。
- 14项页面及路由回归通过，包含两类首页、联系分流、邮件主题编码、阶段边界及新页面。
- 34页SEO／内链／锚点检查通过；标题和摘要分别唯一。
- 12个重点页面×1440／768／390／320宽度，共48组布局检查通过。
- 12页在手机宽度的axe自动检查未发现违规；手机导航键盘开启、Escape关闭和焦点返回通过。
- 两种语言首页的主要按钮到对应联系锚点、三类预填邮件、无JavaScript读取及菜单检查通过。
- 桌面和手机截图已人工查看；照片加载后再保存审核截图。
- 本次未登录Ops系统检查功能，未实现客户问题自动接入，未执行真实邮件发送。
- 自动检查不等于完整无障碍认证，也不证明排名、询盘或成本节省。
- 正式站已发布并复验；GitHub已同步发布源码。上述构建、类型与14项回归为发布前检查，正式浏览器及34页复验见第2节。

## 8. 后续优化执行顺序

### 第一阶段发布与项目接洽

- [x] 用户审核认可首屏、品牌名称、服务描述、部署范围与联系措辞。
- [ ] 每个具体委托／部署项目开始前确认合同主体、支持方式和费用；页面保留按项目约定的表述。
- [x] 已落实本轮审核补充并更新页面与本文；后续改动重新验收受影响范围。
- [x] 获得发布指示，已同步托管源码、保存Sites第8版并发布，正式域名复验通过；GitHub已同步实现。

### 第二阶段：以验证资料支持对外展示

- [ ] 确认Ops可公开演示的功能及内部验收标准。
- [ ] 用模拟或已授权资料制作真实流程演示，核对权限与审批步骤。
- [ ] 形成可公开的成果样例、处理时长、返工与律师复核记录。
- [ ] 验证完成后再开放预约演示入口，另行确定试点或实施条件。
- [ ] 按实际功能完善数据处理、模型服务、保留、导出、删除及退出安排。

### 第三阶段：客户网站提问接入

- [ ] 明确接收问题、冲突审查、接洽、正式委托和交付的状态。
- [ ] 问题进入受控队列；确认适当权限和资料范围后由律师处理。
- [ ] 区分内部草稿与正式意见；设置律师批准及异常处理。
- [ ] 验证流程后再将“未来规划”改为当前可用能力。

### 英语优化优先项

- 用获授权的成果样例证明合同、经营支持和尽调的实际交付。
- 根据真实服务范围完善固定费用或分阶段预算说明，不虚构标准报价。
- 有数据后再检验接洽质量、成交与交付效率，先建立同范围比较基线。
- 面向欧美客户写具体问题与决策内容，避免转为泛AI新闻站。

## 9. 本轮参考来源

以下是调研时读取的官方来源，仅用于模式比较，不作为本项目功能、认证或效果的证据。

- [Clio：律所运营AI](https://www.clio.com/features/legal-ai-software)
- [Harvey：律师与Agent协作](https://www.harvey.ai/platform/agents)
- [Legora：客户协作与流程交付的发布公告](https://legora.com/newsroom/portal-announcement)
- [Lawhive：律所运营路径](https://partners.lawhive.com)
- [Lawhive：法律服务客户路径](https://lawhive.co.uk/)
- [Norm Law：企业法律服务](https://www.normlaw.com/)
- [Garfield：清晰范围与步骤定价](https://www.garfield.law/pricing-chart)
- [Noxtua：数据与保留说明](https://www.noxtua.com/faq)

## 10. 双语YouTube后续执行方案

栏目目标：讲述越南本土律所的律师如何在真实工作中使用Ops，大幅提高效率，并通过复核、纠错和流程迭代逐步提高服务质量。当前为后续内容计划，不宣称已有频道、已发布视频或已取得某个改善比例。

| 视频方向 | 英语版侧重 | 越南语版侧重 | 演示与证据 |
| --- | --- | --- | --- |
| 从需求到交付 | 欧美企业客户能获得什么、律师如何负责 | 律师如何接收需求、分工和审核 | 同一事项完整流程、批准节点 |
| 按客户要求定制流程 | 不同企业客户的交付要求 | 律所如何配置客户和事项流程 | 经授权或模拟的两类流程对比 |
| 模型及部署选择 | 模型使用和资料处理透明 | 知名LLM接入、Ops本地部署及条件 | 实际配置与数据流，区分API和本地推理 |
| 效率与质量持续改善 | 周转时间、清晰沟通、律师复核 | 工时、返工、交接与团队采用 | 同范围前后对比，包含律师复核耗时和样本限制 |

- [ ] 分别确定英语、越南语频道URL、名称及授权使用的标志。
- [ ] 确定出镜律师、录屏范围、演示事项和客户资料授权；无授权使用模拟资料。
- [ ] 记录原流程、AI辅助流程、律师复核及返工时间，不用模型生成速度代替完整服务效率。
- [ ] 质量以核验、遗漏、纠错和客户可理解的交付等明确维度呈现；不用“零错误”或无证据的“质量保证”。
- [ ] 视频发布后补充真实标题、发布日期、语言、字幕、摘要和出处。
- [ ] 把相应语言频道与视频链接加入对应页面，再复核移动端、外链与元数据。

## 11. 维护规则

后续工作先读AGENTS.md、POSITIONING.md和SEO.md。更新本文时记录变更、证据、测试和发布状态；用户确认方向、页面实现、正式发布、搜索效果分别记录。部署服务能力与Ops可用范围分开维护。本地部署、流程定制和知名LLM接入已获所有者确认，可作为方案选项介绍；不要扩写为所有模型均本地运行、零留存、不训练、绝不出境或未确认的安全认证。后续优化保留本文的最新方案和双语频道执行清单。

## 12. 2026-11-27仓库维护与同步

本执行参照随完整源码同步到[GitHub](https://github.com/maplelaja/franc-liu-website)与[Gitee](https://gitee.com/SynergyConsulting/AI_lawfirm_website)。[历史验收材料](../workspace-history/README.md)已纳入仓库，当前上线与同步证据见[SEO记录](../../SEO.md)。本次整理不改变已审核文案、Ops开放范围或生产版本；YouTube频道地址仍待确认。
