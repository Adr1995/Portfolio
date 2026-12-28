# AGENTS.md

## 1. Project overview

- Portfolio web personal de un desarrollador Frontend. Presenta mi experiencia profesional, proyectos, conocimientos técnicos y evolución como desarrollador.
- Aplicación React con TypeScript.
- Identidad visual Midnight Blue, con modo oscuro.
- Idiomas previstos: español e inglés.
- No inventar nombre, experiencia, empresas, proyectos ni otros datos del propietario.

## 2. Technology stack

Versiones declaradas en `package.json` (rangos `^`); `package-lock.json` fija la resolución instalada:

- React `19.3.1`, React DOM `19.3.1`, TypeScript `6.0.3`, Vite `8.4.6`, `@vitejs/plugin-react` `6.4.0`.
- Tailwind CSS y `@tailwindcss/vite` `4.3.5`.
- Framer Motion `15.0.3`, Lucide React `1.96.0`, i18next `27.2.17`, react-i18next `18.0.5`.
- ESLint `10.17.0`, `typescript-eslint` `8.77.0`, Prettier `3.10.3`.
- Vitest `5.1.2`, React Testing Library `16.3.3`, jest-dom `8.0.0`, user-event `14.6.15`, jsdom `29.1.1`.
- Playwright `@playwright/test` `1.66.1`.

React Router no está instalado; no añadirlo para la landing de una sola ruta sin una necesidad concreta. El entorno de desarrollo usa Node `22.24.0` y npm `11.3.0`.

## 3. Project architecture

- `src/main.tsx`: punto de entrada React; importa i18n y estilos globales.
- `src/app/`: raíz de la aplicación y su prueba inicial.
- `src/components/`: componentes compartidos (por ahora vacío).
- `src/features/portfolio/`: funcionalidad del portfolio (por ahora vacía).
- `src/data/`: datos separados de la presentación (por ahora vacío).
- `src/hooks/`: hooks compartidos (por ahora vacío).
- `src/types/`: tipos compartidos (por ahora vacío).
- `src/utils/`: utilidades puras compartidas (por ahora vacío).
- `src/i18n/`: inicialización y recursos de traducción actuales.
- `src/styles/`: estilos globales y entrada de Tailwind.
- `src/test/`: configuración de Vitest y Testing Library.
- `e2e/`: pruebas de navegador con Playwright.
- En la raíz: `index.html`, configuraciones de Vite, TypeScript, ESLint, Prettier y Playwright, además de `package.json` y su lockfile.

## 4. Coding conventions

- Mantener TypeScript en modo `strict`; resolver errores de tipos y evitar `any`.
- Usar componentes funcionales, pequeños y reutilizables cuando tenga sentido.
- Crear hooks personalizados solo cuando encapsulen lógica reutilizable.
- Separar presentación, lógica y datos; usar nombres descriptivos.
- Mantener el código legible, evitar duplicaciones y no añadir abstracciones sin necesidad.
- Cuidar semántica HTML, navegación por teclado y nombres accesibles.

## 5. Styling and design

Usar la paleta Midnight Blue como referencia:

| Token          | Color     |
| -------------- | --------- |
| Background     | `#111827` |
| Surface        | `#1F2937` |
| Cards          | `#263449` |
| Accent         | `#A5F3FC` |
| Primary text   | `#F8FAFC` |
| Secondary text | `#CBD5E1` |

Mantener consistencia, contraste suficiente, diseño responsive y animaciones discretas. Tailwind está configurado con su plugin de Vite y `@import 'tailwindcss'` en `src/styles/index.css`.

## 6. Internationalization

- Usar i18next y react-i18next; los idiomas configurados son español (`es`) e inglés (`en`).
- No escribir texto visible directamente en componentes: usar claves de traducción.
- Los recursos iniciales están en `src/i18n/index.ts`; al crecer, organizarlos por idioma y namespace sin duplicar claves innecesariamente.

## 7. Testing and quality

Ejecutar desde PowerShell con `npm.cmd` (en este entorno `npm.ps1` está bloqueado):

- Desarrollo: `npm.cmd run dev`
- Build de producción, que también ejecuta `tsc -b`: `npm.cmd run build`
- Type-check por separado: `npm.cmd exec -- tsc -b`
- Lint: `npm.cmd run lint`
- Formato: `npm.cmd run format:check`; aplicar formato con `npm.cmd run format`
- Tests unitarios: `npm.cmd test`; modo watch: `npm.cmd run test:watch`
- E2E: `npm.cmd run test:e2e` (Playwright usa Chromium y levanta Vite en el puerto `4173`).

No afirmar que una comprobación pasó sin ejecutarla. Añadir o ejecutar las pruebas pertinentes al cambio; si una herramienta no puede completarse, indicar el motivo.

## 8. Development workflow

- Trabajar por fases y no empezar una fase nueva sin autorización del usuario.
- Analizar archivos y configuración reales antes de cambiar el proyecto.
- Explicar brevemente las decisiones técnicas importantes.
- Ejecutar las comprobaciones pertinentes tras cada cambio.
- Justificar y limitar cualquier dependencia nueva.
- Explicar el motivo antes de modificar configuración existente.
- No inventar información profesional ni experiencia del propietario.

## 9. Definition of done

Una tarea está terminada cuando cumple su objetivo, no introduce errores de TypeScript, ESLint no reporta errores, pasan las pruebas pertinentes, respeta la identidad visual y no añade código innecesario. Si una comprobación no aplica o no se puede ejecutar, dejar constancia.
