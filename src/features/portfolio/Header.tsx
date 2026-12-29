import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const navigation = [
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'contact', href: '#contact' },
] as const;

export function Header() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const changeLanguage = (language: 'es' | 'en') => {
    void i18n.changeLanguage(language);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-[#111827]/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          className="text-sm font-semibold tracking-wide text-[#F8FAFC] transition-colors hover:text-[#A5F3FC]"
          href="#top"
          onClick={() => setMenuOpen(false)}
        >
          {t('header.identity')}
        </a>

        <button
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
          className="rounded-lg p-2 text-[#CBD5E1] outline-none transition-colors hover:bg-white/5 hover:text-[#F8FAFC] focus-visible:ring-2 focus-visible:ring-[#A5F3FC] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>

        <nav
          aria-label={t('header.navigationLabel')}
          className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-[#111827] px-5 pb-5 pt-2 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
          id="primary-navigation"
        >
          {navigation.map(({ key, href }) => (
            <a
              className="rounded-md px-2 py-2 text-sm text-[#CBD5E1] outline-none transition-colors hover:text-[#A5F3FC] focus-visible:ring-2 focus-visible:ring-[#A5F3FC] md:px-0"
              href={href}
              key={key}
              onClick={() => setMenuOpen(false)}
            >
              {t(`header.links.${key}`)}
            </a>
          ))}
          <div
            aria-label={t('header.languageLabel')}
            className="mt-2 flex items-center gap-1 border-t border-white/10 pt-3 md:mt-0 md:border-0 md:pt-0"
            role="group"
          >
            {(['es', 'en'] as const).map((language) => (
              <button
                aria-pressed={i18n.resolvedLanguage === language}
                className={`rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wide outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#A5F3FC] ${i18n.resolvedLanguage === language ? 'text-[#A5F3FC]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}`}
                key={language}
                onClick={() => changeLanguage(language)}
                type="button"
              >
                {language}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
