type Dict = Record<string, unknown>;
type FeaturesDict = {
  features?: {
    title?: string;
    licensed?: { title?: string; desc?: string };
    tenge?: { title?: string; desc?: string };
    support?: { title?: string; desc?: string };
    bonuses?: { title?: string; desc?: string };
  };
};

const features = [
  { key: 'licensed' as const, label: 'Лицензия' },
  { key: 'tenge' as const, label: 'Тенге' },
  { key: 'support' as const, label: 'Поддержка' },
  { key: 'bonuses' as const, label: 'Бонусы' },
];

export function Features({ dict }: { dict: Dict }) {
  const f = (dict as FeaturesDict).features;
  const items = [
    f?.licensed ?? { title: 'Лицензированные казино', desc: 'Только казино с лицензиями MGA, Curacao' },
    f?.tenge ?? { title: 'Оплата в тенге', desc: 'KZT, Kaspi, Halyk Bank, Visa/Mastercard' },
    f?.support ?? { title: 'Поддержка 24/7', desc: 'Чат на русском и казахском' },
    f?.bonuses ?? { title: 'Выгодные бонусы', desc: 'До 500 000 ₸ + фриспины' },
  ];

  return (
    <section className="py-24 lg:py-28 border-b border-nomad-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl lg:text-3xl font-semibold text-white tracking-tight mb-14 text-center">
          {f?.title ?? 'Почему выбирают Nomad Casino'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-nomad-border rounded-lg overflow-hidden">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-nomad-dark p-6 hover:bg-nomad-surface transition-colors duration-200"
            >
              <span className="text-[10px] uppercase tracking-widest text-nomad-mute">
                {features[i].label}
              </span>
              <h3 className="font-medium text-white mt-2 mb-1.5 text-sm">
                {item.title}
              </h3>
              <p className="text-nomad-mute text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
