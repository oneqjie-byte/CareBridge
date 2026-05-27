import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface HowItWorksProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function HowItWorks({ currentLang, dir }: HowItWorksProps) {
  const t = translations[currentLang].how;

  const steps = [
    {
      num: t.step1Num,
      title: t.step1Title,
      description: t.step1Desc,
    },
    {
      num: t.step2Num,
      title: t.step2Title,
      description: t.step2Desc,
    },
    {
      num: t.step3Num,
      title: t.step3Title,
      description: t.step3Desc,
    },
  ];

  return (
    <section id="how" className="py-20 bg-white relative overflow-hidden">
      
      {/* Absolute floating backdrop graphics */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-teal-50/50 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
          <h2 className="text-xs font-mono font-bold tracking-widest text-teal-600 uppercase mb-4">
            {currentLang === 'zh' ? '贴心服务流程' : currentLang === 'ar' ? 'طريقة الاستخدام' : currentLang === 'ru' ? 'Как заказать' : currentLang === 'es' ? 'Cómo ayudamos' : currentLang === 'id' ? 'Alur Layanan' : 'Simple Flow'}
          </h2>
          <p className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            {t.title}
          </p>
        </div>

        {/* Steps Grid Connected by a Subtle Vector Path */}
        <div className="relative">
          
          {/* Desktop connecting dotted line vector */}
          <div className="hidden lg:block absolute top-12 left-[15%] right-[15%] h-0.5 border-t border-dashed border-teal-500/20 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="flex flex-col items-center text-center px-4"
              >
                
                {/* Visual Circle with Number */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center shadow-lg group hover:scale-105 transition-transform duration-300">
                    <span className="font-mono font-black text-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                      {step.num}
                    </span>
                  </div>
                  
                  {/* Subtle radiating ping ring on the central matched step */}
                  {idx === 1 && (
                    <span className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping -z-10" />
                  )}
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs font-sans">
                  {step.description}
                </p>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
