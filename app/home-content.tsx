import type { Language } from './content';
import { homeCopy, internationalExamples, videoChannels, videoCopy } from './phase-one';

export function HomeContent({ language }: { language: Language }) {
  const copy = homeCopy[language];
  const vi = language === 'vi';
  return <div className="phase-home">
    <section className="phase-hero">
      <div className="phase-hero-copy">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="lede">{copy.intro}</p>
        <div className="hero-actions"><a className="button button--primary" href={copy.primaryHref}>{copy.primary}</a><a className="button button--ghost" href={copy.secondaryHref}>{copy.secondary}</a></div>
        <p className="phase-hero-note">{copy.note}</p>
      </div>
      <div className="workflow-panel">
        <p className="section-label">{copy.panelLabel}</p>
        <h2>{copy.panelTitle}</h2>
        <ol className="workflow-steps">{copy.steps.map(([title,text])=><li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <p className="workflow-status">{copy.status}</p>
      </div>
    </section>

    <section className="phase-section" id="services">
      <div className="phase-section-heading"><p className="section-label">{copy.servicesLabel}</p><h2>{copy.servicesTitle}</h2></div>
      <div className="service-cards">{copy.services.map(card=><article className="service-card" key={card.title}><h3>{card.title}</h3><p>{card.text}</p><a className="text-link" href={card.href}>{card.label}</a></article>)}</div>
    </section>

    <section className="phase-section phase-value">
      <div><p className="section-label">{copy.valueLabel}</p><h2>{copy.valueTitle}</h2></div>
      <div><p>{copy.valueText}</p><a className="text-link" href={copy.valueHref}>{copy.valueLink}</a></div>
    </section>

    {!vi && <section className="phase-section industry-examples" id="international-examples">
      <div className="phase-section-heading"><p className="section-label">INTERNATIONAL EXAMPLES</p><h2>{internationalExamples.title}</h2><p>{internationalExamples.intro}</p></div>
      <div className="service-cards case-cards">{internationalExamples.cases.map(item=><article className="service-card" key={item.name}><h3>{item.name}</h3><p>{item.text}</p><a className="text-link" href={item.url}>{item.label}</a></article>)}</div>
      <p className="evidence-note">{internationalExamples.note}</p>
    </section>}

    <section className="phase-section deployment-band" id="law-firms">
      <div><p className="section-label">{copy.opsLabel}</p><h2>{copy.opsTitle}</h2></div>
      <div><p>{copy.opsText}</p><a className="button button--primary" href={copy.opsHref}>{copy.opsLink}</a></div>
    </section>

    <section className="phase-section phase-data">
      <div><p className="section-label">{vi ? 'DỮ LIỆU & QUYỀN KIỂM SOÁT' : 'INFORMATION & TRUST'}</p><h2>{copy.dataTitle}</h2></div>
      <div><p>{copy.dataText}</p><a className="text-link" href={copy.dataHref}>{copy.dataLink}</a></div>
    </section>

    <section className="phase-section phase-person">
      <figure><img src="/franc-liu-speaking.jpg" width="720" height="560" loading="lazy" alt={vi ? 'Franc Liu phát biểu tại một sự kiện chuyên môn về Việt Nam' : 'Franc Liu speaking at a professional event about Vietnam'} /><figcaption>Franc Liu · {vi ? 'Hà Nội, Việt Nam' : 'Hanoi, Vietnam'}</figcaption></figure>
      <div><p className="section-label">{copy.personLabel}</p><h2>{copy.personTitle}</h2><p>{copy.personText}</p><p className="background-line">{vi ? 'Kinh nghiệm CFO/COO · Công nghệ · Tài chính · USC · U.S. CPA (AICPA)' : 'Core CFO/COO Leadership · Technology · Finance · USC · U.S. CPA (AICPA)'}</p><a className="text-link" href={copy.personHref}>{copy.personLink}</a></div>
    </section>

    <section className="phase-section video-channel" id="videos">
      <div><p className="section-label">{videoCopy[language].label}</p><h2>{videoCopy[language].title}</h2><p>{videoCopy[language].text}</p>{videoChannels[language].url ? <a className="button button--primary" href={videoChannels[language].url!}>{videoChannels[language].label}</a> : <p className="channel-status">{videoChannels[language].status}</p>}</div>
      <div><h3>{vi ? 'Nội dung dự kiến' : 'Planned demonstrations'}</h3><ul>{videoCopy[language].topics.map(topic=><li key={topic}>{topic}</li>)}</ul><p className="evidence-note">{videoCopy[language].note}</p></div>
    </section>

    {vi && <section className="phase-related"><h2>Nguồn pháp lý liên quan</h2><p>Nếu bạn cần <a href="https://vietnamlawyers.ai/vi">luật sư Trung Quốc</a>, hãy tham khảo kênh tiếng Việt của công ty luật. <a href="https://vietnamlawyers.ai/vi/thi-thuc-lao-dong-trung-quoc">Hướng dẫn thị thực và giấy phép lao động Trung Quốc</a> là nguồn tham khảo bổ sung.</p></section>}

    <section className="phase-section phase-closing"><h2>{copy.closing}</h2><p>{copy.closingText}</p><a className="button button--primary" href={copy.primaryHref}>{copy.primary}</a></section>
  </div>;
}
