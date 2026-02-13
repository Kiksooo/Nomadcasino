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
    ru: 'Гайды: как играть в онлайн казино в Казахстане — Регистрация, депозит, вывод',
    kk: 'Нұсқаулар: Қазақстанда онлайн казинода қалай ойнау керек — Тіркелу, депозит, шығару',
  };
  const desc = {
    ru: 'Пошаговые гайды для игроков из Казахстана: регистрация в казино на тенге, первый депозит, вывод выигрышей. Как выбрать лицензированное казино и играть ответственно.',
    kk: 'Қазақстан ойыншылары үшін қадамдық нұсқаулар: теңгеде казинода тіркелу, бірінші депозит, жеңістерді шығару. Лицензиялық казиноны қалай таңдау және жауапты ойнау.',
  };
  const keywords = {
    ru: 'как играть в казино Казахстан, регистрация в казино, депозит казино тенге, вывод с казино, лицензированное казино, выбор казино, ответственная игра, казино гайд 2026',
    kk: 'Қазақстанда казинода қалай ойнау, казинода тіркелу, казино депозит теңге, казинодан шығару, лицензиялық казино, жауапты ойын, казино нұсқаулығы 2026',
  };
  return {
    title: titles[params.lang],
    description: desc[params.lang],
    keywords: keywords[params.lang],
    openGraph: {
      title: titles[params.lang],
      description: desc[params.lang],
      url: `https://nomadcasinokz.com/${params.lang}/guides`,
    },
    alternates: {
      canonical: `https://nomadcasinokz.com/${params.lang}/guides`,
    },
  };
}

const content = {
  ru: {
    h1: 'Гайды: как играть в онлайн казино в Казахстане',
    h2Choose: 'Как выбрать онлайн казино для Казахстана',
    h2Register: 'Регистрация и верификация в казино',
    h2Deposit: 'Депозит и вывод в тенге',
    h2Responsible: 'Ответственная игра',
    intro:
      'Краткие гайды для игроков из KZ: как выбрать лицензированное казино с выводом в тенге, зарегистрироваться, внести депозит и вывести выигрыш. Плюс советы по ответственной игре.',
    choose:
      'Выбирайте казино с международной лицензией (MGA, Curacao) или лицензией КЗ. Проверьте: приём игроков из Казахстана, оплата в тенге (Kaspi, Halyk, Visa/Mastercard), скорость вывода, наличие слотов и live казино, бонусы при регистрации и условия отыгрыша. Рейтинг на нашем сайте учитывает эти критерии.',
    register:
      'Регистрация в казино на тенге обычно занимает пару минут: email или телефон, пароль, валюта — тенге. Для вывода потребуется верификация: паспорт или ID, иногда подтверждение адреса. Поддержка на русском и казахском помогает при вопросах.',
    deposit:
      'Депозит в казино из Казахстана: Kaspi QR или перевод, Halyk Bank, карты Visa/Mastercard, при необходимости — электронные кошельки. Минимальный депозит чаще всего от 500–1000 ₸. Вывод в тенге на те же способы; сроки — от 15 минут до 24–48 часов в зависимости от казино и метода.',
    responsible:
      'Играйте ответственно: ставьте лимиты на депозит и время, не играйте в долг. Онлайн казино для Казахстана — развлечение для совершеннолетних. При признаках игровой зависимости обращайтесь к специалистам (gambleaware.org, gamblingtherapy.org).',
    cta: 'Открыть рейтинг казино',
  },
  kk: {
    h1: 'Нұсқаулар: Қазақстанда онлайн казинода қалай ойнау керек',
    h2Choose: 'Қазақстан үшін онлайн казиноны қалай таңдау керек',
    h2Register: 'Казинода тіркелу және верификация',
    h2Deposit: 'Теңгеде депозит және шығару',
    h2Responsible: 'Жауапты ойын',
    intro:
      'KZ ойыншылары үшін қысқа нұсқаулар: теңгеде шығаруы бар лицензиялық казиноны қалай таңдау, тіркелу, депозит енгізу және жеңіс шығару. Сонымен қатар жауапты ойын бойынша кеңестер.',
    choose:
      'Халықаралық лицензиясы (MGA, Curacao) немесе KZ лицензиясы бар казиноны таңдаңыз. Тексеріңіз: Қазақстан ойыншыларын қабылдау, теңгеде төлем (Kaspi, Halyk, Visa/Mastercard), шығару жылдамдығы, слоттар мен live казино болуы, тіркелу бонусдары және отыгрыш шарттары. Біздің сайттағы рейтинг осы критерийлерді ескереді.',
    register:
      'Теңгеде казинода тіркелу әдетте бірнеше минут алады: email немесе телефон, құпия сөз, валюта — теңге. Шығару үшін верификация қажет: паспорт немесе ID, кейде мекенжай растау. Орыс және қазақ тіліндегі қолдау сұрақтарда көмектеседі.',
    deposit:
      'Қазақстаннан казинода депозит: Kaspi QR немесе аударым, Halyk Bank, Visa/Mastercard карталары, қажет болса — электрондық әмияндар. Минималды депозит көбінесе 500–1000 ₸ дан. Теңгеде шығару сол әдістерге; мерзімдер казино мен әдіске байланысты 15 минуттан 24–48 сағатқа дейін.',
    responsible:
      'Жауапты ойнаңыз: депозитке және уақытқа лимит қойыңыз, қарызға ойнамаңыз. Қазақстан үшін онлайн казино — кәмелетке толмағандарға арналған ойын емес. Ойын тәуелділігі белгілері болса мамандарға жүгініңіз (gambleaware.org, gamblingtherapy.org).',
    cta: 'Казинолар рейтингін ашу',
  },
};

export default async function GuidesPage({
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
          {t.h2Choose}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.choose}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Register}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.register}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Deposit}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.deposit}
        </p>
      </section>

      <section className="space-y-8 mb-14">
        <h2 className="text-xl font-semibold text-white tracking-tight">
          {t.h2Responsible}
        </h2>
        <p className="text-nomad-mute leading-relaxed">
          {t.responsible}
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
      <RelatedArticles page="guides" lang={params.lang} />
    </article>
  );
}
