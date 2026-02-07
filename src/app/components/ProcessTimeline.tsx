import { Search, CreditCard, Truck, CheckCircle } from 'lucide-react';

export function ProcessTimeline() {
  const steps = [
    {
      icon: Search,
      title: 'Поиск запчасти',
      description: 'Вы отправляете запрос с каталожным номером или описанием детали. Мы находим поставщика в течение 24 часов.'
    },
    {
      icon: CreditCard,
      title: 'Согласование и оплата',
      description: 'Предоставляем коммерческое предложение с ценой и сроками. После согласования принимаем оплату.'
    },
    {
      icon: Truck,
      title: 'Доставка',
      description: 'Организуем логистику и таможенное оформление. Отслеживание груза на каждом этапе.'
    },
    {
      icon: CheckCircle,
      title: 'Получение',
      description: 'Доставка до вашего склада. Предоставляем все необходимые документы и гарантию.'
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Процесс работы
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Простой и прозрачный путь от запроса до получения запчасти
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Timeline Line */}
          <div className="absolute top-20 left-0 right-0 h-1 bg-[#007BFF] opacity-20"></div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-[#007BFF] rounded-full flex items-center justify-center shadow-lg relative z-10">
                    <step.icon className="text-white" size={28} />
                  </div>
                </div>
                
                {/* Step Number */}
                <div className="text-center mb-4">
                  <span className="inline-block px-4 py-1 bg-[#FF9500] text-white rounded-full text-sm font-semibold">
                    Шаг {index + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              {/* Left side - Icon and Line */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#007BFF] rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                  <step.icon className="text-white" size={24} />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-full bg-[#007BFF] opacity-20 mt-2"></div>
                )}
              </div>

              {/* Right side - Content */}
              <div className="pb-8 flex-1">
                <span className="inline-block px-3 py-1 bg-[#FF9500] text-white rounded-full text-xs font-semibold mb-3">
                  Шаг {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
