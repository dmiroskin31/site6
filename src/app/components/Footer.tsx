import { Send, MessageSquare, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const phoneNumber = '+79885743585';
  const phoneDisplay = '+7 988 574 3585';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-[#007BFF] mb-4">TECHNIXA</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Поставка запчастей для промышленного оборудования и станков с ЧПУ. 
              Параллельный импорт из Европы и Азии.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Информация</h4>
            <div className="space-y-2">
              <Link 
                to="/privacy-policy" 
                className="block text-slate-400 hover:text-[#FF9500] transition-colors"
              >
                Политика конфиденциальности
              </Link>
              <Link 
                to="/personal-data-processing" 
                className="block text-slate-400 hover:text-[#FF9500] transition-colors"
              >
                Согласие на обработку персональных данных
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Контакты</h4>
            <div className="space-y-3">
              <a 
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 text-slate-400 hover:text-[#FF9500] transition-colors"
              >
                <Phone size={18} />
                {phoneDisplay}
              </a>
              <a 
                href="mailto:info@technixa.ru"
                className="flex items-center gap-2 text-slate-400 hover:text-[#FF9500] transition-colors"
              >
                <Mail size={18} />
                info@technixa.ru
              </a>
            </div>
            
            <div className="flex items-center gap-4 mt-6">
              <a 
                href={`https://t.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-[#007BFF] rounded-lg flex items-center justify-center transition-colors"
                title="Telegram"
              >
                <Send size={20} />
              </a>
              <a 
                href="https://max.ru/u/f9LHodD0cOIcV6ZS-JMTrmc61oVVfV2MJgXzWNtYlcx14Dp7s7VNJG1OzSo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-[#FF9500] rounded-lg flex items-center justify-center transition-colors"
                title="Max Messenger"
              >
                <MessageSquare size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {currentYear} TECHNIXA. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}