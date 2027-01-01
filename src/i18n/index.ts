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
        projects: {
          eyebrow: 'Proyectos',
          title: 'Proyectos personales',
          description:
            'Estoy trabajando en nuevos proyectos para poner en práctica mis conocimientos, explorar tecnologías y afrontar distintos retos de desarrollo.',
          emptyState: 'Próximamente, nuevos proyectos.',
        },
        skills: {
          eyebrow: 'Habilidades',
          title: 'Tecnologías y herramientas',
          description:
            'Herramientas que utilizo en el desarrollo profesional y tecnologías que estoy ampliando actualmente.',
          groups: {
            frontend: 'Frontend',
            backend: 'Backend y datos',
            testing: 'Testing y calidad de código',
            tools: 'Herramientas y aprendizaje actual',
          },
          coreLabel: 'Fortaleza principal',
          learningLabel: 'Aprendiendo',
          basicLabel: 'Experiencia básica',
          items: {
            angular: 'Angular',
            typescript: 'TypeScript',
            javascript: 'JavaScript',
            rxjs: 'RxJS',
            html: 'HTML',
            css: 'CSS / SCSS',
            angularMaterial: 'Angular Material',
            reactiveForms: 'Reactive Forms',
            node: 'Node.js',
            mongodb: 'MongoDB',
            restApis: 'REST APIs',
            karma: 'Karma',
            jasmine: 'Jasmine',
            sonarqube: 'SonarQube',
            playwright: 'Playwright',
            git: 'Git',
            github: 'GitHub',
            jira: 'Jira',
            jenkins: 'Jenkins',
            react: 'React',
            tailwind: 'Tailwind CSS',
          },
        },
        contact: {
          eyebrow: 'Contacto',
          title: '¿Hablamos?',
          description:
            'Me interesa conocer nuevos proyectos y oportunidades profesionales. Si crees que mi perfil puede encajar, estaré encantado de conversar.',
          emailCta: 'Enviar un correo',
          linkedin: 'LinkedIn',
          github: 'GitHub',
        },
        footer: {
          identity: 'Adrián A. H.',
          role: 'Frontend Developer',
          copyright: '© {{currentYear}} Adrián A. H.',
          technology: 'Hecho con React y TypeScript',
        },
        experience: {
          eyebrow: 'Experiencia profesional',
          title: 'Trayectoria',
          responsibilitiesLabel: 'Responsabilidades y aportaciones',
          technologiesLabel: 'Tecnologías',
          keapps: {
            role: 'Frontend Developer',
            company: 'KEAPPS · Proyecto para Indra / Banco Santander',
            period: 'septiembre de 2024 – julio de 2026',
            description:
              'Desarrollo frontend de una aplicación corporativa del sector bancario con Angular. A los pocos meses de incorporarme, pasé a liderar todo el desarrollo frontend del proyecto.',
            responsibilities: {
              modules:
                'Desarrollo de nuevos módulos, componentes y funcionalidades con <strong>Angular y TypeScript</strong>.',
              forms:
                'Implementación de <strong>formularios reactivos complejos</strong>, validaciones y flujos de aprobación.',
              adminPanel:
                'Desarrollo de un <strong>panel administrativo</strong> para la gestión de formularios dinámicos.',
              integrations:
                'Integración con <strong>APIs REST</strong>, gestión de archivos y tratamiento de errores.',
              quality:
                'Atención a la mantenibilidad, calidad del código y <strong>pruebas automatizadas</strong>.',
            },
            technologies: {
              angular: 'Angular 15+',
              typescript: 'TypeScript',
              rxjs: 'RxJS',
              angularMaterial: 'Angular Material',
              scss: 'SCSS',
              restApis: 'REST APIs',
              karmaJasmine: 'Karma/Jasmine',
              sonarqube: 'SonarQube',
            },
          },
          buscorepuestos: {
            role: 'Full Stack Developer',
            company: 'Buscorepuestos',
            period: 'enero de 2022 – agosto de 2024',
            description:
              'Participé en el desarrollo y evolución de la plataforma, trabajando tanto en el frontend como en el backend. También colaboré directamente con los responsables del negocio y los equipos de ventas para resolver dudas, comprender sus necesidades y proponer mejoras.',
            responsibilities: {
              frontend:
                'Desarrollo y rediseño completo del frontend de la plataforma utilizando <strong>Angular</strong>.',
              backend:
                'Desarrollo backend con <strong>Node.js</strong> y <strong>MongoDB</strong>.',
              catalog:
                'Integración, junto con otro desarrollador, de la API de un proveedor con un <strong>catálogo de aproximadamente 500.000 productos</strong>. Mantenimiento de la información en MongoDB y comprobaciones bajo demanda para verificar disponibilidad y detectar cambios en los productos, optimizando las consultas al proveedor.',
              kommo:
                'Migración de Sirena a <strong>Kommo</strong> y configuración de la herramienta para centralizar las comunicaciones del equipo comercial.',
              automation:
                'Creación, junto al CEO, de <strong>automatizaciones y bots</strong> para recopilar información de clientes antes de preparar presupuestos.',
              airtable:
                'Desarrollo de scripts personalizados en <strong>Airtable</strong> para automatizar tareas y facilitar la gestión de pedidos.',
              collaboration:
                'Colaboración en la definición de requisitos, resolución de incidencias y coordinación de tareas con otros desarrolladores.',
            },
            technologies: {
              angular: 'Angular',
              typescript: 'TypeScript',
              node: 'Node.js',
              mongodb: 'MongoDB',
              airtable: 'Airtable',
              kommo: 'Kommo',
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
        projects: {
          eyebrow: 'Projects',
          title: 'Personal Projects',
          description:
            "I'm working on new projects to put my skills into practice, explore technologies and tackle different development challenges.",
          emptyState: 'New projects coming soon.',
        },
        skills: {
          eyebrow: 'Skills',
          title: 'Technologies and Tools',
          description:
            'Tools I use in professional development and technologies I am expanding my knowledge in.',
          groups: {
            frontend: 'Frontend',
            backend: 'Backend and Data',
            testing: 'Testing and Code Quality',
            tools: 'Tools and Current Learning',
          },
          coreLabel: 'Core strength',
          learningLabel: 'Learning',
          basicLabel: 'Basic experience',
          items: {
            angular: 'Angular',
            typescript: 'TypeScript',
            javascript: 'JavaScript',
            rxjs: 'RxJS',
            html: 'HTML',
            css: 'CSS / SCSS',
            angularMaterial: 'Angular Material',
            reactiveForms: 'Reactive Forms',
            node: 'Node.js',
            mongodb: 'MongoDB',
            restApis: 'REST APIs',
            karma: 'Karma',
            jasmine: 'Jasmine',
            sonarqube: 'SonarQube',
            playwright: 'Playwright',
            git: 'Git',
            github: 'GitHub',
            jira: 'Jira',
            jenkins: 'Jenkins',
            react: 'React',
            tailwind: 'Tailwind CSS',
          },
        },
        contact: {
          eyebrow: 'Contact',
          title: "Let's talk",
          description:
            "I'm always interested in exploring new projects and professional opportunities. If you think my profile could be a good fit, I'd be happy to connect.",
          emailCta: 'Email me',
          linkedin: 'LinkedIn',
          github: 'GitHub',
        },
        footer: {
          identity: 'Adrián A. H.',
          role: 'Frontend Developer',
          copyright: '© {{currentYear}} Adrián A. H.',
          technology: 'Built with React and TypeScript',
        },
        experience: {
          eyebrow: 'Professional experience',
          title: 'Career History',
          responsibilitiesLabel: 'Responsibilities and contributions',
          technologiesLabel: 'Technologies',
          keapps: {
            role: 'Frontend Developer',
            company: 'KEAPPS · Indra / Banco Santander project',
            period: 'September 2024 – July 2026',
            description:
              'Frontend development for a corporate banking application using Angular. A few months after joining, I took the lead on all frontend development for the project.',
            responsibilities: {
              modules:
                'Development of new modules, components and features with <strong>Angular and TypeScript</strong>.',
              forms:
                'Implementation of <strong>complex reactive forms</strong>, validation rules and approval workflows.',
              adminPanel:
                'Development of an <strong>administrative panel</strong> for managing dynamic forms.',
              integrations:
                'Integration with <strong>REST APIs</strong>, file management and error handling.',
              quality:
                'Focus on maintainability, code quality and <strong>automated testing</strong>.',
            },
            technologies: {
              angular: 'Angular 15+',
              typescript: 'TypeScript',
              rxjs: 'RxJS',
              angularMaterial: 'Angular Material',
              scss: 'SCSS',
              restApis: 'REST APIs',
              karmaJasmine: 'Karma/Jasmine',
              sonarqube: 'SonarQube',
            },
          },
          buscorepuestos: {
            role: 'Full Stack Developer',
            company: 'Buscorepuestos',
            period: 'January 2022 – August 2024',
            description:
              'I contributed to the development and evolution of the platform, working across both frontend and backend. I also worked directly with business stakeholders and sales teams to answer questions, understand their needs and suggest improvements.',
            responsibilities: {
              frontend:
                'Development and complete redesign of the platform frontend using <strong>Angular</strong>.',
              backend:
                'Backend development with <strong>Node.js</strong> and <strong>MongoDB</strong>.',
              catalog:
                'Together with another developer, I integrated a provider API with a <strong>catalog of approximately 500,000 products</strong>. I maintained the information in MongoDB and performed on-demand checks to verify availability and detect product changes, optimising queries to the provider.',
              kommo:
                'Migrated from Sirena to <strong>Kommo</strong> and configured the tool to centralise communications for the sales team.',
              automation:
                'Created, together with the CEO, <strong>automations and bots</strong> to collect customer information before preparing quotations.',
              airtable:
                'Development of custom <strong>Airtable</strong> scripts to automate tasks and simplify order management.',
              collaboration:
                'Collaborated on requirements definition, issue resolution and task coordination with other developers.',
            },
            technologies: {
              angular: 'Angular',
              typescript: 'TypeScript',
              node: 'Node.js',
              mongodb: 'MongoDB',
              airtable: 'Airtable',
              kommo: 'Kommo',
            },
          },
        },
      },
    },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
