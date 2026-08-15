export type Language = "en" | "vi";

export type PageContent = {
  title: string;
  meta: string;
  eyebrow: string;
  intro: string;
  media?: { src: string; alt: string; caption: string };
  sections: { heading: string; body?: string; bullets?: string[] }[];
  relatedLinks?: { label: string; href: string }[];
  cta?: string;
};

export const firmName = "Công ty Luật TNHH Hòa Nghĩa Quan Đạt (Việt Nam)";

export const nav = {
  en: [
    ["About", "/about-franc-liu"],
    ["Vietnam Expansion", "/vietnam-expansion"],
    ["Finance & M&A", "/finance-ma-investment"],
    ["AI FDE", "/ai-forward-deployment"],
    ["AI Training / In-house", "/ai-training"],
    ["Data & AI Governance", "/data-ai-governance"],
    ["Insights", "/insights"],
  ],
  vi: [
    ["Giới thiệu", "/vi/gioi-thieu-franc-liu"],
    ["Phát triển tại Việt Nam", "/vi/phat-trien-tai-viet-nam"],
    ["Tài chính & M&A", "/vi/tai-chinh-ma-dau-tu"],
    ["AI FDE", "/vi/ai-forward-deployment"],
    ["Đào tạo AI / Nội bộ", "/vi/dao-tao-ai"],
    ["Quản trị dữ liệu & AI", "/vi/quan-tri-du-lieu-ai"],
    ["Góc nhìn", "/vi/goc-nhin"],
  ],
} as const;

export const alternatePaths: Record<string, string> = {
  "/": "/vi",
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
    title: "From engineering and enterprise leadership to cross-border law and AI implementation.",
    meta: "About Franc Liu | Law, Finance, Operations & AI in Vietnam",
    eyebrow: "ABOUT FRANC LIU",
    intro: "Franc Liu began in technology, then moved through enterprise leadership, Big Four audit, private equity and cross-border law. That path shapes a practical approach: a legal structure must work with cash flow, governance, systems and people; an AI solution must work with data, security, responsibility and measurable business value.",
    media: { src: "/franc-liu-speaking.jpg", alt: "Franc Liu speaking at a professional event about Vietnam", caption: "Franc Liu speaking on Vietnam as a destination for Chinese enterprises." },
    sections: [
      { heading: "A technology foundation", body: "Work at Huawei and Motorola created an early understanding of software, products, project delivery and communication between technical and commercial teams." },
      { heading: "A management and investment perspective", body: "Years in core corporate leadership roles, including CFO/COO positions, Big Four audit and PE/VC work built experience with cash, reporting, controls, investment decisions and operating teams." },
      { heading: "Concurrent, jurisdiction-specific roles", body: `Since May 2024, Franc has been based primarily in Hanoi as Senior Partner and Co-Managing Partner of ${firmName}. He also maintains his China legal practice relationship with Shanghai Winglobal Law Firm. China-law and Vietnam-law work are handled through their respective professional entities and appropriately qualified professionals.` },
      { heading: "Professional foundation", body: "Franc holds a practice license issued by Vietnam’s Ministry of Justice and is licensed to practice in Vietnam. He is also a U.S. CPA (AICPA), with China legal and tax-agent credentials subject to their applicable status and scope." },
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
    title: "Entering Vietnam is not one legal task. It is a sequence of business decisions.",
    meta: "Vietnam Expansion Strategy | Franc Liu",
    eyebrow: "VIETNAM EXPANSION",
    intro: "Investment scope, entity structure, location, licensing, funding, tax, employment, data, supply chain, contracts and management authority must work as one operating design.",
    media: { src: "/franc-liu-abnr-visit.jpg", alt: "Franc Liu and colleagues during a professional exchange visit at ABNR Counselors at Law", caption: "Cross-border professional exchange visit at ABNR Counselors at Law." },
    sections: [
      { heading: "Typical questions", bullets: ["New entity, acquisition, partnership or staged commercial presence?", "Which assumptions on scope, location, capital and timing must be tested before filing?", "How should headquarters retain control without paralyzing Vietnam operations?", "Which risks change the investment case?", "What must happen before land, hiring, systems or customer commitments?"] },
      { heading: "Working method", bullets: ["Define the objective and decision owners", "Build a legal–finance–operations issue map", "Separate the critical path from parallel and later-stage work", "Identify assumptions requiring Vietnam-law or specialist verification", "Translate conclusions into responsibilities, documents and milestones", "Maintain an update and escalation process after launch"] },
    ],
    cta: "Request an initial matter assessment",
  },
  "finance-ma-investment": {
    title: "A transaction should be evaluated as a business system, not a collection of separate reports.",
    meta: "Vietnam Finance, M&A & Investment Decisions | Franc Liu",
    eyebrow: "FINANCE · M&A · INVESTMENT",
    intro: "Legal, financial and tax findings matter when they change value, control, cash flow, closing certainty or the ability to operate after closing.",
    sections: [
      { heading: "Areas of focus", bullets: ["Investment thesis and transaction decision structure", "Integrated legal, financial, tax and operating due diligence", "Financing, cash and capital considerations", "Governance, reserved matters and management information", "Post-closing integration and remediation priorities", "Investor, board and management communication"] },
      { heading: "Decision-ready deliverables", bullets: ["Board decision memo", "Integrated issue and value-impact matrix", "Due-diligence workstream map", "Conditions, remediation and post-closing priorities", "Governance and reporting design"] },
      { heading: "Scope", body: "Formal legal, tax, accounting and regulated financial work is performed by the relevant qualified professionals under separate scopes where required." },
    ],
  },
  "ai-enabled-business-solutions": {
    title: "Turn AI ambition into governed business workflows.",
    meta: "AI Forward Deployment in Vietnam | Franc Liu",
    eyebrow: "AI-ENABLED BUSINESS SOLUTIONS",
    intro: "AI transformation should begin with a real business decision or workflow—not a model purchase. The goal is to redesign responsibility, test value and move successful pilots into controlled operation.",
    sections: [
      { heading: "For leadership", bullets: ["Executive AI Briefing — value pools, operating-model implications, governance and investment priorities", "Building an AI-Native Organization — how people, AI, systems, data and management responsibilities work together"] },
      { heading: "For professional and operating teams", bullets: ["Responsible AI Skills — reusable workflows, source verification, data protection and human approval", "AI Readiness & Workflow Assessment — process, data, systems, risks, users and success criteria"] },
      { heading: "For implementation", bullets: ["Single-Workflow Pilot with pre-agreed tests and human review", "AI Forward Deployment into systems, permissions, approvals, training and routines", "Reusable Skill libraries, governed MCP connections and regression-tested evaluation assets", "Private or controlled deployment when justified by the data and operating requirements"] },
      { heading: "A self-improving, controlled ecosystem", body: "Validated Skills and MCP connections can improve through approved feedback from clients, users and a governed professional community. Contributions pass testing, approval, version control and rollback controls before production use—building participation and continuity without sacrificing accountability." },
      { heading: "Value and cost discipline", body: "The objective is not merely lower token cost. It is fit-for-purpose performance, controlled budgets and a solution architecture matched to the client’s actual needs." },
    ],
    cta: "Explore AI Solutions to Aid Enterprises in This World Full of VUCA (Volatility, Uncertainty, Complexity, Ambiguity)",
  },
  "ai-forward-deployment": {
    title: "AI FDE: from demonstration to operating capability.",
    meta: "AI FDE & Workflow Transformation | Franc Liu",
    eyebrow: "AI FDE · FIELD NOTES",
    intro: "AI Forward Deployed Engineering (AI FDE) connects business owners, professional users, data, models, systems and governance inside the real workflow. It is iterative because exceptions, decision rights and adoption barriers become visible only in daily operations.",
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
    title: "Responsible AI training and tailored in-house programs for professional teams.",
    meta: "AI Training & In-house Programs for Professional Teams | Franc Liu",
    eyebrow: "AI TRAINING · IN-HOUSE PROGRAMS",
    intro: "These programs teach controlled, repeatable AI workflows rather than dependence on a particular tool brand. Public courses build shared capability; tailored in-house programs connect the same principles to an organization’s roles, policies, approved data and priority workflows. Franc Liu designs the professional framework and works with a Vietnam-based lecturer or facilitator for local-language delivery and application.",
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
    title: "Analysis designed for decisions.",
    meta: "Insights | Franc Liu",
    eyebrow: "INSIGHTS",
    intro: "Each article identifies its audience, jurisdiction, source date, business decision, evidence and professional boundaries. Rules are separated from interpretation and operating recommendations.",
    sections: [
      { heading: "Vietnam expansion", bullets: ["Market-entry decision sequences", "Governance and operating readiness", "Cross-border finance and transaction structures"] },
      { heading: "Responsible AI", bullets: ["AI Forward Deployment from pilot to operation", "Vietnam data law and personal-information protection", "Skill, MCP and evaluation governance"] },
      { heading: "Finance and policy", bullets: ["CFO-level decision frameworks", "M&A value and control", "Policy shocks, capital and board decision-making"] },
    ],
  },
  "speaking-media": {
    title: "Different audiences need different AI learning systems.",
    meta: "Speaking & Executive Education | Franc Liu",
    eyebrow: "SPEAKING & EDUCATION",
    intro: "Programs are designed around the audience’s decision rights, operating role and baseline—not distributed through one undifferentiated training channel.",
    sections: [
      { heading: "Role-specific programs", bullets: ["Lawyers and professionals — Responsible AI Skills", "Operating staff and middle management — Role-Based AI Workflows", "Chairpersons, CEOs and CFOs — Executive AI Briefing", "AI project leaders — AI Pilot & Forward Deployment Lab"] },
      { heading: "Partner model", body: "Vietnam-based training, language, legal, technical and industry partners are selected for each audience. Every program states the target group, learning outcome, language, data rules, teaching responsibilities and next-step pathway." },
    ],
    cta: "Discuss a speaking or training engagement",
  },
  contact: {
    title: "Start with the decision your organization needs to make.",
    meta: "Contact Franc Liu",
    eyebrow: "CONTACT",
    intro: "For Vietnam expansion, finance and M&A, AI implementation, executive education or professional collaboration, begin with a concise description of the decision and responsible team.",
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
    title: "Từ kỹ thuật và lãnh đạo doanh nghiệp đến pháp lý xuyên biên giới và triển khai AI.",
    meta: "Giới thiệu Franc Liu | Pháp lý, tài chính, vận hành & AI",
    eyebrow: "GIỚI THIỆU FRANC LIU",
    intro: "Franc Liu bắt đầu sự nghiệp trong lĩnh vực công nghệ, sau đó tích lũy kinh nghiệm lãnh đạo doanh nghiệp, kiểm toán Big Four, đầu tư PE/VC và pháp lý xuyên biên giới. Vì vậy, ông tiếp cận mỗi vấn đề từ cả góc độ quyết định và triển khai.",
    media: { src: "/franc-liu-speaking.jpg", alt: "Franc Liu phát biểu tại một sự kiện chuyên môn về Việt Nam", caption: "Franc Liu trình bày về Việt Nam như một điểm đến của doanh nghiệp Trung Quốc." },
    sections: [
      { heading: "Nền tảng công nghệ", body: "Kinh nghiệm tại Huawei và Motorola giúp Franc hiểu phần mềm, sản phẩm, quản lý dự án và sự phối hợp giữa đội ngũ kỹ thuật với kinh doanh." },
      { heading: "Góc nhìn quản trị và đầu tư", body: "Nhiều năm đảm nhiệm các vị trí lãnh đạo cốt lõi, bao gồm CFO/COO, cùng kinh nghiệm Big Four và PE/VC giúp ông hiểu dòng tiền, báo cáo, kiểm soát, đầu tư và vận hành." },
      { heading: "Vai trò song song theo từng hệ thống pháp luật", body: `Từ tháng 5/2024, Franc chủ yếu làm việc tại Hà Nội với vai trò Luật sư thành viên cao cấp và Đồng Luật sư điều hành của ${firmName}. Ông đồng thời duy trì quan hệ hành nghề pháp luật Trung Quốc với Shanghai Winglobal Law Firm.` },
      { heading: "Nền tảng nghề nghiệp", body: "Franc có giấy phép hành nghề tại Việt Nam do Bộ Tư pháp Việt Nam cấp và là U.S. CPA (AICPA). Dịch vụ có điều kiện được cung cấp qua đúng tổ chức nghề nghiệp, người có đủ điều kiện và hợp đồng chính thức." },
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
    title: "Gia nhập Việt Nam là một chuỗi quyết định kinh doanh, không phải một thủ tục đơn lẻ.",
    meta: "Chiến lược phát triển tại Việt Nam | Franc Liu",
    eyebrow: "PHÁT TRIỂN TẠI VIỆT NAM",
    intro: "Phạm vi đầu tư, cơ cấu pháp nhân, địa điểm, giấy phép, vốn, thuế, lao động, dữ liệu, chuỗi cung ứng và thẩm quyền quản lý phải tạo thành một thiết kế vận hành thống nhất.",
    media: { src: "/franc-liu-abnr-visit.jpg", alt: "Franc Liu và các đồng nghiệp trong chuyến giao lưu nghề nghiệp tại ABNR Counselors at Law", caption: "Chuyến giao lưu nghề nghiệp xuyên biên giới tại ABNR Counselors at Law." },
    sections: [
      { heading: "Câu hỏi trọng tâm", bullets: ["Thành lập mới, mua lại, hợp tác hay hiện diện thương mại theo giai đoạn?", "Giả định nào phải kiểm chứng trước khi nộp hồ sơ?", "Trụ sở chính kiểm soát thế nào mà không làm tê liệt hoạt động tại Việt Nam?", "Rủi ro nào làm thay đổi phương án đầu tư?"] },
      { heading: "Phương pháp", bullets: ["Xác định mục tiêu và người ra quyết định", "Lập bản đồ pháp lý–tài chính–vận hành", "Phân biệt đường găng và công việc song song", "Xác minh các giả định chuyên môn", "Chuyển kết luận thành trách nhiệm, tài liệu và mốc triển khai"] },
    ],
    cta: "Yêu cầu đánh giá ban đầu",
  },
  "tai-chinh-ma-dau-tu": {
    title: "Giao dịch cần được đánh giá như một hệ thống kinh doanh.",
    meta: "Tài chính, M&A và đầu tư tại Việt Nam | Franc Liu",
    eyebrow: "TÀI CHÍNH · M&A · ĐẦU TƯ",
    intro: "Phát hiện pháp lý, tài chính và thuế có ý nghĩa khi chúng thay đổi giá trị, quyền kiểm soát, dòng tiền, khả năng hoàn tất hoặc vận hành sau giao dịch.",
    sections: [
      { heading: "Trọng tâm", bullets: ["Luận điểm đầu tư và cấu trúc quyết định", "Thẩm định pháp lý, tài chính, thuế và vận hành tích hợp", "Vốn, tài chính và dòng tiền", "Quản trị, quyền bảo lưu và thông tin quản lý", "Tích hợp và khắc phục sau giao dịch"] },
      { heading: "Sản phẩm hỗ trợ quyết định", bullets: ["Bản ghi nhớ cho hội đồng quản trị", "Ma trận vấn đề và tác động giá trị", "Bản đồ thẩm định liên chức năng", "Ưu tiên khắc phục và quản trị sau giao dịch"] },
    ],
  },
  "giai-phap-ai-doanh-nghiep": {
    title: "Biến tham vọng AI thành quy trình kinh doanh có quản trị.",
    meta: "AI Forward Deployment tại Việt Nam | Franc Liu",
    eyebrow: "GIẢI PHÁP AI CHO DOANH NGHIỆP",
    intro: "Chuyển đổi AI nên bắt đầu từ một quyết định hoặc quy trình kinh doanh thực tế—không phải từ việc mua mô hình. Mục tiêu là thiết kế trách nhiệm, kiểm chứng giá trị và đưa thí điểm thành năng lực vận hành có kiểm soát.",
    sections: [
      { heading: "Dành cho lãnh đạo", bullets: ["Executive AI Briefing", "Thiết kế tổ chức AI-native", "Ưu tiên đầu tư và mô hình quản trị"] },
      { heading: "Dành cho đội ngũ chuyên môn và vận hành", bullets: ["Responsible AI Skills", "Đánh giá mức độ sẵn sàng và quy trình", "Kiểm chứng nguồn, bảo vệ dữ liệu và phê duyệt của con người"] },
      { heading: "Dành cho triển khai", bullets: ["Thí điểm một quy trình có tiêu chí kiểm thử", "AI Forward Deployment vào hệ thống và quy trình", "Thư viện Skill, kết nối MCP được quản trị và tài sản đánh giá", "Kiến trúc riêng hoặc có kiểm soát khi phù hợp"] },
      { heading: "Hệ sinh thái tự cải tiến có kiểm soát", body: "Skill và kết nối MCP đã được xác thực có thể tiến hóa nhờ phản hồi được phê duyệt từ khách hàng, người dùng và cộng đồng chuyên môn. Mỗi đóng góp phải qua kiểm thử, phê duyệt, quản lý phiên bản và cơ chế quay lại." },
      { heading: "Hiệu quả và kỷ luật ngân sách", body: "Mục tiêu không chỉ là chi phí token thấp, mà là hiệu quả phù hợp, ngân sách có thể kiểm soát và kiến trúc sát nhu cầu thực tế." },
    ],
    cta: "Khám phá giải pháp AI giúp doanh nghiệp thích ứng trong thế giới VUCA",
  },
  "ai-forward-deployment": {
    title: "AI FDE: từ trình diễn đến năng lực vận hành.",
    meta: "AI FDE & chuyển đổi quy trình | Franc Liu",
    eyebrow: "AI FDE · GHI CHÉP THỰC TIỄN",
    intro: "AI Forward Deployed Engineering (AI FDE) kết nối chủ sở hữu nghiệp vụ, người dùng chuyên môn, dữ liệu, mô hình, hệ thống và quản trị ngay trong quy trình thực tế. Cách làm mang tính lặp vì ngoại lệ, quyền quyết định và rào cản áp dụng chỉ bộc lộ trong vận hành hằng ngày.",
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
    title: "Đào tạo AI có trách nhiệm và chương trình nội bộ theo nhu cầu tổ chức.",
    meta: "Đào tạo AI & chương trình nội bộ cho đội ngũ chuyên môn | Franc Liu",
    eyebrow: "ĐÀO TẠO AI · CHƯƠNG TRÌNH NỘI BỘ",
    intro: "Chương trình tập trung vào quy trình AI có kiểm soát và có thể lặp lại, không phụ thuộc vào một thương hiệu công cụ cụ thể. Khóa học chung xây dựng năng lực nền tảng; chương trình nội bộ kết nối nguyên tắc với vai trò, quy chế, dữ liệu được phê duyệt và quy trình ưu tiên của từng tổ chức. Franc Liu thiết kế khung chuyên môn và phối hợp với giảng viên hoặc người điều phối tại Việt Nam để triển khai bằng tiếng Việt.",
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
    title: "Phân tích phục vụ quyết định.",
    meta: "Góc nhìn | Franc Liu",
    eyebrow: "GÓC NHÌN",
    intro: "Mỗi bài viết xác định đối tượng, hệ thống pháp luật, ngày cập nhật nguồn, quyết định kinh doanh, bằng chứng và giới hạn nghề nghiệp.",
    sections: [
      { heading: "Chủ đề", bullets: ["Phát triển tại Việt Nam", "Tài chính, M&A và lãnh đạo CFO", "Dữ liệu cá nhân và quản trị AI", "AI Forward Deployment", "Chính sách, vốn và quyết định của hội đồng quản trị"] },
    ],
  },
  "dien-thuyet-dao-tao": {
    title: "Mỗi nhóm đối tượng cần một hệ thống học AI khác nhau.",
    meta: "Diễn thuyết & Đào tạo | Franc Liu",
    eyebrow: "DIỄN THUYẾT & ĐÀO TẠO",
    intro: "Chương trình được thiết kế theo quyền quyết định, vai trò vận hành và nền tảng của người học; không trộn lẫn kênh và đối tượng.",
    sections: [
      { heading: "Chương trình theo vai trò", bullets: ["Luật sư và chuyên gia — Responsible AI Skills", "Nhân sự vận hành và quản lý trung gian — Role-Based AI Workflows", "Chủ tịch, Tổng giám đốc và CFO — Executive AI Briefing", "Người phụ trách dự án AI — AI Pilot & Forward Deployment Lab"] },
      { heading: "Mô hình đối tác", body: "Đối tác đào tạo, ngôn ngữ, pháp lý, kỹ thuật và ngành nghề tại Việt Nam được lựa chọn riêng cho từng nhóm. Mỗi chương trình công bố rõ đối tượng, kết quả học tập, quy tắc dữ liệu, vai trò giảng viên và bước tiếp theo." },
    ],
  },
  "lien-he": {
    title: "Hãy bắt đầu từ quyết định mà doanh nghiệp cần đưa ra.",
    meta: "Liên hệ Franc Liu",
    eyebrow: "LIÊN HỆ",
    intro: "Đối với phát triển tại Việt Nam, tài chính và M&A, triển khai AI, đào tạo lãnh đạo hoặc hợp tác chuyên môn, hãy mô tả ngắn gọn quyết định và đội ngũ chịu trách nhiệm.",
    sections: [
      { heading: "Vui lòng cung cấp", bullets: ["Tổ chức, website và vai trò của bạn", "Email công việc và loại vấn đề", "Hệ thống pháp luật liên quan", "Mục tiêu kinh doanh và thời hạn chính", "Cố vấn hoặc đối tác triển khai hiện có"] },
      { heading: "Trước khi gửi tài liệu", body: "Không gửi tài liệu mật, dữ liệu cá nhân hoặc hồ sơ khách hàng trước khi có hợp đồng phù hợp và quy trình xử lý dữ liệu được phê duyệt." },
      { heading: "Thông báo nghề nghiệp", body: "Việc gửi yêu cầu không tự động hình thành quan hệ luật sư–khách hàng, tư vấn hoặc triển khai. Dịch vụ có điều kiện chỉ được cung cấp qua tổ chức được cấp phép và hợp đồng chính thức." },
    ],
    cta: "Kết nối với Franc trên LinkedIn",
  },
};
