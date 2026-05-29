import { useState } from 'react';
import { Globe, Heart, Menu, X, ChevronDown, Check } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations, languageNames } from '../translations';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentLang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  dir: 'ltr' | 'rtl';
}

export default function Navbar({ currentLang, setLang, dir }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const t = translations[currentLang].nav;

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const handleLangSelect = (lang: LanguageCode) => {
    setLang(lang);
    setDropdownOpen(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/80 shadow-md shadow-slate-900/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 p-[2px] shadow-sm group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-white/90 rounded-[10px] flex items-center justify-center">
                <Heart className="w-5.5 h-5.5 text-cyan-600 fill-cyan-50 group-hover:fill-emerald-50 group-hover:text-emerald-600 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 group-hover:from-cyan-600 group-hover:to-emerald-650 transition-colors">
                {t.brand}
              </span>
              <span className="text-[10px] font-mono tracking-wider text-cyan-600 uppercase">
                {t.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Nav Actions */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#pain" className="text-sm font-medium text-slate-650 hover:text-cyan-600 transition-colors">
              {currentLang === 'zh' ? '就医痛点' : currentLang === 'ar' ? 'العوائق' : currentLang === 'ru' ? 'Проблемы' : currentLang === 'es' ? 'Problemas' : currentLang === 'id' ? 'Kendala' : 'Obstacles'}
            </a>
            <a href="#solution" className="text-sm font-medium text-slate-650 hover:text-cyan-600 transition-colors">
              {currentLang === 'zh' ? '陪伴方案' : currentLang === 'ar' ? 'الحل' : currentLang === 'ru' ? 'Решение' : currentLang === 'es' ? 'Solución' : currentLang === 'id' ? 'Solusi' : 'Solution'}
            </a>
            <a href="#how" className="text-sm font-medium text-slate-650 hover:text-cyan-600 transition-colors">
              {currentLang === 'zh' ? '服务流程' : currentLang === 'ar' ? 'كيف نعمل' : currentLang === 'ru' ? 'Как это работает' : currentLang === 'es' ? 'Cómo funciona' : currentLang === 'id' ? 'Cara Kerja' : 'How it works'}
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-650 hover:text-cyan-600 transition-colors">
              FAQ
            </a>
            <div className="h-4 w-px bg-slate-200"></div>

            {/* Language Dropdown Selector */}
            <div className="relative">
              <button
                id="lang-selector-btn"
                onClick={toggleDropdown}
                className="flex items-center gap-2 bg-white/60 backdrop-blur-md border border-slate-200 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white transition-all shadow-sm text-sm font-medium text-slate-700"
              >
                <span>{languageNames[currentLang].flag}</span>
                <span>{languageNames[currentLang].native}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    id="lang-dropdown-menu"
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-48 bg-white/70 backdrop-blur-xl rounded-2xl border border-white/80 shadow-2xl shadow-cyan-950/5 py-2 z-50`}
                  >
                    <div className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                      Select Language
                    </div>
                    {Object.entries(languageNames).map(([code, info]) => {
                      const isSelected = code === currentLang;
                      return (
                        <button
                          key={code}
                          onClick={() => handleLangSelect(code as LanguageCode)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm text-left ${
                            isSelected 
                              ? 'bg-cyan-50/60 text-cyan-700 font-medium' 
                              : 'text-slate-700 hover:bg-white/40 hover:text-slate-900'
                          } transition-colors cursor-pointer`}
                          style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}
                        >
                          <span className="flex items-center gap-2">
                            <span>{info.flag}</span>
                            <span>{info.native}</span>
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-cyan-600" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Quick CTA */}
            <a
              href="https://tally.so/r/VL4Rey"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 rounded-xl shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/25 active:scale-[0.98] transition-all"
            >
              {t.cta}
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Quick Lang Indicator Tap */}
            <button
              onClick={toggleDropdown}
              className="p-2 bg-slate-100 hover:bg-slate-200/70 rounded-lg text-slate-700 font-medium flex items-center gap-1.5 text-xs"
            >
              <span>{languageNames[currentLang].flag}</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {/* Mobile Menu Open Button */}
            <button
              onClick={toggleMenu}
              className="p-2 text-slate-600 hover:text-cyan-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dynamic Language Quick Selector Floating Dialog */}
      <AnimatePresence>
        {dropdownOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 px-4 z-50">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/80 shadow-2xl p-3 flex flex-wrap gap-2 justify-center"
            >
              {Object.entries(languageNames).map(([code, info]) => (
                <button
                  key={code}
                  onClick={() => handleLangSelect(code as LanguageCode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                    code === currentLang 
                      ? 'bg-cyan-600 text-white' 
                      : 'bg-white/40 text-slate-700 border border-slate-200/60'
                  }`}
                >
                  <span>{info.flag}</span>
                  <span>{info.native}</span>
                </button>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Nav Overlay Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/80 backdrop-blur-xl border-b border-white/80 py-4 shadow-xl overflow-hidden"
          >
            <div className="px-4 space-y-3">
              <a
                href="#pain"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 hover:text-cyan-600"
              >
                {currentLang === 'zh' ? '就医痛点' : currentLang === 'ar' ? 'العوائق' : currentLang === 'ru' ? 'Проблемы' : currentLang === 'es' ? 'Problemas' : currentLang === 'id' ? 'Kendala' : 'Obstacles'}
              </a>
              <a
                href="#solution"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 hover:text-cyan-600"
              >
                {currentLang === 'zh' ? '陪伴方案' : currentLang === 'ar' ? 'الحل' : currentLang === 'ru' ? 'Решение' : currentLang === 'es' ? 'Solución' : currentLang === 'id' ? 'Solusi' : 'Solution'}
              </a>
              <a
                href="#how"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 hover:text-cyan-600"
              >
                {currentLang === 'zh' ? '服务流程' : currentLang === 'ar' ? 'كيف نعمل' : currentLang === 'ru' ? 'Как это работает' : currentLang === 'es' ? 'Cómo funciona' : currentLang === 'id' ? 'Cara Kerja' : 'How it works'}
              </a>
              <a
                href="#faq"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 hover:text-cyan-600"
              >
                FAQ
              </a>
              
              <div className="pt-4 border-t border-slate-100">
                <a
                  href="https://tally.so/r/VL4Rey"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-cyan-500 to-emerald-500 shadow-lg shadow-cyan-500/10"
                >
                  {t.cta}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
