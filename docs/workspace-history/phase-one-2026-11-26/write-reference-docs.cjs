const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const repo=path.resolve(__dirname,'../vietnamlawyer-site/.sites-checkout'),out=path.join(repo,'docs/restructure-2026-11-26');
if(fs.existsSync(path.join(repo,'docs/phase-one-production-2026-11-26.json')))throw new Error('The reference documents now include verified production records. Edit them in place; this preview-era generator must not overwrite the published baseline.');
const link=s=>s.replaceAll('|','\\|');
(async()=>{
  const {homeCopy,phaseOneNav,phaseOnePages,contactChoices,internationalExamples,videoChannels,videoCopy}=await import(pathToFileURL(path.join(repo,'app/phase-one.ts')).href);
  fs.mkdirSync(out,{recursive:true});
  for(const locale of ['en','vi']){
    const vi=locale==='vi',copy=homeCopy[locale],file=vi?'Vietnamese-Phase1-Reference.md':'English-Phase1-Reference.md';
    let md=`# vietnamlawyer.ai ${vi?'越南语':'英语'}版重构与持续优化执行参照\n\n日期：2026年11月26日（Asia/Saigon）\n\n状态：第一阶段本地预览已实现并完成验证，等待用户审核；尚未部署、提交或推送。本文记录当前实现和后续工作，不能作为生产发布记录。\n\n## 1. 受众、定位与阶段\n\n`;
    md+=vi?'主要受众：越南律所合伙人、管理者和律师团队。辅助受众为企业法务等需要AI法律工作流程的客户。\n\n核心主张：提供律所运营AI Agent方向与AI部署服务，帮助律所提高向客户交付法律服务的效率。部署服务包括流程评估、方案设计、配置和培训；具体范围、能力、合同主体和费用另行书面约定。\n\n':'主要受众：在越南经营、投资或交易的欧洲及北美企业和决策者。辅助入口面向需要AI部署服务的越南律所。\n\n核心主张：律师主导，AI支持分析与流程协作，减少重复工作，提高交付效率并帮助控制法律成本。以具体成果、范围、费用和律师责任解释服务价值。\n\n';
    md+='最新补充依据：2026年11月26日，用户确认Ops已经在越南本土律所实施，并确认可提供流程定制、知名LLM接入和本地部署。此为所有者确认的实施与服务能力，未公开客户名称、未登录Ops独立审计，不能扩写为多家外部客户成功交付。\n\n当前事实：ops.vietnamlawyer.ai已在越南本土律所实施，初步内部使用和继续验证。验证完成后作为展示品向其他律所推广。部署服务包括按律所及其客户要求定制流程、接入知名模型，以及Ops本地部署；配置、基础设施、实际接入模型、费用和支持范围按项目确定。这不等于已经开放Ops软件注册、试用或购买。\n\n本地部署范围：Ops应用本地部署与LLM推理本地化分别说明。如果选择外部模型API，仍须确认该模型的数据流、保留与供应商条款；不把Ops本地部署写成所有模型均离线、零留存或绝不出境。暂不列举未经逐一确认的具体模型、版本或安全认证。\n\n当前法律服务流程：律师与客户沟通 → 律师初步分析 → 事项录入内部Agent系统 → 律师与LLM协作 → 律师复核并形成最终方案。\n\n后续规划：客户直接在网站提问，问题自动接入系统，再由律师与LLM协作完成；当前未实现直接问题接入。\n\n';
    md+=`## 2. 审核入口\n\n- [首页预览](http://127.0.0.1:3007/${vi?'vi':''})\n- [联系路径](http://127.0.0.1:3007/${vi?'vi/lien-he#deployment':'contact#legal'})\n- [离线预览总入口](../../../../phase-one-2026-11-26/review-site/start.html)\n- [桌面首页截图](../../../../phase-one-2026-11-26/preview/${locale}-home-1440.png)\n- [手机首页截图](../../../../phase-one-2026-11-26/preview/${locale}-home-390.png)\n\n本机预览需要预览服务仍在运行；离线快照用于长期审核，无需启动服务。离线快照移除了应用脚本，实际交互验收以本机预览为准。\n\n## 3. 导航与联系路径\n\n| 导航文字 | 路径 |\n| --- | --- |\n`;
    md+=phaseOneNav[locale].map(([title,href])=>`| ${link(title)} | ${href} |`).join('\n')+'\n\n';
    md+=`首页主按钮：**${copy.primary}** → ${copy.primaryHref}\n\n首页次按钮：**${copy.secondary}** → ${copy.secondaryHref}\n\n联系页分流（均发送给Franc.f.LIU@Gmail.com，由用户在邮件应用中检查后发送；网站没有自动提交表单或自动发送邮件）：\n\n`;
    for(const choice of contactChoices[locale])md+=`### ${choice.title}\n\n锚点：#${choice.id}\n\n${choice.text}\n\n按钮：${choice.label}\n\n预填邮件主题：${choice.subject}\n\n预填内容：\n\n\`\`\`text\n${choice.body}\n\`\`\`\n\n`;
    md+='## 4. 首页正式文案基线\n\n此处来自本轮实现的内容配置，作为后续优化对照。改文案时同时检查按钮落点、元数据、联系页和专业边界。\n\n';
    md+=`### 首屏\n\n${copy.eyebrow}\n\n**${copy.title}**\n\n${copy.intro}\n\n阶段／受众说明：${copy.note}\n\n### 协作流程\n\n**${copy.panelTitle}**\n\n`;
    for(const [title,text] of copy.steps)md+=`- **${title}**：${text}\n`;
    md+=`\n${copy.status}\n\n### 服务入口\n\n**${copy.servicesTitle}**\n\n`;
    for(const card of copy.services)md+=`#### ${card.title}\n\n${card.text}\n\n${card.label} → ${card.href}\n\n`;
    for(const [title,text,label,href] of [[copy.valueTitle,copy.valueText,copy.valueLink,copy.valueHref],[copy.opsTitle,copy.opsText,copy.opsLink,copy.opsHref],[copy.dataTitle,copy.dataText,copy.dataLink,copy.dataHref],[copy.personTitle,copy.personText,copy.personLink,copy.personHref]])md+=`### ${title}\n\n${text}\n\n${label} → ${href}\n\n`;
    md+=`### 最后行动入口\n\n**${copy.closing}**\n\n${copy.closingText}\n\n${copy.primary} → ${copy.primaryHref}\n\n### 页脚定位\n\n${copy.footer}\n\n`;
    if(!vi){
      md+=`### 欧美行业实践案例\n\n**${internationalExamples.title}**\n\n${internationalExamples.intro}\n\n`;
      for(const item of internationalExamples.cases)md+=`#### ${item.name}\n\n${item.text}\n\n[${item.label}](${item.url})\n\n`;
      md+=internationalExamples.note+'\n\n案例编辑规则：案例来源为2026年11月26日重新读取的官方介绍。Lawhive作为英美AI法律服务运营实践；Norm Law作为美国企业法律服务与客户反馈实践。按来源转述，不添加未核实的节省比例，不使用其标志暗示合作，不把第三方案例归为本网站客户成功案例。\n\n';
    }
    md+=`### ${vi?'越南语':'英语'}YouTube栏目\n\n**${videoCopy[locale].title}**\n\n${videoCopy[locale].text}\n\n${videoCopy[locale].topics.map(s=>'- '+s).join('\n')}\n\n${videoCopy[locale].note}\n\n当前展示：${videoChannels[locale].status}\n\n频道链接：${videoChannels[locale].url||'待所有者提供并确认；当前不显示可点击的频道按钮，也不猜测频道handle。'}\n\n网站按语言分别连接频道，英语首页连接英语频道，越南语首页连接越南语频道。未来URL确认后配置频道地址，显示对应语言的YouTube入口；暂不嵌入视频播放器、追踪脚本或VideoObject。\n\n`;
    md+='## 5. 本轮服务页与联系页内容\n\n';
    for(const [slug,page] of Object.entries(phaseOnePages[locale])){
      md+=`### ${vi?'/vi/':'/'}${slug}\n\n标题：${page.title}\n\n${page.intro}\n\n`;
      for(const section of page.sections){md+=`#### ${section.heading}\n\n`;if(section.body)md+=section.body+'\n\n';if(section.bullets)md+=section.bullets.map(s=>'- '+s).join('\n')+'\n\n';}
    }
    md+=`## 6. SEO与现有内容处理\n\n首页搜索标题：${copy.meta}\n\n首页摘要：${copy.description}\n\n- 首页、联系页和主要运营入口同步新标题、摘要、社交信息与语言版本分享图片。\n- 既有页面网址保留；新增服务页承接新导航，未增加整站跳转。\n- 英越首页、联系页和运营入口受众不同，继续不互标为等价译本。\n- 既有实际等价内容保留原有语言关系；没有对应译本的新页面不虚构对应页。\n- sitemap保留原30页并增加4页，共34页；只更新本轮实际变更页面日期。\n- 律师资质、执业范围、USC经历、律所协作和授权照片保留，不新增未核实背书。\n- 越南语律所转介及中国签证资料继续作为辅助资源。\n\n`;
    md+='## 7. 本轮验证与限制\n\n- 网站构建与TypeScript检查通过。\n- 14项页面及路由回归通过，包含两类首页、联系分流、邮件主题编码、阶段边界及新页面。\n- 34页SEO／内链／锚点检查通过；标题和摘要分别唯一。\n- 12个重点页面×1440／768／390／320宽度，共48组布局检查通过。\n- 12页在手机宽度的axe自动检查未发现违规；手机导航键盘开启、Escape关闭和焦点返回通过。\n- 两种语言首页的主要按钮到对应联系锚点、三类预填邮件、无JavaScript读取及菜单检查通过。\n- 桌面和手机截图已人工查看；照片加载后再保存审核截图。\n- 本次未登录Ops系统检查功能，未实现客户问题自动接入，未执行真实邮件发送。\n- 自动检查不等于完整无障碍认证，也不证明排名、询盘或成本节省。\n- 本次仅本地预览，正式站未发布，GitHub与Sites版本未同步。\n\n';
    md+='## 8. 后续优化执行顺序\n\n### 审核后发布前\n\n- [ ] 审核首屏、品牌名称、服务描述、部署范围与联系措辞。\n- [ ] 确认法律服务与部署服务的实际合同主体、支持方式和费用口径。\n- [ ] 根据审核意见更新页面与本文；有改动时只重验受影响范围。\n- [ ] 获得发布指示后同步托管源码、保存版本并发布，记录正式域名复验与版本。\n\n### 第二阶段：以验证资料支持对外展示\n\n- [ ] 确认Ops可公开演示的功能及内部验收标准。\n- [ ] 用模拟或已授权资料制作真实流程演示，核对权限与审批步骤。\n- [ ] 形成可公开的成果样例、处理时长、返工与律师复核记录。\n- [ ] 验证完成后再开放预约演示入口，另行确定试点或实施条件。\n- [ ] 按实际功能完善数据处理、模型服务、保留、导出、删除及退出安排。\n\n### 第三阶段：客户网站提问接入\n\n- [ ] 明确接收问题、冲突审查、接洽、正式委托和交付的状态。\n- [ ] 问题进入受控队列；确认适当权限和资料范围后由律师处理。\n- [ ] 区分内部草稿与正式意见；设置律师批准及异常处理。\n- [ ] 验证流程后再将“未来规划”改为当前可用能力。\n\n';
    md+=vi?'### 越南语优化优先项\n\n- 保持“Triển khai AI”在首屏和导航中清晰可见。\n- 收集律所对部署、既有工具、数据边界和培训的真实需求。\n- 以真实演示支持功能描述，避免把意向功能写成现有能力。\n- 分别评估律所部署咨询、企业法务需求和法律咨询的质量。\n\n':'### 英语优化优先项\n\n- 用获授权的成果样例证明合同、经营支持和尽调的实际交付。\n- 根据真实服务范围完善固定费用或分阶段预算说明，不虚构标准报价。\n- 有数据后再检验接洽质量、成交与交付效率，先建立同范围比较基线。\n- 面向欧美客户写具体问题与决策内容，避免转为泛AI新闻站。\n\n';
    md+='## 9. 本轮参考来源\n\n以下是调研时读取的官方来源，仅用于模式比较，不作为本项目功能、认证或效果的证据。\n\n- [Clio：律所运营AI](https://www.clio.com/features/legal-ai-software)\n- [Harvey：律师与Agent协作](https://www.harvey.ai/platform/agents)\n- [Legora：客户协作与流程交付的发布公告](https://legora.com/newsroom/portal-announcement)\n- [Lawhive：律所运营路径](https://partners.lawhive.com)\n- [Lawhive：法律服务客户路径](https://lawhive.co.uk/)\n- [Norm Law：企业法律服务](https://www.normlaw.com/)\n- [Garfield：清晰范围与步骤定价](https://www.garfield.law/pricing-chart)\n- [Noxtua：数据与保留说明](https://www.noxtua.com/faq)\n\n';
    md+='## 10. 双语YouTube后续执行方案\n\n栏目目标：讲述越南本土律所的律师如何在真实工作中使用Ops，大幅提高效率，并通过复核、纠错和流程迭代逐步提高服务质量。当前为后续内容计划，不宣称已有频道、已发布视频或已取得某个改善比例。\n\n| 视频方向 | 英语版侧重 | 越南语版侧重 | 演示与证据 |\n| --- | --- | --- | --- |\n| 从需求到交付 | 欧美企业客户能获得什么、律师如何负责 | 律师如何接收需求、分工和审核 | 同一事项完整流程、批准节点 |\n| 按客户要求定制流程 | 不同企业客户的交付要求 | 律所如何配置客户和事项流程 | 经授权或模拟的两类流程对比 |\n| 模型及部署选择 | 模型使用和资料处理透明 | 知名LLM接入、Ops本地部署及条件 | 实际配置与数据流，区分API和本地推理 |\n| 效率与质量持续改善 | 周转时间、清晰沟通、律师复核 | 工时、返工、交接与团队采用 | 同范围前后对比，包含律师复核耗时和样本限制 |\n\n- [ ] 分别确定英语、越南语频道URL、名称及授权使用的标志。\n- [ ] 确定出镜律师、录屏范围、演示事项和客户资料授权；无授权使用模拟资料。\n- [ ] 记录原流程、AI辅助流程、律师复核及返工时间，不用模型生成速度代替完整服务效率。\n- [ ] 质量以核验、遗漏、纠错和客户可理解的交付等明确维度呈现；不用“零错误”或无证据的“质量保证”。\n- [ ] 视频发布后补充真实标题、发布日期、语言、字幕、摘要和出处。\n- [ ] 把相应语言频道与视频链接加入对应页面，再复核移动端、外链与元数据。\n\n## 11. 维护规则\n\n后续工作先读AGENTS.md、POSITIONING.md和SEO.md。更新本文时记录变更、证据、测试和发布状态；用户确认方向、页面实现、正式发布、搜索效果分别记录。部署服务能力与Ops可用范围分开维护。本地部署、流程定制和知名LLM接入已获所有者确认，可作为方案选项介绍；不要扩写为所有模型均本地运行、零留存、不训练、绝不出境或未确认的安全认证。后续优化保留本文的最新方案和双语频道执行清单。\n';
    fs.writeFileSync(path.join(out,file),md);
  }
  console.log(JSON.stringify({documents:fs.readdirSync(out).filter(s=>s.endsWith('.md'))}));
})();
