import { useTranslation } from 'react-i18next';

export function App() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-gray-900 px-6 py-12 text-slate-50">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-slate-300">{t('app.status')}</p>
      </div>
    </main>
  );
}
