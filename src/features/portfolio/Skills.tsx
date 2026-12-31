import { Braces, Database, ShieldCheck, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const skillGroups = [
  {
    titleKey: 'skills.groups.frontend',
    icon: Braces,
    skills: [
      { key: 'angular', emphasis: 'core' },
      { key: 'typescript', emphasis: 'core' },
      { key: 'javascript' },
      { key: 'rxjs' },
      { key: 'html' },
      { key: 'css' },
      { key: 'angularMaterial' },
      { key: 'reactiveForms' },
    ],
  },
  {
    titleKey: 'skills.groups.backend',
    icon: Database,
    skills: [{ key: 'node' }, { key: 'mongodb' }, { key: 'restApis' }],
  },
  {
    titleKey: 'skills.groups.testing',
    icon: ShieldCheck,
    skills: [
      { key: 'karma' },
      { key: 'jasmine' },
      { key: 'sonarqube' },
      { key: 'playwright', emphasis: 'basic' },
    ],
  },
  {
    titleKey: 'skills.groups.tools',
    icon: Wrench,
    skills: [
      { key: 'git' },
      { key: 'github' },
      { key: 'jira' },
      { key: 'jenkins' },
      { key: 'react', emphasis: 'learning' },
      { key: 'tailwind' },
    ],
  },
] as const;

export function Skills() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="skills-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
      id="skills"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
            {t('skills.eyebrow')}
          </p>
          <h2
            className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
            id="skills-heading"
          >
            {t('skills.title')}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
            {t('skills.description')}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                className="rounded-2xl border border-white/10 bg-[#1F2937] p-5 sm:p-6"
                key={group.titleKey}
              >
                <h3 className="flex items-center gap-3 text-base font-semibold text-[#F8FAFC] sm:text-lg">
                  <Icon aria-hidden="true" className="text-[#A5F3FC]" size={20} />
                  {t(group.titleKey)}
                </h3>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={t(group.titleKey)}>
                  {group.skills.map((skill) => {
                    const emphasis = 'emphasis' in skill ? skill.emphasis : undefined;
                    const core = emphasis === 'core';
                    const learning = emphasis === 'learning';
                    const basic = emphasis === 'basic';

                    return (
                      <li
                        className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm leading-5 ${
                          core
                            ? 'border-[#A5F3FC]/35 bg-[#A5F3FC]/10 font-semibold text-[#F8FAFC]'
                            : 'border-white/10 bg-white/[0.025] text-[#CBD5E1]'
                        }`}
                        key={skill.key}
                      >
                        <span>{t(`skills.items.${skill.key}`)}</span>
                        {core && (
                          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#A5F3FC]">
                            {t('skills.coreLabel')}
                          </span>
                        )}
                        {learning && (
                          <span className="rounded border border-[#A5F3FC]/20 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#A5F3FC]">
                            {t('skills.learningLabel')}
                          </span>
                        )}
                        {basic && (
                          <span className="text-[0.65rem] font-medium text-[#CBD5E1]/70">
                            {t('skills.basicLabel')}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
