import { Globe, Search, Truck } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Параллельный импорт',
      description: 'Прямые поставки запчастей из Европы и Азии без официальных дистрибьюторов. Экономия до 30% от рыночной цены.'
    },
    {
      icon: Search,
      title: 'Поиск редких деталей',
      description: 'Находим сложные и редкие запчасти для станков с ЧПУ и промышленного оборудования любого производителя.'
    },
    {
      icon: Truck,
      title: 'Доставка из Европы и Азии',
      description: 'Организуем логистику и доставку запчастей из любой точки мира. Прозрачные сроки и контроль на каждом этапе.'
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Наши услуги
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Комплексные решения для поставки промышленных запчастей
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-slate-50 p-8 rounded-lg hover:shadow-lg transition-all border-2 border-transparent hover:border-[#007BFF] group"
            >
              <div className="w-16 h-16 bg-[#007BFF] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#FF9500] transition-colors">
                <service.icon className="text-white" size={32} />
              </div>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
