import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/request';
import type { Metadata } from 'next';
import Link from 'next/link';
import { articles } from '@/data/articles';

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale };
}): Promise<Metadata> {
  const titles = {
    ru: 'Статьи об онлайн казино — Гайды, обзоры, советы для Казахстана 2026',
    kk: 'Онлайн казино мақалалары — Нұсқаулар, шолулар, Қазақстан үшін кеңестер 2026',
  };
  const desc = {
    ru: 'Полезные статьи об онлайн казино для игроков из Казахстана: вывод выигрышей, регистрация, бонусы, слоты, live казино, лицензии, ответственная игра.',
    kk: 'Қазақстан ойыншылары үшін онлайн казино туралы пайдалы мақалалар: жеңістерді шығару, тіркелу, бонустар, слоттар, live казино, лицензиялар, жауапты ойын.',
  };
  const keywords = {
    ru: 'статьи о казино, казино гайды, обзор казино Казахстан, советы по казино, казино блог 2026',
    kk: 'казино мақалалары, казино нұсқаулары, казино шолу Қазақстан, казино кеңестері, казино блог 2026',
  };
  return {
    title: titles[params.lang],
    description: desc[params.lang],
    keywords: keywords[params.lang],
    openGraph: {
      title: titles[params.lang],
      description: desc[params.lang],
      url: `https://nomadcasinokz.com/${params.lang}/articles`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/articles`,
    },
  };
}

export default async function ArticlesPage({
  params,
}: {
  params: { lang: Locale };
}) {
  await getDictionary(params.lang);
  const lang = params.lang;
  const title = lang === 'kk' ? 'Мақалалар' : 'Статьи';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <h1 className="font-display text-3xl lg:text-4xl font-semibold text-white tracking-tight mb-4">
        {title}
      </h1>
      <p className="text-nomad-mute mb-12 max-w-2xl">
        {lang === 'kk'
          ? 'Онлайн казино туралы пайдалы мақалалар: нұсқаулар, шолулар, кеңестер.'
          : 'Полезные статьи об онлайн казино: гайды, обзоры, советы для игроков из Казахстана.'}
      </p>

      <ul className="space-y-px bg-nomad-border rounded-lg overflow-hidden">
        {articles.map((article) => {
          const t = article[lang];
          return (
            <li key={article.slug}>
              <Link
                href={`/${lang}/articles/${article.slug}`}
                className="block px-5 py-5 bg-nomad-dark hover:bg-nomad-surface transition-colors duration-200 group"
              >
                <h2 className="font-medium text-white group-hover:text-white/90 transition-colors">
                  {t.h1}
                </h2>
                <p className="text-nomad-mute text-sm mt-1 line-clamp-2">
                  {t.description}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-12">
        <Link
          href={`/${lang}#top-casinos`}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {lang === 'kk' ? 'Казинолар рейтингіне өту' : 'Перейти к рейтингу казино'} →
        </Link>
      </p>
    </article>
  );
}
