import { Link } from "react-router-dom";
import { EXTRA } from "../extra.js";

export default function PrivacyPage({ lang, t }) {
  const E = EXTRA[lang];
  return (
    <>
      <h1 className="page-title">{E.privacyTitle}</h1>
      <Link className="small back-link" to="/">{t.backHome}</Link>
      <section className="card privacy">
        {E.privacyBody.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>
    </>
  );
}
