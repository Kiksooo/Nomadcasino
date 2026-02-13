import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Условия использования',
  robots: { index: true, follow: true },
};

export default function TermsPage({ params }: { params: { lang: Locale } }) {
  const isKk = params.lang === 'kk';
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-nomad-gold mb-8">
        {isKk ? 'Пайдалану шарттары' : 'Условия использования'}
      </h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-4">
        {isKk ? (
          <>
            <p>Nomad Casino KZ — ақпараттық портал. Біз казинолар туралы шолулар мен ұсыныстар береміз.</p>
            <p>18 жастан жоғары тұлғаларға арналған. Құмар ойын тәуелділігіне қарсы ескертулер қолданылады.</p>
          </>
        ) : (
          <>
            <p>Nomad Casino KZ — информационный портал. Мы предоставляем обзоры и рекомендации по казино.</p>
            <p>Контент предназначен для лиц старше 18 лет. Применяются предупреждения об игровой зависимости.</p>
          </>
        )}
      </div>
    </div>
  );
}
