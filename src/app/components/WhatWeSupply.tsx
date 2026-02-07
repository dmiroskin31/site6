export function WhatWeSupply() {
  const items = [
    'Механические узлы и комплектующие',
    'Направляющие, ШВП, подшипники',
    'Гидравлические компоненты',
    'Электроника и CNC-компоненты',
    'Расходные и изнашиваемые элементы',
    'Запчасти по каталожным номерам'
  ];

  return (
    <section id="what-we-supply" className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-slate-900 text-center">
          Что поставляем
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div key={index} className="bg-white p-6 border border-slate-200 hover:border-slate-900 transition-colors">
              <div className="flex items-start">
                <span className="mr-3 text-slate-400">•</span>
                <span className="text-slate-700">{item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}