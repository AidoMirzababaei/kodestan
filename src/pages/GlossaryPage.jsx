import { Link } from "react-router-dom";
import { HOME, GLOSSARY } from "../home.js";
import Reveal from "../components/Reveal.jsx";

export default function GlossaryPage({ lang, t }) {
  const H = HOME[lang];
  return (
    <>
      <h1 className="page-title">{H.glossaryTitle}</h1>
      <Link className="small back-link" to="/">{t.backHome}</Link>
      <p className="muted">{H.glossaryIntro}</p>
      <div className="glossary-grid">
        {GLOSSARY.map((g, i) => (
          <Reveal key={g.en} delay={i * 70} className="glossary-card">
            <strong>{lang === "fa" ? g.fa : g.en}</strong>
            <span className="term-en">{lang === "fa" ? g.en : g.fa}</span>
            <p>{g.meaning[lang]}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}
