import { Phone, Mail, Send, MessageSquare } from 'lucide-react';

export function Contact() {
  const phoneNumber = '+79885743585';
  const phoneDisplay = '+7 988 574 3585';
  const email = 'info@technixa.ru';

  return (
    <section id="contact-section" className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Свяжитесь с нами
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Если вам нужна поставка запчастей или подбор аналога — свяжитесь напрямую. 
            Обсудим позицию и сразу скажем, можем ли помочь.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Телефон */}
          <a 
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-4 p-6 bg-white hover:bg-[#007BFF] hover:text-white transition-all group border-2 border-slate-200 hover:border-[#007BFF] rounded-lg shadow-sm"
          >
            <div className="w-12 h-12 bg-[#007BFF] group-hover:bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="text-white group-hover:text-[#007BFF]" size={24} />
            </div>
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-200">Телефон</div>
              <div className="text-lg font-semibold">{phoneDisplay}</div>
            </div>
          </a>

          {/* Email */}
          <a 
            href={`mailto:${email}`}
            className="flex items-center gap-4 p-6 bg-white hover:bg-[#007BFF] hover:text-white transition-all group border-2 border-slate-200 hover:border-[#007BFF] rounded-lg shadow-sm"
          >
            <div className="w-12 h-12 bg-[#007BFF] group-hover:bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="text-white group-hover:text-[#007BFF]" size={24} />
            </div>
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-200">Email</div>
              <div className="text-lg font-semibold">{email}</div>
            </div>
          </a>

          {/* Telegram */}
          <a 
            href={`https://t.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-white hover:bg-[#007BFF] hover:text-white transition-all group border-2 border-slate-200 hover:border-[#007BFF] rounded-lg shadow-sm"
          >
            <div className="w-12 h-12 bg-[#007BFF] group-hover:bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Send className="text-white group-hover:text-[#007BFF]" size={24} />
            </div>
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-200">Telegram</div>
              <div className="text-lg font-semibold">Написать</div>
            </div>
          </a>

          {/* Max Messenger */}
          <a 
            href="https://max.ru/u/f9LHodD0cOIcV6ZS-JMTrmc61oVVfV2MJgXzWNtYlcx14Dp7s7VNJG1OzSo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-white hover:bg-[#007BFF] hover:text-white transition-all group border-2 border-slate-200 hover:border-[#007BFF] rounded-lg shadow-sm"
          >
            <div className="w-12 h-12 bg-[#007BFF] group-hover:bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <MessageSquare className="text-white group-hover:text-[#007BFF]" size={24} />
            </div>
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-200">Max Messenger</div>
              <div className="text-lg font-semibold">Написать</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}