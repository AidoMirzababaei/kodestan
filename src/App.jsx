import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import { TEXT, LESSON_KEYS } from "./data.js";
import {
  loadProgress,
  saveProgress,
  loadDates,
  saveDates,
  loadLang,
  saveLang,
  fill,
} from "./utils.js";
import { EXTRA } from "./extra.js";
import MouseField from "./components/MouseField.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Confetti from "./components/Confetti.jsx";
import SiteLinks from "./components/SiteLinks.jsx";
import HomePage from "./pages/HomePage.jsx";
import ChallengePage from "./pages/ChallengePage.jsx";

// صفحات کم‌استفاده‌تر فقط وقتی لازم شوند بارگذاری می‌شوند.
const LearnHome = lazy(() => import("./pages/LearnHome.jsx"));
const LearnPage = lazy(() => import("./pages/LearnPage.jsx"));
const GlossaryPage = lazy(() => import("./pages/GlossaryPage.jsx"));
const ExamplesPage = lazy(() => import("./pages/ExamplesPage.jsx"));
const ParentPage = lazy(() => import("./pages/ParentPage.jsx"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage.jsx"));

const NAV = {
  fa: { glossary: "واژه‌نامه", examples: "نمونه‌ها" },
  en: { glossary: "Glossary", examples: "Examples" },
};

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const [progress, setProgress] = useState(loadProgress);
  const [dates, setDates] = useState(loadDates);
  const [burst, setBurst] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const t = TEXT[lang];
  const E = EXTRA[lang];
  const N = NAV[lang];

  const doneCount = LESSON_KEYS.filter((key) => progress.includes(key)).length;
  const unlocked = doneCount === LESSON_KEYS.length;
  const percent = Math.round((doneCount / LESSON_KEYS.length) * 100);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveDates(dates);
  }, [dates]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.pageTitle;
  }, [lang, t]);

  function switchLang() {
    const next = lang === "fa" ? "en" : "fa";
    saveLang(next);
    setLang(next);
  }

  function toggle(key) {
    const wasDone = progress.includes(key);
    setProgress((prev) =>
      wasDone ? prev.filter((k) => k !== key) : [...prev, key]
    );
    setDates((prev) => {
      const next = { ...prev };
      if (wasDone) delete next[key];
      else next[key] = new Date().toISOString();
      return next;
    });
  }

  function resetAll() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setProgress([]);
    setDates({});
    setConfirmReset(false);
  }

  const shared = {
    lang,
    t,
    progress,
    dates,
    unlocked,
    confirmReset,
    onReset: resetAll,
    onToggle: toggle,
    onBurst: () => setBurst((n) => n + 1),
  };

  return (
    <>
      <MouseField />
      <ScrollProgress />

      <main className="container site-content">
        <div className="topbar">
          <nav className="main-nav">
            <NavLink to="/" end>{t.navHome}</NavLink>
            <NavLink to="/learn">{t.navLearn}</NavLink>
            <NavLink to="/glossary">{N.glossary}</NavLink>
            <NavLink to="/examples">{N.examples}</NavLink>
          </nav>
          <button className="lang-switch" onClick={switchLang}>
            {t.langButton}
          </button>
        </div>

        <Suspense fallback={<p className="muted">{E.loading}</p>}>
          <Routes>
            <Route path="/" element={<HomePage {...shared} />} />
            <Route path="/challenge/draw" element={<ChallengePage key="draw" tag="draw" {...shared} />} />
            <Route path="/challenge/fireworks" element={<ChallengePage key="fireworks" tag="fireworks" {...shared} />} />
            <Route path="/challenge/intro" element={<ChallengePage key="intro" tag="intro" {...shared} />} />
            <Route path="/learn" element={<LearnHome {...shared} />} />
            <Route path="/learn/:language" element={<LearnPage {...shared} />} />
            <Route path="/glossary" element={<GlossaryPage {...shared} />} />
            <Route path="/examples" element={<ExamplesPage {...shared} />} />
            <Route path="/parents" element={<ParentPage {...shared} />} />
            <Route path="/privacy" element={<PrivacyPage {...shared} />} />
            <Route path="*" element={<p className="card">{t.notFound}</p>} />
          </Routes>
        </Suspense>

        {burst > 0 && <Confetti key={burst} />}

        <footer>
          <div className="progress-label">
            {fill(t.progress, { done: doneCount, total: LESSON_KEYS.length })}
          </div>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${percent}%` }} />
          </div>
          <nav className="footer-nav no-print">
            <Link to="/parents">{E.parents}</Link>
            <Link to="/privacy">{E.privacy}</Link>
          </nav>
          <SiteLinks lang={lang} />
          <p className="muted footer-note">{t.saved}</p>
          <p className="muted footer-note">
            {lang === "fa"
              ? `© ${new Date().getFullYear()} تمامی حقوق این سایت متعلق به Aida Mirzababaei است.`
              : `© ${new Date().getFullYear()} All rights reserved by Aida Mirzababaei.`}
          </p>
        </footer>
      </main>
    </>
  );
}
