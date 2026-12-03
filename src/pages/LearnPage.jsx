import { Link, useParams } from "react-router-dom";
import { LEARN, learnKey } from "../learnData.js";
import { HOME } from "../home.js";
import { EXTRA } from "../extra.js";
import { fill } from "../utils.js";
import TiltCard from "../components/TiltCard.jsx";
import CodeRunner from "../components/CodeRunner.jsx";
import VideoCard from "../components/VideoCard.jsx";
import Reveal from "../components/Reveal.jsx";

export default function LearnPage({ lang, t, unlocked, progress, onToggle, onBurst }) {
  const { language } = useParams();
  const path = LEARN[language];
  const H = HOME[lang];
  const E = EXTRA[lang];

  if (!unlocked) {
    return (
      <div className="unlock-banner">
        <span>{t.learnLocked}</span>
        <Link className="next-btn" to="/">{t.backHome}</Link>
      </div>
    );
  }

  if (!path) {
    return <p className="card">{t.notFound}</p>;
  }

  function toggle(key) {
    if (!progress.includes(key)) onBurst();
    onToggle(key);
  }

  return (
    <>
      <h1 className="page-title">{path.icon} {path.name[lang]}</h1>
      <Link className="small back-link" to="/learn">{t.learnBack}</Link>

      <VideoCard id={language} title={H.introVideo} lang={lang} />

      <Reveal as="ol" className="stages">
        {path.levels.map((level, i) => (
          <li key={i}>{level.name[lang]}</li>
        ))}
      </Reveal>

      {path.levels.map((level, li) => {
        const doneInLevel = level.lessons.filter((_, i) =>
          progress.includes(learnKey(language, li, i))
        ).length;
        return (
          <section key={li} className="level">
            <h2 className="level-title">{level.name[lang]}</h2>
            <p className="muted level-progress">
              {fill(E.levelProgress, { done: doneInLevel, total: level.lessons.length })}
            </p>
            {level.lessons.map((lesson, i) => {
              const key = learnKey(language, li, i);
              const isDone = progress.includes(key);
              return (
                <TiltCard as="article" key={key} className={isDone ? "card stage-done" : "card"}>
                  <h3>{lesson.title[lang]}</h3>
                  <p>{lesson.explain[lang]}</p>
                  <CodeRunner
                    code={lesson.code}
                    runner={{
                      mode: path.mode,
                      note: path.note,
                      preview: { fa: lesson.preview ?? "", en: lesson.preview ?? "" },
                    }}
                    lang={lang}
                  />
                  <label className="done">
                    <input type="checkbox" checked={isDone} onChange={() => toggle(key)} />
                    {E.learnMark}
                  </label>
                </TiltCard>
              );
            })}
          </section>
        );
      })}

      <Reveal as="section" className="card">
        <h2>{H.nextTitle}</h2>
        <ul className="next-list">
          {path.next.map((item, i) => (
            <li key={i}>{item[lang]}</li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
