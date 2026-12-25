import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en.json";

// English is bundled; other languages can be added next to it.
void i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
