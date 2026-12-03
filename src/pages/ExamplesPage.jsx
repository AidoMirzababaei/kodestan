import { Link } from "react-router-dom";
import { FAMOUS, SHOWCASE, SECTION_TEXT } from "../showcase.js";
import Reveal from "../components/Reveal.jsx";

export default function ExamplesPage({ lang, t }) {
  const S = SECTION_TEXT[lang];
  return (
    <>
      <h1 className="page-title">{S.famousTitle}</h1>
      <Link className="small back-link" to="/">{t.backHome}</Link>
      <p className="muted">{S.famousIntro}</p>

      {Object.entries(FAMOUS).map(([key, lang_data]) => (
        <section key={key} className="famous-group">
          <Reveal as="h2" className="famous-lang">{lang_data.name[lang]}</Reveal>
          <div className="famous-grid">
            {lang_data.sites.map((site, i) => (
              <Reveal key={site.name} delay={i * 90} className={`famous-card tone-${key}`}>
                <strong>{site.name}</strong>
                <p>{site.use[lang]}</p>
                <a className="small" href={site.url} target="_blank" rel="noreferrer">
                  {site.name} ↗
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      ))}
      <p className="muted footer-note">{S.famousNote}</p>

      <section className="section">
        <h2 className="section-title">{S.showcaseTitle}</h2>
        <p className="muted">{S.showcaseIntro}</p>
        <div className="showcase-grid">
          {SHOWCASE.map((item, i) => (
            <Reveal key={i} delay={i * 110} className="showcase-card">
              <span className={`lang-badge badge-${item.language.toLowerCase()}`}>{item.language}</span>
              <h3>{item.title[lang]}</h3>
              <p className="muted">{item.author[lang]}</p>
              <Link className="small" to={item.to}>{S.buildIt}</Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
