import type { Metadata } from 'next';
import { locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/request';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale };
}): Promise<Metadata> {
  const dict = await getDictionary(params.lang);
  const seo = dict.seo as { homeTitle?: string; homeDesc?: string; metaKeywords?: string };

  return {
    title: seo?.homeTitle,
    description: seo?.homeDesc,
    keywords: seo?.metaKeywords,
    openGraph: {
      title: seo?.homeTitle,
      description: seo?.homeDesc,
      url: `https://nomadcasinokz.com/${params.lang}`,
      locale: params.lang === 'kk' ? 'kk_KZ' : 'ru_KZ',
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}`,
      languages: {
        'ru-KZ': 'https://nomadcasinokz.com/ru',
        'kk-KZ': 'https://nomadcasinokz.com/kk',
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const lang = params.lang || 'ru';
  const validLang = locales.includes(lang as Locale) ? (lang as Locale) : 'ru';

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={validLang} />
      <main className="flex-1">{children}</main>
      <Footer lang={validLang} />
    </div>
  );
}
