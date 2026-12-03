import { useState } from "react";
import { Link } from "react-router-dom";
import { QUESTIONS, PROJECTS, LESSON_KEYS } from "../data.js";
import { HOME } from "../home.js";
import { EXTRA } from "../extra.js";
import { fill } from "../utils.js";
import TiltCard from "../components/TiltCard.jsx";
import Mascot from "../components/Mascot.jsx";
import Reveal from "../components/Reveal.jsx";
import SplitText from "../components/SplitText.jsx";

const TAGS = Object.keys(PROJECTS);

function Quiz({ lang, t, onFinish }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ draw: 0, fireworks: 0, intro: 0 });

  function choose(tags) {
    const next = { ...scores };
    tags.forEach((tag) => (next[tag] += 1));

    if (step + 1 < QUESTIONS.length) {
      setScores(next);
      setStep(step + 1);
    } else {
      const best = Object.entries(next).sort((a, b) => b[1] - a[1])[0][0];
      onFinish(best);
    }
  }

  const question = QUESTIONS[step];

  return (
    <TiltCard as="section" className="card">
      <p className="muted">{fill(t.questionOf, { n: step + 1, total: QUESTIONS.length })}</p>
      <h2>{question.q[lang]}</h2>
      <div className="options">
        {question.options.map((option) => (
          <button key={option.text.en} className="option" onClick={() => choose(option.tags)}>
            {option.text[lang]}
          </button>
        ))}
      </div>
    </TiltCard>
  );
}

export default function HomePage({ lang, t, unlocked, progress }) {
  const [recommended, setRecommended] = useState(null);
  const H = HOME[lang];
  const E = EXTRA[lang];
  const nextKey = LESSON_KEYS.find((key) => !progress.includes(key));
  const nextTag = nextKey ? nextKey.split(":")[0] : null;
  const nextName = nextKey
    ? PROJECTS[nextTag].title[lang] + " — " + nextKey.split(":")[1]
    : null;

  return (
    <>
      <section id="start" className="section">
        <Reveal className="hero">
          <Mascot />
          <div>
            <h1><SplitText text={t.name} /></h1>
            <p>{t.tagline}</p>
          </div>
        </Reveal>

        <Reveal delay={120} className="card">
          <h2 className="section-title">{H.startTitle}</h2>
          <p>{H.purpose}</p>
          <div className="facts">
            {H.facts.map((f) => (
              <div key={f.k} className="fact">
                <span className="muted">{f.k}</span>
                <strong>{f.v}</strong>
              </div>
            ))}
          </div>
          <p className="muted">{H.parentNote}</p>
        </Reveal>

        <Reveal delay={200} className="start-actions">
          <a className="next-btn" href="#challenges">{H.startChallenges}</a>
          <Link className="small" to="/glossary">{H.seeWords}</Link>
        </Reveal>
      </section>

      <section id="challenges" className="section">
        <Reveal>
          <h2 className="section-title">{H.challengesTitle}</h2>
        </Reveal>

        {nextKey && (
          <Reveal className="continue-banner">
            <span>{E.continue}: <strong>{nextName}</strong></span>
            <Link className="next-btn" to={`/challenge/${nextTag}`}>{E.continue}</Link>
          </Reveal>
        )}

        {recommended ? (
          <Reveal className="result">
            {t.recommend} <strong>{PROJECTS[recommended].title[lang]}</strong>{" "}
            <Link className="small" to={`/challenge/${recommended}`}>{t.startChallenge}</Link>{" "}
            <button className="small" onClick={() => setRecommended(null)}>{t.retake}</button>
          </Reveal>
        ) : (
          <Reveal delay={100}>
            <Quiz lang={lang} t={t} onFinish={setRecommended} />
          </Reveal>
        )}

        <nav className="project-picker" aria-label={t.pickChallenge}>
          {TAGS.map((tag, i) => (
            <Reveal key={tag} delay={i * 100} className="reveal-slot">
              <Link className={`project-card project-${tag}`} to={`/challenge/${tag}`}>
                <span className="project-icon" aria-hidden="true">{PROJECTS[tag].icon}</span>
                <span>{PROJECTS[tag].title[lang]}</span>
              </Link>
            </Reveal>
          ))}
        </nav>

        <Reveal className="unlock-banner">
          {unlocked ? (
            <>
              <span>{t.unlockedMsg}</span>
              <Link className="next-btn" to="/learn">{t.openPath}</Link>
            </>
          ) : (
            <span>{t.lockedMsg}</span>
          )}
        </Reveal>
      </section>
    </>
  );
}
