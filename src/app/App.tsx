import { useTranslation } from 'react-i18next';
import { Header } from '../features/portfolio/Header';
import { Hero } from '../features/portfolio/Hero';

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
      </main>
    </div>
  );
}
