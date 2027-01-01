import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-7 sm:py-8">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
          <p className="font-medium text-[#F8FAFC]">{t('footer.identity')}</p>
          <p className="text-sm text-[#CBD5E1]">{t('footer.role')}</p>
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright', { currentYear })}</p>
          <p>{t('footer.technology')}</p>
        </div>
      </div>
    </footer>
  );
}
