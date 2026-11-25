import type { PageContent } from './content';

export const phaseOneNav = {
  en: [
    ['Legal services', '/legal-services'], ['How it works', '/how-it-works'],
    ['Scope & fees', '/scope-and-fees'], ['For law firms', '/legal-fde'],
    ['About', '/about-franc-liu'], ['Contact', '/contact'],
  ],
  vi: [
    ['AI cho công ty luật', '/vi/legal-fde'], ['Triển khai AI', '/vi/trien-khai-ai-cong-ty-luat'],
    ['Dữ liệu', '/vi/quan-tri-du-lieu-ai'], ['Đào tạo', '/vi/dao-tao-ai'],
    ['Giới thiệu', '/vi/gioi-thieu-franc-liu'], ['Liên hệ', '/vi/lien-he'],
  ],
} as const;

export const homeCopy = {
  en: {
    meta: 'AI-Powered Legal Support in Vietnam | Franc Liu',
    description: 'Lawyer-led legal support for European and North American businesses in Vietnam. AI-assisted workflows, reviewed advice and clearer scope and legal costs.',
    eyebrow: 'VIETNAMLAWYER.AI · LAWYER-LED. AI-POWERED.',
    title: 'AI-powered legal support for your business in Vietnam.',
    intro: 'Work directly with a lawyer who understands your business. AI-assisted analysis and structured workflows help reduce repetitive work, improve delivery efficiency and keep legal costs under better control.',
    primary: 'Discuss your legal needs', primaryHref: '/contact#legal',
    secondary: 'How our service works', secondaryHref: '/how-it-works',
    note: 'For European and North American businesses entering, operating or investing in Vietnam.',
    panelLabel: 'YOUR MATTER, WITH A LAWYER', panelTitle: 'From a question to a reviewed solution.',
    steps: [
      ['Talk to a lawyer', 'Explain the decision, your business context and your deadline.'],
      ['Agree the scope', 'A lawyer makes an initial assessment and confirms the next steps.'],
      ['Develop the solution', 'The lawyer works with AI in our internal operations system.'],
      ['Review and advise', 'The responsible lawyer reviews the work and explains the recommended actions.'],
    ],
    status: 'Ops is in internal use and validation. Start by speaking with a lawyer.',
    servicesLabel: 'SUPPORT FOR YOUR BUSINESS', servicesTitle: 'Start with the legal outcome you need.',
    services: [
      {title:'Contracts & commercial decisions',text:'Define the review scope, identify risks and agree the document changes or negotiation support you need.',href:'/legal-services#section-1',label:'Explore contract support'},
      {title:'Vietnam entry & ongoing operations',text:'Connect investment, contracts, employment and governance questions with the right professional support.',href:'/vietnam-expansion',label:'Explore Vietnam legal support'},
      {title:'Transactions & due diligence',text:'Organize the issues, documents and decisions that matter to an investment or transaction.',href:'/finance-ma-investment',label:'Explore transaction support'},
    ],
    valueLabel: 'EFFICIENCY WITH ACCOUNTABILITY', valueTitle: 'Less repetitive work. Better cost control.',
    valueText: 'AI helps with analysis and workflow coordination. Lawyer time stays focused on judgment, communication and review. We agree the scope and fee arrangements before work starts, and discuss additional work before expanding the engagement.',
    valueLink: 'Understand scope & fees', valueHref: '/scope-and-fees',
    opsLabel: 'FOR LAW FIRMS', opsTitle: 'Bring AI into the way your firm works.',
    opsText: 'Ops has been implemented in a law firm in Vietnam and is in internal use and validation. We offer deployment services for other Vietnamese law firms, with workflows tailored to the firm and its clients, connections to leading LLM providers, and on-premises deployment options. Each project agrees its configuration, data handling and training needs; demonstrations follow internal validation.',
    opsLink: 'Discuss a law-firm deployment', opsHref: '/contact#deployment',
    dataTitle: 'Agree how your information is handled.',
    dataText: 'Start with a brief overview. Before sharing confidential materials, agree the data scope, access, processing services and retention arrangements. Specific controls depend on the confirmed solution.',
    dataLink: 'Data & AI governance', dataHref: '/data-ai-governance',
    personLabel: 'YOUR PROFESSIONAL CONTACT', personTitle: 'Legal judgment grounded in business experience.',
    personText: 'Franc Liu is a Senior Partner and Co-Managing Partner based primarily in Hanoi. His work combines cross-border legal coordination with technology, finance and operating experience. Vietnam-law advice is handled by appropriately qualified Vietnamese lawyers through the relevant professional entity.',
    personLink: 'About Franc Liu', personHref: '/about-franc-liu',
    closing: 'Tell us the decision your business needs to make.',
    closingText: 'Begin with a short conversation. Agree the right scope and next steps with a lawyer.',
    footer: 'Lawyer-led legal support for international businesses in Vietnam, with AI-assisted workflows and clearer scope and cost control. AI deployment services for law firms are separately scoped.',
    brand: 'Lawyer-led services · AI-powered operations',
  },
  vi: {
    meta: 'AI vận hành & triển khai cho công ty luật | Franc Liu',
    description: 'Ops đã triển khai tại công ty luật Việt Nam. Tùy chỉnh quy trình theo khách hàng, kết nối LLM phổ biến và triển khai tại chỗ theo nhu cầu công ty luật.',
    eyebrow: 'VIETNAMLAWYER.AI · DÀNH CHO CÔNG TY LUẬT VIỆT NAM',
    title: 'AI Agent cho vận hành công ty luật. Triển khai theo nhu cầu của bạn.',
    intro: 'Ops đã được triển khai tại công ty luật ở Việt Nam. Chúng tôi cung cấp dịch vụ triển khai theo nhu cầu: tùy chỉnh quy trình theo công ty luật và khách hàng của họ, kết nối các mô hình LLM phổ biến, hoặc triển khai tại chỗ trên hạ tầng của công ty luật.',
    primary: 'Trao đổi nhu cầu triển khai', primaryHref: '/vi/lien-he#deployment',
    secondary: 'Tìm hiểu dịch vụ triển khai', secondaryHref: '/vi/trien-khai-ai-cong-ty-luat',
    note: 'Đã triển khai tại Việt Nam, đang sử dụng và kiểm chứng nội bộ. Dịch vụ triển khai được thiết kế theo từng công ty luật; việc giới thiệu hệ thống cho các công ty luật khác sẽ được thực hiện sau kiểm chứng.',
    panelLabel: 'OPS · LUẬT SƯ PHỐI HỢP VỚI AI', panelTitle: 'Từ nhu cầu đến phương án được rà soát.',
    steps: [
      ['Luật sư tiếp nhận', 'Trao đổi với khách hàng về vấn đề, mục tiêu và thời hạn.'],
      ['Phân tích ban đầu', 'Luật sư xác định phạm vi và đưa công việc vào hệ thống nội bộ.'],
      ['Phối hợp với AI', 'Luật sư làm việc cùng LLM để xây dựng phương án.'],
      ['Rà soát và phê duyệt', 'Luật sư chịu trách nhiệm về đánh giá chuyên môn và phương án cuối cùng.'],
    ],
    status: 'Đang vận hành và kiểm chứng nội bộ · Chưa mở đăng ký sử dụng Ops.',
    servicesLabel: 'DỊCH VỤ TRIỂN KHAI AI', servicesTitle: 'Bắt đầu từ một quy trình của công ty luật.',
    services: [
      {title:'Quy trình theo nhu cầu khách hàng',text:'Tùy chỉnh cách tiếp nhận, xử lý và bàn giao công việc theo công ty luật, từng nhóm khách hàng và các bước luật sư cần phê duyệt.',href:'/vi/trien-khai-ai-cong-ty-luat#section-1',label:'Tìm hiểu tùy chỉnh quy trình'},
      {title:'Lựa chọn mô hình & triển khai',text:'Kết nối các mô hình LLM của nhà cung cấp lớn hoặc triển khai Ops tại chỗ trên hạ tầng công ty luật, theo phương án được thống nhất.',href:'/vi/trien-khai-ai-cong-ty-luat#section-2',label:'Tìm hiểu phương án triển khai'},
      {title:'Đào tạo & đưa vào sử dụng',text:'Hỗ trợ đội ngũ làm việc cùng AI, kiểm tra đầu ra và đánh giá kết quả trước khi mở rộng.',href:'/vi/dao-tao-ai',label:'Tìm hiểu đào tạo đội ngũ'},
    ],
    valueLabel: 'HIỆU QUẢ PHỤC VỤ KHÁCH HÀNG', valueTitle: 'Bớt việc lặp lại. Thêm thời gian cho chuyên môn.',
    valueText: 'Bắt đầu bằng việc tìm hiểu nơi thông tin bị phân tán, công việc bị bàn giao nhiều lần hoặc tiến độ khó theo dõi. Xác định kết quả cần đạt và đo lường trước khi mở rộng. Luật sư giữ quyền đánh giá và phê duyệt phương án.',
    valueLink: 'Tìm hiểu mô hình Ops', valueHref: '/vi/legal-fde',
    opsLabel: 'PHẠM VI DỊCH VỤ & TRẠNG THÁI OPS', opsTitle: 'Dịch vụ triển khai, với phạm vi rõ ràng.',
    opsText: 'Từ kinh nghiệm triển khai tại công ty luật ở Việt Nam, chúng tôi thiết kế giải pháp theo quy mô đội ngũ, yêu cầu của khách hàng và chính sách dữ liệu. Có thể tùy chỉnh quy trình, kết nối LLM phổ biến và triển khai Ops tại chỗ. Phạm vi, cấu hình, chi phí và hỗ trợ được thống nhất theo dự án; Ops hiện đang được sử dụng và kiểm chứng nội bộ.',
    opsLink: 'Trao đổi nhu cầu triển khai', opsHref: '/vi/lien-he#deployment',
    dataTitle: 'Chủ động xác định cách sử dụng dữ liệu.',
    dataText: 'Lựa chọn phương án triển khai phù hợp, bao gồm Ops tại chỗ, và thống nhất quyền truy cập, nơi xử lý, nhà cung cấp, thời hạn lưu giữ, xuất và xóa. Nếu dùng LLM qua API, luồng dữ liệu tới nhà cung cấp được xác định riêng trong phương án triển khai.',
    dataLink: 'Dữ liệu & quyền kiểm soát', dataHref: '/vi/quan-tri-du-lieu-ai',
    personLabel: 'NGƯỜI ĐỒNG HÀNH', personTitle: 'Kết nối chuyên môn pháp lý với kinh nghiệm vận hành.',
    personText: 'Franc Liu là Luật sư thành viên cao cấp và Đồng Luật sư điều hành, chủ yếu làm việc tại Hà Nội. Kinh nghiệm công nghệ, tài chính và quản lý hỗ trợ việc thiết kế quy trình thực tế. Tư vấn pháp luật Việt Nam do luật sư Việt Nam đủ điều kiện thực hiện qua tổ chức nghề nghiệp phù hợp.',
    personLink: 'Giới thiệu Franc Liu', personHref: '/vi/gioi-thieu-franc-liu',
    closing: 'Công ty luật của bạn muốn cải thiện quy trình nào?',
    closingText: 'Chia sẻ nhu cầu vận hành, người sử dụng và yêu cầu dữ liệu để bắt đầu trao đổi về triển khai.',
    footer: 'AI Agent hỗ trợ vận hành và dịch vụ triển khai AI cho công ty luật Việt Nam: đánh giá quy trình, cấu hình, đào tạo và thống nhất quyền kiểm soát dữ liệu.',
    brand: 'AI vận hành & triển khai cho công ty luật',
  },
};

// Independent public examples. These organizations are not represented as our clients or partners.
export const internationalExamples = {
  title: 'AI-enabled legal services are already in practice.',
  intro: 'Examples from the UK and US show how lawyers are using AI within real legal-service businesses.',
  cases: [
    {name:'Lawhive · UK & US',text:'Lawhive describes regulated firms in the UK and US where lawyers deliver legal services supported by its AI operating model. Its UK service combines experienced lawyers with technology and clear pricing.',label:'Read Lawhive’s own account',url:'https://lawhive.com/about'},
    {name:'Norm Law · United States',text:'Norm Law describes AI agents doing first-pass work while attorneys supervise, refine, advise and negotiate. A Blackstone client account published on its website describes efficient transaction review, analysis and drafting with lawyer judgment.',label:'Read Norm Law’s published example',url:'https://www.normlaw.com/'},
  ],
  note: 'Independent industry examples, based on the providers’ own publications. They are not our clients, partners or endorsements, and their results do not establish outcomes for our services.',
};

// Populate only with owner-confirmed channel URLs; keep planned channels as plain text.
export const videoChannels: Record<'en' | 'vi', {url: string | null; label: string; status: string}> = {
  en:{url:null,label:'Visit the English YouTube channel',status:'English-language YouTube channel · Coming soon'},
  vi:{url:null,label:'Xem kênh YouTube tiếng Việt',status:'Kênh YouTube tiếng Việt · Sắp ra mắt'},
};
export const videoCopy = {
  en:{label:'FROM A LAW FIRM IN VIETNAM',title:'See lawyers work with Ops.',text:'Our planned English-language YouTube channel will show how lawyers in a Vietnamese law firm use the agent in real workflows, improve efficiency and progressively strengthen service quality through review and refinement.',topics:['From a client conversation to a lawyer-led work plan','Workflows tailored to a firm and its clients','Lawyer–LLM collaboration and deployment choices','Review, correction and service-quality improvements over time'],note:'Demonstrations will use simulated or authorized materials. Results will be presented with their scope and evidence.'},
  vi:{label:'THỰC TIỄN TẠI CÔNG TY LUẬT VIỆT NAM',title:'Theo dõi luật sư làm việc cùng Ops.',text:'Kênh YouTube tiếng Việt sắp ra mắt sẽ giới thiệu cách luật sư tại công ty luật ở Việt Nam sử dụng AI Agent trong công việc: tăng hiệu quả và từng bước nâng cao chất lượng dịch vụ thông qua rà soát, điều chỉnh và cải tiến quy trình.',topics:['Từ trao đổi với khách hàng đến kế hoạch xử lý','Tùy chỉnh quy trình theo công ty luật và khách hàng','Phối hợp với LLM và lựa chọn triển khai','Rà soát, sửa lỗi và cải thiện chất lượng qua từng bước'],note:'Video sử dụng dữ liệu mô phỏng hoặc được phép công bố. Kết quả được trình bày cùng phạm vi và bằng chứng.'},
};

export const contactChoices = {
  en: [
    {id:'legal',title:'Legal support for your Vietnam business',text:'Tell us your business context, the question, the jurisdiction and the deadline. A lawyer will assess the appropriate next steps.',label:'Email about a legal matter',subject:'Vietnam business legal support',body:'Organization and role:\nBusiness context and jurisdiction:\nLegal question and desired outcome:\nKey deadline:\n\nBrief overview only; no confidential attachments.'},
    {id:'deployment',title:'AI deployment for a law firm',text:'Describe one workflow, who uses it and your data requirements. Discuss assessment, implementation and training separately from access to Ops.',label:'Email about law-firm deployment',subject:'AI deployment for a law firm in Vietnam',body:'Law firm and role:\nWorkflow to improve:\nUsers and existing tools:\nData-control requirements:\nDesired outcome:\n\nNo client files or confidential attachments.'},
    {id:'inhouse',title:'AI workflows for an in-house team',text:'Discuss an internal legal workflow and the approvals, data controls and training your team needs.',label:'Email about an in-house workflow',subject:'AI workflow for an in-house legal team',body:'Organization and role:\nWorkflow and users:\nData requirements:\nDesired outcome and timing:\n\nBrief overview only; no confidential attachments.'},
  ],
  vi: [
    {id:'deployment',title:'Triển khai AI cho công ty luật',text:'Trao đổi về quy trình theo khách hàng, LLM muốn kết nối và nhu cầu triển khai tại chỗ. Ops đã triển khai tại công ty luật ở Việt Nam; quyền truy cập cho đơn vị khác được xác nhận riêng.',label:'Gửi email về triển khai AI',subject:'Triển khai AI cho công ty luật Việt Nam',body:'Công ty luật và vai trò:\nQuy trình và yêu cầu của khách hàng:\nNgười sử dụng và công cụ hiện có:\nLLM ưu tiên và nhu cầu triển khai tại chỗ:\nYêu cầu kiểm soát dữ liệu:\nKết quả mong muốn:\n\nKhông đính kèm hồ sơ khách hàng hoặc tài liệu mật.'},
    {id:'inhouse',title:'Quy trình AI cho pháp chế doanh nghiệp',text:'Trao đổi về quy trình pháp lý nội bộ, trách nhiệm phê duyệt và yêu cầu kiểm soát dữ liệu của doanh nghiệp.',label:'Gửi email về quy trình pháp chế',subject:'Quy trình AI cho pháp chế doanh nghiệp',body:'Doanh nghiệp và vai trò:\nQuy trình và người sử dụng:\nYêu cầu dữ liệu:\nKết quả và thời gian dự kiến:\n\nChỉ gửi mô tả khái quát; không đính kèm tài liệu mật.'},
    {id:'legal',title:'Nhu cầu tư vấn pháp lý',text:'Bắt đầu bằng trao đổi với luật sư. Luật sư phân tích ban đầu trước khi đưa công việc vào hệ thống AI nội bộ.',label:'Gửi email về nhu cầu pháp lý',subject:'Nhu cầu tư vấn pháp lý tại Việt Nam',body:'Tổ chức và vai trò:\nVấn đề và hệ thống pháp luật liên quan:\nMục tiêu và thời hạn:\n\nChỉ gửi mô tả khái quát; chưa gửi tài liệu mật.'},
  ],
};

export function contactMail(language: 'en' | 'vi', id?: string) {
  const choice = contactChoices[language].find(item => item.id === id) || contactChoices[language][0];
  return 'mailto:Franc.f.LIU@Gmail.com?subject=' + encodeURIComponent(choice.subject) + '&body=' + encodeURIComponent(choice.body);
}

export const phaseOnePages: {en: Record<string, PageContent>; vi: Record<string, PageContent>} = {
  en: {
    'legal-services': {
      title:'Legal support built around your business decision.',meta:'Vietnam Business Legal Services | Franc Liu',eyebrow:'LEGAL SERVICES',
      intro:'For European and North American businesses entering, operating or investing in Vietnam. Start with the outcome you need, then agree the right lawyer, scope and deliverables.',
      sections:[
        {heading:'Contracts and commercial decisions',body:'Discuss contract review, risk identification, proposed revisions and negotiation support. The number of documents, relevant laws, complexity and review rounds determine the scope.'},
        {heading:'Vietnam entry and ongoing operations',body:'Coordinate investment structure, licensing, contracts, employment and governance questions. Vietnam-law advice is provided by appropriately qualified Vietnamese lawyers through the relevant professional entity.'},
        {heading:'Transactions and due diligence',body:'Agree the document set, key questions and deliverables: an issue matrix, information requests, document comments or a decision memo. Specialist work and third-party costs are identified separately.'},
        {heading:'Lawyer-led, AI-assisted delivery',body:'A lawyer first discusses and assesses your needs. The matter then enters the internal operations system, where the lawyer works with AI and reviews the final proposed solution. Direct website question intake is planned for a later stage.'},
      ],relatedLinks:[{label:'How our service works',href:'/how-it-works'},{label:'Understand scope & fees',href:'/scope-and-fees'},{label:'Vietnam entry and operations',href:'/vietnam-expansion'},{label:'Transactions and due diligence',href:'/finance-ma-investment'}],cta:'Discuss the legal outcome you need',
    },
    'how-it-works': {
      title:'Start with a lawyer. Move forward with a reviewed solution.',meta:'How Our AI-Assisted Legal Service Works | Franc Liu',eyebrow:'HOW IT WORKS',
      intro:'AI supports the work within a lawyer-led process. Your first step is a conversation with a lawyer about your business, your question and the decision you need to make.',
      sections:homeCopy.en.steps.map(([heading,body])=>({heading,body})).concat([
        {heading:'Before confidential documents are shared',body:'Confirm conflicts checks, the appropriate professional entity, engagement terms and the agreed route for sharing materials. An initial inquiry does not itself establish a lawyer–client relationship.'},
        {heading:'Current stage and future access',body:'Ops is in internal use and validation. Clients currently start with a lawyer, who makes the initial assessment before using the system. Direct questions submitted through the website and routed into the system are a future development; this website does not currently provide that intake function.'},
      ]),relatedLinks:[{label:'Understand scope & fees',href:'/scope-and-fees'},{label:'Data & AI governance',href:'/data-ai-governance'}],cta:'Start with a brief overview of your legal needs',
    },
    'scope-and-fees': {
      title:'Clear scope. Agreed fees. Changes discussed in advance.',meta:'Legal Service Scope & Fees in Vietnam | Franc Liu',eyebrow:'SCOPE & FEES',
      intro:'AI-assisted work aims to reduce avoidable effort and improve cost control. The appropriate fee arrangement depends on the matter and is agreed before work begins.',
      sections:[
        {heading:'Agree the deliverables',bullets:['The legal question, relevant jurisdiction and responsible professionals','Documents, review rounds and outputs included in the scope','Timing, dependencies, exclusions and any external costs']},
        {heading:'Choose an appropriate fee arrangement',body:'For a defined task, discuss whether a fixed fee or phased budget is suitable. Continuing support can be separately scoped. No standard package price or saving percentage is promised on this website.'},
        {heading:'Confirm additional work',body:'New documents, negotiations, specialist input or a changed deadline can affect the scope. Additional work and fees should be discussed and agreed before the engagement expands.'},
        {heading:'Separate legal services from AI deployment',body:'Legal advice is provided through the relevant licensed professional entity under formal engagement. Law-firm AI assessment, deployment and training have a separate scope, fee arrangement and contracting party to be confirmed in writing.'},
      ],relatedLinks:[{label:'Explore legal services',href:'/legal-services'},{label:'How our service works',href:'/how-it-works'}],cta:'Discuss your scope and budget',
    },
    'legal-fde': {
      title:'AI operations and deployment for law firms in Vietnam.',meta:'Law-Firm AI Operations & Deployment | Franc Liu',eyebrow:'FOR LAW FIRMS · OPS',
      intro:'Ops has been implemented in a law firm in Vietnam. Our deployment services support custom workflows, connections to leading LLM providers, on-premises Ops deployment and team training, with a scope tailored to the firm and its clients.',
      sections:[
        {heading:'Start with one workflow',body:'Identify the repeated work, handoffs, responsible people and desired client-service outcome. Agree the data requirements and evaluation criteria before selecting the implementation approach.'},
        {heading:'Deployment services',bullets:['Workflow and data assessment, reflecting the firm’s clients and service requirements','Custom workflows and approval responsibilities','Connections to leading LLM providers','On-premises Ops deployment, configuration and team training']},
        {heading:'Already implemented in Vietnam',body:'Ops has been implemented in a law firm in Vietnam and is in internal use and validation. This experience informs deployment services for other Vietnamese firms. It is not presented as multiple external client deployments or a public software release.'},
        {heading:'Current Ops status',body:'Ops is currently used only within the law firm and remains in validation. After validation, it will be presented to other law firms as a demonstration. Deployment services can be discussed now; access to Ops and any specific feature require separate confirmation. There is no public registration or self-service trial.'},
        {heading:'Data and professional responsibility',body:'On-premises Ops deployment is available as a project option. Agree the infrastructure, model connections, access, processing, retention, export and deletion arrangements. On-premises Ops does not automatically mean every LLM runs offline; any model-provider API data flow is separately specified. Lawyers retain professional judgment and approval.'},
      ],relatedLinks:[{label:'Discuss a law-firm deployment',href:'/contact#deployment'},{label:'Data & AI governance',href:'/data-ai-governance'},{label:'AI training for legal teams',href:'/ai-training'}],cta:'Discuss an AI deployment for your firm',
    },
    contact: {
      title:'Start with your legal needs in Vietnam.',meta:'Contact for Vietnam Legal Support & AI Deployment | Franc Liu',eyebrow:'CONTACT',
      intro:'Discuss your legal question with a lawyer, or choose a separate conversation about AI deployment for a law firm or in-house team. Begin with a short overview.',
      sections:[
        {heading:'What to include in a legal inquiry',bullets:['Your organization, role and business context','The legal question and relevant jurisdiction','The decision you need to make and key deadline']},
        {heading:'What happens next',body:'A lawyer communicates with you and makes an initial assessment. Scope, fees, responsible professionals and document handling are confirmed before the matter proceeds. The lawyer then works with AI in the internal system and reviews the proposed solution.'},
        {heading:'Before sending confidential materials',body:'Send a brief overview only. Agree the engagement and approved document-sharing route before submitting client files, confidential information or sensitive personal data.'},
        {heading:'Professional engagement',body:'An inquiry does not automatically establish a lawyer–client relationship. Legal services are provided through the relevant licensed professional entity. AI deployment services are separately scoped. Direct website question intake into Ops is a future development.'},
      ],cta:'Email Franc Liu about the next step',
    },
  },
  vi: {
    'legal-fde': {
      title:'AI Agent vận hành và dịch vụ triển khai cho công ty luật.',meta:'Ops & triển khai AI cho công ty luật Việt Nam | Franc Liu',eyebrow:'AI CHO CÔNG TY LUẬT · OPS',
      intro:'Ops đã được triển khai tại công ty luật ở Việt Nam. Chúng tôi cung cấp giải pháp theo yêu cầu công ty luật: tùy chỉnh quy trình theo khách hàng, kết nối LLM phổ biến và triển khai tại chỗ, với cấu hình và đào tạo theo phạm vi thống nhất.',
      sections:[
        {heading:'Đã triển khai tại công ty luật ở Việt Nam',body:'Ops đã được đưa vào thực tế tại công ty luật ở Việt Nam và đang được sử dụng, kiểm chứng nội bộ. Kinh nghiệm này là cơ sở để thiết kế dịch vụ triển khai cho các công ty luật khác; việc giới thiệu hệ thống sẽ theo sau kiểm chứng.'},
        {heading:'Quy trình theo công ty luật và khách hàng',body:'Tùy chỉnh quy trình theo yêu cầu của công ty luật và khách hàng của họ: tiếp nhận, phân công, xử lý, rà soát và bàn giao. Thống nhất trách nhiệm phê duyệt và tiêu chí đánh giá theo từng loại công việc.'},
        {heading:'LLM và triển khai tại chỗ',body:'Có thể kết nối các mô hình LLM của nhà cung cấp lớn và triển khai Ops tại chỗ trên hạ tầng của công ty luật. Lựa chọn mô hình, cấu hình, yêu cầu hạ tầng và luồng dữ liệu qua API được thống nhất trong phương án triển khai.'},
        {heading:'Luật sư phối hợp với AI',body:'Hiện nay, luật sư trao đổi với khách hàng và phân tích ban đầu, sau đó đưa công việc vào hệ thống nội bộ. Luật sư phối hợp với LLM để xây dựng phương án và chịu trách nhiệm rà soát, phê duyệt chuyên môn.'},
        {heading:'Trạng thái Ops hiện nay',body:'Ops hiện chỉ được sử dụng và kiểm chứng nội bộ. Sau khi hoàn tất kiểm chứng, hệ thống sẽ được giới thiệu cho các công ty luật quan tâm. Chưa mở đăng ký sử dụng hoặc dùng thử công khai; chức năng và quyền truy cập cụ thể cần được xác nhận riêng.'},
        {heading:'Dịch vụ triển khai theo nhu cầu',body:'Có thể bắt đầu trao đổi về đánh giá quy trình, thiết kế phương án triển khai, cấu hình và đào tạo đội ngũ. Phạm vi, tiến độ, phí dịch vụ và bên cung cấp được thống nhất bằng văn bản. Việc cung cấp dịch vụ triển khai không đồng nghĩa với quyền sử dụng Ops đã được mở.'},
        {heading:'Quyền kiểm soát dữ liệu',body:'Triển khai Ops tại chỗ là một lựa chọn cung cấp theo dự án. Thống nhất quyền truy cập, nơi xử lý, lưu giữ, xuất và xóa. Việc triển khai Ops tại chỗ không tự động đồng nghĩa với mọi LLM đều chạy ngoại tuyến; nếu sử dụng API, phải thống nhất dữ liệu gửi tới nhà cung cấp. Đây không phải cam kết rằng mọi chức năng đã sẵn có.'},
      ],relatedLinks:[{label:'Tìm hiểu dịch vụ triển khai',href:'/vi/trien-khai-ai-cong-ty-luat'},{label:'Trao đổi nhu cầu triển khai',href:'/vi/lien-he#deployment'},{label:'Dữ liệu & quyền kiểm soát',href:'/vi/quan-tri-du-lieu-ai'}],cta:'Trao đổi về triển khai AI cho công ty luật',
    },
    'trien-khai-ai-cong-ty-luat': {
      title:'Dịch vụ triển khai AI cho công ty luật Việt Nam.',meta:'Dịch vụ triển khai AI cho công ty luật | Franc Liu',eyebrow:'DỊCH VỤ TRIỂN KHAI AI',
      intro:'Từ Ops đã triển khai tại công ty luật ở Việt Nam, chúng tôi cung cấp quy trình tùy chỉnh, kết nối các mô hình LLM phổ biến, lựa chọn triển khai tại chỗ và đào tạo theo nhu cầu công ty luật.',
      sections:[
        {heading:'Tùy chỉnh quy trình theo khách hàng',bullets:['Thiết kế quy trình theo yêu cầu công ty luật và từng nhóm khách hàng','Xác định bước tiếp nhận, phân công, phối hợp với AI, rà soát và bàn giao','Thống nhất người phê duyệt, dữ liệu và tiêu chí đánh giá']},
        {heading:'Kết nối LLM và triển khai tại chỗ',body:'Có thể kết nối mô hình LLM của các nhà cung cấp lớn, hoặc triển khai Ops tại chỗ (on-premises) trên hạ tầng của công ty luật. Cấu hình, lựa chọn mô hình, điều kiện hạ tầng và chi phí được xác định theo dự án. Ops tại chỗ không mặc nhiên đồng nghĩa với mọi LLM đều chạy ngoại tuyến; việc dùng API và luồng dữ liệu tới nhà cung cấp phải được thống nhất riêng.'},
        {heading:'Đào tạo và đưa vào sử dụng',body:'Hướng dẫn đội ngũ sử dụng quy trình đã thống nhất, kiểm tra kết quả và xử lý ngoại lệ. Đánh giá trước khi quyết định mở rộng; hỗ trợ vận hành tiếp theo cần phạm vi riêng.'},
        {heading:'Phạm vi, phí và điều kiện triển khai',body:'Thống nhất bằng văn bản về đầu ra, trách nhiệm, tiến độ, phí triển khai, chi phí bên thứ ba và hỗ trợ sau triển khai. Dịch vụ pháp lý và dịch vụ triển khai được phân định theo đúng tổ chức và hợp đồng.'},
        {heading:'Dịch vụ triển khai và hệ thống Ops',body:'Có thể trao đổi nhu cầu triển khai ngay ở giai đoạn đánh giá. Ops hiện chỉ được sử dụng và kiểm chứng nội bộ, sau đó mới giới thiệu cho công ty luật khác. Quyền truy cập hoặc sử dụng Ops cần xác nhận riêng; chưa có đăng ký hay dùng thử công khai.'},
      ],relatedLinks:[{label:'Trao đổi nhu cầu triển khai',href:'/vi/lien-he#deployment'},{label:'Tìm hiểu mô hình Ops',href:'/vi/legal-fde'},{label:'Đào tạo đội ngũ',href:'/vi/dao-tao-ai'},{label:'Dữ liệu & quyền kiểm soát',href:'/vi/quan-tri-du-lieu-ai'}],cta:'Bắt đầu từ một quy trình của công ty luật bạn',
    },
    'lien-he': {
      title:'Trao đổi về triển khai AI và kiểm soát dữ liệu.',meta:'Liên hệ triển khai AI cho công ty luật | Franc Liu',eyebrow:'LIÊN HỆ',
      intro:'Chọn trao đổi về triển khai AI cho công ty luật, quy trình pháp chế doanh nghiệp hoặc nhu cầu tư vấn pháp lý. Trước tiên chỉ chia sẻ mô tả khái quát.',
      sections:[
        {heading:'Chuẩn bị cho cuộc trao đổi triển khai',bullets:['Công ty luật, vai trò và đầu mối phụ trách','Quy trình muốn cải thiện và yêu cầu của khách hàng','Công cụ hiện có, mô hình LLM ưu tiên và nhu cầu triển khai tại chỗ','Yêu cầu dữ liệu, kết quả mong muốn và thời gian dự kiến']},
        {heading:'Phạm vi được thống nhất trước',body:'Trao đổi về đánh giá, thiết kế phương án, cấu hình và đào tạo. Phí dịch vụ, chi phí bên thứ ba, trách nhiệm và hỗ trợ tiếp theo cần được thống nhất bằng văn bản. Ops hiện chỉ sử dụng và kiểm chứng nội bộ; quyền truy cập được xác nhận riêng.'},
        {heading:'Khách hàng chủ động kiểm soát dữ liệu',body:'Thống nhất phạm vi dữ liệu, nơi xử lý, quyền truy cập, lưu giữ, xuất và xóa trước khi triển khai. Các phương án triển khai riêng phải được đánh giá, không phải cam kết rằng mọi chức năng đã sẵn có.'},
        {heading:'Trước khi gửi tài liệu',body:'Không gửi hồ sơ khách hàng, tài liệu mật hoặc dữ liệu cá nhân nhạy cảm trước khi thống nhất hợp đồng và cách tiếp nhận. Việc gửi email không tự động tạo quan hệ luật sư–khách hàng hoặc hợp đồng triển khai.'},
        {heading:'Nếu bạn cần tư vấn pháp lý',body:'Luật sư trao đổi và phân tích ban đầu trước khi đưa công việc vào hệ thống nội bộ, sau đó phối hợp với LLM và rà soát phương án cuối cùng. Khách hàng trực tiếp đặt câu hỏi trên website và tự động chuyển vào hệ thống là kế hoạch cho giai đoạn sau.'},
      ],cta:'Bắt đầu bằng một mô tả khái quát',
    },
  },
};
