import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/request';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { TopCasinos } from '@/components/TopCasinos';
import { JsonLd } from '@/components/JsonLd';

export default async function HomePage({
  params,
}: {
  params: { lang: Locale };
}) {
  const lang = params.lang || 'ru';
  const dict = await getDictionary(lang as Locale);

  return (
    <>
      <JsonLd lang={lang as Locale} />
      <Hero dict={dict} />
      <Features dict={dict} />
      <TopCasinos dict={dict} lang={lang as Locale} />
      <section className="py-16 lg:py-20 border-t border-nomad-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl font-semibold text-white tracking-tight mb-4">
            {lang === 'kk' ? 'Пайдалы мақалалар' : 'Полезные статьи'}
          </h2>
          <p className="text-nomad-mute text-sm mb-6 max-w-xl mx-auto">
            {lang === 'kk'
              ? 'Казино туралы гайдтар, шолулар және кеңестер — жеңістерді шығарудан бонусдарға дейін.'
              : 'Гайды, обзоры и советы о казино — от вывода выигрышей до бонусов.'}
          </p>
          <Link
            href={`/${lang}/articles`}
            className="text-sm font-medium text-white hover:text-white/80 transition-colors"
          >
            {lang === 'kk' ? 'Мақалаларды оқу' : 'Читать статьи'} →
          </Link>
        </div>
      </section>
    </>
  );
}
