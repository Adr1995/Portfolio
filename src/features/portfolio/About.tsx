import { useTranslation } from 'react-i18next';

export function About() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="about-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
      id="about"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-center lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
            {t('about.eyebrow')}
          </p>
          <h2
            className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
            id="about-heading"
          >
            {t('about.title')}
          </h2>
          <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
            <p>{t('about.descriptionPrimary')}</p>
            <p>{t('about.descriptionSecondary')}</p>
            <p>{t('about.descriptionTertiary')}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1F2937] p-6 sm:p-8">
          <dl>
            <div className="border-b border-white/10 pb-6">
              <dt className="text-sm text-[#CBD5E1]">{t('about.experienceLabel')}</dt>
              <dd className="mt-2 text-5xl font-semibold tracking-tighter text-[#A5F3FC]">
                {t('about.experienceValue')}
              </dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-4 text-sm leading-6 text-[#F8FAFC] sm:text-base">
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5F3FC]"
              />
              <span>{t('about.focusAngular')}</span>
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5F3FC]"
              />
              <span>{t('about.focusCorporate')}</span>
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5F3FC]"
              />
              <span>{t('about.focusGrowth')}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
