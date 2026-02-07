import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from '@/app/components/HomePage';
import { PrivacyPolicy } from '@/app/components/PrivacyPolicy';
import { PersonalDataProcessing } from '@/app/components/PersonalDataProcessing';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = 'TECHNIXA - Запчасти для промышленного оборудования и станков';
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/personal-data-processing" element={<PersonalDataProcessing />} />
      </Routes>
    </BrowserRouter>
  );
}