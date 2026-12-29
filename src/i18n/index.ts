import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

void i18n.use(initReactI18next).init({
  lng: 'es',
  fallbackLng: 'en',
  supportedLngs: ['es', 'en'],
  defaultNS: 'common',
  resources: {
    es: {
      common: {
        accessibility: { skipToContent: 'Saltar al contenido' },
        header: {
          identity: 'Adrián A. H.',
          navigationLabel: 'Navegación principal',
          languageLabel: 'Seleccionar idioma',
          openMenu: 'Abrir menú de navegación',
          closeMenu: 'Cerrar menú de navegación',
          links: {
            about: 'Sobre mí',
            experience: 'Experiencia',
            projects: 'Proyectos',
            skills: 'Habilidades',
            contact: 'Contacto',
          },
        },
        hero: {
          eyebrow: 'Desarrollo frontend',
          title: 'Angular Frontend Developer',
          description:
            'Desarrollador Frontend con más de 4 años de experiencia trabajando con Angular y TypeScript. Actualmente ampliando mis conocimientos en React.',
          projectsCta: 'Explorar proyectos',
          contactCta: 'Hablemos',
          location: 'Gran Canaria, España',
        },
      },
    },
    en: {
      common: {
        accessibility: { skipToContent: 'Skip to content' },
        header: {
          identity: 'Adrián A. H.',
          navigationLabel: 'Primary navigation',
          languageLabel: 'Select language',
          openMenu: 'Open navigation menu',
          closeMenu: 'Close navigation menu',
          links: {
            about: 'About',
            experience: 'Experience',
            projects: 'Projects',
            skills: 'Skills',
            contact: 'Contact',
          },
        },
        hero: {
          eyebrow: 'Frontend development',
          title: 'Angular Frontend Developer',
          description:
            'Frontend Developer with over 4 years of experience building web applications with Angular and TypeScript. Currently expanding my knowledge of React.',
          projectsCta: 'Explore projects',
          contactCta: 'Get in touch',
          location: 'Gran Canaria, Spain',
        },
      },
    },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
