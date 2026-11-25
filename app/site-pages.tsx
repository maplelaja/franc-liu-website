"use client";

import { useEffect, useRef } from 'react';

import { usePathname } from "next/navigation";
import { alternatePaths, enPages, firmName, nav, type Language, type PageContent, viPages } from "./content";

const primary = "Discuss your legal needs in Vietnam";
const secondary = "Explore AI-enhanced legal workflows";
const contactEmail = 'mailto:Franc.f.LIU@Gmail.com';

function Header({ language }: { language: Language }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  const home = language === "vi" ? "/vi" : "/";
  const switchTo = alternatePaths[pathname] || (language === "vi" ? "/" : "/vi");
  return (
    <header className="site-header">
      <a className="brand" href={home} aria-label="Franc Liu home">
        <span className="brand-mark">FL</span>
        <span><b>Franc Liu</b><small>AI enhanced Legal counselor for your business in Vietnam</small></span>
      </a>
      <nav aria-label={language === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}>
        {nav[language].map(([label, href]) => <a key={href} href={href} aria-current={pathname===href ? "page" : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="linkedin-link" href="https://www.linkedin.com/in/francliu/" target="_blank" rel="noreferrer" aria-label="Franc Liu on LinkedIn">LinkedIn <Arrow /></a>
        <a className="language" href={switchTo} lang={language === "vi" ? "en" : "vi"}>{language === "vi" ? "English" : "Tiếng Việt"}</a>
        <details className="mobile-nav" ref={menu} onKeyDown={event=>{if(event.key==="Escape" && menu.current?.open){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}}><summary>{language === "vi" ? "Mục lục" : "Menu"}</summary><nav aria-label={language === "vi" ? "Điều hướng trên điện thoại" : "Mobile navigation"}>{nav[language].map(([label,href])=><a href={href} key={href}>{label}</a>)}<a href={language === "vi" ? "/vi/cuu-sinh-vien-usc-viet-nam" : "/usc-alumni-vietnam"}>USC Alumni</a></nav></details>
      </div>
    </header>
  );
}

function Footer({ language }: { language: Language }) {
  const vi = language === "vi";
  return (
    <footer>
      <div className="footer-grid">
        <div><div className="brand brand--footer"><span className="brand-mark">FL</span><span><b>Franc Liu</b><small>Hanoi · Vietnam</small></span></div></div>
        <p>{vi ? "Giải pháp cố vấn pháp lý ứng dụng AI cho doanh nghiệp và đội ngũ pháp lý, với quyền chủ động kiểm soát dữ liệu của khách hàng và rà soát chuyên môn." : "Franc Liu provides AI-enhanced legal counsel for businesses in Vietnam, combining cross-border legal judgment with finance and operating experience."}</p>
        <div className="footer-links">
          <a href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Liên hệ" : "Contact"}</a>
          <a href={contactEmail}>{vi ? "Gửi email cho Franc Liu" : "Email Franc Liu"}</a>
          <a href="https://www.linkedin.com/in/francliu/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={vi ? "https://vietnamlawyers.ai/vi" : "https://vietnamlawyers.ai"}>{vi ? "Công ty luật HNQD — Tiếng Việt" : "HNQD Vietnam Law Firm"}</a>
          <a href={vi ? "/vi/cuu-sinh-vien-usc-viet-nam" : "/usc-alumni-vietnam"}>USC Alumni · Vietnam</a>
        </div>
      </div>
      <p className="notice">{vi ? `Franc là Luật sư thành viên cao cấp của ${firmName}. Dịch vụ pháp lý và dịch vụ có điều kiện chỉ được cung cấp qua đúng tổ chức nghề nghiệp và hợp đồng chính thức.` : `Franc is a Senior Partner of ${firmName}. Legal and regulated services are provided only through the relevant licensed professional entity and formal engagement.`}</p>
      <p className="copyright">© {new Date().getFullYear()} Franc Liu. Professional information, not legal or investment advice.</p>
    </footer>
  );
}

function Shell({ language, children }: { language: Language; children: React.ReactNode }) {
  return <><a className="skip-link" href="#main-content">{language === "vi" ? "Đến nội dung chính" : "Skip to content"}</a><Header language={language} /><main id="main-content" lang={language}>{children}</main><Footer language={language} /></>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export function HomePage({ language }: { language: Language }) {
  const vi = language === "vi";
  const focus = vi ? [
    ["01", "Phát triển tại Việt Nam", "Lựa chọn gia nhập thị trường, quản trị, khả năng vận hành và phối hợp xuyên biên giới.", "/vi/phat-trien-tai-viet-nam"],
    ["02", "Tài chính, M&A & Đầu tư", "Thẩm định, động lực giá trị, tài chính, quản trị sau đầu tư và hỗ trợ quyết định cấp CFO.", "/vi/tai-chinh-ma-dau-tu"],
    ["03", "Pháp lý ứng dụng AI", "Legal FDE: nghiên cứu, rà soát tài liệu và vận hành pháp lý dưới giám sát chuyên môn.", "/vi/legal-fde"],
    ["04", "Đào tạo AI / Nội bộ", "Đào tạo theo vai trò và chương trình riêng cho đội ngũ pháp lý, thuế, tài chính và dịch vụ chuyên nghiệp.", "/vi/dao-tao-ai"],
    ["05", "Quản trị dữ liệu & AI", "Dữ liệu cá nhân, bảo mật, trách nhiệm, rà soát con người và kiểm soát vận hành.", "/vi/quan-tri-du-lieu-ai"],
    ["06", "Góc nhìn", "Phân tích về kinh doanh Việt Nam, tài chính, pháp lý và AI phục vụ quyết định.", "/vi/goc-nhin"],
  ] : [
    ["01", "Vietnam Expansion", "Market-entry choices, governance, operating readiness and cross-border coordination.", "/vietnam-expansion"],
    ["02", "Finance, M&A & Investment", "Due diligence, value drivers, financing, governance and CFO-level decision support.", "/finance-ma-investment"],
    ["03", "AI-Enhanced Legal Work", "Legal FDE: research, document review and legal operations with professional oversight.", "/legal-fde"],
    ["04", "AI Training / In-house", "Role-specific learning and tailored programs for legal, tax, finance and professional-service teams.", "/ai-training"],
    ["05", "Data & AI Governance", "Personal data, confidentiality, accountability, human review and operating controls.", "/data-ai-governance"],
    ["06", "Insights", "Decision-oriented analysis across Vietnam business, finance, law and AI.", "/insights"],
  ];
  return (
    <Shell language={language}>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">FRANC LIU · LEGAL COUNSEL · VIETNAM</p>
          <h1>{vi ? "Giải pháp cố vấn pháp lý ứng dụng AI. Dữ liệu do bạn chủ động kiểm soát." : "AI enhanced Legal counselor for your business in Vietnam"}</h1>
          <p className="lede">{vi ? "Franc Liu hỗ trợ doanh nghiệp và đội ngũ pháp lý thiết kế giải pháp AI cho nghiên cứu, rà soát tài liệu và quản lý tri thức. Khách hàng chủ động xác định dữ liệu được sử dụng, người được truy cập và yêu cầu lưu giữ. Cách triển khai cụ thể được thống nhất trong phạm vi dự án; luật sư giữ vai trò đánh giá và phê duyệt chuyên môn." : "Franc Liu is a lawyer, senior partner and USC graduate helping European and North American businesses address legal decisions in Vietnam. He combines cross-border legal judgment with finance and operating experience, using AI to support research, document review and legal workflows under professional supervision."}</p>
          <div className="hero-actions">
            <a className="button button--primary" href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Trao đổi về giải pháp AI pháp lý" : primary}<Arrow /></a>
            <a className="button button--ghost" href={vi ? "/vi/legal-fde" : "/legal-fde"}>{vi ? "Khám phá quy trình pháp lý ứng dụng AI" : secondary}<Arrow /></a>
          </div>
          <a className="hero-linkedin" href="https://www.linkedin.com/in/francliu/" target="_blank" rel="noreferrer">{vi ? "Kết nối với Franc trên LinkedIn" : "Connect with Franc on LinkedIn"} <Arrow /></a>
        </div>
        <div className="hero-visual" aria-label="Franc Liu professional profile">
          <div className="orb orb--one" /><div className="orb orb--two" />
          <img className="hero-photo" src="/franc-liu-speaking.jpg" alt="Franc Liu speaking about Vietnam at a professional event" />
          <div className="credential-card"><span>Senior Partner</span><b>Co-Managing Partner</b><small>Hanoi, Vietnam</small></div>
          <div className="signal"><i /> LAW <i /> FINANCE <i /> AI</div>
        </div>
      </section>

      {vi && <section className="section vietnamese-channel"><p className="section-label">GIẢI PHÁP CHO ĐỘI NGŨ PHÁP LÝ</p><h2>AI hỗ trợ công việc. Bạn quyết định cách sử dụng dữ liệu.</h2><p>Bắt đầu từ một quy trình, xác định quyền truy cập và tiêu chí đánh giá trước khi lựa chọn công nghệ.</p><div className="channel-cards"><a href="/vi/legal-fde"><h3>Giải pháp cố vấn pháp lý AI</h3><p>Nghiên cứu, rà soát tài liệu và tri thức với phê duyệt của chuyên gia.</p></a><a href="/vi/quan-tri-du-lieu-ai"><h3>Quyền kiểm soát dữ liệu</h3><p>Thống nhất phạm vi dữ liệu, nơi xử lý, quyền truy cập, lưu giữ, xuất và xóa dữ liệu.</p></a><a href="/vi/dao-tao-ai"><h3>Đưa giải pháp vào đội ngũ</h3><p>Thí điểm có đánh giá, đào tạo và quy trình sử dụng dữ liệu được phê duyệt.</p></a></div><p>Phương án lưu trữ riêng hoặc triển khai trong môi trường của khách hàng cần được đánh giá và xác nhận theo từng dự án; không mặc định mọi chức năng đã sẵn sàng.</p></section>}
      <section className="proof" aria-label="Professional background">
        {(vi ? ["Huawei & Motorola", "Lãnh đạo CFO/COO", "Big Four & PE/VC", "Peking University & USC", "U.S. CPA (AICPA)"] : ["Huawei & Motorola", "Core CFO/COO Leadership", "Big Four & PE/VC", "Peking University & USC", "U.S. CPA (AICPA)"]).map(item => <span key={item}>{item}</span>)}
      </section>

      <section className="section section--intro">
        <p className="section-label">{vi ? "MỘT BẢN ĐỒ QUYẾT ĐỊNH" : "ONE DECISION MAP"}</p>
        <h2>{vi ? "Tư vấn pháp lý gắn với hoạt động của doanh nghiệp." : "Legal advice grounded in your business."}</h2>
        <p>{vi ? "Gia nhập thị trường, M&A, quản trị, thuế, dữ liệu và AI tác động lẫn nhau qua dòng tiền, trách nhiệm, thông tin, động lực và khả năng thực thi. Franc đặt các vấn đề vào một cấu trúc chung: quyết định gì, ai quyết định, dựa trên bằng chứng nào, theo thứ tự nào và với kiểm soát gì." : "Market entry, M&A, governance, tax, data and AI interact through cash flow, responsibility, information, incentives and execution. Franc places them in one decision structure: what must be decided, by whom, on what evidence, in what order and with what controls."}</p>
      </section>

      <section className="focus-grid">
        {focus.map(([num, title, text, href]) => <a className="focus-card" href={href} key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p><Arrow /></a>)}
      </section>

      <section className="section split">
        <div><p className="section-label">AI FOR LEGAL WORK</p><h2>{vi ? "AI hỗ trợ công việc pháp lý có trách nhiệm." : "AI that supports accountable legal work."}</h2></div>
        <div><p>{vi ? "AI hỗ trợ sắp xếp thông tin vụ việc, tìm nguồn, so sánh tài liệu và chuẩn bị nội dung để rà soát. Luật sư chịu trách nhiệm về nhận định pháp lý, bảo mật, xác minh và tư vấn. Legal FDE nghiên cứu các quy trình qua thử nghiệm có kiểm soát; phần mềm được giới thiệu vẫn đang thử nghiệm nội bộ." : "AI can help organize matter information, retrieve sources, compare document versions and prepare reviewable work. Lawyers remain responsible for legal judgment, confidentiality, verification and advice. Legal FDE explores these workflows through controlled testing; the software described here remains in internal testing."}</p><div className="inline-links"><a className="text-link" href={vi ? "/vi/ai-forward-deployment" : "/ai-forward-deployment"}>{vi ? "Đọc chuyên mục AI FDE" : "Read the AI FDE column"} <Arrow /></a><a className="text-link" href={vi ? "/vi/dao-tao-ai" : "/ai-training"}>{vi ? "Xem đào tạo AI / nội bộ" : "Explore AI training / in-house programs"} <Arrow /></a></div></div>
      </section>

      {vi && <section className="section"><h2>Nguồn pháp lý liên quan</h2><p>Nếu nhu cầu của bạn là tìm luật sư Trung Quốc, hãy đến <a href="https://vietnamlawyers.ai/vi">kênh tiếng Việt của công ty luật</a>. Tham khảo thêm <a href="https://vietnamlawyers.ai/vi/thi-thuc-lao-dong-trung-quoc">hướng dẫn thị thực và giấy phép lao động Trung Quốc</a>.</p></section>}
      <section className="firm-band">
        <div><p className="section-label">{vi ? "NĂNG LỰC PHỐI HỢP" : "COORDINATED CAPABILITY"}</p><h2>{firmName}</h2></div>
        <div><p>{vi ? "Franc là Luật sư thành viên cao cấp và Đồng Luật sư điều hành, chủ yếu làm việc tại Hà Nội. Các luật sư quốc tế và luật sư Việt Nam phối hợp trong đầu tư, giao dịch, quản trị, dữ liệu và hoạt động thường xuyên." : "Franc is Senior Partner and Co-Managing Partner, based primarily in Hanoi. International lawyers and Vietnamese lawyers collaborate on investment, transactions, governance, data and continuing operations."}</p><a className="text-link text-link--light" href={vi ? "https://vietnamlawyers.ai/vi" : "https://vietnamlawyers.ai"}>{vi ? "Đến website công ty luật" : "Visit the Vietnam law firm"} <Arrow /></a></div>
      </section>

      <section className="closing">
        <p className="section-label">{vi ? "BẮT ĐẦU TỪ QUYẾT ĐỊNH" : "START WITH THE DECISION"}</p>
        <h2>{vi ? "Một vấn đề phức tạp cần trở thành kế hoạch quyết định và thực thi rõ ràng." : "A complex business problem should become a clear decision and execution plan."}</h2>
        <a className="button button--dark" href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Trao đổi nhu cầu AI và dữ liệu" : "Discuss a legal matter"}<Arrow /></a>
      </section>
    </Shell>
  );
}

export function DetailPage({ language, content }: { language: Language; content: PageContent }) {
  const pathname = usePathname();
  const vi = language === 'vi';
  const isBook = content.eyebrow.includes("BOOK") || content.eyebrow.includes("SÁCH");
  const isContact = content.eyebrow === "CONTACT" || content.eyebrow === "LIÊN HỆ";
  const href = isBook ? "https://www.amazon.com/dp/3659394726" : isContact ? contactEmail : vi ? "/vi/lien-he" : "/contact";
  const actionLabel = isBook ? (vi ? 'Xem sách trên Amazon' : 'View the book on Amazon') : isContact ? (vi ? 'Gửi email cho Franc Liu' : 'Email Franc Liu') : vi ? 'Trao đổi giải pháp AI và dữ liệu' : 'Discuss your legal needs in Vietnam';
  const crumbs = [{name:vi ? 'Trang chủ' : 'Home',url:'https://vietnamlawyer.ai'+(vi?'/vi':'/')},{name:content.title,url:'https://vietnamlawyer.ai'+pathname}];
  return (
    <Shell language={language}>
      <article className="page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:crumb.url}))}).replace(/</g,'\\u003c')}} />
        <header className="page-hero"><nav className="page-breadcrumb" aria-label={vi ? 'Đường dẫn' : 'Breadcrumbs'}><ol><li><a href={vi?'/vi':'/'}>{vi?'Trang chủ':'Home'}</a></li><li><a href={pathname} aria-current="page">{content.eyebrow}</a></li></ol></nav><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="lede">{content.intro}</p>{isContact && <><div className="hero-actions contact-actions"><a className="button button--primary" href={contactEmail}>{vi?'Gửi email cho Franc Liu':'Email Franc Liu'}</a><a className="button button--ghost" href="https://www.linkedin.com/in/francliu/">{vi?'Kết nối trên LinkedIn':'Connect on LinkedIn'}</a></div><p>{vi?'Chỉ gửi mô tả khái quát. Chưa gửi hồ sơ mật hoặc dữ liệu cá nhân nhạy cảm.':'Send a brief overview only. Please do not attach confidential files or sensitive personal data.'}</p></>}</header>
        {content.sections.length > 2 && <details className="page-toc"><summary>{vi ? 'Nội dung trang này' : 'On this page'}</summary><nav aria-label={vi ? 'Mục lục trang' : 'On this page'}><ol>{content.sections.map((section,index)=><li key={section.heading}><a href={`#section-${index+1}`}>{section.heading}</a></li>)}</ol></nav></details>}
        {content.media && <figure className="page-media"><img src={content.media.src} alt={content.media.alt} /><figcaption>{content.media.caption}</figcaption></figure>}
        <div className="article-grid">
          {content.sections.map((section, index) => <section className="article-section" key={section.heading}><span className="index">{String(index + 1).padStart(2, "0")}</span><div><h2 id={`section-${index+1}`} tabIndex={-1}>{section.heading}</h2>{section.body && <p>{section.body}</p>}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</div></section>)}
        </div>
        {content.relatedLinks && <div className="page-related inline-links">{content.relatedLinks.map(link => <a className="text-link" href={link.href} key={link.href}>{link.label} <Arrow /></a>)}</div>}
        <div className="page-cta"><h2>{content.cta || (vi ? 'Trao đổi nhu cầu AI pháp lý và kiểm soát dữ liệu' : 'Discuss the legal needs of your Vietnam business')}</h2><a className="button button--primary" href={href}>{actionLabel}</a></div>
      </article>
    </Shell>
  );
}

export function resolvePage(language: Language, slug: string) {
  return language === "vi" ? viPages[slug] : enPages[slug];
}
