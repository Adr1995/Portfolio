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
        experience: {
          eyebrow: 'Experiencia profesional',
          title: 'Trayectoria profesional',
          keapps: {
            role: 'Frontend Developer',
            company: 'KEAPPS · Proyecto para Indra / Banco Santander',
            period: 'septiembre de 2024 – julio de 2026',
            description:
              'Desarrollo frontend en Angular para una aplicación corporativa del sector bancario. A los pocos meses de incorporarme, asumí la responsabilidad del desarrollo frontend del proyecto.',
            responsibilities: {
              modules:
                'Desarrollo de nuevos módulos, componentes y funcionalidades con Angular y TypeScript.',
              forms:
                'Implementación de formularios reactivos complejos, validaciones y flujos de aprobación.',
              adminPanel:
                'Desarrollo de un panel administrativo para la gestión de formularios dinámicos, uno de los retos técnicos más importantes del proyecto.',
              integrations:
                'Integración con APIs REST, gestión de archivos y tratamiento de errores.',
              quality: 'Atención a la mantenibilidad, calidad del código y pruebas automatizadas.',
            },
          },
          buscorepuestos: {
            role: 'Full Stack Developer',
            company: 'Buscorepuestos',
            period: 'enero de 2022 – agosto de 2024',
            description:
              'Desarrollo de aplicaciones web participando tanto en el frontend como en el backend. Además de las tareas técnicas, mantenía contacto habitual con los responsables del negocio y los equipos de ventas para resolver dudas, entender sus necesidades y proponer mejoras.',
            responsibilities: {
              frontend:
                'Desarrollo y rediseño completo del frontend de la plataforma utilizando Angular.',
              backend: 'Incorporación progresiva al desarrollo backend con Node.js y MongoDB.',
              kommo:
                'Migración y configuración de Kommo como herramienta centralizada de comunicación para el equipo comercial.',
              automation:
                'Creación, junto al CEO, de automatizaciones y bots para recopilar información de clientes antes de preparar presupuestos.',
              airtable:
                'Desarrollo de scripts personalizados en Airtable para automatizar tareas y facilitar la gestión de pedidos.',
              collaboration:
                'Colaboración en la definición de requisitos, resolución de incidencias y coordinación de tareas con otros desarrolladores.',
            },
          },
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
        experience: {
          eyebrow: 'Professional experience',
          title: 'Professional Experience',
          keapps: {
            role: 'Frontend Developer',
            company: 'KEAPPS · Indra / Banco Santander project',
            period: 'September 2024 – July 2026',
            description:
              'Frontend development with Angular for a corporate application in the banking sector. A few months after joining, I took responsibility for the project frontend development.',
            responsibilities: {
              modules:
                'Development of new modules, components and features with Angular and TypeScript.',
              forms:
                'Implementation of complex reactive forms, validation rules and approval workflows.',
              adminPanel:
                'Development of an administrative panel for managing dynamic forms, one of the project’s most important technical challenges.',
              integrations: 'Integration with REST APIs, file management and error handling.',
              quality: 'Focus on maintainability, code quality and automated testing.',
            },
          },
          buscorepuestos: {
            role: 'Full Stack Developer',
            company: 'Buscorepuestos',
            period: 'January 2022 – August 2024',
            description:
              'Development of web applications across both frontend and backend. Alongside technical work, I regularly worked with business leaders and sales teams to resolve questions, understand their needs and propose improvements.',
            responsibilities: {
              frontend: 'Development and complete redesign of the platform frontend using Angular.',
              backend: 'Progressive involvement in backend development with Node.js and MongoDB.',
              kommo:
                'Migration and configuration of Kommo as a centralised communication tool for the sales team.',
              automation:
                'Creation, together with the CEO, of automations and bots to collect customer information before preparing quotations.',
              airtable:
                'Development of custom Airtable scripts to automate tasks and simplify order management.',
              collaboration:
                'Collaboration on requirements definition, issue resolution and task coordination with other developers.',
            },
          },
        },
      },
    },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
