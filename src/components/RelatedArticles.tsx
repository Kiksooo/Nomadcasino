import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { getArticleBySlug } from '@/data/articles';
import type { ArticleSlug } from '@/data/articles';

type PageSlug = 'guides' | 'casinos' | 'bonuses' | 'slots';

const relatedByPage: Record<PageSlug, ArticleSlug[]> = {
  guides: [
    'kak-zaregistrirovatsya-v-onlayn-kazino',
    'kak-vyvesti-vyigrysh-iz-kazino',
    'sposoby-oplaty-v-kazino-kazahstan',
    'otvetstvennaya-igra-kazino',
  ],
  casinos: [
    'licenziya-onlayn-kazino',
    'kak-vyvesti-vyigrysh-iz-kazino',
    'sposoby-oplaty-v-kazino-kazahstan',
  ],
  bonuses: [
    'bezdepozitnyy-bonus-kazino',
    'kak-zaregistrirovatsya-v-onlayn-kazino',
    'obzor-slota-sweet-bonanza',
  ],
  slots: [
    'obzor-slota-sweet-bonanza',
    'live-kazino-onlayn-kazahstan',
    'bezdepozitnyy-bonus-kazino',
  ],
};

export function RelatedArticles({
  page,
  lang,
}: {
  page: PageSlug;
  lang: Locale;
}) {
  const slugs = relatedByPage[page];
  const title = lang === 'kk' ? 'Қатысты мақалалар' : 'Читайте также';

  return (
    <aside className="mt-14 pt-10 border-t border-nomad-border">
      <h3 className="text-sm font-medium text-white mb-4">{title}</h3>
      <ul className="space-y-3">
        {slugs.map((slug) => {
          const article = getArticleBySlug(slug);
          if (!article) return null;
          const t = article[lang];
          return (
            <li key={slug}>
              <Link
                href={`/${lang}/articles/${slug}`}
                className="text-sm text-nomad-mute hover:text-white transition-colors"
              >
                {t.h1}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4">
        <Link
          href={`/${lang}/articles`}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {lang === 'kk' ? 'Барлық мақалалар' : 'Все статьи'} →
        </Link>
      </p>
    </aside>
  );
}
