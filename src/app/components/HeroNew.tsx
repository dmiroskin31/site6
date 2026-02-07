import { useState } from 'react';
import { Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroNew() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    partNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
    console.log('Form submitted:', formData);
    alert('Запрос отправлен! Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', phone: '', partNumber: '' });
  };

  return (
    <section className="pt-24 pb-20 px-4 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Поставка запчастей для CNC-станков без посредников
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Быстрый поиск, прозрачные сроки, прямые поставки от производителей
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#007BFF] rounded-full"></div>
                <span className="text-slate-700">Параллельный импорт</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FF9500] rounded-full"></div>
                <span className="text-slate-700">Европа и Азия</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#007BFF] rounded-full"></div>
                <span className="text-slate-700">Редкие детали</span>
              </div>
            </div>

            {/* Image for mobile */}
            <div className="lg:hidden mb-8 rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764115424769-ebdd2683d5a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDTkMlMjBtYWNoaW5lJTIwaW5kdXN0cmlhbCUyMG1hbnVmYWN0dXJpbmd8ZW58MXx8fHwxNzcwNDQ0MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="CNC станок"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Quick Request Form */}
            <div id="hero-form" className="bg-white p-6 rounded-lg shadow-lg border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                Быстрый запрос запчасти
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent"
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    placeholder="Телефон"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent"
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    placeholder="Каталожный номер детали"
                    value={formData.partNumber}
                    onChange={(e) => setFormData({...formData, partNumber: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-[#FF9500] text-white hover:bg-[#e68600] transition-colors rounded font-medium flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Отправить запрос
                </button>
              </form>
            </div>
          </div>

          {/* Right Image - Desktop only */}
          <div className="hidden lg:block">
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764115424769-ebdd2683d5a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDTkMlMjBtYWNoaW5lJTIwaW5kdXN0cmlhbCUyMG1hbnVmYWN0dXJpbmd8ZW58MXx8fHwxNzcwNDQ0MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="CNC станок"
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
