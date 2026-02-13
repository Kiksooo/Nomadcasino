'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/i18n/config';

const navItems = [
  { key: 'home', href: '' },
  { key: 'casinos', href: '/casinos' },
  { key: 'bonuses', href: '/bonuses' },
  { key: 'slots', href: '/slots' },
  { key: 'guides', href: '/guides' },
  { key: 'articles', href: '/articles' },
] as const;

const navLabels: Record<string, Record<Locale, string>> = {
  home: { ru: 'Главная', kk: 'Басты бет' },
  casinos: { ru: 'Казино', kk: 'Казинолар' },
  bonuses: { ru: 'Бонусы', kk: 'Бонустар' },
  slots: { ru: 'Слоты', kk: 'Слоттар' },
  guides: { ru: 'Гайды', kk: 'Нұсқаулар' },
  articles: { ru: 'Статьи', kk: 'Мақалалар' },
};

export function Header({ lang }: { lang: Locale }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-nomad-dark/80 backdrop-blur-sm border-b border-nomad-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link
            href={`/${lang}`}
            className="text-sm font-medium text-white hover:text-white/80 transition-colors tracking-tight"
          >
            Nomad Casino
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(({ key, href }) => {
              const path = `/${lang}${href}`;
              const isActive = pathname === path || (href !== '' && pathname.startsWith(path));
              return (
                <Link
                  key={key}
                  href={path}
                  className={`text-sm transition-colors ${
                    isActive ? 'text-white' : 'text-nomad-mute hover:text-white'
                  }`}
                >
                  {navLabels[key]?.[lang] ?? key}
                </Link>
              );
            })}
          </nav>

          <LocaleSwitcher currentLang={lang} />
        </div>
      </div>
    </header>
  );
}

function LocaleSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/(ru|kk)/, '') || '';

  return (
    <div className="flex gap-0.5 text-sm">
      <Link
        href={`/ru${basePath}`}
        className={`px-2.5 py-1.5 rounded transition-colors ${
          currentLang === 'ru' ? 'text-white' : 'text-nomad-mute hover:text-white'
        }`}
      >
        RU
      </Link>
      <span className="text-nomad-mute/50">/</span>
      <Link
        href={`/kk${basePath}`}
        className={`px-2.5 py-1.5 rounded transition-colors ${
          currentLang === 'kk' ? 'text-white' : 'text-nomad-mute hover:text-white'
        }`}
      >
        KK
      </Link>
    </div>
  );
}
