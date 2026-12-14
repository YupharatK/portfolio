import { getCopy, getLocalizedStack, type Lang } from '../i18n';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = getCopy(lang);
  const stack = getLocalizedStack(lang);

  return (
    <section id="about" className="editorial-section" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="content-wrap">
        <div className="section-header-row">
          <h2 id="about-heading" className="mono-label">
            {t.about.heading}
          </h2>
          <span className="mono-label">{t.about.locationLabel}</span>
        </div>

        <p className="about-lead">{t.about.lead}</p>
        <p className="about-body">{t.about.body}</p>

        <div className="stack-grid">
          {stack.map((col) => (
            <div key={col.category}>
              <h3 className="stack-col-title">{col.category}</h3>
              <ul className="stack-list">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
