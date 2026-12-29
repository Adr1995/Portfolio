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
        about: {
          eyebrow: 'Sobre mí',
          title: 'Entender el problema antes de resolverlo',
          descriptionPrimary:
            'Mi trayectoria profesional comenzó en una startup, donde fui ampliando progresivamente mis responsabilidades más allá del desarrollo frontend, participando también en tareas de backend, coordinación y gestión de proyectos.',
          descriptionSecondary:
            'Posteriormente, me incorporé a un proyecto para el Banco Santander, donde asumí la responsabilidad del frontend, trabajando con Angular en aplicaciones corporativas y soluciones de cierta complejidad.',
          descriptionTertiary:
            'Me interesa comprender las necesidades reales detrás de cada proyecto, analizar los requisitos y colaborar en la búsqueda de soluciones que respondan al problema, no únicamente a lo que inicialmente se plantea. Creo que entender el contexto y el propósito de lo que se desarrolla es tan importante como la propia implementación.',
          experienceLabel: 'Experiencia en desarrollo frontend',
          experienceValue: '4+ años',
          focusAngular: 'Angular y TypeScript',
          focusCorporate: 'Aplicaciones web corporativas',
          focusGrowth: 'Calidad del código y aprendizaje continuo',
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
        about: {
          eyebrow: 'About',
          title: 'Understanding the Problem Before Solving It',
          descriptionPrimary:
            'My professional journey began at a startup, where I gradually took on responsibilities beyond frontend development, also getting involved in backend tasks, coordination and project management.',
          descriptionSecondary:
            'Later, I joined a project for Banco Santander, where I took responsibility for frontend development, working with Angular on corporate applications and complex solutions.',
          descriptionTertiary:
            "I'm interested in understanding the real needs behind each project, analysing requirements and contributing to solutions that address the actual problem, rather than simply implementing what was initially requested. I believe understanding the context and purpose behind what we build is just as important as the implementation itself.",
          experienceLabel: 'Frontend development experience',
          experienceValue: '4+ years',
          focusAngular: 'Angular and TypeScript',
          focusCorporate: 'Corporate web applications',
          focusGrowth: 'Code quality and continuous learning',
        },
      },
    },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
