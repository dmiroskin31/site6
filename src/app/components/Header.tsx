import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-[#007BFF]">
            TECHNIXA
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              О нас
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('contact-section')}
              className="text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              Контакты
            </button>
            <button
              onClick={() => scrollToSection('hero-form')}
              className="px-6 py-2.5 bg-[#FF9500] text-white hover:bg-[#e68600] transition-colors rounded"
            >
              Запросить запчасть
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-left text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              О нас
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-left text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('contact-section')}
              className="text-left text-slate-700 hover:text-[#007BFF] transition-colors"
            >
              Контакты
            </button>
            <button
              onClick={() => scrollToSection('hero-form')}
              className="px-6 py-2.5 bg-[#FF9500] text-white hover:bg-[#e68600] transition-colors rounded text-left"
            >
              Запросить запчасть
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
