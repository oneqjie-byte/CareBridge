import { useState, startTransition } from 'react';
import { LanguageCode } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import TrustAndWho from './components/TrustAndWho';
import FAQ from './components/FAQ';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';

export default function App() {
  // Leverage 'en' as default, supporting state switches on 6 distinct regional locales
  const [currentLang, setLang] = useState<LanguageCode>('en');

  // Multi-directional engine to render naturally aligned interfaces for LTR and RTL scripts
  const dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  const handleLangChange = (lang: LanguageCode) => {
    startTransition(() => {
      setLang(lang);
    });
  };

  return (
    <div 
      className="min-h-screen bg-slate-50/90 text-slate-800 selection:bg-teal-500/15 selection:text-teal-900 transition-colors duration-300 overflow-x-hidden relative" 
      dir={dir}
    >
      {/* Frosted Glass Floating Background Blobs */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-cyan-100/40 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] left-[-150px] w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-150px] w-[500px] h-[500px] bg-teal-100/30 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] bg-cyan-100/40 rounded-full blur-[100px] pointer-events-none z-0" />

      <Navbar currentLang={currentLang} setLang={handleLangChange} dir={dir} />
      
      <main className="relative z-10">
        <Hero currentLang={currentLang} dir={dir} />
        <PainPoints currentLang={currentLang} dir={dir} />
        <Solution currentLang={currentLang} dir={dir} />
        <HowItWorks currentLang={currentLang} dir={dir} />
        <TrustAndWho currentLang={currentLang} dir={dir} />
        <FAQ currentLang={currentLang} dir={dir} />
        <ConsultationForm currentLang={currentLang} dir={dir} />
      </main>

      <Footer currentLang={currentLang} dir={dir} />
    </div>
  );
}
