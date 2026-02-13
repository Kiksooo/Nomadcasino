import Link from 'next/link';

type Dict = Record<string, unknown>;
type HeroDict = {
  hero?: {
    title?: string;
    subtitle?: string;
    cta?: string;
    trusted?: string;
  };
};

export function Hero({ dict }: { dict: Dict }) {
  const hero = (dict as HeroDict).hero;

  return (
    <section className="relative border-b border-nomad-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-28 lg:py-40">
        <div className="text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[2.75rem] font-semibold text-white tracking-tight leading-[1.15] mb-6">
            {hero?.title ?? 'Лучшие онлайн казино Казахстана 2026'}
          </h1>
          <p className="text-lg text-nomad-mute max-w-xl mx-auto mb-10 leading-relaxed">
            {hero?.subtitle ??
              'Топ проверенных казино с лицензией. Бонусы до 200% при регистрации. Вывод тенге за 15 минут.'}
          </p>
          <Link
            href="#top-casinos"
            className="inline-flex items-center gap-2 text-sm font-medium text-nomad-dark bg-white hover:bg-white/90 px-6 py-3 rounded transition-colors"
          >
            {hero?.cta ?? 'Смотреть топ казино'}
            <span aria-hidden className="text-nomad-dark/70">→</span>
          </Link>
          <p className="mt-8 text-nomad-mute text-sm flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500/80 rounded-full" />
            {hero?.trusted ?? 'Проверено более 50 000 игроков'}
          </p>
        </div>
      </div>
    </section>
  );
}
