export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-3 text-slate-600 text-sm uppercase tracking-wider">
          TECHNIXA
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-slate-900 leading-tight">
          Запчасти для промышленного оборудования и станков
        </h1>
        
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Параллельный импорт из Европы и Азии. Находим сложные детали для станков с ЧПУ и спецоборудования. Работаем напрямую с производителями.
        </p>

        <button
          onClick={scrollToContact}
          className="px-10 py-4 bg-slate-900 text-white hover:bg-slate-800 transition-colors text-lg"
        >
          Связаться с нами
        </button>
      </div>
    </section>
  );
}