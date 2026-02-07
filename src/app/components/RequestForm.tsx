import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Checkbox } from '@/app/components/ui/checkbox';

export function RequestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

  useEffect(() => {
    // Check if redirected back with success parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
      setShowSuccess(true);
      // Remove the success parameter from URL
      window.history.replaceState({}, '', window.location.pathname);
      
      // Hide success message after 10 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 10000);
    }
  }, []);

  const handleSubmit = () => {
    setIsSubmitting(true);
  };

  return (
    <section id="request-form" className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-3 text-slate-900 text-center">
          Запрос на поставку
        </h2>
        <p className="text-center text-slate-600 mb-10">
          Заполните форму, и мы свяжемся с вами в течение рабочего дня
        </p>

        {showSuccess && (
          <div className="bg-green-50 border border-green-200 p-6 mb-6 text-center">
            <p className="text-green-900 text-lg mb-2">✓ Запрос успешно отправлен!</p>
            <p className="text-green-700">Мы свяжемся с вами в ближайшее время</p>
          </div>
        )}

        <form 
          action="https://formspree.io/f/mrepqjno" 
          method="POST"
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="company" className="text-slate-700">Компания</Label>
              <Input
                id="company"
                name="company"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="contactName" className="text-slate-700">Контактное лицо</Label>
              <Input
                id="contactName"
                name="contactName"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-slate-700">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-slate-700">Телефон</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="partDetails" className="text-slate-700">Описание детали</Label>
            <Textarea
              id="partDetails"
              name="partDetails"
              required
              rows={4}
              placeholder="Укажите каталожный номер, маркировку или описание необходимой детали"
              className="mt-2"
            />
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="privacy-consent"
              checked={agreedToPrivacy}
              onCheckedChange={(checked) => setAgreedToPrivacy(checked === true)}
              required
            />
            <label
              htmlFor="privacy-consent"
              className="text-sm text-slate-700 leading-relaxed cursor-pointer"
            >
              Я даю согласие на{' '}
              <Link 
                to="/personal-data-processing" 
                className="text-slate-700 underline hover:text-slate-900"
                target="_blank"
              >
                обработку персональных данных
              </Link>
            </label>
          </div>

          {/* Hidden field for Formspree to redirect back */}
          <input type="hidden" name="_next" value={window.location.href + '?success=true'} />
          
          {/* Formspree settings */}
          <input type="hidden" name="_subject" value="Новый запрос с сайта TECHNIXA" />

          <button
            type="submit"
            className="w-full py-4 bg-slate-900 text-white hover:bg-slate-800 transition-colors text-lg disabled:opacity-50"
            disabled={isSubmitting || !agreedToPrivacy}
          >
            {isSubmitting ? 'Отправка...' : 'Отправить запрос'}
          </button>

          <p className="text-sm text-slate-500 text-center">
            Нажимая кнопку, вы соглашаетесь на{' '}
            <Link 
              to="/personal-data-processing" 
              className="text-slate-700 underline hover:text-slate-900"
              target="_blank"
            >
              обработку персональных данных
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}