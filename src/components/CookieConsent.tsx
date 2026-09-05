import { motion } from "framer-motion";
import { useEffect, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { disableAnalytics, enableAnalytics } from "../lib/analytics";
import { COOKIE_SETTINGS_EVENT } from "../lib/cookieConsentSettings";

type ConsentChoice = "accepted" | "rejected";

interface StoredConsent {
  choice: ConsentChoice;
  savedAt: number;
}

const CONSENT_STORAGE_KEY = "portfolio.analytics-consent.v1";
const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

const readStoredConsent = (): ConsentChoice | null => {
  try {
    const storedValue = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!storedValue) return null;

    const storedConsent = JSON.parse(storedValue) as StoredConsent;
    const isValidChoice =
      storedConsent.choice === "accepted" || storedConsent.choice === "rejected";
    const isCurrent = Date.now() - storedConsent.savedAt < CONSENT_MAX_AGE;

    if (isValidChoice && isCurrent) return storedConsent.choice;
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }

  return null;
};

const CookieConsent = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const [choice, setChoice] = useState<ConsentChoice | null>(readStoredConsent);
  const [isOpen, setIsOpen] = useState(() => choice === null);

  useEffect(() => {
    if (choice === "accepted") enableAnalytics();
    if (choice === "rejected") disableAnalytics();
  }, [choice]);

  useEffect(() => {
    const showSettings = () => setIsOpen(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, showSettings);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, showSettings);
  }, []);

  const saveChoice = (nextChoice: ConsentChoice) => {
    try {
      const storedConsent: StoredConsent = {
        choice: nextChoice,
        savedAt: Date.now(),
      };
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify(storedConsent)
      );
    } catch {
      // The choice still applies to the current page when storage is unavailable.
    }

    setChoice(nextChoice);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  const buttonClassName =
    "min-w-36 rounded-full border border-[var(--color-accent-yellow)] bg-transparent px-5 py-2 text-sm font-semibold text-yellow-500 transition-colors hover:bg-[var(--color-card-accent-fade)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-yellow)]";

  return (
    <motion.aside
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-4xl rounded-3xl border border-[var(--color-navigation-border)] bg-[var(--color-theme-toast-background)] p-5 text-left shadow-[0_12px_40px_var(--color-navigation-shadow)] backdrop-blur-xl sm:p-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="grid items-end gap-5 md:grid-cols-[1fr_auto]">
        <div>
          <h2 id={titleId} className="star-wars-font text-lg sm:text-xl">
            {t("cookies.title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {t("cookies.description")}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {t("cookies.details")} {t("cookies.choiceDuration")}{" "}
            <a
              className="underline underline-offset-2 hover:text-slate-100"
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("cookies.googlePrivacy")}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className={buttonClassName}
            onClick={() => saveChoice("rejected")}
          >
            {t("cookies.reject")}
          </button>
          <button
            type="button"
            className={buttonClassName}
            onClick={() => saveChoice("accepted")}
          >
            {t("cookies.accept")}
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export default CookieConsent;
