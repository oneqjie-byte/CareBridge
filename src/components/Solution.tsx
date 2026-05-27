import { ClipboardCheck, Route, FileSpreadsheet, UserCheck } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface SolutionProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function Solution({ currentLang, dir }: SolutionProps) {
  const t = translations[currentLang].sol;

  const solutions = [
    {
      icon: <ClipboardCheck className="w-6 h-6 text-teal-600" />,
      title: t.item1Title,
      desc: t.item1Desc,
    },
    {
      icon: <FileSpreadsheet className="w-6 h-6 text-teal-600" />,
      title: t.item2Title,
      desc: t.item2Desc,
    },
    {
      icon: <Route className="w-6 h-6 text-teal-600" />,
      title: t.item3Title,
      desc: t.item3Desc,
    },
    {
      icon: <UserCheck className="w-6 h-6 text-teal-600" />,
      title: t.item4Title,
      desc: t.item4Desc,
    },
  ];

  return (
    <section id="solution" className="py-20 bg-slate-50 relative overflow-hidden">
      
      {/* Absolute light cyan and emerald ambient design circles */}
      <div className="absolute top-[10%] right-[3%] w-72 h-72 bg-emerald-100/30 rounded-full blur-[80px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[3%] w-72 h-72 bg-cyan-100/35 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-600 uppercase mb-4">
            {currentLang === 'zh' ? 'CareBridge 专属方案' : currentLang === 'ar' ? 'حلول ذكية للمستشفيات' : currentLang === 'ru' ? 'Наше решение' : currentLang === 'es' ? 'Nuestra Solución' : currentLang === 'id' ? 'Solusi Kami' : 'Designed Solution'}
          </h2>
          <p className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            {t.title}
          </p>
          <p className="mt-4 text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto text-sm sm:text-base">
            {t.tagline}
          </p>
        </div>

        {/* 4 Column Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((sol, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="bg-white/60 backdrop-blur-xl p-7 rounded-[32px] border border-white/80 shadow-xl shadow-cyan-950/[0.01] hover:shadow-cyan-950/[0.03] hover:border-white group transition-all duration-300"
            >
              <div 
                className="flex flex-col gap-4" 
                style={{ alignItems: dir === 'rtl' ? 'flex-end' : 'flex-start' }}
              >
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-cyan-50/70 flex items-center justify-center p-2.5 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-emerald-500 group-hover:text-white group-hover:scale-105 transition-all text-cyan-600 duration-300">
                  {sol.icon}
                </div>

                {/* Text Context */}
                <div className="space-y-2 mt-2" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                  <h3 className="font-display font-bold text-lg text-slate-800">
                    {sol.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-500 font-sans">
                    {sol.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
