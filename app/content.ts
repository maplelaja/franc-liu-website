import { phaseOneNav, phaseOnePages } from './phase-one';
export type Language = "en" | "vi";

export type PageContent = {
  title: string;
  meta: string;
  description?: string;
  eyebrow: string;
  intro: string;
  media?: { src: string; alt: string; caption: string };
  sections: { heading: string; body?: string; bullets?: string[] }[];
  relatedLinks?: { label: string; href: string }[];
  cta?: string;
};

export const firmName = "Công ty Luật TNHH Hòa Nghĩa Quan Đạt (Việt Nam)";

export const nav = phaseOneNav;

export const alternatePaths: Record<string, string> = {
  "/": "/vi",
  "/usc-alumni-vietnam": "/vi/cuu-sinh-vien-usc-viet-nam",
  "/about-franc-liu": "/vi/gioi-thieu-franc-liu",
  "/experience-credentials": "/vi/kinh-nghiem-chung-chi",
  "/vietnam-expansion": "/vi/phat-trien-tai-viet-nam",
  "/finance-ma-investment": "/vi/tai-chinh-ma-dau-tu",
  "/ai-enabled-business-solutions": "/vi/giai-phap-ai-doanh-nghiep",
  "/ai-forward-deployment": "/vi/ai-forward-deployment",
  "/legal-fde": "/vi/legal-fde",
  "/ai-training": "/vi/dao-tao-ai",
  "/data-ai-governance": "/vi/quan-tri-du-lieu-ai",
  "/book-publications": "/vi/sach-an-pham",
  "/insights": "/vi/goc-nhin",
  "/speaking-media": "/vi/dien-thuyet-dao-tao",
  "/contact": "/vi/lien-he",
};

Object.entries({ ...alternatePaths }).forEach(([en, vi]) => { alternatePaths[vi] = en; });

export const enPages: Record<string, PageContent> = {
  "about-franc-liu": {
    title: "A business-minded lawyer bringing AI into legal work.",
    meta: "About Franc Liu | AI-Enhanced Legal Counsel in Vietnam",
    eyebrow: "ABOUT FRANC LIU",
    intro: "Franc Liu is a lawyer, senior partner and USC graduate helping international businesses address legal decisions in Vietnam. He combines cross-border legal judgment with finance and operating experience, using AI to support research, document review and legal workflows under professional supervision.",
    media: { src: "/franc-liu-speaking.jpg", alt: "Franc Liu speaking at a professional event about Vietnam", caption: "Franc Liu speaking on Vietnam as a destination for Chinese enterprises." },
    sections: [
      { heading: "A technology foundation", body: "Work at Huawei and Motorola created an early understanding of software, products, project delivery and communication between technical and commercial teams." },
      { heading: "A management and investment perspective", body: "Years in core corporate leadership roles, including CFO/COO positions, Big Four audit and PE/VC work built experience with cash, reporting, controls, investment decisions and operating teams." },
      { heading: "Concurrent, jurisdiction-specific roles", body: `Since May 2024, Franc has been based primarily in Hanoi as Senior Partner and Co-Managing Partner of ${firmName}. He also maintains his China legal practice relationship with Shanghai Winglobal Law Firm. China-law and Vietnam-law work are handled through their respective professional entities and appropriately qualified professionals.` },
      { heading: "Professional foundation", body: "Franc holds foreign-lawyer practice license 801/BTP/GP, issued by Vietnam’s Ministry of Justice on 6 January 2025, for foreign-law and international-law consultancy within the permitted scope. He is also a U.S. CPA (AICPA), with China legal and tax-agent credentials subject to their applicable status and scope." },
      { heading: "Working principle", body: "Good professional work does not end with an explanation of the rule. It helps responsible people make, document and execute a better decision." },
    ],
  },
  "experience-credentials": {
    title: "Experience across technology, management, investment and law.",
    meta: "Franc Liu | Experience, Education & Credentials",
    eyebrow: "EXPERIENCE & CREDENTIALS",
    intro: "A multidisciplinary career connecting operating reality with professional judgment.",
    media: { src: "/franc-liu-usc-alumni.jpg", alt: "Franc Liu with fellow participants at a USC alumni event in Indonesia", caption: "Professional and alumni exchange at a USC event in Indonesia." },
    sections: [
      { heading: "Current roles", bullets: [`${firmName} — Senior Partner & Co-Managing Partner | Hanoi | May 2024–Present`, "Shanghai Winglobal Law Firm — Lawyer, China Practice | June 2023–Present"] },
      { heading: "Career timeline", bullets: ["Flytrum Technology — CFO/COO, 2020–2023", "Hongxin Capital — Private Equity Partner, 2017–2020", "Big Four accounting firm — Audit Manager, 2014–2017", "Unionlight Technology — CFO/COO, 2010–2014", "Motorola China — Product Manager, 2005–2006", "Huawei Technologies — Software Engineer/Project Manager, 2001–2005"] },
      { heading: "Education", bullets: ["MBA, USC Marshall School of Business", "MA, East Asian Studies, University of Southern California", "Master of Engineering, Radio Electronics, Peking University", "Bachelor of Science, Radio Electronics, Peking University"] },
      { heading: "Professional credentials", bullets: ["Practice License in Vietnam — Ministry of Justice of Vietnam", "U.S. CPA (AICPA) — active", "China legal and tax-agent credentials, subject to applicable status and scope"] },
      { heading: "Professional boundary", body: "Credentials do not make every service available through every entity or jurisdiction. Regulated services are provided only through the relevant professional entity, qualified personnel and formal engagement." },
    ],
  },
  "vietnam-expansion": {
    title: "Legal counsel for establishing and operating your business in Vietnam.",
    meta: "Vietnam Market Entry & Business Legal Counsel | Franc Liu",
    eyebrow: "VIETNAM EXPANSION",
    intro: "A Vietnam expansion plan needs a clear legal structure for investment scope, licensing, contracts, employment, governance and ongoing compliance. Franc connects these questions with the company’s financial and operating priorities, coordinating jurisdiction-specific work with appropriately qualified professionals.",
    media: { src: "/franc-liu-abnr-visit.jpg", alt: "Franc Liu and colleagues during a professional exchange visit at ABNR Counselors at Law", caption: "Cross-border professional exchange visit at ABNR Counselors at Law." },
    sections: [
      { heading: "Typical questions", bullets: ["New entity, acquisition, partnership or staged commercial presence?", "Which assumptions on scope, location, capital and timing must be tested before filing?", "How should headquarters retain control without paralyzing Vietnam operations?", "Which risks change the investment case?", "What must happen before land, hiring, systems or customer commitments?"] },
      { heading: "Working method", bullets: ["Define the objective and decision owners", "Build a legal–finance–operations issue map", "Separate the critical path from parallel and later-stage work", "Identify assumptions requiring Vietnam-law or specialist verification", "Translate conclusions into responsibilities, documents and milestones", "Maintain an update and escalation process after launch"] },
    ],
    cta: "Request an initial matter assessment",
  },
  "finance-ma-investment": {
    title: "Legal judgment for investment, financing and M&A decisions.",
    meta: "Vietnam M&A, Finance & Investment Legal Support | Franc Liu",
    eyebrow: "FINANCE · M&A · INVESTMENT",
    intro: "Legal due diligence, transaction documents, governance and execution risk sit at the center of the investment decision. Franc’s finance and operating experience helps interpret how legal findings affect value, control, cash flow and the ability to operate after closing.",
    sections: [
      { heading: "Areas of focus", bullets: ["Investment thesis and transaction decision structure", "Integrated legal, financial, tax and operating due diligence", "Financing, cash and capital considerations", "Governance, reserved matters and management information", "Post-closing integration and remediation priorities", "Investor, board and management communication"] },
      { heading: "Decision-ready deliverables", bullets: ["Board decision memo", "Integrated issue and value-impact matrix", "Due-diligence workstream map", "Conditions, remediation and post-closing priorities", "Governance and reporting design"] },
      { heading: "Scope", body: "Formal legal, tax, accounting and regulated financial work is performed by the relevant qualified professionals under separate scopes where required." },
    ],
  },
  "ai-enabled-business-solutions": {
    title: "AI-enhanced legal workflows, guided by professional judgment.",
    meta: "AI Legal Solutions & Legal Workflow Design | Franc Liu",
    eyebrow: "AI-ENABLED BUSINESS SOLUTIONS",
    intro: "Start with a legal workflow: matter intake, research, document review, knowledge retrieval or client reporting. Define the approved data, responsible lawyer, verification steps and evaluation criteria before selecting technology or deploying a pilot.",
    sections: [
      { heading: "For leadership", bullets: ["Executive AI Briefing — value pools, operating-model implications, governance and investment priorities", "Building an AI-Native Organization — how people, AI, systems, data and management responsibilities work together"] },
      { heading: "For professional and operating teams", bullets: ["Responsible AI Skills — reusable workflows, source verification, data protection and human approval", "AI Readiness & Workflow Assessment — process, data, systems, risks, users and success criteria"] },
      { heading: "For implementation", bullets: ["Single-Workflow Pilot with pre-agreed tests and human review", "AI Forward Deployment into systems, permissions, approvals, training and routines", "Reusable Skill libraries, governed MCP connections and regression-tested evaluation assets", "Private or controlled deployment when justified by the data and operating requirements"] },
      { heading: "A self-improving, controlled ecosystem", body: "Validated Skills and MCP connections can improve through approved feedback from clients, users and a governed professional community. Contributions pass testing, approval, version control and rollback controls before production use—building participation and continuity without sacrificing accountability." },
      { heading: "Value and cost discipline", body: "The objective is not merely lower token cost. It is fit-for-purpose performance, controlled budgets and a solution architecture matched to the client’s actual needs." },
    ],
    cta: "Discuss an AI-supported legal workflow",
  },
  "ai-forward-deployment": {
    title: "AI FDE for legal and professional workflows.",
    meta: "AI FDE for Legal Operations in Vietnam | Franc Liu",
    eyebrow: "AI FDE · FIELD NOTES",
    intro: "AI Forward Deployed Engineering brings technology into the work of lawyers and professional teams. Franc’s focus is on bounded legal workflows, reliable source handling, clear review responsibilities and controlled implementation within the organization.",
    sections: [
      { heading: "What AI FDE means", body: "An AI FDE engagement begins with a bounded business problem, maps how work is actually performed, builds and evaluates a controlled workflow, and iterates with the people responsible for the outcome. The objective is a usable operating capability—not a model demonstration or generic chatbot." },
      { heading: "Current development focus", body: "Franc is developing an AI product in internal law-firm testing. The current scope includes matter management, knowledge management, task coordination, client updates, time tracking and operational analytics. The work provides a practical environment for testing professional controls, adoption and measurable operating value." },
      { heading: "Future users and delivery model", bullets: ["Other law firms and in-house legal departments", "Tax, accounting, audit and other professional-service organizations", "Internal tools adapted to the organization’s workflow", "Advisory plus controlled implementation and deployment"] },
      { heading: "Seven stages", bullets: ["Executive discovery", "Workflow and data mapping", "Use-case prioritization", "Prototype and evaluation", "Deployment architecture and integration", "Governance, security and human controls", "Adoption, monitoring and continuous improvement"] },
      { heading: "What a credible pilot needs", bullets: ["A named business owner and bounded workflow", "Approved data, baseline and test set", "Human review and escalation", "Failure and stop criteria", "A decision date for production, redesign or termination"] },
      { heading: "Column roadmap", bullets: ["Workflow mapping and exception design", "Evaluation sets, human review and audit trails", "Knowledge systems and source traceability", "Integration, permissions and change management", "Adoption, operating metrics and lessons from controlled pilots", "Legal FDE and other professional-service use cases"] },
      { heading: "Current boundary", body: "The product remains under internal testing. This page introduces the development direction and field-learning agenda; it does not present a generally available software product or an autonomous professional-advice system. External work will be separately scoped when the relevant product, data, security and contracting arrangements are ready." },
    ],
    relatedLinks: [
      { label: "Read the Legal FDE field notes", href: "/legal-fde" },
      { label: "Explore AI training and in-house programs", href: "/ai-training" },
    ],
    cta: "Follow the AI FDE column or discuss a bounded workflow assessment",
  },
  "legal-fde": {
    title: "Legal Forward Deployed Engineering: embed AI into the work, not beside it.",
    meta: "Legal FDE & AI-Enabled Legal Operations | Franc Liu",
    eyebrow: "LEGAL FDE · FIELD NOTES",
    intro: "Legal FDE brings product, engineering and legal-operations thinking into the real workflow. The objective is not an isolated chatbot. It is a governed operating system in which people, knowledge, matters, tasks, client communication and management information work together.",
    sections: [
      { heading: "What Legal FDE means", body: "A forward-deployed approach starts inside the organization. It maps how work is actually performed, identifies exceptions and decision rights, then iterates with lawyers, users and managers until the workflow is usable, reviewable and accountable." },
      { heading: "Current internal pilot", bullets: ["Matter management", "Knowledge management", "Task coordination", "Client updates", "Time tracking and operational analytics"] },
      { heading: "Operating principles", bullets: ["Qualified professionals retain judgment and final approval", "Confidential and personal data follow approved handling rules", "Sources, versions and changes remain traceable", "Testing covers normal cases, exceptions and failure modes", "Adoption and management routines are designed with the technology"] },
      { heading: "This column will grow through field notes", bullets: ["Workflow mapping and legal-operations design", "Knowledge reuse and quality control", "Evaluation, human review and audit trails", "Matter economics and operational analytics", "Lessons from internal pilots and controlled deployment"] },
      { heading: "Current boundary", body: "The product described here is under development and in internal law-firm use. It is not presented as an autonomous legal-advice system or as a generally available public product. Future implementation work will be separately scoped when the relevant product, data and contracting arrangements are ready." },
    ],
    cta: "Follow the Legal FDE column and discuss professional collaboration",
  },
  "ai-training": {
    title: "AI training for legal teams and business decision-makers.",
    meta: "Legal AI Training & In-house Programs | Franc Liu",
    eyebrow: "AI TRAINING · IN-HOUSE PROGRAMS",
    intro: "Programs connect practical AI skills with legal research, document review, confidentiality and human approval. Franc develops the professional framework and works with a Vietnam-based lecturer or facilitator for local-language delivery and application.",
    sections: [
      { heading: "Who the programs serve", bullets: ["Lawyers and law-firm managers", "In-house legal teams", "Tax, accounting and audit professionals", "CFOs, finance directors and finance teams", "Other professional-service organizations"] },
      { heading: "Core learning modules", bullets: ["Selecting suitable and prohibited use cases", "Breaking professional work into reviewable workflows", "Instruction design and source preparation", "Source, date, jurisdiction and version verification", "Confidentiality, personal data and access controls", "Hallucination, bias and failure-mode review", "Human approval, responsibility and internal AI policy"] },
      { heading: "Available formats", bullets: ["Executive or partner briefing", "Role-based team workshop", "Multi-session capability program", "Workflow clinic using simulated or approved materials", "Train-the-trainer and internal champion program", "In-house policy, playbook and adoption workshop"] },
      { heading: "Delivery model", body: "Franc is responsible for the professional framework, cross-disciplinary cases and core-content review. A Vietnam-based lecturer or facilitator supports Vietnamese delivery, local expression, learner interaction and appropriate local review." },
      { heading: "Data rule for practical exercises", body: "Exercises use simulated, public or anonymized information. Participants should not place client information, personal data or confidential documents into an AI system that their organization has not approved." },
      { heading: "Professional boundary", body: "Training develops professional capability and operating processes. It does not constitute legal, tax, accounting or investment advice for a specific matter and does not award an unrecognized professional qualification." },
    ],
    relatedLinks: [
      { label: "Follow the AI FDE field notes", href: "/ai-forward-deployment" },
      { label: "See the Legal FDE application", href: "/legal-fde" },
    ],
    cta: "Discuss an AI training course or tailored in-house program",
  },
  "data-ai-governance": {
    title: "Responsible AI requires an operating model for data, decisions and accountability.",
    meta: "Vietnam Data Protection & AI Governance | Franc Liu",
    eyebrow: "DATA & AI GOVERNANCE",
    intro: "Vietnam’s personal-data and AI framework makes governance relevant to boards, management, technology teams, legal functions and business owners.",
    sections: [
      { heading: "Governance building blocks", bullets: ["AI system and supplier inventory", "Use-case and risk classification", "Personal, confidential and restricted data rules", "Model and data rights", "User transparency and AI identification where required", "Human review, approval and override", "Testing, monitoring and incident response", "Vendor, change and exit management", "Board and management reporting"] },
      { heading: "Legal and technical collaboration", body: `Franc works with ${firmName} and appropriate technical and professional specialists where Vietnam legal analysis, system implementation or sector review is required. The firm’s Vietnam data-law and personal-information-protection publications support compliance-by-design; legal involvement alone does not make a system compliant.` },
    ],
  },
  "book-publications": {
    title: "Research across policy, capital and institutional decisions.",
    meta: "Book & Publications | Franc Liu",
    eyebrow: "BOOK & PUBLICATIONS",
    intro: "Franc’s academic and professional writing connects policy shocks, cross-border capital, governance and modern operating decisions.",
    sections: [
      { heading: "Currency Reform in 1930s’ China and the American Silver Policy", body: "An authoritative English-language monograph examining China’s currency reform, American silver policy and the wider Asian context of the 1930s." },
      { heading: "Publication details", bullets: ["Author: Franc Liu", "ISBN-10: 3659394726", "ISBN-13: 978-3659394720"] },
      { heading: "Current themes", bullets: ["Vietnam business and governance", "Finance, M&A and CFO leadership", "Personal data and AI governance", "AI Forward Deployment and professional workflows", "Policy shocks and cross-border decision-making"] },
    ],
    cta: "View the book on Amazon",
  },
  insights: {
    title: "Legal insight for your business in Vietnam.",
    meta: "Vietnam Business Law & Legal AI Insights | Franc Liu",
    eyebrow: "INSIGHTS",
    intro: "Explore legal decisions facing businesses in Vietnam, cross-border transactions, data governance and AI-supported legal work. Each published analysis should distinguish its sources, date, jurisdiction and practical scope.",
    sections: [
      { heading: "Vietnam expansion", bullets: ["Market-entry decision sequences", "Governance and operating readiness", "Cross-border finance and transaction structures"] },
      { heading: "Responsible AI", bullets: ["AI Forward Deployment from pilot to operation", "Vietnam data law and personal-information protection", "Skill, MCP and evaluation governance"] },
      { heading: "Finance and policy", bullets: ["CFO-level decision frameworks", "M&A value and control", "Policy shocks, capital and board decision-making"] },
    ],
  },
  "speaking-media": {
    title: "Practical legal AI education for business and professional teams.",
    meta: "Legal AI Speaking & Executive Education | Franc Liu",
    eyebrow: "SPEAKING & EDUCATION",
    intro: "Programs are designed around the audience’s decision rights, operating role and baseline—not distributed through one undifferentiated training channel.",
    sections: [
      { heading: "Role-specific programs", bullets: ["Lawyers and professionals — Responsible AI Skills", "Operating staff and middle management — Role-Based AI Workflows", "Chairpersons, CEOs and CFOs — Executive AI Briefing", "AI project leaders — AI Pilot & Forward Deployment Lab"] },
      { heading: "Partner model", body: "Vietnam-based training, language, legal, technical and industry partners are selected for each audience. Every program states the target group, learning outcome, language, data rules, teaching responsibilities and next-step pathway." },
    ],
    cta: "Discuss a speaking or training engagement",
  },
  contact: {
    title: "Start with the legal issue facing your business.",
    meta: "Contact Franc Liu | Vietnam Business Legal Counsel",
    eyebrow: "CONTACT",
    intro: "For Vietnam market entry, contracts, governance, investment transactions or AI-supported legal workflows, begin with a concise description of the matter, relevant jurisdictions and responsible team.",
    sections: [
      { heading: "Please provide", bullets: ["Organization, website and your role", "Business email and matter type", "Relevant jurisdictions", "Business objective and key deadline", "Existing advisers or implementation partners, if any"] },
      { heading: "Before sending materials", body: "Do not send confidential documents, personal data or detailed client materials before an appropriate engagement and approved data-handling process are in place." },
      { heading: "Professional notice", body: "An inquiry does not create a lawyer-client, adviser-client or implementation relationship. Regulated services are provided only through the relevant licensed entity and formal engagement; technology or implementation services are separately scoped and contracted." },
    ],
    cta: "Connect with Franc on LinkedIn",
  },
};

export const viPages: Record<string, PageContent> = {
  "gioi-thieu-franc-liu": {
    title: "Luật sư hiểu hoạt động kinh doanh, đưa AI vào công việc pháp lý.",
    meta: "Giới thiệu Franc Liu | Cố vấn pháp lý ứng dụng AI tại Việt Nam",
    eyebrow: "GIỚI THIỆU FRANC LIU",
    intro: "Franc Liu là luật sư, luật sư thành viên cao cấp và cựu sinh viên USC, kết hợp chuyên môn pháp lý xuyên biên giới với kinh nghiệm tài chính và vận hành. AI hỗ trợ nghiên cứu, rà soát tài liệu và quy trình công việc dưới giám sát chuyên môn.",
    media: { src: "/franc-liu-speaking.jpg", alt: "Franc Liu phát biểu tại một sự kiện chuyên môn về Việt Nam", caption: "Franc Liu trình bày về Việt Nam như một điểm đến của doanh nghiệp Trung Quốc." },
    sections: [
      { heading: "Nền tảng công nghệ", body: "Kinh nghiệm tại Huawei và Motorola giúp Franc hiểu phần mềm, sản phẩm, quản lý dự án và sự phối hợp giữa đội ngũ kỹ thuật với kinh doanh." },
      { heading: "Góc nhìn quản trị và đầu tư", body: "Nhiều năm đảm nhiệm các vị trí lãnh đạo cốt lõi, bao gồm CFO/COO, cùng kinh nghiệm Big Four và PE/VC giúp ông hiểu dòng tiền, báo cáo, kiểm soát, đầu tư và vận hành." },
      { heading: "Vai trò song song theo từng hệ thống pháp luật", body: `Từ tháng 5/2024, Franc chủ yếu làm việc tại Hà Nội với vai trò Luật sư thành viên cao cấp và Đồng Luật sư điều hành của ${firmName}. Ông đồng thời duy trì quan hệ hành nghề pháp luật Trung Quốc với Shanghai Winglobal Law Firm.` },
      { heading: "Nền tảng nghề nghiệp", body: "Franc có giấy phép hành nghề tại Việt Nam của luật sư nước ngoài số 801/BTP/GP, do Bộ Tư pháp cấp ngày 6/1/2025, trong lĩnh vực tư vấn pháp luật nước ngoài và pháp luật quốc tế theo phạm vi được phép và là U.S. CPA (AICPA). Dịch vụ có điều kiện được cung cấp qua đúng tổ chức nghề nghiệp, người có đủ điều kiện và hợp đồng chính thức." },
    ],
  },
  "kinh-nghiem-chung-chi": {
    title: "Kinh nghiệm trong công nghệ, quản trị, đầu tư và pháp lý.",
    meta: "Franc Liu | Kinh nghiệm, học vấn & chứng chỉ",
    eyebrow: "KINH NGHIỆM & CHỨNG CHỈ",
    intro: "Một lộ trình nghề nghiệp đa ngành kết nối thực tiễn vận hành với phán đoán chuyên môn.",
    media: { src: "/franc-liu-usc-alumni.jpg", alt: "Franc Liu cùng những người tham dự một sự kiện cựu sinh viên USC tại Indonesia", caption: "Giao lưu nghề nghiệp và cựu sinh viên tại một sự kiện USC ở Indonesia." },
    sections: [
      { heading: "Vai trò hiện tại", bullets: [`${firmName} — Luật sư thành viên cao cấp & Đồng Luật sư điều hành | 05/2024–nay`, "Shanghai Winglobal Law Firm — Lawyer, China Practice | 06/2023–nay"] },
      { heading: "Lộ trình nghề nghiệp", bullets: ["Flytrum Technology — CFO/COO, 2020–2023", "Hongxin Capital — Private Equity Partner, 2017–2020", "Big Four — Audit Manager, 2014–2017", "Unionlight Technology — CFO/COO, 2010–2014", "Motorola China — Product Manager, 2005–2006", "Huawei Technologies — Software Engineer/Project Manager, 2001–2005"] },
      { heading: "Học vấn", bullets: ["MBA, USC Marshall School of Business", "MA, East Asian Studies, University of Southern California", "Thạc sĩ Kỹ thuật và Cử nhân Khoa học, Đại học Bắc Kinh"] },
      { heading: "Chứng chỉ", bullets: ["Giấy phép hành nghề tại Việt Nam — Bộ Tư pháp Việt Nam", "U.S. CPA (AICPA) — đang có hiệu lực", "Chứng chỉ nghề luật và thuế tại Trung Quốc theo tình trạng và phạm vi áp dụng"] },
    ],
  },
  "phat-trien-tai-viet-nam": {
    title: "Tư vấn pháp lý cho việc thành lập và vận hành doanh nghiệp tại Việt Nam.",
    meta: "Pháp lý gia nhập thị trường Việt Nam | Franc Liu",
    eyebrow: "PHÁT TRIỂN TẠI VIỆT NAM",
    intro: "Phạm vi đầu tư, cơ cấu pháp nhân, giấy phép, hợp đồng, lao động và quản trị cần được thiết kế cùng kế hoạch kinh doanh. Franc kết nối các vấn đề pháp lý với ưu tiên tài chính và vận hành, phối hợp công việc theo thẩm quyền của từng chuyên gia.",
    media: { src: "/franc-liu-abnr-visit.jpg", alt: "Franc Liu và các đồng nghiệp trong chuyến giao lưu nghề nghiệp tại ABNR Counselors at Law", caption: "Chuyến giao lưu nghề nghiệp xuyên biên giới tại ABNR Counselors at Law." },
    sections: [
      { heading: "Câu hỏi trọng tâm", bullets: ["Thành lập mới, mua lại, hợp tác hay hiện diện thương mại theo giai đoạn?", "Giả định nào phải kiểm chứng trước khi nộp hồ sơ?", "Trụ sở chính kiểm soát thế nào mà không làm tê liệt hoạt động tại Việt Nam?", "Rủi ro nào làm thay đổi phương án đầu tư?"] },
      { heading: "Phương pháp", bullets: ["Xác định mục tiêu và người ra quyết định", "Lập bản đồ pháp lý–tài chính–vận hành", "Phân biệt đường găng và công việc song song", "Xác minh các giả định chuyên môn", "Chuyển kết luận thành trách nhiệm, tài liệu và mốc triển khai"] },
    ],
    cta: "Yêu cầu đánh giá ban đầu",
  },
  "tai-chinh-ma-dau-tu": {
    title: "Nhận định pháp lý cho đầu tư, tài chính và M&A.",
    meta: "Hỗ trợ pháp lý M&A, tài chính và đầu tư | Franc Liu",
    eyebrow: "TÀI CHÍNH · M&A · ĐẦU TƯ",
    intro: "Thẩm định pháp lý, hồ sơ giao dịch, quản trị và rủi ro thực hiện là trọng tâm quyết định đầu tư. Kinh nghiệm tài chính và vận hành giúp Franc đánh giá tác động của vấn đề pháp lý đối với giá trị, quyền kiểm soát và hoạt động sau giao dịch.",
    sections: [
      { heading: "Trọng tâm", bullets: ["Luận điểm đầu tư và cấu trúc quyết định", "Thẩm định pháp lý, tài chính, thuế và vận hành tích hợp", "Vốn, tài chính và dòng tiền", "Quản trị, quyền bảo lưu và thông tin quản lý", "Tích hợp và khắc phục sau giao dịch"] },
      { heading: "Sản phẩm hỗ trợ quyết định", bullets: ["Bản ghi nhớ cho hội đồng quản trị", "Ma trận vấn đề và tác động giá trị", "Bản đồ thẩm định liên chức năng", "Ưu tiên khắc phục và quản trị sau giao dịch"] },
    ],
  },
  "giai-phap-ai-doanh-nghiep": {
    title: "Quy trình pháp lý ứng dụng AI dưới giám sát chuyên môn.",
    meta: "Giải pháp AI cho công việc pháp lý | Franc Liu",
    eyebrow: "GIẢI PHÁP AI CHO DOANH NGHIỆP",
    intro: "Bắt đầu từ một quy trình pháp lý: tiếp nhận vụ việc, nghiên cứu, rà soát tài liệu, tra cứu tri thức hoặc báo cáo khách hàng. Xác định dữ liệu được phép sử dụng, người phụ trách, bước kiểm chứng và tiêu chí đánh giá trước khi triển khai.",
    sections: [
      { heading: "Dành cho lãnh đạo", bullets: ["Executive AI Briefing", "Thiết kế tổ chức AI-native", "Ưu tiên đầu tư và mô hình quản trị"] },
      { heading: "Dành cho đội ngũ chuyên môn và vận hành", bullets: ["Responsible AI Skills", "Đánh giá mức độ sẵn sàng và quy trình", "Kiểm chứng nguồn, bảo vệ dữ liệu và phê duyệt của con người"] },
      { heading: "Dành cho triển khai", bullets: ["Thí điểm một quy trình có tiêu chí kiểm thử", "AI Forward Deployment vào hệ thống và quy trình", "Thư viện Skill, kết nối MCP được quản trị và tài sản đánh giá", "Kiến trúc riêng hoặc có kiểm soát khi phù hợp"] },
      { heading: "Hệ sinh thái tự cải tiến có kiểm soát", body: "Skill và kết nối MCP đã được xác thực có thể tiến hóa nhờ phản hồi được phê duyệt từ khách hàng, người dùng và cộng đồng chuyên môn. Mỗi đóng góp phải qua kiểm thử, phê duyệt, quản lý phiên bản và cơ chế quay lại." },
      { heading: "Hiệu quả và kỷ luật ngân sách", body: "Mục tiêu không chỉ là chi phí token thấp, mà là hiệu quả phù hợp, ngân sách có thể kiểm soát và kiến trúc sát nhu cầu thực tế." },
    ],
    cta: "Trao đổi về quy trình pháp lý ứng dụng AI",
  },
  "ai-forward-deployment": {
    title: "AI FDE cho quy trình pháp lý và dịch vụ chuyên nghiệp.",
    meta: "AI FDE cho vận hành pháp lý tại Việt Nam | Franc Liu",
    eyebrow: "AI FDE · GHI CHÉP THỰC TIỄN",
    intro: "AI Forward Deployed Engineering đưa công nghệ vào công việc của luật sư và đội ngũ chuyên môn. Franc tập trung vào quy trình có phạm vi rõ ràng, nguồn đáng tin cậy, trách nhiệm rà soát và triển khai có kiểm soát.",
    sections: [
      { heading: "AI FDE là gì", body: "Một dự án AI FDE bắt đầu từ vấn đề nghiệp vụ có ranh giới rõ ràng, lập bản đồ công việc thực tế, xây dựng và đánh giá quy trình có kiểm soát, sau đó cải tiến cùng những người chịu trách nhiệm về kết quả. Mục tiêu là năng lực vận hành có thể sử dụng—không phải trình diễn mô hình hay chatbot chung chung." },
      { heading: "Trọng tâm phát triển hiện nay", body: "Franc đang phát triển một sản phẩm AI được thử nghiệm nội bộ tại công ty luật. Phạm vi hiện nay gồm quản lý vụ việc, quản lý tri thức, điều phối nhiệm vụ, cập nhật khách hàng, theo dõi thời gian và phân tích vận hành. Đây là môi trường thực tế để kiểm thử kiểm soát chuyên môn, mức độ áp dụng và giá trị vận hành có thể đo lường." },
      { heading: "Người dùng tương lai và mô hình triển khai", bullets: ["Các công ty luật và bộ phận pháp chế doanh nghiệp", "Tổ chức thuế, kế toán, kiểm toán và dịch vụ chuyên nghiệp khác", "Công cụ nội bộ được điều chỉnh theo quy trình của tổ chức", "Tư vấn kết hợp triển khai và đưa vào vận hành có kiểm soát"] },
      { heading: "Bảy giai đoạn", bullets: ["Khám phá với lãnh đạo", "Lập bản đồ quy trình và dữ liệu", "Ưu tiên tình huống sử dụng", "Nguyên mẫu và đánh giá", "Kiến trúc và tích hợp", "Quản trị, an ninh và kiểm soát con người", "Áp dụng, giám sát và cải tiến liên tục"] },
      { heading: "Một thí điểm đáng tin cậy", bullets: ["Chủ sở hữu nghiệp vụ rõ ràng", "Quy trình có ranh giới và dữ liệu được phê duyệt", "Bộ kiểm thử và rà soát của con người", "Tiêu chí dừng", "Ngày quyết định triển khai, thiết kế lại hoặc chấm dứt"] },
      { heading: "Lộ trình nội dung chuyên mục", bullets: ["Lập bản đồ quy trình và thiết kế ngoại lệ", "Bộ đánh giá, rà soát của con người và nhật ký kiểm toán", "Hệ thống tri thức và khả năng truy xuất nguồn", "Tích hợp, phân quyền và quản lý thay đổi", "Áp dụng, chỉ số vận hành và bài học từ thí điểm có kiểm soát", "Legal FDE và các tình huống dịch vụ chuyên nghiệp khác"] },
      { heading: "Giới hạn hiện tại", body: "Sản phẩm vẫn đang trong giai đoạn thử nghiệm nội bộ. Trang này giới thiệu hướng phát triển và chương trình ghi chép thực tiễn; không giới thiệu một phần mềm đã phổ biến rộng rãi hoặc hệ thống tự động đưa ra ý kiến chuyên môn. Dịch vụ bên ngoài sẽ được xác định phạm vi riêng khi các điều kiện về sản phẩm, dữ liệu, bảo mật và hợp đồng đã sẵn sàng." },
    ],
    relatedLinks: [
      { label: "Đọc ghi chép Legal FDE", href: "/vi/legal-fde" },
      { label: "Khám phá đào tạo AI và chương trình nội bộ", href: "/vi/dao-tao-ai" },
    ],
    cta: "Theo dõi chuyên mục AI FDE hoặc trao đổi về đánh giá một quy trình cụ thể",
  },
  "legal-fde": {
    title: "Legal Forward Deployed Engineering: đưa AI vào chính quy trình làm việc.",
    meta: "Legal FDE và vận hành pháp lý ứng dụng AI | Franc Liu",
    eyebrow: "LEGAL FDE · GHI CHÉP THỰC TIỄN",
    intro: "Legal FDE kết nối tư duy sản phẩm, kỹ thuật và vận hành pháp lý trong quy trình thực tế. Mục tiêu không phải một chatbot đứng ngoài công việc, mà là một hệ thống có quản trị kết nối con người, tri thức, vụ việc, nhiệm vụ, cập nhật khách hàng và thông tin quản lý.",
    sections: [
      { heading: "Legal FDE là gì", body: "Cách tiếp cận forward-deployed bắt đầu bên trong tổ chức: lập bản đồ công việc thực tế, nhận diện ngoại lệ và quyền quyết định, sau đó cải tiến cùng luật sư, người dùng và nhà quản lý cho đến khi quy trình có thể sử dụng, rà soát và quy trách nhiệm." },
      { heading: "Thử nghiệm nội bộ hiện nay", bullets: ["Quản lý vụ việc", "Quản lý tri thức", "Điều phối nhiệm vụ", "Cập nhật khách hàng", "Theo dõi thời gian và phân tích vận hành"] },
      { heading: "Nguyên tắc vận hành", bullets: ["Chuyên gia đủ điều kiện giữ quyền phán đoán và phê duyệt cuối cùng", "Dữ liệu mật và dữ liệu cá nhân tuân theo quy trình được phê duyệt", "Nguồn, phiên bản và thay đổi có thể truy xuất", "Kiểm thử bao gồm trường hợp thông thường, ngoại lệ và lỗi", "Thiết kế công nghệ đi cùng việc áp dụng và quản trị"] },
      { heading: "Nội dung sẽ được bổ sung", bullets: ["Lập bản đồ quy trình và thiết kế vận hành pháp lý", "Tái sử dụng tri thức và kiểm soát chất lượng", "Đánh giá, rà soát con người và nhật ký kiểm toán", "Hiệu quả vụ việc và phân tích vận hành", "Bài học từ thử nghiệm nội bộ và triển khai có kiểm soát"] },
      { heading: "Giới hạn hiện tại", body: "Sản phẩm đang được phát triển và thử nghiệm nội bộ tại công ty luật. Sản phẩm không được giới thiệu như hệ thống tự động đưa ra ý kiến pháp lý hoặc một sản phẩm công khai đã sẵn sàng cho mọi tổ chức." },
    ],
    cta: "Theo dõi chuyên mục Legal FDE và trao đổi hợp tác chuyên môn",
  },
  "dao-tao-ai": {
    title: "Đào tạo AI cho đội ngũ pháp lý và người ra quyết định.",
    meta: "Đào tạo AI pháp lý và chương trình nội bộ | Franc Liu",
    eyebrow: "ĐÀO TẠO AI · CHƯƠNG TRÌNH NỘI BỘ",
    intro: "Chương trình kết hợp kỹ năng AI thực tiễn với nghiên cứu pháp lý, rà soát tài liệu, bảo mật và phê duyệt của con người. Franc xây dựng khung chuyên môn và phối hợp giảng viên tại Việt Nam để triển khai bằng tiếng Việt.",
    sections: [
      { heading: "Đối tượng", bullets: ["Luật sư và nhà quản lý công ty luật", "Bộ phận pháp chế doanh nghiệp", "Chuyên gia thuế, kế toán và kiểm toán", "CFO, giám đốc tài chính và đội ngũ tài chính", "Các tổ chức dịch vụ chuyên nghiệp khác"] },
      { heading: "Nội dung cốt lõi", bullets: ["Lựa chọn tình huống sử dụng phù hợp và bị cấm", "Chia công việc chuyên môn thành quy trình có thể rà soát", "Thiết kế chỉ dẫn và chuẩn bị nguồn", "Kiểm chứng nguồn, thời điểm, hệ thống pháp luật và phiên bản", "Bảo mật, dữ liệu cá nhân và phân quyền", "Rà soát thông tin sai, thiên lệch và tình huống lỗi", "Phê duyệt của con người, trách nhiệm và quy chế AI nội bộ"] },
      { heading: "Hình thức triển khai", bullets: ["Briefing cho lãnh đạo hoặc thành viên hợp danh", "Workshop theo vai trò cho đội ngũ", "Chương trình năng lực nhiều buổi", "Phòng khám quy trình sử dụng dữ liệu mô phỏng hoặc được phê duyệt", "Đào tạo giảng viên nội bộ và người dẫn dắt AI", "Workshop về quy chế, cẩm nang và kế hoạch áp dụng nội bộ"] },
      { heading: "Mô hình triển khai", body: "Franc chịu trách nhiệm về khung chuyên môn, tình huống liên ngành và rà soát nội dung cốt lõi. Giảng viên hoặc người điều phối tại Việt Nam hỗ trợ trình bày bằng tiếng Việt, điều chỉnh ngôn ngữ, tương tác với học viên và rà soát nội dung địa phương phù hợp." },
      { heading: "Quy tắc dữ liệu", body: "Bài tập sử dụng dữ liệu mô phỏng, công khai hoặc đã được ẩn danh. Học viên không đưa thông tin khách hàng, dữ liệu cá nhân hoặc tài liệu mật vào hệ thống AI chưa được tổ chức phê duyệt." },
      { heading: "Giới hạn nghề nghiệp", body: "Chương trình nhằm phát triển năng lực và quy trình làm việc; không phải ý kiến pháp lý, thuế, kế toán hoặc đầu tư cho một vụ việc cụ thể và không cấp chứng chỉ nghề nghiệp chưa được công nhận." },
    ],
    relatedLinks: [
      { label: "Theo dõi ghi chép AI FDE", href: "/vi/ai-forward-deployment" },
      { label: "Xem ứng dụng Legal FDE", href: "/vi/legal-fde" },
    ],
    cta: "Trao đổi về khóa đào tạo AI hoặc chương trình nội bộ theo nhu cầu",
  },
  "quan-tri-du-lieu-ai": {
    title: "AI có trách nhiệm cần mô hình vận hành cho dữ liệu, quyết định và trách nhiệm giải trình.",
    meta: "Bảo vệ dữ liệu & quản trị AI tại Việt Nam | Franc Liu",
    eyebrow: "QUẢN TRỊ DỮ LIỆU & AI",
    intro: "Khung dữ liệu cá nhân và AI của Việt Nam khiến quản trị trở thành vấn đề của hội đồng quản trị, ban điều hành, công nghệ, pháp chế và chủ sở hữu nghiệp vụ.",
    sections: [
      { heading: "Thành phần quản trị", bullets: ["Danh mục hệ thống và nhà cung cấp", "Phân loại tình huống sử dụng và rủi ro", "Quy tắc dữ liệu cá nhân, bí mật và hạn chế", "Quyền đối với mô hình và dữ liệu", "Minh bạch và nhận diện AI khi cần", "Rà soát, phê duyệt và can thiệp của con người", "Kiểm thử, giám sát và ứng phó sự cố", "Quản trị nhà cung cấp, thay đổi và thoát"] },
      { heading: "Phối hợp pháp lý và kỹ thuật", body: `Khi cần phân tích pháp luật Việt Nam, Franc phối hợp với ${firmName} và chuyên gia phù hợp. Các nghiên cứu về dữ liệu và bảo vệ thông tin cá nhân hỗ trợ thiết kế tuân thủ trong dự án AI.` },
    ],
  },
  "sach-an-pham": {
    title: "Nghiên cứu về chính sách, vốn và quyết định thể chế.",
    meta: "Sách & Ấn phẩm | Franc Liu",
    eyebrow: "SÁCH & ẤN PHẨM",
    intro: "Công trình học thuật và chuyên môn của Franc kết nối cú sốc chính sách, vốn xuyên biên giới, quản trị và quyết định vận hành.",
    sections: [
      { heading: "Currency Reform in 1930s’ China and the American Silver Policy", body: "Chuyên khảo học thuật bằng tiếng Anh về cải cách tiền tệ Trung Quốc, chính sách bạc của Hoa Kỳ và bối cảnh châu Á trong thập niên 1930." },
      { heading: "Thông tin", bullets: ["Tác giả: Franc Liu", "ISBN-10: 3659394726", "ISBN-13: 978-3659394720"] },
    ],
    cta: "Xem sách trên Amazon",
  },
  "goc-nhin": {
    title: "Góc nhìn pháp lý cho hoạt động kinh doanh tại Việt Nam.",
    meta: "Pháp luật kinh doanh và AI pháp lý | Franc Liu",
    eyebrow: "GÓC NHÌN",
    intro: "Tìm hiểu quyết định pháp lý của doanh nghiệp tại Việt Nam, giao dịch xuyên biên giới, quản trị dữ liệu và công việc pháp lý có AI hỗ trợ. Mỗi phân tích cần phân biệt nguồn, ngày cập nhật, hệ thống pháp luật và phạm vi áp dụng.",
    sections: [
      { heading: "Chủ đề", bullets: ["Phát triển tại Việt Nam", "Tài chính, M&A và lãnh đạo CFO", "Dữ liệu cá nhân và quản trị AI", "AI Forward Deployment", "Chính sách, vốn và quyết định của hội đồng quản trị"] },
    ],
  },
  "dien-thuyet-dao-tao": {
    title: "Đào tạo AI pháp lý thực tiễn cho doanh nghiệp và đội ngũ chuyên môn.",
    meta: "Diễn thuyết và đào tạo AI pháp lý | Franc Liu",
    eyebrow: "DIỄN THUYẾT & ĐÀO TẠO",
    intro: "Chương trình được thiết kế theo quyền quyết định, vai trò vận hành và nền tảng của người học; không trộn lẫn kênh và đối tượng.",
    sections: [
      { heading: "Chương trình theo vai trò", bullets: ["Luật sư và chuyên gia — Responsible AI Skills", "Nhân sự vận hành và quản lý trung gian — Role-Based AI Workflows", "Chủ tịch, Tổng giám đốc và CFO — Executive AI Briefing", "Người phụ trách dự án AI — AI Pilot & Forward Deployment Lab"] },
      { heading: "Mô hình đối tác", body: "Đối tác đào tạo, ngôn ngữ, pháp lý, kỹ thuật và ngành nghề tại Việt Nam được lựa chọn riêng cho từng nhóm. Mỗi chương trình công bố rõ đối tượng, kết quả học tập, quy tắc dữ liệu, vai trò giảng viên và bước tiếp theo." },
    ],
  },
  "lien-he": {
    title: "Bắt đầu từ vấn đề pháp lý của doanh nghiệp.",
    meta: "Liên hệ Franc Liu | Cố vấn pháp lý doanh nghiệp",
    eyebrow: "LIÊN HỆ",
    intro: "Với nhu cầu pháp lý về gia nhập thị trường Việt Nam, hợp đồng, quản trị, đầu tư hoặc quy trình pháp lý ứng dụng AI, hãy mô tả ngắn gọn vụ việc, hệ thống pháp luật liên quan và người phụ trách.",
    sections: [
      { heading: "Vui lòng cung cấp", bullets: ["Tổ chức, website và vai trò của bạn", "Email công việc và loại vấn đề", "Hệ thống pháp luật liên quan", "Mục tiêu kinh doanh và thời hạn chính", "Cố vấn hoặc đối tác triển khai hiện có"] },
      { heading: "Trước khi gửi tài liệu", body: "Không gửi tài liệu mật, dữ liệu cá nhân hoặc hồ sơ khách hàng trước khi có hợp đồng phù hợp và quy trình xử lý dữ liệu được phê duyệt." },
      { heading: "Thông báo nghề nghiệp", body: "Việc gửi yêu cầu không tự động hình thành quan hệ luật sư–khách hàng, tư vấn hoặc triển khai. Dịch vụ có điều kiện chỉ được cung cấp qua tổ chức được cấp phép và hợp đồng chính thức." },
    ],
    cta: "Kết nối với Franc trên LinkedIn",
  },
};


enPages['usc-alumni-vietnam'] = {
  title: 'USC alumni connections in Vietnam.',
  meta: 'USC Alumni in Vietnam | Public Resources & Franc Liu',
  eyebrow: 'USC ALUMNI · PUBLIC RESOURCES',
  intro: 'Franc Liu is a University of Southern California graduate, with an MBA from USC Marshall and an MA in East Asian Studies. This page brings together public university resources for alumni interested in Vietnam, alongside his work in cross-border business and responsible AI.',
  sections: [
    { heading: 'Find the Vietnam alumni community', body: 'The USC Alumni Association lists Vietnam among its international alumni communities. Its Alumni Near You directory provides the Vietnam contact and a route to the official events calendar. Consult the organizer for current dates and participation requirements.' },
    { heading: 'From the USC archive — 25 September 2017', body: 'USC Today profiled alumna Thuy Truong, including her entrepreneurship in Vietnam and role in co-founding a USC alumni club there. This is a historical profile, offered as background rather than a current event announcement.' },
    { heading: 'Business, legal operations and AI', body: 'Franc’s professional focus connects cross-border business decisions with legal operations and controlled AI implementation. Alumni exchange is a way to share experience; professional services are separately scoped and provided through the relevant organization.' },
    { heading: 'About these links', body: 'These are public university resources. This independent professional website does not represent USC or imply university endorsement. Private alumni conversations and group invitation links are not published here.' },
  ],
  relatedLinks: [
    { label: 'USC Alumni Association: Alumni Near You — Vietnam', href: 'https://alumni.usc.edu/alumni-near-you/' },
    { label: 'USC Today: alumni careers and Thuy Truong — 2017 archive', href: 'https://today.usc.edu/3-usc-young-alumni-who-built-careers-from-personal-passions/' },
    { label: 'Franc’s education and experience', href: '/experience-credentials' },
    { label: 'Legal FDE and responsible AI', href: '/legal-fde' },
  ],
};
viPages['cuu-sinh-vien-usc-viet-nam'] = {
  title: 'Kết nối cựu sinh viên USC tại Việt Nam.',
  meta: 'Cựu sinh viên USC tại Việt Nam | Franc Liu',
  eyebrow: 'CỰU SINH VIÊN USC · NGUỒN CÔNG KHAI',
  intro: 'Franc Liu tốt nghiệp University of Southern California, có bằng MBA tại USC Marshall và MA ngành Đông Á học. Trang này tập hợp nguồn công khai của trường dành cho cựu sinh viên quan tâm đến Việt Nam, gắn với hoạt động kinh doanh xuyên biên giới và AI có trách nhiệm.',
  sections: [
    { heading: 'Tìm cộng đồng cựu sinh viên tại Việt Nam', body: 'USC Alumni Association liệt kê Việt Nam trong mạng lưới cộng đồng quốc tế. Danh mục Alumni Near You cung cấp đầu mối Việt Nam và đường dẫn tới lịch sự kiện chính thức. Vui lòng kiểm tra ngày tổ chức và điều kiện tham dự với ban tổ chức.' },
    { heading: 'Tư liệu USC — ngày 25/9/2017', body: 'USC Today giới thiệu cựu sinh viên Thuy Truong, hoạt động khởi nghiệp tại Việt Nam và vai trò đồng sáng lập một câu lạc bộ cựu sinh viên USC tại đây. Đây là tư liệu lịch sử, không phải thông báo sự kiện hiện tại.' },
    { heading: 'Kinh doanh, vận hành pháp lý và AI', body: 'Công việc của Franc kết nối quyết định kinh doanh xuyên biên giới với vận hành pháp lý và triển khai AI có kiểm soát. Trao đổi giữa cựu sinh viên nhằm chia sẻ kinh nghiệm; dịch vụ chuyên nghiệp cần phạm vi và hợp đồng riêng với đơn vị phù hợp.' },
    { heading: 'Về các liên kết', body: 'Đây là nguồn công khai của trường. Website chuyên môn độc lập này không đại diện USC và không hàm ý được USC bảo trợ. Nội dung trò chuyện riêng và liên kết mời vào nhóm cựu sinh viên không được công khai tại đây.' },
  ],
  relatedLinks: [
    { label: 'USC Alumni Association: cộng đồng Việt Nam', href: 'https://alumni.usc.edu/alumni-near-you/' },
    { label: 'USC Today: câu chuyện Thuy Truong — tư liệu 2017', href: 'https://today.usc.edu/3-usc-young-alumni-who-built-careers-from-personal-passions/' },
    { label: 'Học vấn và kinh nghiệm của Franc', href: '/vi/kinh-nghiem-chung-chi' },
    { label: 'Legal FDE và AI có trách nhiệm', href: '/vi/legal-fde' },
  ],
};
for (const [pages, slug, href, label] of [
  [enPages, 'insights', '/usc-alumni-vietnam', 'USC alumni resources in Vietnam'],
  [enPages, 'experience-credentials', '/usc-alumni-vietnam', 'USC alumni connections'],
  [viPages, 'goc-nhin', '/vi/cuu-sinh-vien-usc-viet-nam', 'Nguồn công khai về cựu sinh viên USC tại Việt Nam'],
  [viPages, 'kinh-nghiem-chung-chi', '/vi/cuu-sinh-vien-usc-viet-nam', 'Kết nối cựu sinh viên USC'],
] as const) { pages[slug].relatedLinks = [...(pages[slug].relatedLinks || []), {href,label}]; }
viPages['goc-nhin'].relatedLinks = [...(viPages['goc-nhin'].relatedLinks || []), {label:'Thị thực và giấy phép lao động Trung Quốc — HNQD Việt Nam',href:'https://vietnamlawyers.ai/vi/thi-thuc-lao-dong-trung-quoc'}];

// Audience requirements confirmed by the owner on 2026-11-22.
const dataControl = { heading: 'Khách hàng chủ động kiểm soát dữ liệu', body: 'Khách hàng xác định phạm vi dữ liệu, người được truy cập, nơi xử lý và yêu cầu lưu giữ, xuất hoặc xóa. Trước khi triển khai, các bên thống nhất nhà cung cấp, việc sử dụng dữ liệu cho mô hình và quy trình phê duyệt. Lưu trữ riêng, môi trường do khách hàng quản lý và xử lý tại chỗ là các phương án cần đánh giá theo dự án, không phải cam kết rằng mọi chức năng đã sẵn có.' };
for(const slug of ['legal-fde','giai-phap-ai-doanh-nghiep','quan-tri-du-lieu-ai','dao-tao-ai','lien-he']) { viPages[slug].sections.unshift({...dataControl}); }
viPages['legal-fde'].title='Giải pháp cố vấn pháp lý ứng dụng AI cho đội ngũ của bạn.';
viPages['legal-fde'].intro='Thiết kế quy trình AI cho nghiên cứu pháp lý, rà soát tài liệu và quản lý tri thức. Khách hàng chủ động kiểm soát dữ liệu; chuyên gia giữ quyền phê duyệt. Bắt đầu bằng đánh giá một quy trình và yêu cầu dữ liệu, sau đó thống nhất phạm vi thí điểm.';
viPages['legal-fde'].cta='Trao đổi quy trình pháp lý và yêu cầu kiểm soát dữ liệu';
viPages['lien-he'].intro='Trao đổi về nhu cầu AI pháp lý, quy trình muốn cải thiện và yêu cầu kiểm soát dữ liệu. Trước tiên chỉ chia sẻ mô tả khái quát; không gửi hồ sơ mật trước khi thống nhất cách tiếp nhận.';
viPages['lien-he'].sections.unshift({heading:'Chuẩn bị cho cuộc trao đổi',bullets:['Quy trình pháp lý cần hỗ trợ và người sử dụng','Loại dữ liệu và yêu cầu bảo mật','Yêu cầu về quyền truy cập, lưu trữ và nhà cung cấp','Tiêu chí đánh giá kết quả và người phê duyệt']});

// Search summaries describe each audience's actual service, without implying a shipped AI product.
const searchDescriptions: Record<string, string> = {
  'vietnam-expansion': 'Legal counsel for European and North American businesses entering Vietnam: investment structure, contracts, employment and local professional coordination.',
  'legal-fde': 'Explore AI-enhanced legal research, document review and knowledge workflows for your Vietnam business, with lawyer oversight and an agreed data-handling scope.',
  'ai-enabled-business-solutions': 'Assess an AI-supported legal workflow for your Vietnam business, from document review to knowledge retrieval, with defined data access and human approval.',
  'data-ai-governance': 'Plan data access, vendor responsibilities, human review and exit arrangements for AI-supported legal work in Vietnam with Franc Liu.',
  'contact': 'Contact Franc Liu about legal needs in Vietnam or AI-enhanced legal workflows. Start with a brief overview; agree how confidential materials will be handled.',
};
for (const [slug, description] of Object.entries(searchDescriptions)) enPages[slug].description = description;
const viSearchDescriptions: Record<string, string> = {
  'legal-fde': 'Giải pháp cố vấn pháp lý ứng dụng AI: nghiên cứu, rà soát và quản lý tri thức. Khách hàng chủ động xác định quyền truy cập và cách xử lý dữ liệu.',
  'giai-phap-ai-doanh-nghiep': 'Đánh giá quy trình pháp lý ứng dụng AI với phạm vi dữ liệu, tiêu chí kiểm thử và phê duyệt của chuyên gia được thống nhất theo dự án.',
  'quan-tri-du-lieu-ai': 'Xác định quyền truy cập, nơi xử lý, lưu giữ, xuất và xóa dữ liệu trong giải pháp AI pháp lý. Phương án cụ thể được đánh giá theo từng dự án.',
  'dao-tao-ai': 'Đào tạo AI cho đội ngũ pháp lý: chọn quy trình, đặt quy tắc dữ liệu, kiểm tra kết quả và xác định trách nhiệm phê duyệt của con người.',
  'lien-he': 'Liên hệ Franc Liu về giải pháp cố vấn pháp lý ứng dụng AI và quyền kiểm soát dữ liệu. Gửi mô tả khái quát trước khi thống nhất cách tiếp nhận hồ sơ.',
};
for (const [slug, description] of Object.entries(viSearchDescriptions)) viPages[slug].description = description;
viPages['lien-he'].title = 'Trao đổi về giải pháp AI pháp lý và quyền kiểm soát dữ liệu.';
viPages['lien-he'].meta = 'Liên hệ về giải pháp AI pháp lý và dữ liệu | Franc Liu';
viPages['legal-fde'].meta = 'Giải pháp cố vấn pháp lý AI, chủ động dữ liệu | Franc Liu';
enPages.contact.cta = 'Discuss your business legal needs in Vietnam';
viPages['lien-he'].cta = 'Trao đổi nhu cầu AI pháp lý và dữ liệu';

// Phase one approved on 2026-11-26; replaces earlier audience and stage copy.
Object.assign(enPages, phaseOnePages.en);
Object.assign(viPages, phaseOnePages.vi);

for (const pages of [enPages, viPages]) {
  const fde = pages["ai-forward-deployment"];
  fde.sections = fde.sections.map(section => {
    if (section.heading === "Current development focus") return {heading:"Current internal operations",body:"Ops has been implemented in a law firm in Vietnam and is in internal law-firm use and validation. Lawyers communicate with clients and make the initial assessment before using the system, then collaborate with an LLM and review the final solution. After validation, the system will be demonstrated to other law firms."};
    if (section.heading === "Current boundary") return {heading:section.heading,body:"Ops currently has no public registration or self-service trial. AI deployment services for law firms in Vietnam can be discussed and separately scoped. Direct website question intake is a future development. Specific features and data controls require confirmation."};
    if (section.heading === "Trọng tâm phát triển hiện nay") return {heading:"Vận hành nội bộ hiện nay",body:"Ops đã được triển khai tại công ty luật ở Việt Nam, đang sử dụng và kiểm chứng nội bộ. Luật sư tiếp nhận, phân tích ban đầu rồi làm việc cùng LLM trong hệ thống và rà soát phương án cuối cùng. Sau kiểm chứng, hệ thống sẽ được giới thiệu cho công ty luật khác."};
    if (section.heading === "Giới hạn hiện tại") return {heading:section.heading,body:"Ops chưa mở đăng ký hoặc dùng thử công khai. Có thể trao đổi dịch vụ triển khai AI cho công ty luật Việt Nam theo phạm vi riêng. Khách hàng trực tiếp đặt câu hỏi trên website và chuyển vào hệ thống là kế hoạch giai đoạn sau. Chức năng và quyền kiểm soát dữ liệu cần được xác nhận."};
    return section;
  });
}

// Owner-confirmed deployment options; do not infer model-provider data terms from on-premises Ops.
viPages['quan-tri-du-lieu-ai'].sections.unshift({heading:'Lựa chọn triển khai và mô hình',body:'Chúng tôi cung cấp tùy chỉnh quy trình theo công ty luật và khách hàng, kết nối các mô hình LLM của nhà cung cấp lớn, và triển khai Ops tại chỗ trên hạ tầng công ty luật. Phương án nêu rõ cấu hình, nơi xử lý, quyền truy cập và luồng dữ liệu tới từng nhà cung cấp. Triển khai Ops tại chỗ không mặc nhiên có nghĩa mọi LLM đều chạy ngoại tuyến hoặc không có dữ liệu gửi qua API.'});
enPages['data-ai-governance'].sections.unshift({heading:'Deployment and model choices',body:'Law-firm deployment services can include client-specific workflows, connections to leading LLM providers and on-premises Ops deployment. Agree the configuration and data flows for each provider. Hosting Ops on premises does not automatically mean every LLM runs offline or that no information is sent through a model-provider API.'});
