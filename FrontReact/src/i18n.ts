
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Home": "Home",
      "Students": "Students",
      "Training": "Training",
      "Placement": "Placement",
      "Fees": "Fees",
      "Schedule": "Schedule",
      "Reports": "Reports",
      "Settings": "Settings",
      "Theme": "Theme",
      "Language": "Language",
      "DarkTheme": "Theme: Dark (Arya Purple)",
      "LightTheme": "Theme: Light (Saga Orange)",
      "English": "English",
      "Marathi": "Marathi"
    }
  },
  mr: {
    translation: {
      "Home": "मुख्यपृष्ठ",
      "Students": "विद्यार्थी",
      "Training": "प्रशिक्षण",
      "Placement": "प्लेसमेंट",
      "Fees": "शुल्क",
      "Schedule": "वेळापत्रक",
      "Reports": "अहवाल",
      "Settings": "सेटिंग्ज",
      "Theme": "थीम",
      "Language": "भाषा",
      "DarkTheme": "थीम: गडद (Arya Purple)",
      "LightTheme": "थीम: फिकट (Saga Orange)",
      "English": "इंग्रजी",
      "Marathi": "मराठी"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
