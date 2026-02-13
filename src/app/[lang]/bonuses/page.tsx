import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/request';
import type { Metadata } from 'next';
import Link from 'next/link';
import { RelatedArticles } from '@/components/RelatedArticles';

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale };
}): Promise<Metadata> {
  const titles = {
    ru: 'Бонусы казино Казахстана 2026 — Приветственный бонус, фриспины, промокоды',
    kk: 'Қазақстан казино бонусдары 2026 — Қош келдіңіз бонусы, фриспиндер, промокодтар',
  };
  const desc = {
    ru: 'Актуальные бонусы онлайн казино для игроков из Казахстана: приветственный пакет до 500 000 ₸, фриспины без депозита, кэшбэк. Промокоды и условия отыгрыша.',
    kk: 'Қазақстан ойыншылары үшін онлайн казиноның өзекті бонусдары: 500 000 ₸ дейін қош келдіңіз пакеті, депозитсіз фриспиндер, кэшбэк. Промокодтар және отыгрыш шарттары.',
  };
  const keywords = {
    ru: 'бонус казино Казахстан, приветственный бонус казино, фриспины без депозита, промокод казино, кэшбэк казино, бездепозитный бонус, бонус за регистрацию 2026',
    kk: 'казино бонус Қазақстан, қош келдіңіз бонусы, депозитсіз фриспиндер, казино промокоды, кэшбэк казино, тіркелу бонусы 2026',
  };
  return {
    title: titles[params.lang],
    description: desc[params.lang],
    keywords: keywords[params.lang],
    openGraph: {
      title: titles[params.lang],
      description: desc[params.lang],
      url: `https://nomadcasinokz.com/${params.lang}/bonuses`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/bonuses`,
    },
  };
}

const content = {
  ru: {
    h1: 'Бонусы казино Казахстана 2026',
    h2Welcome: 'Приветственный бонус в онлайн казино',
    h2Freespins: 'Фриспины и бездепозитный бонус',
    h2Cashback: 'Кэшбэк и промокоды',
    intro:
      'Сводка актуальных бонусов онлайн казино для игроков из Казахстана: приветственные пакеты до 500 000 ₸, фриспины при регистрации и без депозита, кэшбэк на проигрыши. Указываем условия отыгрыша и вейджер.',
    welcome:
      'При регистрации в топ казино на тенге игроки из KZ получают приветственный бонус: 100–200% на первый депозит и до 250–500 фриспинов на слотах. Сумма бонуса и количество фриспинов зависят от казино. Отыгрыш обычно x35–x50 от суммы бонуса.',
    freespins:
      'Фриспины без депозита — бесплатные вращения на слотах без внесения средств. Часто выдаются за верификацию или по промокоду. Фриспины с депозитом идут в пакете с приветственным бонусом. Провайдеры слотов: Pragmatic Play, NetEnt, Play\'n GO.',
    cashback:
      'Кэшбэк — возврат части проигрыша (5–15%) еженедельно или ежемесячно. Промокоды казино дают дополнительный бонус на депозит или фриспины. Актуальные промокоды публикуются на сайтах казино и в рассылках.',
    cta: 'Перейти к рейтингу казино с бонусами',
  },
  kk: {
    h1: 'Қазақстан казино бонусдары 2026',
    h2Welcome: 'Онлайн казинода қош келдіңіз бонусы',
    h2Freespins: 'Фриспиндер және депозитсіз бонус',
    h2Cashback: 'Кэшбэк және промокодтар',
    intro:
      'Қазақстан ойыншылары үшін онлайн казиноның өзекті бонусдарының жинағы: 500 000 ₸ дейін қош келдіңіз пакеттері, тіркелу және депозитсіз фриспиндер, жеңілістерге кэшбэк. Отыгрыш және вейджер шарттарын көрсетеміз.',
    welcome:
      'Теңгедегі топ казинода тіркелгенде KZ ойыншылары қош келдіңіз бонусы алады: бірінші депозитке 100–200% және слоттарда 250–500 фриспинге дейін. Бонус сомасы мен фриспиндер саны казинога байланысты. Отыгрыш әдетте бонус сомасынан x35–x50.',
    freespins:
      'Депозитсіз фриспиндер — қаражат енгізбей слоттарда тегін айналыстар. Көбінесе верификация немесе промокод бойынша беріледі. Депозитпен фриспиндер қош келдіңіз бонусымен бірге беріледі. Слот провайдерлері: Pragmatic Play, NetEnt, Play\'n GO.',
    cashback:
      'Кэшбэк — жеңіліс бөлігінің (5–15%) апталық немесе айлық қайтарылуы. Казино промокодтары депозитке немесе фриспиндерге қосымша бонус береді. Өзекті промокодтар казино сайттарында және хабарламаларда жарияланады.',
    cta: 'Бонусы бар казинолар рейтингіне өту',
  },
};

export default async function BonusesPage({
  params,
}: {
  params: { lang: Locale };
}) {
  await getDictionary(params.lang);
  const t = content[params.lang];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <h1 className="font-display text-3xl lg:text-4xl font-semibold text-white tracking-tight mb-8">
        {t.h1}
      </h1>
      <p className="text-nomad-mute leading-relaxed mb-10">
        {t.intro}
      </p>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Welcome}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.welcome}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Freespins}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.freespins}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Cashback}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.cashback}
        </p>
      </section>

      <p className="pt-4">
        <Link
          href={`/${params.lang}#top-casinos`}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {t.cta} →
        </Link>
      </p>
      <RelatedArticles page="bonuses" lang={params.lang} />
    </article>
  );
}
