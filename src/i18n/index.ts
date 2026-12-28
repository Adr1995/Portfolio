import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

void i18n.use(initReactI18next).init({
  lng: 'es',
  fallbackLng: 'en',
  supportedLngs: ['es', 'en'],
  defaultNS: 'common',
  resources: {
    es: { common: { app: { status: 'Base de la aplicación lista.' } } },
    en: { common: { app: { status: 'Application foundation is ready.' } } },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
