import { Link } from "react-router-dom";
import { LEARN } from "../learnData.js";

export default function LearnHome({ lang, t, unlocked }) {
  return (
    <>
      <h1 className="page-title">{t.learnTitle}</h1>

      {unlocked ? (
        <>
          <p className="muted">{t.learnIntro}</p>
          <nav className="project-picker">
            {Object.entries(LEARN).map(([key, path]) => (
              <Link key={key} className="project-card path-card" to={`/learn/${key}`}>
                <span className="project-icon" aria-hidden="true">{path.icon}</span>
                <span>{path.name[lang]}</span>
              </Link>
            ))}
          </nav>
        </>
      ) : (
        <div className="unlock-banner">
          <span>{t.learnLocked}</span>
          <Link className="next-btn" to="/">{t.backHome}</Link>
        </div>
      )}
    </>
  );
}
