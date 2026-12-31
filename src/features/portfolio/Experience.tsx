import { Building2, CalendarDays } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';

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
      technologyKeys: [
        'experience.keapps.technologies.angular',
        'experience.keapps.technologies.typescript',
        'experience.keapps.technologies.rxjs',
        'experience.keapps.technologies.angularMaterial',
        'experience.keapps.technologies.scss',
        'experience.keapps.technologies.restApis',
        'experience.keapps.technologies.karmaJasmine',
        'experience.keapps.technologies.sonarqube',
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
        'experience.buscorepuestos.responsibilities.catalog',
        'experience.buscorepuestos.responsibilities.kommo',
        'experience.buscorepuestos.responsibilities.automation',
        'experience.buscorepuestos.responsibilities.airtable',
        'experience.buscorepuestos.responsibilities.collaboration',
      ],
      technologyKeys: [
        'experience.buscorepuestos.technologies.angular',
        'experience.buscorepuestos.technologies.typescript',
        'experience.buscorepuestos.technologies.node',
        'experience.buscorepuestos.technologies.mongodb',
        'experience.buscorepuestos.technologies.airtable',
        'experience.buscorepuestos.technologies.kommo',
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

        <div className="mt-7 divide-y divide-white/10 sm:mt-8">
          {experiences.map((experience, index) => (
            <article
              className={`${index === 0 ? 'pb-9 sm:pb-10' : 'py-9 sm:py-10'}`}
              key={experience.roleKey}
            >
              <header>
                <h3 className="text-xl font-semibold leading-tight text-[#F8FAFC] sm:text-2xl">
                  {t(experience.roleKey)}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <p className="flex items-center gap-2 text-sm font-medium leading-6 text-[#CBD5E1] sm:text-base">
                    <Building2 aria-hidden="true" className="shrink-0 text-[#A5F3FC]" size={16} />
                    <span>{t(experience.companyKey)}</span>
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 rounded-full bg-[#A5F3FC]/60 sm:block"
                  />
                  <p className="flex basis-full items-center gap-2 text-sm leading-6 text-[#CBD5E1] sm:basis-auto">
                    <CalendarDays
                      aria-hidden="true"
                      className="shrink-0 text-[#A5F3FC]"
                      size={16}
                    />
                    <time>{t(experience.periodKey)}</time>
                  </p>
                </div>
              </header>

              <div className="mt-6">
                <p className="max-w-3xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
                  {t(experience.descriptionKey)}
                </p>

                <h4 className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#A5F3FC]">
                  {t('experience.responsibilitiesLabel')}
                </h4>
                <ul className="mt-4 max-w-4xl space-y-3.5 text-[0.9375rem] leading-7 text-[#F8FAFC] sm:text-base">
                  {experience.responsibilityKeys.map((responsibilityKey) => (
                    <li className="relative pl-5" key={responsibilityKey}>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.72rem] h-1.5 w-1.5 rounded-full bg-[#A5F3FC]/80"
                      />
                      <Trans
                        components={{
                          strong: <strong className="font-semibold text-[#F8FAFC]" />,
                        }}
                        i18nKey={responsibilityKey}
                      />
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#CBD5E1]/75">
                    {t('experience.technologiesLabel')}
                  </p>
                  <ul
                    aria-label={t('experience.technologiesLabel')}
                    className="mt-3 flex flex-wrap gap-x-3 gap-y-2"
                  >
                    {experience.technologyKeys.map((technologyKey) => (
                      <li
                        className="rounded-md border border-white/10 px-2 py-1 text-xs leading-4 text-[#CBD5E1]"
                        key={technologyKey}
                      >
                        {t(technologyKey)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
