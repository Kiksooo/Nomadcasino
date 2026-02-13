import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles, getArticleBySlug, getAllArticleSlugs } from '@/data/articles';

export async function generateStaticParams() {
  const slugs = getAllArticleSlugs();
  const params: { lang: Locale; slug: string }[] = [];
  for (const lang of ['ru', 'kk'] as Locale[]) {
    for (const slug of slugs) {
      params.push({ lang, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale; slug: string };
}): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: 'Страница не найдена' };

  const t = article[params.lang];
  return {
    title: t.title,
    description: t.description,
    keywords: t.keywords,
    openGraph: {
      title: t.title,
      description: t.description,
      url: `https://nomadcasinokz.com/${params.lang}/articles/${params.slug}`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/articles/${params.slug}`,
      languages: {
        'ru-KZ': `https://nomadcasinokz.com/ru/articles/${params.slug}`,
        'kk-KZ': `https://nomadcasinokz.com/kk/articles/${params.slug}`,
      },
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: { lang: Locale; slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const lang = params.lang;
  const t = article[lang];
  const paragraphs = t.content.trim().split('\n\n').filter(Boolean);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <nav className="mb-8">
        <Link
          href={`/${lang}/articles`}
          className="text-sm text-nomad-mute hover:text-white transition-colors"
        >
          ← {lang === 'kk' ? 'Мақалаларға оралу' : 'Назад к статьям'}
        </Link>
      </nav>

      <h1 className="font-display text-3xl lg:text-4xl font-semibold text-white tracking-tight mb-8">
        {t.h1}
      </h1>

      <div className="prose prose-invert max-w-none">
        {paragraphs.map((para, i) => (
          <p key={i} className="text-nomad-mute leading-relaxed mb-5">
            {para.trim()}
          </p>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-nomad-border flex flex-wrap gap-6">
        <Link
          href={`/${lang}/articles`}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {lang === 'kk' ? 'Барлық мақалалар' : 'Все статьи'}
        </Link>
        <Link
          href={`/${lang}#top-casinos`}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {lang === 'kk' ? 'Казинолар рейтингі' : 'Рейтинг казино'}
        </Link>
      </div>
    </article>
  );
}
