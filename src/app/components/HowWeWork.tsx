export function HowWeWork() {
  const steps = [
    {
      number: '1',
      title: 'Получаем запрос',
      description: 'Вы отправляете заявку с описанием детали или каталожным номером'
    },
    {
      number: '2',
      title: 'Находим поставщика',
      description: 'Ищем деталь у производителей в Европе и Азии через наши каналы'
    },
    {
      number: '3',
      title: 'Формируем КП',
      description: 'Отправляем коммерческое предложение с ценой и сроками поставки'
    },
    {
      number: '4',
      title: 'Организуем доставку',
      description: 'Импортируем деталь и доставляем до вашего объекта'
    }
  ];

  return (
    <section id="how-we-work" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-slate-900 text-center">
          Как мы работаем
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center text-xl mb-4 mx-auto">
                {step.number}
              </div>
              <h3 className="text-lg mb-3 text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
