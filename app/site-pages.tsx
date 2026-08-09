"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { enPages, firmName, nav, type Language, type PageContent, viPages } from "./content";

const primary = "Explore AI Solutions to Aid Enterprises in This World Full of VUCA (Volatility, Uncertainty, Complexity, Ambiguity)";
const secondary = "Promote Your Growth in Vietnam and South-East Asia";

function Header({ language }: { language: Language }) {
  const pathname = usePathname();
  const home = language === "vi" ? "/vi" : "/";
  const switchTo = language === "vi" ? (pathname === "/vi" ? "/" : pathname.replace(/^\/vi/, "")) : (pathname === "/" ? "/vi" : `/vi${pathname}`);
  return (
    <header className="site-header">
      <Link className="brand" href={home} aria-label="Franc Liu home">
        <span className="brand-mark">FL</span>
        <span><b>Franc Liu</b><small>Vietnam Business · Responsible AI</small></span>
      </Link>
      <nav aria-label="Primary navigation">
        {nav[language].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="language" href={switchTo}>{language === "vi" ? "EN" : "VI"}</Link>
    </header>
  );
}

function Footer({ language }: { language: Language }) {
  const vi = language === "vi";
  return (
    <footer>
      <div className="footer-grid">
        <div><div className="brand brand--footer"><span className="brand-mark">FL</span><span><b>Franc Liu</b><small>Hanoi · Vietnam</small></span></div></div>
        <p>{vi ? "Franc Liu làm việc tại giao điểm giữa kinh doanh tại Việt Nam, pháp lý xuyên biên giới, tài chính, vận hành và AI có trách nhiệm." : "Franc Liu works at the intersection of Vietnam business, cross-border law, finance, operations and responsible AI."}</p>
        <div className="footer-links">
          <Link href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Liên hệ" : "Contact"}</Link>
          <a href="https://www.linkedin.com/in/francliu/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://vietnamlawyers.ai" target="_blank" rel="noreferrer">Vietnam Law Firm</a>
        </div>
      </div>
      <p className="notice">{vi ? `Franc là Luật sư thành viên cao cấp của ${firmName}. Dịch vụ pháp lý và dịch vụ có điều kiện chỉ được cung cấp qua đúng tổ chức nghề nghiệp và hợp đồng chính thức.` : `Franc is a Senior Partner of ${firmName}. Legal and regulated services are provided only through the relevant licensed professional entity and formal engagement.`}</p>
      <p className="copyright">© {new Date().getFullYear()} Franc Liu. Professional information, not legal or investment advice.</p>
    </footer>
  );
}

function Shell({ language, children }: { language: Language; children: React.ReactNode }) {
  return <><Header language={language} /><main>{children}</main><Footer language={language} /></>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export function HomePage({ language }: { language: Language }) {
  const vi = language === "vi";
  const focus = vi ? [
    ["01", "Phát triển tại Việt Nam", "Lựa chọn gia nhập thị trường, quản trị, khả năng vận hành và phối hợp xuyên biên giới.", "/vi/phat-trien-tai-viet-nam"],
    ["02", "Tài chính, M&A & Đầu tư", "Thẩm định, động lực giá trị, tài chính, quản trị sau đầu tư và hỗ trợ quyết định cấp CFO.", "/vi/tai-chinh-ma-dau-tu"],
    ["03", "AI Forward Deployment", "Từ xác định vấn đề, thí điểm đến tích hợp, kiểm soát và cải tiến liên tục.", "/vi/ai-forward-deployment"],
    ["04", "Quản trị dữ liệu & AI", "Dữ liệu cá nhân, bảo mật, trách nhiệm, rà soát con người và kiểm soát vận hành.", "/vi/quan-tri-du-lieu-ai"],
  ] : [
    ["01", "Vietnam Expansion", "Market-entry choices, governance, operating readiness and cross-border coordination.", "/vietnam-expansion"],
    ["02", "Finance, M&A & Investment", "Due diligence, value drivers, financing, governance and CFO-level decision support.", "/finance-ma-investment"],
    ["03", "AI Forward Deployment", "From problem definition and pilots to integration, controls and continuous improvement.", "/ai-forward-deployment"],
    ["04", "Data & AI Governance", "Personal data, confidentiality, accountability, human review and operating controls.", "/data-ai-governance"],
  ];
  return (
    <Shell language={language}>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">FRANC LIU · VIETNAM BUSINESS · RESPONSIBLE AI</p>
          <h1>{vi ? "Quyết định tốt hơn cho hành trình phát triển tại Việt Nam—kết nối pháp lý, tài chính, vận hành và AI." : "Better Vietnam expansion decisions—across law, finance, operations and AI."}</h1>
          <p className="lede">{vi ? "Franc Liu hỗ trợ doanh nghiệp quốc tế cấu trúc, đánh giá và triển khai các quyết định phức tạp tại Việt Nam, kết hợp nền tảng công nghệ, nhiều năm kinh nghiệm CFO/COO, PE/VC, Big Four, pháp lý xuyên biên giới và AI Forward Deployment." : "Franc Liu helps international businesses structure, assess and execute complex decisions in Vietnam. His perspective combines technology, years of core CFO/COO leadership, private equity, Big Four audit, cross-border law and AI Forward Deployment."}</p>
          <div className="hero-actions">
            <Link className="button button--primary" href={vi ? "/vi/giai-phap-ai-doanh-nghiep" : "/ai-enabled-business-solutions"}>{vi ? "Khám phá giải pháp AI cho thế giới VUCA" : primary}<Arrow /></Link>
            <Link className="button button--ghost" href={vi ? "/vi/phat-trien-tai-viet-nam" : "/vietnam-expansion"}>{vi ? "Thúc đẩy tăng trưởng tại Việt Nam và Đông Nam Á" : secondary}<Arrow /></Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Franc Liu professional profile">
          <div className="orb orb--one" /><div className="orb orb--two" />
          <div className="monogram">FL</div>
          <div className="credential-card"><span>Senior Partner</span><b>Co-Managing Partner</b><small>Hanoi, Vietnam</small></div>
          <div className="signal"><i /> LAW <i /> FINANCE <i /> AI</div>
        </div>
      </section>

      <section className="proof" aria-label="Professional background">
        {(vi ? ["Huawei & Motorola", "Lãnh đạo CFO/COO", "Big Four & PE/VC", "Peking University & USC", "U.S. CPA (AICPA)"] : ["Huawei & Motorola", "Core CFO/COO Leadership", "Big Four & PE/VC", "Peking University & USC", "U.S. CPA (AICPA)"]).map(item => <span key={item}>{item}</span>)}
      </section>

      <section className="section section--intro">
        <p className="section-label">{vi ? "MỘT BẢN ĐỒ QUYẾT ĐỊNH" : "ONE DECISION MAP"}</p>
        <h2>{vi ? "Không phải những lời khuyên rời rạc." : "Not disconnected advice."}</h2>
        <p>{vi ? "Gia nhập thị trường, M&A, quản trị, thuế, dữ liệu và AI tác động lẫn nhau qua dòng tiền, trách nhiệm, thông tin, động lực và khả năng thực thi. Franc đặt các vấn đề vào một cấu trúc chung: quyết định gì, ai quyết định, dựa trên bằng chứng nào, theo thứ tự nào và với kiểm soát gì." : "Market entry, M&A, governance, tax, data and AI interact through cash flow, responsibility, information, incentives and execution. Franc places them in one decision structure: what must be decided, by whom, on what evidence, in what order and with what controls."}</p>
      </section>

      <section className="focus-grid">
        {focus.map(([num, title, text, href]) => <Link className="focus-card" href={href} key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p><Arrow /></Link>)}
      </section>

      <section className="section split">
        <div><p className="section-label">AI FOR OPERATIONS</p><h2>{vi ? "AI đi vào quy trình vận hành." : "AI that enters the operating workflow."}</h2></div>
        <div><p>{vi ? "Giá trị AI không đến từ một màn trình diễn mô hình. Nó đến từ việc tái thiết kế quy trình quanh dữ liệu đáng tin cậy, trách nhiệm của con người, kết quả đo lường được và hệ thống doanh nghiệp đang sử dụng." : "AI value does not come from a model demonstration alone. It comes from redesigning the workflow around reliable inputs, human responsibility, measurable outcomes and the systems people already use."}</p><Link className="text-link" href={vi ? "/vi/giai-phap-ai-doanh-nghiep" : "/ai-enabled-business-solutions"}>{vi ? "Xem giải pháp AI" : "See AI-enabled business solutions"} <Arrow /></Link></div>
      </section>

      <section className="firm-band">
        <div><p className="section-label">{vi ? "NĂNG LỰC PHỐI HỢP" : "COORDINATED CAPABILITY"}</p><h2>{firmName}</h2></div>
        <div><p>{vi ? "Franc là Luật sư thành viên cao cấp và Đồng Luật sư điều hành, chủ yếu làm việc tại Hà Nội. Các luật sư quốc tế và luật sư Việt Nam phối hợp trong đầu tư, giao dịch, quản trị, dữ liệu và hoạt động thường xuyên." : "Franc is Senior Partner and Co-Managing Partner, based primarily in Hanoi. International lawyers and Vietnamese lawyers collaborate on investment, transactions, governance, data and continuing operations."}</p><a className="text-link text-link--light" href="https://vietnamlawyers.ai">{vi ? "Đến website công ty luật" : "Visit the Vietnam law firm"} <Arrow /></a></div>
      </section>

      <section className="closing">
        <p className="section-label">{vi ? "BẮT ĐẦU TỪ QUYẾT ĐỊNH" : "START WITH THE DECISION"}</p>
        <h2>{vi ? "Một vấn đề phức tạp cần trở thành kế hoạch quyết định và thực thi rõ ràng." : "A complex business problem should become a clear decision and execution plan."}</h2>
        <Link className="button button--dark" href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Trao đổi về vấn đề kinh doanh" : "Discuss a business matter"}<Arrow /></Link>
      </section>
    </Shell>
  );
}

export function DetailPage({ language, content }: { language: Language; content: PageContent }) {
  const isBook = content.eyebrow.includes("BOOK") || content.eyebrow.includes("SÁCH");
  const isContact = content.eyebrow === "CONTACT" || content.eyebrow === "LIÊN HỆ";
  const href = isBook ? "https://www.amazon.com/dp/3659394726" : isContact ? "https://www.linkedin.com/in/francliu/" : language === "vi" ? "/vi/lien-he" : "/contact";
  return (
    <Shell language={language}>
      <article className="page">
        <header className="page-hero"><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="lede">{content.intro}</p></header>
        <div className="article-grid">
          {content.sections.map((section, index) => <section className="article-section" key={section.heading}><span className="index">{String(index + 1).padStart(2, "0")}</span><div><h2>{section.heading}</h2>{section.body && <p>{section.body}</p>}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</div></section>)}
        </div>
        {content.cta && <div className="page-cta"><h2>{content.cta}</h2><a className="button button--primary" href={href}>{language === "vi" ? "Tiếp tục" : "Continue"}<Arrow /></a></div>}
      </article>
    </Shell>
  );
}

export function resolvePage(language: Language, slug: string) {
  return language === "vi" ? viPages[slug] : enPages[slug];
}
