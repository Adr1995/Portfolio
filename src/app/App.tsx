import { useTranslation } from 'react-i18next';
import { About } from '../features/portfolio/About';
import { Experience } from '../features/portfolio/Experience';
import { Projects } from '../features/portfolio/Projects';
import { Skills } from '../features/portfolio/Skills';
import { Header } from '../features/portfolio/Header';
import { Hero } from '../features/portfolio/Hero';
import { Contact } from '../features/portfolio/Contact';
import { Footer } from '../features/portfolio/Footer';

export function App() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#111827] text-[#F8FAFC]">
      <a className="skip-link" href="#main-content">
        {t('accessibility.skipToContent')}
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
