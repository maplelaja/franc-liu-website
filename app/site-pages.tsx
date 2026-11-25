"use client";

import { useEffect, useRef } from 'react';

import { usePathname } from "next/navigation";
import { alternatePaths, enPages, firmName, nav, type Language, type PageContent, viPages } from "./content";

import { HomeContent } from './home-content';
import { homeCopy, contactChoices, contactMail } from './phase-one';

const contactEmail = 'mailto:Franc.f.LIU@Gmail.com';

function Header({ language }: { language: Language }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  const home = language === "vi" ? "/vi" : "/";
  const switchTo = alternatePaths[pathname] || (language === "vi" ? "/" : "/vi");
  return (
    <header className="site-header">
      <a className="brand" href={home} aria-label={language === "vi" ? "VietnamLawyer.ai — Trang chủ" : "VietnamLawyer.ai home"}>
        <span className="brand-mark">FL</span>
        <span><b>VietnamLawyer<span className="brand-domain">.ai</span></b><small>{homeCopy[language].brand}</small></span>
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
        <p>{homeCopy[language].footer}</p>
        <div className="footer-links">
          <a href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Liên hệ" : "Contact"}</a>
          <a href={contactEmail}>{vi ? "Gửi email cho Franc Liu" : "Email Franc Liu"}</a>
          <a href="https://www.linkedin.com/in/francliu/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={vi ? "https://vietnamlawyers.ai/vi" : "https://vietnamlawyers.ai"}>{vi ? "Công ty luật HNQD — Tiếng Việt" : "HNQD Vietnam Law Firm"}</a>
          <a href={vi ? "/vi/cuu-sinh-vien-usc-viet-nam" : "/usc-alumni-vietnam"}>USC Alumni · Vietnam</a>
          <a href="https://ops.vietnamlawyer.ai/">{vi ? "Ops — đăng nhập nội bộ" : "Ops — staff sign-in"}</a>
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

function Arrow() { return null; }

export function HomePage({ language }: { language: Language }) {
  return <Shell language={language}><HomeContent language={language} /></Shell>;
}

export function DetailPage({ language, content }: { language: Language; content: PageContent }) {
  const pathname = usePathname();
  const vi = language === 'vi';
  const isBook = content.eyebrow.includes("BOOK") || content.eyebrow.includes("SÁCH");
  const isContact = content.eyebrow === "CONTACT" || content.eyebrow === "LIÊN HỆ";
  const deployment = pathname.includes("legal-fde") || pathname.includes("trien-khai-ai") || pathname.includes("ai-forward-deployment");
  const contactTarget = (vi ? "/vi/lien-he" : "/contact") + (deployment || (vi && !pathname.includes("phat-trien-tai") && !pathname.includes("tai-chinh-ma")) ? "#deployment" : "#legal");
  const href = isBook ? "https://www.amazon.com/dp/3659394726" : isContact ? contactMail(language) : contactTarget;
  const actionLabel = isBook ? (vi ? 'Xem sách trên Amazon' : 'View the book on Amazon') : isContact ? (vi ? 'Gửi email cho Franc Liu' : 'Email Franc Liu') : deployment ? (vi ? 'Trao đổi nhu cầu triển khai' : 'Discuss a law-firm deployment') : vi ? 'Trao đổi nhu cầu của bạn' : 'Discuss your legal needs';
  const crumbs = [{name:vi ? 'Trang chủ' : 'Home',url:'https://vietnamlawyer.ai'+(vi?'/vi':'/')},{name:content.title,url:'https://vietnamlawyer.ai'+pathname}];
  return (
    <Shell language={language}>
      <article className="page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:crumb.url}))}).replace(/</g,'\\u003c')}} />
        <header className="page-hero"><nav className="page-breadcrumb" aria-label={vi ? 'Đường dẫn' : 'Breadcrumbs'}><ol><li><a href={vi?'/vi':'/'}>{vi?'Trang chủ':'Home'}</a></li><li><a href={pathname} aria-current="page">{content.eyebrow}</a></li></ol></nav><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="lede">{content.intro}</p>{isContact && <><div className="hero-actions contact-actions"><a className="button button--primary" href={contactMail(language)}>{vi?'Gửi email cho Franc Liu':'Email Franc Liu'}</a><a className="button button--ghost" href="https://www.linkedin.com/in/francliu/">{vi?'Kết nối trên LinkedIn':'Connect on LinkedIn'}</a></div><p>{vi?'Chỉ gửi mô tả khái quát. Chưa gửi hồ sơ mật hoặc dữ liệu cá nhân nhạy cảm.':'Send a brief overview only. Please do not attach confidential files or sensitive personal data.'}</p></>}</header>
        {isContact && <section className="contact-routing"><h2>{vi ? 'Chọn nội dung trao đổi' : 'Choose your conversation'}</h2><p>{vi ? 'Các nút dưới đây mở ứng dụng email với nội dung gợi ý để bạn kiểm tra và gửi. Bạn cũng có thể gửi tới' : 'The buttons open an email draft for you to review and send. You can also write to'} <a href={contactEmail}>Franc.f.LIU@Gmail.com</a>.</p><div className="service-cards">{contactChoices[language].map(choice=><article className="service-card" id={choice.id} key={choice.id}><h3>{choice.title}</h3><p>{choice.text}</p><a className="button button--primary" href={contactMail(language,choice.id)}>{choice.label}</a></article>)}</div></section>}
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
