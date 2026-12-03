import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PROJECTS } from "../data.js";
import { RUNNERS } from "../runners.js";
import { HINTS, CHECKS } from "../hints.js";
import { EXTRA } from "../extra.js";
import TiltCard from "../components/TiltCard.jsx";
import CodeRunner from "../components/CodeRunner.jsx";

const TAGS = Object.keys(PROJECTS);

export default function ChallengePage({ tag, lang, t, progress, onToggle, onBurst }) {
  const navigate = useNavigate();
  const E = EXTRA[lang];
  const project = PROJECTS[tag];
  const [langIndex, setLangIndex] = useState(0);
  const [sources, setSources] = useState({});
  const [hintLevel, setHintLevel] = useState(0);
  const [result, setResult] = useState(null);

  const lessonLang = project.languages[langIndex];
  const doneKey = `${tag}:${lessonLang.name}`;
  const isDone = progress.includes(doneKey);
  const isLastLesson = langIndex === project.languages.length - 1;
  const arrow = lang === "fa" ? "←" : "→";
  const source = sources[doneKey] ?? lessonLang.code[lang];
  const hints = HINTS[doneKey]?.[lang] ?? [];
  const checks = CHECKS[doneKey] ?? [];

  function selectLesson(i) {
    setLangIndex(i);
    setHintLevel(0);
    setResult(null);
  }

  function setSource(value) {
    setSources((prev) => ({ ...prev, [doneKey]: value }));
  }

  function checkCode() {
    const failed = checks.find((c) => !c.test.test(source));
    setResult(failed ? { ok: false, text: failed.fail[lang] } : { ok: true, text: E.checkOk });
  }

  function toggleDone() {
    if (!isDone) onBurst();
    onToggle(doneKey);
  }

  function goNext() {
    if (!isLastLesson) {
      selectLesson(langIndex + 1);
      return;
    }
    const index = TAGS.indexOf(tag);
    navigate(index < TAGS.length - 1 ? `/challenge/${TAGS[index + 1]}` : "/");
  }

  return (
    <>
      <Link className="small back-link" to="/">{t.backHome}</Link>

      <TiltCard as="section" className={`card project-${tag}`}>
        <h2>{project.title[lang]}</h2>
        <p>{project.summary[lang]}</p>

        <div className="tabs" role="tablist">
          {project.languages.map((l, i) => (
            <button
              key={l.name}
              role="tab"
              aria-selected={i === langIndex}
              className={i === langIndex ? "tab active" : "tab"}
              onClick={() => selectLesson(i)}
            >
              {l.name} — {l.label[lang]}
            </button>
          ))}
        </div>

        <CodeRunner
          key={`${langIndex}-${lang}`}
          code={lessonLang.code[lang]}
          runner={RUNNERS[doneKey]}
          lang={lang}
          source={source}
          onSourceChange={setSource}
        />

        {hints.length > 0 && (
          <div className="hint-box">
            {hintLevel < hints.length ? (
              <button className="small" onClick={() => setHintLevel((n) => n + 1)}>{E.hint}</button>
            ) : (
              <span className="muted">{E.hintDone}</span>
            )}
            {hints.slice(0, hintLevel).map((h, i) => (
              <p key={i} className="hint-line">💡 {h}</p>
            ))}
          </div>
        )}

        {checks.length > 0 && (
          <div className="check-box">
            <button className="small" onClick={checkCode}>{E.check}</button>
            {result && (
              <p className={result.ok ? "check-ok" : "check-fail"} role="status">{result.text}</p>
            )}
          </div>
        )}

        <div className="todo">
          <strong>{t.nextTask}</strong> {lessonLang.todo[lang]}
        </div>

        <label className="done">
          <input type="checkbox" checked={isDone} onChange={toggleDone} />
          {t.tryIt}
        </label>

        {isDone && <div className="praise">{t.praise}</div>}

        <button className="next-btn" onClick={goNext}>
          {t.nextChallenge} <span className="next-arrow">{arrow}</span>
        </button>
      </TiltCard>
    </>
  );
}
