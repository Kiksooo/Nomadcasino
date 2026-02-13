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
    ru: 'Рейтинг онлайн казино Казахстана 2026 — Топ казино на тенге',
    kk: 'Қазақстан онлайн казинолары рейтингі 2026 — Теңгеде топ казино',
  };
  const desc = {
    ru: 'Честный рейтинг лучших онлайн казино для Казахстана. Лицензированные казино с выводом в тенге, бонусами при регистрации. Сравнение условий и отзывы игроков.',
    kk: 'Қазақстан үшін үздік онлайн казинолардың адал рейтингі. Теңгеде шығаруы бар лицензиялық казинолар, тіркелу бонусдары. Шарттар мен ойыншы пікірлері.',
  };
  const keywords = {
    ru: 'онлайн казино Казахстан, рейтинг казино, казино на тенге, лучшие казино 2026, лицензированное казино, казино с быстрым выводом, топ казино KZ',
    kk: 'онлайн казино Қазақстан, казино рейтингі, теңгеде казино, үздік казино 2026, лицензиялық казино, жылдам шығаруы бар казино',
  };
  return {
    title: titles[params.lang],
    description: desc[params.lang],
    keywords: keywords[params.lang],
    openGraph: {
      title: titles[params.lang],
      description: desc[params.lang],
      url: `https://nomadcasinokz.com/${params.lang}/casinos`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/casinos`,
    },
  };
}

const content = {
  ru: {
    h1: 'Рейтинг онлайн казино Казахстана 2026',
    h2Criteria: 'По каким критериям мы составляем рейтинг казино',
    h2Safe: 'Безопасные казино для игроков из Казахстана',
    h2Payment: 'Оплата в тенге: депозит и вывод',
    intro:
      'Мы составляем рейтинг лучших онлайн казино для Казахстана на основе лицензий, отзывов игроков, скорости вывода в тенге и размера приветственного бонуса. Все казино в топе принимают игроков из KZ и поддерживают оплату в тенге.',
    criteria:
      'Учитываются лицензия (MGA, Curacao, КЗ), наличие слотов и live казино, бонусы при регистрации, фриспины, кэшбэк, скорость вывода в тенге, поддержка на русском и казахском языке.',
    safe:
      'В рейтинг попадают только лицензированные онлайн казино с проверенной репутацией. Рекомендуем играть в казино с быстрым выводом и честными условиями по отыгрышу бонусов.',
    payment:
      'Топ казино для Казахстана поддерживают депозит и вывод в тенге: Kaspi, Halyk Bank, карты Visa и Mastercard. Вывод обычно занимает от 15 минут до 24 часов в зависимости от казино.',
    cta: 'Смотреть полный рейтинг казино',
  },
  kk: {
    h1: 'Қазақстан онлайн казинолары рейтингі 2026',
    h2Criteria: 'Казино рейтингін қандай критерийлер бойынша жасаймыз',
    h2Safe: 'Қазақстан ойыншылары үшін қауіпсіз казинолар',
    h2Payment: 'Теңгеде төлем: депозит және шығару',
    intro:
      'Біз Қазақстан үшін үздік онлайн казинолар рейтингін лицензиялар, ойыншы пікірлері, теңгеде шығару жылдамдығы және қош келдіңіз бонусы мөлшері негізінде жасаймыз. Топтағы барлық казинолар KZ ойыншыларын қабылдайды және теңгеде төлемді қолдайды.',
    criteria:
      'Лицензия (MGA, Curacao, KZ), слоттар мен live казино болуы, тіркелу бонусдары, фриспиндер, кэшбэк, теңгеде шығару жылдамдығы, орыс және қазақ тіліндегі қолдау ескеріледі.',
    safe:
      'Рейтингке тек тексерілген беделді лицензиялық онлайн казинолар кіреді. Жылдам шығаруы және бонус отыгрышы бойынша адал шарттары бар казинода ойнауды ұсынамыз.',
    payment:
      'Қазақстан үшін топ казинолар теңгеде депозит пен шығаруды қолдайды: Kaspi, Halyk Bank, Visa және Mastercard карталары. Шығару әдетте казинога байланысты 15 минуттан 24 сағатқа дейін уақыт алады.',
    cta: 'Казинолардың толық рейтингін қарау',
  },
};

export default async function CasinosPage({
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
          {t.h2Criteria}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.criteria}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Safe}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.safe}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Payment}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.payment}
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
      <RelatedArticles page="casinos" lang={params.lang} />
    </article>
  );
}
