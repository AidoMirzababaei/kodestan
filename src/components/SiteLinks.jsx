import { GITHUB_URL, EMAIL } from "../config.js";

const LABELS = {
  fa: { github: "گیت‌هاب", email: "ایمیل" },
  en: { github: "GitHub", email: "Email" },
};

export default function SiteLinks({ lang }) {
  const L = LABELS[lang];
  return (
    <div className="site-links">
      <div className="site-link-row">
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="site-link">
          {L.github}
        </a>
        <a href={`mailto:${EMAIL}`} className="site-link">
          {L.email}: {EMAIL}
        </a>
      </div>
    </div>
  );
}
