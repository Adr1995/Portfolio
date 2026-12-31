import { useTranslation } from 'react-i18next';

export function Projects() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="projects-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
      id="projects"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(22rem,1.2fr)] lg:items-end lg:gap-16">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
              {t('projects.eyebrow')}
            </p>
            <h2
              className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
              id="projects-heading"
            >
              {t('projects.title')}
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8 lg:justify-self-end">
            {t('projects.description')}
          </p>
        </div>

        <div className="mt-10 border-y border-white/10 py-6 sm:mt-12 sm:py-7">
          <p className="flex items-center gap-3 text-sm font-medium text-[#CBD5E1] sm:text-base">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full border border-[#A5F3FC] bg-[#A5F3FC]/20"
            />
            {t('projects.emptyState')}
          </p>
        </div>
      </div>
    </section>
  );
}
