import { CheckCircle, Activity, ShieldCheck, Zap, Heart } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface HeroProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function Hero({ currentLang, dir }: HeroProps) {
  const t = translations[currentLang].hero;

  // Dynamically split the official wording from the translations document
  const title = t.title;
  let part1 = title;
  let part2 = "";

  if (currentLang === 'en') {
    const idx = title.indexOf("Face");
    if (idx !== -1) {
      part1 = title.substring(0, idx + 4);
      part2 = title.substring(idx + 4);
    }
  } else if (currentLang === 'zh') {
    const idx = title.indexOf("面对");
    if (idx !== -1) {
      part1 = title.substring(0, idx + 2);
      part2 = title.substring(idx + 2);
    }
  } else if (currentLang === 'ar') {
    const idx = title.indexOf("تواجه");
    if (idx !== -1) {
      part1 = title.substring(0, idx + 5);
      part2 = title.substring(idx + 5);
    }
  } else if (currentLang === 'ru') {
    const idx = title.indexOf("справляться с");
    if (idx !== -1) {
      part1 = title.substring(0, idx + 13);
      part2 = title.substring(idx + 13);
    }
  } else if (currentLang === 'es') {
    const idx = title.indexOf("solo a");
    if (idx !== -1) {
      part1 = title.substring(0, idx);
      part2 = title.substring(idx);
    }
  } else if (currentLang === 'id') {
    const idx = title.indexOf("Menghadapi");
    if (idx !== -1) {
      part1 = title.substring(0, idx + 10);
      part2 = title.substring(idx + 10);
    }
  }

  // Multilingual labels for support badges
  const verifiedCompanionsText = 
    currentLang === 'zh' ? '实名严选陪诊' :
    currentLang === 'ar' ? 'مرافقون معتمدون' :
    currentLang === 'ru' ? 'Проверенные гиды' :
    currentLang === 'es' ? 'Acompañantes Verificados' :
    currentLang === 'id' ? 'Pendamping Terverifikasi' : 'Verified Companions';

  const zeroHiddenFeesText = 
    currentLang === 'zh' ? '无隐性收费' :
    currentLang === 'ar' ? 'لا توجد رسوم مخفية' :
    currentLang === 'ru' ? 'Без скрытых комиссий' :
    currentLang === 'es' ? 'Sin Cargos Ocultos' :
    currentLang === 'id' ? 'Tanpa Biaya Tersembunyi' : 'Zero Hidden Fees';

  const billingOrSupportText = 
    currentLang === 'zh' ? '24/7 匹配支持' :
    currentLang === 'ar' ? 'دعم مطابقة على مدار الساعة' :
    currentLang === 'ru' ? 'Поддержка в подборе 24/7' :
    currentLang === 'es' ? 'Soporte de Emparejamiento 24/7' :
    currentLang === 'id' ? 'Dukungan Pencocokan 24/7' : '24/7 Matching Support';

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50 tech-dot-grid">
      
      {/* Absolute floating blurred gradients for Frosted Glass theme */}
      <div className="absolute top-1/4 left-[5%] w-96 h-96 bg-cyan-100/40 rounded-full blur-[110px] -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-[10%] w-80 h-80 bg-emerald-100/40 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyan-50/20 to-emerald-50/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Detail Grid Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
            
            {/* Vibe Badge */}
            <div className={`flex justify-center lg:justify-start ${dir === 'rtl' ? 'lg:justify-end' : ''}`}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[11px] font-bold text-emerald-700 uppercase tracking-wider shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {t.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-5xl leading-[1.1] tracking-tight text-slate-900">
              <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-transparent">
                {part1}
              </span>
              {part2 && <br className="hidden sm:block" />}
              {part2 && (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-emerald-500 font-extrabold">
                  {part2}
                </span>
              )}
            </h1>

            {/* Subtext */}
            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-500">
              {t.subtitle}
            </p>

            {/* Direct Multi-Choice CTA buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start ${dir === 'rtl' ? 'lg:justify-end' : ''} pt-3`}>
              <a
                href="https://tally.so/r/VL4Rey"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2"
              >
                <span>{t.ctaPrimary.replace(' &rarr;', '').replace('&rarr;', '')}</span>
                <span className="font-mono text-lg">&rarr;</span>
              </a>
              <a
                href="https://wa.me/message/4IP2WCSZR6HIK1"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 text-emerald-700 bg-emerald-50/70 border border-emerald-200/40 hover:bg-emerald-100/40 font-semibold rounded-xl transition-all shadow-sm text-center flex items-center justify-center gap-2"
              >
                Quick Chat via WhatsApp
              </a>
            </div>

            {/* Minimal High-End Badgework & Vouching Indicators */}
            <div className={`flex flex-wrap gap-4 pt-6 justify-center lg:justify-start ${dir === 'rtl' ? 'lg:justify-end border-r-2 lg:border-r-slate-200' : 'lg:border-l-2 lg:border-l-slate-200 lg:pl-4'} text-slate-500 text-xs font-medium`}>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-550" />
                <span>{verifiedCompanionsText}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-550" />
                <span>{zeroHiddenFeesText}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-600" />
                <span>{billingOrSupportText}</span>
              </div>
            </div>

          </div>

          {/* Right Floating Simulation Graphics Grid Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            
            {/* Visual Frame mimicking a sophisticated interactive booking radar */}
            <div className="relative w-full max-w-[420px] aspect-square rounded-[32px] bg-white/65 backdrop-blur-xl border border-white/85 p-6 shadow-2xl shadow-cyan-900/5 transition-all duration-500 hover:scale-[1.01]">
              
              {/* Top Accent Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/50">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[10px] font-mono font-bold tracking-wider text-cyan-700 bg-cyan-100/40 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Dispatch
                </div>
              </div>

              {/* Matching radar animation simulating beautiful active care service maps */}
              <div className="relative h-64 my-4 rounded-2xl bg-slate-55/35 flex items-center justify-center overflow-hidden border border-slate-200/50">
                
                {/* Simulated concentric medical radar waves */}
                <div className="absolute w-44 h-44 rounded-full border border-cyan-500/10 animate-[ping_4s_infinite]" />
                <div className="absolute w-32 h-32 rounded-full border border-emerald-500/10 animate-[ping_3s_infinite]" />
                <div className="absolute w-20 h-20 rounded-full border border-cyan-500/10 animate-[ping_2s_infinite]" />

                {/* Patient Tag */}
                <div className="absolute top-6 left-6 bg-white/70 backdrop-blur-md p-2.5 rounded-xl shadow-lg border border-white/80 flex items-center gap-2.5">
                  <span className="text-xl">🇬🇧</span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-800 leading-none">John (London)</span>
                    <span className="text-[8px] font-mono text-slate-500 mt-1">Eye Checkup - Shanghai</span>
                  </div>
                </div>

                {/* Target Match Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                  <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
                  <line x1="80%" y1="75%" x2="50%" y2="50%" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
                </svg>

                {/* Center Core Brand Logo Shield */}
                <div className="z-10 w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <Heart className="w-6 h-6 fill-white" />
                </div>

                {/* Matched Companion Tag */}
                <div className="absolute bottom-6 right-6 bg-white/70 backdrop-blur-md p-2.5 rounded-xl shadow-lg border border-white/80 flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center font-display font-black text-xs text-cyan-800">
                      LY
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-800 leading-none">Li (Verifed Companion)</span>
                    <span className="text-[8px] font-mono text-emerald-600 mt-1">Fluent English • Dep. Eye</span>
                  </div>
                </div>

              </div>

              {/* Bottom live stats blocks for modern flat grid styling */}
              <div className="grid grid-cols-3 gap-2 text-center pt-2">
                <div className="p-2.5 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60">
                  <h4 className="text-xs font-bold text-slate-450 mb-0.5">{t.stat1}</h4>
                  <p className="font-display font-black text-base text-cyan-600">{t.stat1Val}</p>
                </div>
                <div className="p-2.5 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60">
                  <h4 className="text-xs font-bold text-slate-450 mb-0.5">{t.stat2}</h4>
                  <p className="font-display font-black text-base text-emerald-600">{t.stat2Val}</p>
                </div>
                <div className="p-2.5 bg-white/40 backdrop-blur-sm rounded-xl border border-white/40">
                  <h4 className="text-xs font-bold text-slate-450 mb-0.5">{t.stat3}</h4>
                  <p className="font-display font-black text-base text-cyan-600">{t.stat3Val}</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
