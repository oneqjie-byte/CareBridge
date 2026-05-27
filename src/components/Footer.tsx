import { Mail, PhoneCall, Heart, Shield } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../translations';

interface FooterProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

export default function Footer({ currentLang, dir }: FooterProps) {
  const t = translations[currentLang].disclaimer;

  return (
    <footer className="bg-slate-950/90 backdrop-blur-xl text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Split segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-slate-900">
          
          {/* Logo brand info */}
          <div className="space-y-4" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <div className="flex items-center gap-2.5" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-400 to-emerald-400 flex items-center justify-center p-2 text-slate-900 shadow-md">
                <Heart className="w-5 h-5 fill-slate-900 text-slate-900" />
              </div>
              <span className="font-display font-semibold text-lg text-white tracking-tight">CareBridge</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed font-sans">
              {currentLang === 'zh' 
                ? '我们为来华外籍人士与商旅游客匹配专业、严谨的双语陪诊向导，搭建就医沟通桥梁，守护您在异国他乡的健康。'
                : 'Matching trusted, bilingual medical guiding companions for expats and travelers visiting China, creating a bridge of care when you need it most.'}
            </p>
          </div>

          {/* Quick Connections Contacts */}
          <div className="flex flex-col md:items-end justify-center space-y-3.5" style={{ alignItems: dir === 'rtl' ? 'flex-start' : 'flex-end', textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <h4 className="text-xs font-mono font-bold uppercase text-slate-300 tracking-wider">
              {currentLang === 'zh' ? '联系与协助' : 'Connect with Us'}
            </h4>
            
            <div className="flex flex-col gap-2 md:items-end" style={{ alignItems: dir === 'rtl' ? 'flex-start' : 'flex-end' }}>
              <a 
                href="mailto:carebridgechina@gmail.com" 
                className="flex items-center gap-2 text-xs sm:text-sm hover:text-cyan-400 transition-colors"
                style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}
              >
                <Mail className="w-4 h-4 text-slate-500" />
                <span className="font-mono">carebridgechina@gmail.com</span>
              </a>
              <a 
                href="https://wa.me/message/4IP2WCSZR6HIK1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-xs sm:text-sm hover:text-cyan-400 transition-colors"
                style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}
              >
                <PhoneCall className="w-4 h-4 text-slate-500" />
                <span className="font-mono">WhatsApp Support Desk</span>
              </a>
            </div>
          </div>

        </div>

        {/* Clinical Disclaimer Block */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex gap-4 items-start" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
          <Shield className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-slate-500 font-sans" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            {t.text}
          </p>
        </div>

        {/* Copyright branding bottom */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-slate-600 font-mono">
          <span>{t.rights}</span>
          <span className="flex items-center gap-1.5 justify-center">
            <span>Made with Care in China</span>
          </span>
        </div>

      </div>
    </footer>
  );
}
