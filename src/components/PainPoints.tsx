import { Landmark, Languages, Landmark as CardIcon, FileWarning, SearchX } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface PainPointsProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function PainPoints({ currentLang, dir }: PainPointsProps) {
  const t = translations[currentLang].pain;

  const cards = [
    {
      icon: <SearchX className="w-6 h-6 text-rose-500" />,
      title: t.item1Title,
      desc: t.item1Desc,
    },
    {
      icon: <Languages className="w-6 h-6 text-rose-500" />,
      title: t.item2Title,
      desc: t.item2Desc,
    },
    {
      icon: <FileWarning className="w-6 h-6 text-rose-500" />,
      title: t.item3Title,
      desc: t.item3Desc,
    },
    {
      icon: <CardIcon className="w-6 h-6 text-rose-500" />,
      title: t.item4Title,
      desc: t.item4Desc,
    },
  ];

  return (
    <section id="pain" className="py-20 bg-white relative overflow-hidden">
      
      {/* Structural Accent grid lines in background */}
      <div className="absolute inset-0 tech-grid opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
          <h2 className="text-xs font-mono font-bold tracking-widest text-teal-600 uppercase mb-4">
            {currentLang === 'zh' ? '就医现实与难点' : currentLang === 'ar' ? 'العوائق الطبية' : currentLang === 'ru' ? 'Препятствия' : currentLang === 'es' ? 'Desafíos comunes' : currentLang === 'id' ? 'Tantangan' : 'Medical Challenges'}
          </h2>
          <p className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            <span>{t.title}</span>
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
              {t.accent}
            </span>
          </p>
        </div>

        {/* 2x2 Bento Inspired Contrast Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white/60 backdrop-blur-xl p-8 rounded-[32px] border border-white/80 shadow-xl shadow-cyan-950/[0.02] hover:shadow-cyan-950/[0.04] hover:border-white transition-all duration-300 group flex gap-6"
              style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cyan-50/70 border border-cyan-100/50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                {card.icon}
              </div>
              <div className="space-y-2" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                <h3 className="font-display font-bold text-lg text-slate-800">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 font-sans">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlight Empathy Anchor Panel */}
        <div className="mt-14 p-6 rounded-[22px] bg-white/50 backdrop-blur-md border border-white/80 shadow-md text-center">
          <p className="text-sm font-medium text-slate-700 font-sans">
            🏥 <strong className="text-cyan-950 font-semibold">{t.empathy}</strong>
          </p>
        </div>

      </div>
    </section>
  );
}
