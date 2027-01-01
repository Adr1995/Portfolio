import { ArrowUpRight, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const emailAddress = 'adrian.arb.hdez@gmail.com';
const linkedinUrl = 'https://www.linkedin.com/in/adri%C3%A1n-arbelo-hern%C3%A1ndez/';
const githubUrl = 'https://github.com/Adr1995/Portfolio';

export function Contact() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="contact-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
      id="contact"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#A5F3FC] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#A5F3FC]/70" />
            {t('contact.eyebrow')}
          </p>
          <h2
            className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
            id="contact-heading"
          >
            {t('contact.title')}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8">
            {t('contact.description')}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 md:grid-cols-3">
          <a
            className="group flex min-h-20 items-center gap-4 rounded-2xl border border-[#A5F3FC]/25 bg-[#A5F3FC]/10 p-5 text-[#F8FAFC] outline-none transition-colors hover:border-[#A5F3FC]/50 hover:bg-[#A5F3FC]/15 focus-visible:ring-2 focus-visible:ring-[#A5F3FC]"
            href={`mailto:${emailAddress}`}
          >
            <Mail
              aria-hidden="true"
              className="shrink-0 text-[#A5F3FC] transition-colors group-hover:text-[#F8FAFC]"
              size={20}
            />
            <span className="font-medium">{t('contact.emailCta')}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="ml-auto shrink-0 text-[#A5F3FC]"
              size={17}
            />
          </a>
          <a
            className="group flex min-h-20 items-center gap-4 rounded-2xl border border-white/10 bg-[#1F2937] p-5 text-[#CBD5E1] outline-none transition-colors hover:border-[#A5F3FC]/30 hover:text-[#F8FAFC] focus-visible:ring-2 focus-visible:ring-[#A5F3FC]"
            href={linkedinUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="shrink-0 fill-current text-[#A5F3FC] transition-colors group-hover:text-[#F8FAFC]"
              height="20"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.26zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.19 0 22.21 0h.01z" />
            </svg>
            <span className="font-medium">{t('contact.linkedin')}</span>
          </a>
          <a
            className="group flex min-h-20 items-center gap-4 rounded-2xl border border-white/10 bg-[#1F2937] p-5 text-[#CBD5E1] outline-none transition-colors hover:border-[#A5F3FC]/30 hover:text-[#F8FAFC] focus-visible:ring-2 focus-visible:ring-[#A5F3FC]"
            href={githubUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg
              aria-hidden="true"
              className="shrink-0 fill-current text-[#A5F3FC] transition-colors group-hover:text-[#F8FAFC]"
              height="20"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.82 2.8 1.29 3.49.99.11-.78.42-1.29.76-1.59-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12.01 12.01 0 0 0 12 .5z" />
            </svg>
            <span className="font-medium">{t('contact.github')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
