'use client';

import Link from 'next/link';
import type { Locale } from '@/i18n/config';

const footerContent: Record<string, Record<Locale, string>> = {
  disclaimer: {
    ru: '18+ | Азартные игры могут вызывать зависимость. Играйте ответственно.',
    kk: '18+ | Құмар ойын тәуелділікті тудыруы мүмкін. Жауапты ойнаңыз.',
  },
  copyright: {
    ru: '© 2026 Nomad Casino KZ',
    kk: '© 2026 Nomad Casino KZ',
  },
  privacy: { ru: 'Конфиденциальность', kk: 'Құпиялылық' },
  terms: { ru: 'Условия', kk: 'Шарттар' },
  responsible: { ru: 'Ответственная игра', kk: 'Жауапты ойын' },
};

export function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="border-t border-nomad-border mt-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <p className="text-nomad-mute text-xs max-w-sm">
            {footerContent.disclaimer[lang]}
          </p>
          <nav className="flex flex-wrap gap-6 text-xs">
            <Link
              href={`/${lang}/privacy`}
              className="text-nomad-mute hover:text-white transition-colors"
            >
              {footerContent.privacy[lang]}
            </Link>
            <Link
              href={`/${lang}/terms`}
              className="text-nomad-mute hover:text-white transition-colors"
            >
              {footerContent.terms[lang]}
            </Link>
            <Link
              href={`/${lang}/responsible`}
              className="text-nomad-mute hover:text-white transition-colors"
            >
              {footerContent.responsible[lang]}
            </Link>
            <a
              href="https://nomadcasinokz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nomad-mute hover:text-white transition-colors"
            >
              nomadcasinokz.com
            </a>
            <a
              href="mailto:kznomadcasinokz@gmail.com"
              className="text-nomad-mute hover:text-white transition-colors"
            >
              kznomadcasinokz@gmail.com
            </a>
          </nav>
        </div>
        <p className="mt-8 pt-8 border-t border-nomad-border text-nomad-mute text-xs">
          {footerContent.copyright[lang]}
        </p>
      </div>
    </footer>
  );
}
