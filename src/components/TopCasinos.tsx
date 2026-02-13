import type { Locale } from '@/i18n/config';

type Dict = Record<string, unknown>;
type TopCasinosDict = {
  topCasinos?: {
    title?: string;
    rating?: string;
    bonus?: string;
    visit?: string;
  };
};

const casinos = [
  { name: '1xBet KZ', rating: 9.2, bonus: '200% до 150 000 ₸', url: '#', featured: true },
  { name: 'Pin-Up Kazakhstan', rating: 9.0, bonus: '125% + 250 FS', url: '#', featured: true },
  { name: 'Melbet KZ', rating: 8.9, bonus: '100% до 100 000 ₸', url: '#', featured: true },
  { name: 'Parimatch KZ', rating: 8.8, bonus: '150% + 100 FS', url: '#', featured: false },
  { name: 'Fonbet KZ', rating: 8.6, bonus: '100% до 75 000 ₸', url: '#', featured: false },
  { name: 'BetBoom KZ', rating: 8.5, bonus: '100% + 500 FS', url: '#', featured: false },
  { name: 'Mostbet KZ', rating: 8.4, bonus: '125% до 125 000 ₸', url: '#', featured: false },
  { name: 'Betwinner KZ', rating: 8.3, bonus: '100% до 50 000 ₸', url: '#', featured: false },
  { name: 'GGBet KZ', rating: 8.2, bonus: '200% до 100 000 ₸', url: '#', featured: false },
  { name: 'Pixbet KZ', rating: 8.0, bonus: '100% + 250 FS', url: '#', featured: false },
  { name: 'Leon KZ', rating: 7.9, bonus: '100% до 50 000 ₸', url: '#', featured: false },
  { name: 'Betsafe KZ', rating: 7.8, bonus: '100% + 100 FS', url: '#', featured: false },
];

export function TopCasinos({ dict, lang }: { dict: Dict; lang: Locale }) {
  const t = (dict as TopCasinosDict).topCasinos;

  return (
    <section id="top-casinos" className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl lg:text-3xl font-semibold text-white tracking-tight mb-16 text-center">
          {t?.title ?? 'Рейтинг топ казино для Казахстана'}
        </h2>
        <ul className="space-y-px bg-nomad-border rounded-lg overflow-hidden">
          {casinos.map((casino, i) => (
            <li key={i}>
              <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 px-5 py-4 sm:py-5 bg-nomad-dark hover:bg-nomad-surface transition-colors duration-200">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="text-nomad-mute text-sm tabular-nums shrink-0 w-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-medium text-white truncate">{casino.name}</h3>
                    <p className="text-nomad-mute text-sm mt-0.5">
                      {t?.rating ?? 'Рейтинг'}: {casino.rating}/10
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 pl-10 sm:pl-0">
                  <p className="text-white/80 text-sm">
                    {t?.bonus ?? 'Бонус'}: {casino.bonus}
                  </p>
                  <a
                    href={casino.url}
                    className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-nomad-dark bg-white hover:bg-white/90 transition-colors rounded"
                  >
                    {t?.visit ?? 'Играть'}
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-nomad-mute text-xs">
          * Рекомендации основаны на отзывах игроков и критериях безопасности
        </p>
      </div>
    </section>
  );
}
