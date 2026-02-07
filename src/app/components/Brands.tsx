export function Brands() {
  const brandCategories = [
    {
      title: 'Металлообработка / станки',
      brands: [
        'Trumpf', 'Haas', 'DMG Mori', 'Mazak', 'Okuma', 'Hermle',
        'Doosan', 'Makino', 'Hurco', 'Fanuc', 'Siemens (CNC)', 'Heidenhain'
      ]
    },
    {
      title: 'Листообработка',
      brands: [
        'Amada', 'Bystronic', 'Salvagnini', 'Prima Power', 'LVD'
      ]
    },
    {
      title: 'Гидравлика и компоненты',
      brands: [
        'Bosch Rexroth', 'Parker', 'Eaton', 'Hydac', 'Festo'
      ]
    },
    {
      title: 'Погрузочная и спецтехника',
      brands: [
        'Bobcat', 'Caterpillar', 'JCB', 'Komatsu', 'Volvo CE'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-slate-900 mb-4">
          Оборудование и бренды, с которыми мы работаем
        </h2>
        
        <p className="text-slate-600 mb-12 max-w-3xl">
          TECHNIXA занимается поставкой запчастей, узлов и комплектующих для промышленного оборудования и станков. 
          Мы работаем с металлообрабатывающим, листообрабатывающим, токарным, фрезерным оборудованием, 
          а также с промышленной гидравликой и электроникой. Подбираем оригинальные запчасти и аналоги, 
          ориентируясь на сроки и техническую совместимость.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {brandCategories.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-xl text-slate-900 mb-4 pb-2 border-b border-slate-200">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.brands.map((brand, brandIdx) => (
                  <li key={brandIdx} className="text-slate-700 flex items-start">
                    <span className="text-slate-400 mr-2">•</span>
                    {brand}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
