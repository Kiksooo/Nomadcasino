import type { Locale } from '@/i18n/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Конфиденциальность',
  robots: { index: true, follow: true },
};

export default function PrivacyPage({ params }: { params: { lang: Locale } }) {
  const isKk = params.lang === 'kk';
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-nomad-gold mb-8">
        {isKk ? 'Құпиялылық саясаты' : 'Политика конфиденциальности'}
      </h1>
      <div className="prose prose-invert prose-nomad max-w-none text-gray-300 space-y-4">
        {isKk ? (
          <>
            <p>Nomad Casino KZ сайты сіздің құпиялылығыңызды құрметтейді.</p>
            <p>Біз жинайтын деректер: IP мекенжайы, браузер түрі, қызметтерді пайдалану туралы ақпарат.</p>
            <p>Деректерді үшінші тараптарға бермейміз, қолданушы келісімінсіз.</p>
          </>
        ) : (
          <>
            <p>Сайт Nomad Casino KZ уважает вашу конфиденциальность.</p>
            <p>Собираемые данные: IP-адрес, тип браузера, сведения об использовании сервисов.</p>
            <p>Данные не передаются третьим лицам без согласия пользователя.</p>
          </>
        )}
      </div>
    </div>
  );
}
