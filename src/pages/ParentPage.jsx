import { Link } from "react-router-dom";
import { PROJECTS } from "../data.js";
import { LEARN, learnKey } from "../learnData.js";
import { EXTRA } from "../extra.js";
import { formatDate } from "../utils.js";

function buildRows(lang, progress, dates, E) {
  const challenges = [];
  Object.entries(PROJECTS).forEach(([tag, project]) => {
    project.languages.forEach((l) => {
      challenges.push({ key: `${tag}:${l.name}`, title: `${project.title[lang]} — ${l.name}` });
    });
  });

  const lessons = [];
  Object.entries(LEARN).forEach(([language, path]) => {
    path.levels.forEach((level, li) => {
      level.lessons.forEach((lesson, i) => {
        lessons.push({
          key: learnKey(language, li, i),
          title: `${path.name[lang]} — ${lesson.title[lang]}`,
        });
      });
    });
  });

  const withStatus = (row) => ({
    ...row,
    isDone: progress.includes(row.key),
    status: progress.includes(row.key) ? E.done : E.notDone,
    date: dates[row.key] ? formatDate(dates[row.key], lang) : "—",
  });

  return { challenges: challenges.map(withStatus), lessons: lessons.map(withStatus) };
}

function Table({ rows, E }) {
  return (
    <div className="table-wrap">
      <table className="report">
        <thead>
          <tr>
            <th>{E.lessonCol}</th>
            <th>{E.statusCol}</th>
            <th>{E.dateCol}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className={row.isDone ? "is-done" : ""}>
              <td>{row.title}</td>
              <td>{row.status}</td>
              <td dir="ltr">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ParentPage({ lang, t, progress, dates, confirmReset, onReset }) {
  const E = EXTRA[lang];
  const { challenges, lessons } = buildRows(lang, progress, dates, E);
  const doneChallenges = challenges.filter((r) => r.isDone).length;
  const doneLessons = lessons.filter((r) => r.isDone).length;

  return (
    <>
      <h1 className="page-title">{E.parentsTitle}</h1>
      <Link className="small back-link" to="/">{t.backHome}</Link>
      <p className="muted">{E.parentsIntro}</p>

      <section className="card report-summary">
        <div className="fact">
          <span className="muted">{E.challengesDone}</span>
          <strong>{doneChallenges} / {challenges.length}</strong>
        </div>
        <div className="fact">
          <span className="muted">{E.lessonsDone}</span>
          <strong>{doneLessons} / {lessons.length}</strong>
        </div>
        <button className="next-btn no-print" onClick={() => window.print()}>{E.print}</button>
        <button className="small danger no-print" onClick={onReset}>
          {confirmReset ? E.resetConfirm : E.reset}
        </button>
      </section>

      <section className="card">
        <h2>{E.challengesDone}</h2>
        <Table rows={challenges} E={E} />
      </section>

      <section className="card">
        <h2>{E.lessonsDone}</h2>
        <Table rows={lessons} E={E} />
      </section>
    </>
  );
}
