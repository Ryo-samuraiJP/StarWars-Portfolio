import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import cs from "./locales/cs.json";

export const supportedLanguages = ["en", "cs"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

const storedLanguage = localStorage.getItem("portfolio-language");
const browserLanguage = navigator.language.toLowerCase().startsWith("cs")
  ? "cs"
  : "en";
const initialLanguage = supportedLanguages.includes(
  storedLanguage as SupportedLanguage
)
  ? (storedLanguage as SupportedLanguage)
  : browserLanguage;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    cs: { translation: cs },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnNull: false,
});

i18n.on("languageChanged", (language) => {
  localStorage.setItem("portfolio-language", language);
  document.documentElement.lang = language;
});

document.documentElement.lang = initialLanguage;

export default i18n;
