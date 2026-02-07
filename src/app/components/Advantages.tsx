import { TrendingDown, Shield, Headphones, Clock, Award, Package } from 'lucide-react';

export function Advantages() {
  const advantages = [
    {
      icon: TrendingDown,
      title: 'Экономия до 30%',
      description: 'Прямые поставки от производителей без посредников снижают стоимость запчастей'
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Работаем только с проверенными поставщиками. Предоставляем сертификаты и документы'
    },
    {
      icon: Headphones,
      title: 'Поддержка 24/7',
      description: 'Наши специалисты всегда на связи для консультации и решения любых вопросов'
    },
    {
      icon: Clock,
      title: 'Быстрый поиск',
      description: 'Находим нужную запчасть и предоставляем КП в течение 24 часов'
    },
    {
      icon: Award,
      title: 'Опыт и экспертиза',
      description: 'Более 5 лет работы с промышленным оборудованием и станками с ЧПУ'
    },
    {
      icon: Package,
      title: 'Надежная логистика',
      description: 'Полный контроль доставки от склада поставщика до вашего производства'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Наши преимущества
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Почему профессионалы выбирают TECHNIXA
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="flex gap-4 p-6 rounded-lg hover:bg-slate-50 transition-all group"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#FF9500] bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-opacity-100 transition-all">
                  <advantage.icon className="text-[#FF9500] group-hover:text-white transition-colors" size={24} />
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {advantage.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
