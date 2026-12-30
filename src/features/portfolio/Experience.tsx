import { Building2, CalendarDays } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Experience() {
  const { t } = useTranslation();

  const experiences = [
    {
      roleKey: 'experience.keapps.role',
      companyKey: 'experience.keapps.company',
      periodKey: 'experience.keapps.period',
      descriptionKey: 'experience.keapps.description',
      responsibilityKeys: [
        'experience.keapps.responsibilities.modules',
        'experience.keapps.responsibilities.forms',
        'experience.keapps.responsibilities.adminPanel',
        'experience.keapps.responsibilities.integrations',
        'experience.keapps.responsibilities.quality',
      ],
    },
    {
      roleKey: 'experience.buscorepuestos.role',
      companyKey: 'experience.buscorepuestos.company',
      periodKey: 'experience.buscorepuestos.period',
      descriptionKey: 'experience.buscorepuestos.description',
      responsibilityKeys: [
        'experience.buscorepuestos.responsibilities.frontend',
        'experience.buscorepuestos.responsibilities.backend',
        'experience.buscorepuestos.responsibilities.kommo',
        'experience.buscorepuestos.responsibilities.automation',
        'experience.buscorepuestos.responsibilities.airtable',
        'experience.buscorepuestos.responsibilities.collaboration',
      ],
    },
  ] as const;

  return (
    <section
      aria-labelledby="experience-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
      id="experience"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
            {t('experience.eyebrow')}
          </p>
          <h2
            className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
            id="experience-heading"
          >
            {t('experience.title')}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10 lg:mt-16">
          {experiences.map((experience) => (
            <article className="py-9 sm:py-10" key={experience.roleKey}>
              <header className="grid gap-4 sm:grid-cols-[minmax(10rem,0.8fr)_minmax(14rem,1.2fr)_auto] sm:items-start sm:gap-6">
                <h3 className="text-xl font-semibold leading-snug text-[#F8FAFC] sm:text-2xl">
                  {t(experience.roleKey)}
                </h3>
                <p className="flex items-start gap-2 text-sm font-medium text-[#CBD5E1] sm:text-base">
                  <Building2
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#A5F3FC]"
                    size={16}
                  />
                  <span>{t(experience.companyKey)}</span>
                </p>
                <p className="flex items-start gap-2 text-sm text-[#CBD5E1] sm:justify-end sm:text-right">
                  <CalendarDays
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#A5F3FC]"
                    size={16}
                  />
                  <time>{t(experience.periodKey)}</time>
                </p>
              </header>

              <div className="mt-6">
                <p className="max-w-3xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
                  {t(experience.descriptionKey)}
                </p>
                <ul className="mt-6 grid gap-3 text-sm leading-6 text-[#F8FAFC] sm:grid-cols-2 sm:gap-x-8 sm:text-base">
                  {experience.responsibilityKeys.map((responsibilityKey) => (
                    <li className="flex gap-3" key={responsibilityKey}>
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A5F3FC]"
                      />
                      <span>{t(responsibilityKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
