import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion, AnimatePresence } from 'motion/react';

interface FAQProps {
  currentLang: LanguageCode;
  dir: 'rtl' | 'ltr';
}

export default function FAQ({ currentLang, dir }: FAQProps) {
  const t = translations[currentLang].faq;
  const tPricing = translations[currentLang].pricing;

  const faqs = [
    { q: t.q1, a: t.a1 },
    { q: t.q2, a: t.a2 },
    { q: t.q3, a: t.a3 },
    { q: t.q4, a: t.a4 },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      
      {/* Structural Accent grid lines in background */}
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        
        {/* Transparent Pricing Card for high visual credibility on pricing block */}
        <div className="p-8 sm:p-10 rounded-[32px] bg-white/60 backdrop-blur-xl border border-white/85 shadow-2xl shadow-cyan-950/[0.01] space-y-4">
          <div className="flex items-center gap-3" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
            <span className="text-xl">💳</span>
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-slate-900">
              {tPricing.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-500 font-sans" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            {tPricing.info}
          </p>
          <div className="pt-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700 bg-cyan-100/40 px-3 py-1.5 rounded-lg inline-flex items-center gap-1" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
              🔔 {tPricing.action}
            </span>
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-6">
          <div className="text-center" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-500" />
              {currentLang === 'zh' ? '常见问题' :
               currentLang === 'ar' ? 'الدعم والمساعدة' :
               currentLang === 'ru' ? 'Часто задаваемые вопросы' :
               currentLang === 'es' ? 'Centro de Ayuda' :
               currentLang === 'id' ? 'Pusat Bantuan' : 'Help Desk'}
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-4 mb-4">
              {t.title}
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white/65 backdrop-blur-md rounded-2xl border border-white/80 hover:border-white shadow-md overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                    style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row', textAlign: dir === 'rtl' ? 'right' : 'left' }}
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-slate-800 pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-550' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed font-sans border-t border-slate-200/45" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
