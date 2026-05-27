import { Check, Users, ShieldCheck } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface TrustAndWhoProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function TrustAndWho({ currentLang, dir }: TrustAndWhoProps) {
  const tTrust = translations[currentLang].trust;
  const tWho = translations[currentLang].who;
  const tUseCases = translations[currentLang].usecases;

  const checkers = [
    tTrust.check1,
    tTrust.check2,
    tTrust.check3,
    tTrust.check4,
  ];

  const categories = [
    { title: tWho.cat1Title, desc: tWho.cat1Desc },
    { title: tWho.cat2Title, desc: tWho.cat2Desc },
    { title: tWho.cat3Title, desc: tWho.cat3Desc },
    { title: tWho.cat4Title, desc: tWho.cat4Desc },
  ];

  const situations = [
    tUseCases.item1,
    tUseCases.item2,
    tUseCases.item3,
    tUseCases.item4,
    tUseCases.item5,
    tUseCases.item6,
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      
      {/* Background decoration grid lines */}
      <div className="absolute inset-0 tech-dot-grid opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* Module 1: Vetting and Rigorous screening list */}
        <div className="max-w-4xl mx-auto space-y-8" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-50 border border-cyan-100 rounded-full text-[11px] font-bold text-cyan-700 uppercase tracking-wider shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
              {currentLang === 'zh' ? 'CareBridge 严选标准' :
               currentLang === 'ar' ? 'معايير تدقيق CareBridge' :
               currentLang === 'ru' ? 'Стандарты отбора CareBridge' :
               currentLang === 'es' ? 'Estándar de Verificación CareBridge' :
               currentLang === 'id' ? 'Standar Penyeleksian CareBridge' : 'CareBridge Vouching Standard'}
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-slate-900 leading-tight">
              {tTrust.title}
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent font-extrabold">
                {tTrust.accent}
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-500 font-sans">
              {tTrust.desc}
            </p>
          </div>

          {/* Checkmark List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {checkers.map((check, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3 bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/80 hover:border-white shadow-md transition-all"
                style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}
              >
                <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 text-white flex items-center justify-center shadow-md">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span className="text-sm font-semibold text-slate-700 font-sans">
                  {check}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Module 2: Who We Help (4 Columns/Grid) */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[11px] font-bold text-emerald-700 uppercase tracking-wider shadow-sm">
              <Users className="w-3.5 h-3.5 text-emerald-500" />
              {currentLang === 'zh' ? '适用人群' :
               currentLang === 'ar' ? 'الفئات المستهدفة' :
               currentLang === 'ru' ? 'Целевая аудитория' :
               currentLang === 'es' ? 'Público Objetivo' :
               currentLang === 'id' ? 'Target Demografis' : 'Target Demographics'}
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 mt-4">
              {tWho.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <div 
                key={idx} 
                className="bg-white/60 backdrop-blur-xl p-6 rounded-[28px] border border-white/85 hover:border-white shadow-xl shadow-cyan-950/[0.01] hover:shadow-cyan-950/[0.03] transition-all space-y-3"
                style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-50/70 text-cyan-700 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <h4 className="font-display font-bold text-base text-slate-800">{cat.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Module 3: Common Situations (Situational Use Cases styled elegantly) */}
        <div className="pt-8 border-t border-slate-200/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <h3 className="font-display font-black text-2xl text-slate-800 mb-4">{tUseCases.title}</h3>
            <p className="text-sm leading-relaxed text-slate-500 font-sans">
              {currentLang === 'zh' ? '无论是夜间高温突发不适，还是定期的常规妇产、配药诊疗，我们严选的专业人员都能实时就位。' :
               currentLang === 'ar' ? 'سواء كان الأمر يتعلق بحمى مفاجئة في منتصف الليل أو فحص مجدول، فإن شركاءنا على استعداد تام لدعمك جسدياً.' :
               currentLang === 'ru' ? 'Будь то внезапная ночная лихорадка или плановый осмотр, наши партнеры полностью готовы оказать вам физическую поддержку.' :
               currentLang === 'es' ? 'Ya sea por una fiebre repentina a medianoche o un chequeo programado, nuestros socios están completamente preparados para apoyarlo físicamente.' :
               currentLang === 'id' ? 'Baik itu demam mendadak di tengah malam atau pemeriksaan terjadwal, mitra kami sepenuhnya siap untuk mendukung Anda secara fisik.' :
               'Whether it is a sudden midnight fever or a scheduled check-up, our partners are fully prepared to support you physically.'}
            </p>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {situations.map((sit, idx) => (
              <div 
                key={idx} 
                className="p-4 bg-white/60 backdrop-blur-md rounded-xl border border-white/80 hover:border-white shadow-md flex items-center gap-3"
                style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-455 shadow-sm flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700 font-sans" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>{sit}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
