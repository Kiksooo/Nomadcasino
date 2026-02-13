import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ответственная игра',
  robots: { index: true, follow: true },
};

export default function ResponsiblePage({ params }: { params: { lang: Locale } }) {
  const isKk = params.lang === 'kk';
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-nomad-gold mb-8">
        {isKk ? 'Жауапты ойын' : 'Ответственная игра'}
      </h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-4">
        {isKk ? (
          <>
            <p>Азарт ойындары тәуелділікті тудыруы мүмкін. Әрқашан шегін ойлаңыз.</p>
            <p>Көмек қажет болса: gambleaware.org, gamblingtherapy.org.</p>
          </>
        ) : (
          <>
            <p>Азартные игры могут вызывать зависимость. Всегда ставьте лимиты.</p>
            <p>Если нужна помощь: gambleaware.org, gamblingtherapy.org.</p>
          </>
        )}
      </div>
    </div>
  );
}
