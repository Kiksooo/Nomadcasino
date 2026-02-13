import type { Locale } from '@/i18n/config';

export function JsonLd({ lang }: { lang: Locale }) {
  const isRu = lang === 'ru';

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Nomad Casino KZ',
    url: 'https://nomadcasinokz.com',
    inLanguage: lang === 'kk' ? 'kk' : 'ru',
    description: isRu
      ? 'Обзор лучших онлайн казино для игроков из Казахстана. Бонусы, слоты, live-казино.'
      : 'Қазақстан ойыншылары үшін үздік онлайн казинолар шолуы. Бонустар, слоттар, live-казино.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://nomadcasinokz.com/{lang}/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isRu ? 'Главная' : 'Басты бет',
        item: `https://nomadcasinokz.com/${lang}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  );
}
