export function WhyTechnixa() {
  const reasons = [
    {
      title: 'Параллельный импорт',
      description: 'Работаем с проверенными поставщиками в Европе и Азии'
    },
    {
      title: 'Находим редкие детали',
      description: 'Специализируемся на поиске снятых с производства компонентов'
    },
    {
      title: 'Прозрачные сроки',
      description: 'Четко указываем время поставки на этапе коммерческого предложения'
    },
    {
      title: 'Работаем с документами',
      description: 'Полный пакет документов для бухгалтерии и таможни'
    }
  ];

  return (
    <section id="why-technixa" className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-slate-900 text-center">
          Почему Technixa
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white p-6 border border-slate-200">
              <h3 className="text-lg mb-2 text-slate-900 font-medium">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}