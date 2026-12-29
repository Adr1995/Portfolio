import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden"
      id="top"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -right-48 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full"
      />
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-20 lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
            {t('hero.eyebrow')}
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] text-[#F8FAFC] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            {t('hero.title')}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:mt-8 sm:text-lg sm:leading-8">
            {t('hero.description')}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#A5F3FC] px-5 text-sm font-semibold text-[#111827] outline-none transition-colors hover:bg-[#cffafe] focus-visible:ring-2 focus-visible:ring-[#F8FAFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
              href="#projects"
            >
              {t('hero.projectsCta')}
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-semibold text-[#F8FAFC] outline-none transition-colors hover:border-[#A5F3FC]/50 hover:text-[#A5F3FC] focus-visible:ring-2 focus-visible:ring-[#A5F3FC]"
              href="#contact"
            >
              {t('hero.contactCta')}
              <ArrowDownRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-[#CBD5E1] lg:justify-self-end lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          <MapPin aria-hidden="true" className="text-[#A5F3FC]" size={17} />
          <span>{t('hero.location')}</span>
        </div>
      </div>
    </section>
  );
}
