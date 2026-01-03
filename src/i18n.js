import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";


import menuEn from "./locales/en/menu.json";
import menuHi from "./locales/hi/menu.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { menu: menuEn },
      hi: { menu: menuHi },
    },
    fallbackLng: "en",
    ns: ["menu"],
    defaultNS: "menu",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
