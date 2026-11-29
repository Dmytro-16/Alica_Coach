/* eslint-disable react-refresh/only-export-components */

import { useCookieConsent } from "./CookieConsentProvider";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../src/styles/cookie-banner.css";

function CookiePrefsPanel({ initialBooking, onSave, onClose }) {
  const { t } = useTranslation();
  const [bookingChecked, setBookingChecked] = useState(initialBooking);

  return (
    <>
      <p className="cookie-banner__text">
        <strong>{t("footer.manageCookies")}</strong>
      </p>
      <label className="cookie-banner__label">
        <input
          type="checkbox"
          checked={bookingChecked}
          onChange={(e) => setBookingChecked(e.target.checked)}
        />
        {t("cookieBanner.bookingOptIn")}
      </label>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="btn-rdv"
          onClick={() => onSave(bookingChecked)}
        >
          {t("cookieBanner.save")}
        </button>
        <button
          type="button"
          className="cookie-banner__btn-reject"
          onClick={onClose}
        >
          {t("cookieBanner.close")}
        </button>
      </div>
    </>
  );
}

export default function CookieBanner() {
  const { t } = useTranslation();
  const {
    needsBanner,
    prefsOpen,
    setPrefsOpen,
    consent,
    acceptAll,
    rejectAll,
    saveBooking,
  } = useCookieConsent();

  if (!needsBanner && !prefsOpen) {
    return null;
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-label={t("cookieBanner.dialogAria")}
    >
      <div className="cookie-banner__inner">
        <span className="cookie-banner__icon" aria-hidden="true">
          <i className="fa-solid fa-cookie-bite" />
        </span>
        <div>
          {prefsOpen ? (
            <CookiePrefsPanel
              key={consent?.ts ?? "no-consent"}
              initialBooking={consent?.booking ?? false}
              onSave={saveBooking}
              onClose={() => setPrefsOpen(false)}
            />
          ) : (
            <>
              <p className="cookie-banner__text">
                {t("cookieBanner.message")}{" "}
                <Link to="/politique-cookies">
                  {t("cookieBanner.learnMore")}
                </Link>
              </p>
              <div className="cookie-banner__actions">
                <button type="button" className="btn-rdv" onClick={acceptAll}>
                  {t("cookieBanner.acceptAll")}
                </button>
                <button
                  type="button"
                  className="cookie-banner__btn-reject"
                  onClick={rejectAll}
                >
                  {t("cookieBanner.rejectAll")}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}