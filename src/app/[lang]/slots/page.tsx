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
    ru: 'Слоты казино Казахстана 2026 — Игровые автоматы на тенге, топ провайдеры',
    kk: 'Қазақстан казино слоттары 2026 — Теңгеде ойын автоматтары, топ провайдерлер',
  };
  const desc = {
    ru: 'Популярные слоты в онлайн казино для Казахстана: Pragmatic Play, NetEnt, Play\'n GO. Игровые автоматы с выводом в тенге, высоким RTP и фриспинами.',
    kk: 'Қазақстан үшін онлайн казинодағы танымал слоттар: Pragmatic Play, NetEnt, Play\'n GO. Теңгеде шығаруы бар ойын автоматтары, жоғары RTP және фриспиндер.',
  };
  const keywords = {
    ru: 'слоты казино Казахстан, игровые автоматы на тенге, онлайн слоты 2026, Pragmatic Play слоты, NetEnt казино, Play\'n GO, слоты с высоким RTP, фриспины слоты',
    kk: 'казино слоттары Қазақстан, теңгеде ойын автоматтары, онлайн слоттар 2026, Pragmatic Play, NetEnt казино, жоғары RTP слоттар',
  };
  return {
    title: titles[params.lang],
    description: desc[params.lang],
    keywords: keywords[params.lang],
    openGraph: {
      title: titles[params.lang],
      description: desc[params.lang],
      url: `https://nomadcasinokz.com/${params.lang}/slots`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/slots`,
    },
  };
}

const content = {
  ru: {
    h1: 'Слоты казино Казахстана 2026',
    h2Providers: 'Лучшие провайдеры слотов для казино в Казахстане',
    h2Popular: 'Популярные слоты и игровые автоматы',
    h2Rtp: 'RTP и выбор слотов в казино на тенге',
    intro:
      'Обзор игровых автоматов и провайдеров слотов в онлайн казино для игроков из Казахстана. Топ казино на тенге предлагают слоты Pragmatic Play, NetEnt, Play\'n GO, Evolution и других провайдеров с выводом в KZT.',
    providers:
      'Pragmatic Play — один из самых востребованных провайдеров слотов в казино для KZ: Sweet Bonanza, Gates of Olympus, Sugar Rush. NetEnt даёт слоты с высокой графикой и лицензией. Play\'n GO популярен сериями Book of Dead и Reactoonz. В лицензированных казино также представлены Evolution (live и слоты), Microgaming, Red Tiger.',
    popular:
      'Среди популярных слотов в казино для Казахстана: слоты с фриспинами и множителями, мегавейсы, бuy bonus. Выбор тысяч слотов на тенге доступен в топ рейтинга — от классических фруктов до слотов с джекпотами и тематикой фильмов.',
    rtp:
      'RTP (return to player) показывает теоретический возврат слотов игрокам. Оптимально выбирать слоты с RTP от 96%. В топ казино с выводом в тенге слоты проходят аудит, информация по RTP обычно указана в игре или на сайте провайдера.',
    cta: 'Выбрать казино со слотами',
  },
  kk: {
    h1: 'Қазақстан казино слоттары 2026',
    h2Providers: 'Қазақстандағы казино үшін үздік слот провайдерлері',
    h2Popular: 'Танымал слоттар және ойын автоматтары',
    h2Rtp: 'RTP және теңгеде казинода слоттар таңдау',
    intro:
      'Қазақстан ойыншылары үшін онлайн казинодағы ойын автоматтары мен слот провайдерлері шолуы. Теңгедегі топ казинолар Pragmatic Play, NetEnt, Play\'n GO, Evolution және басқа провайдерлердің KZT-де шығаруы бар слоттарын ұсынады.',
    providers:
      'Pragmatic Play — KZ казиноларында ең сұранысқа ие слот провайдерлерінің бірі: Sweet Bonanza, Gates of Olympus, Sugar Rush. NetEnt жоғары графикасы және лицензиясы бар слоттар береді. Play\'n GO Book of Dead және Reactoonz серияларымен танымал. Лицензиялық казиноларда Evolution (live және слоттар), Microgaming, Red Tiger бар.',
    popular:
      'Қазақстан үшін казинодағы танымал слоттар қатарында: фриспиндері және көбейткіштері бар слоттар, мегавейстар, buy bonus. Теңгеде мыңдаған слоттарды таңдау топ рейтингте қолжетім — классикалық жемістерден джекпотты және фильм тақырыбындағы слоттарға дейін.',
    rtp:
      'RTP (ойыншыға қайтару) слоттардың теориялық қайтарымын көрсетеді. RTP 96% дан жоғары слоттарды таңдау оңтайлы. Теңгеде шығаруы бар топ казиноларда слоттар аудиттен өтеді, RTP туралы ақпарат әдетте ойында немесе провайдер сайтында көрсетіледі.',
    cta: 'Слоттары бар казиноны таңдау',
  },
};

export default async function SlotsPage({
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
          {t.h2Providers}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.providers}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Popular}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.popular}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Rtp}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.rtp}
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
      <RelatedArticles page="slots" lang={params.lang} />
    </article>
  );
}
