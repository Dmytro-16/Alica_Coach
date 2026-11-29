import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../src/styles/not-found.css";

export default function Page404() {
  const { t } = useTranslation();

  return (
    <article className="legal-page not-found-page">
      <div className="not-found-card">
        <p className="not-found-eyebrow">{t("pages.notFound.eyebrow")}</p>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1 id="not-found-title">{t("pages.notFound.title")}</h1>
        <p className="not-found-text">{t("pages.notFound.text")}</p>
        <div className="not-found-actions">
          <Link to="/" className="not-found-cta">
            {t("common.backHome")}
          </Link>
          <div className="not-found-secondary">
            <Link to="/contact">{t("nav.contact")}</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
