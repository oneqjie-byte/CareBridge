import { useState, useTransition, FormEvent } from 'react';
import { Send, Check, ShieldCheck, UserCheck, MessageSquare, AlertCircle, Heart, Phone } from 'lucide-react';
import { LanguageCode, FormState } from '../types';
import { translations } from '../translations';
import { motion, AnimatePresence } from 'motion/react';

interface ConsultationFormProps {
  currentLang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

interface SimulatedCompanion {
  name: string;
  avatar: string;
  languages: string[];
  spec: string;
  experience: string;
  city: string;
  rating: string;
}

const mockCompanions: Record<string, SimulatedCompanion> = {
  ar: {
    name: 'Ahmed Zayed / أحمد زايد',
    avatar: '👨‍⚕️',
    languages: ['العربية (Native)', '中文 (Fluent)', 'English'],
    spec: 'Traditional Chinese Medicine, Acupuncture & Orthopedics',
    experience: '3+ Years (Guang' + '安门 Hospital, Beijing)',
    city: 'Beijing / 北京',
    rating: '4.95'
  },
  ru: {
    name: 'Dmitry Volkov / Дмитрий Волков',
    avatar: '👨‍💼',
    languages: ['Русский (Native)', '中文 (Fluent)', 'English'],
    spec: 'Acute Internal Medicine, Surgery & Fever General Units',
    experience: '5+ Years (Rui' + 'jin Hospital, Shanghai)',
    city: 'Shanghai / 上海',
    rating: '4.98'
  },
  es: {
    name: 'Sofia Rodriguez / Sofía R.',
    avatar: '👩‍⚕️',
    languages: ['Español (Native)', '中文 (Fluent)', 'English'],
    spec: 'Gynecology, Prenatal Scans & Dental Care Checkups',
    experience: '3+ Years (Shenzhen Maternity & Child Healthcare)',
    city: 'Shenzhen / 深圳',
    rating: '4.91'
  },
  zh: {
    name: 'Linda Yang / 杨丽达',
    avatar: '👩‍💼',
    languages: ['简体中文 (Native)', 'English (Fluent)', '日本語'],
    spec: 'Pediatrics, Oncology & Physical Health Checkups',
    experience: '4+ Years (Sino-Red-Cross Friendship Clinical Unit)',
    city: 'Shanghai / 上海',
    rating: '4.99'
  },
  id: {
    name: 'Kevin Gunawan / K. Gunawan',
    avatar: '👨‍⚕️',
    languages: ['Bahasa Indonesia (Native)', '中文 (Fluent)', 'English'],
    spec: 'General Outpatient Care, Lab Samples, & Radiography scans',
    experience: '2+ Years (Sun Yat-sen Memorial Hospital, Guangzhou)',
    city: 'Guangzhou / 广州',
    rating: '4.89'
  },
  default: {
    name: 'Sarah Chen / 陈希媛',
    avatar: '👩‍⚕️',
    languages: ['English (Fluent)', '中文 (Native)', 'Spanish (Basic)'],
    spec: 'Cardiology outpatients, Dental clinics & Diagnostic blood panels',
    experience: '4+ Years (Union Medical College Hospital, Beijing)',
    city: 'Beijing & Beijing Area',
    rating: '4.97'
  }
};

export default function ConsultationForm({ currentLang, dir }: ConsultationFormProps) {
  const t = translations[currentLang].form;
  const [isPending, startTransition] = useTransition();

  const [form, setForm] = useState<FormState>({
    name: '',
    country: '',
    preferredLanguage: '',
    destinationCity: '',
    medicalNeed: '',
    contactType: 'WhatsApp',
    contactValue: '',
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [matchedCompanion, setMatchedCompanion] = useState<SimulatedCompanion | null>(null);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Required';
    if (!form.preferredLanguage.trim()) newErrors.preferredLanguage = 'Required';
    if (!form.contactValue.trim()) newErrors.contactValue = 'Required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    startTransition(async () => {
      // Netlify Form Submission
      try {
        const encode = (data: Record<string, string>) => {
          return Object.keys(data)
            .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
            .join('&');
        };

        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encode({
            'form-name': 'consultation',
            name: form.name,
            country: form.country || '',
            preferredLanguage: form.preferredLanguage,
            destinationCity: form.destinationCity || '',
            contactType: form.contactType,
            contactValue: form.contactValue,
          }),
        });
      } catch (error) {
        console.error('Netlify Form submission failed:', error);
      }

      // Slower simulated dispatch animation for realism
      await new Promise((resolve) => setTimeout(resolve, 1800));

      // Match dynamic companion based on preferred language or defaulted language
      const langLower = form.preferredLanguage.toLowerCase();
      let selectedCompanion = mockCompanions.default;

      if (langLower.includes('arab') || langLower.includes('العرب')) {
        selectedCompanion = mockCompanions.ar;
      } else if (langLower.includes('russ') || langLower.includes('рус')) {
        selectedCompanion = mockCompanions.ru;
      } else if (langLower.includes('span') || langLower.includes('esp')) {
        selectedCompanion = mockCompanions.es;
      } else if (langLower.includes('indo') || langLower.includes('melay')) {
        selectedCompanion = mockCompanions.id;
      } else if (langLower.includes('chin') || langLower.includes('中文') || langLower.includes('zh')) {
        selectedCompanion = mockCompanions.zh;
      } else {
        // Match by current active language selector fallback
        if (currentLang === 'ar') selectedCompanion = mockCompanions.ar;
        else if (currentLang === 'ru') selectedCompanion = mockCompanions.ru;
        else if (currentLang === 'es') selectedCompanion = mockCompanions.es;
        else if (currentLang === 'id') selectedCompanion = mockCompanions.id;
        else if (currentLang === 'zh') selectedCompanion = mockCompanions.zh;
      }

      setMatchedCompanion(selectedCompanion);
      setIsSubmitted(true);
    });
  };

  return (
    <section id="form" className="py-20 bg-slate-50 relative overflow-hidden">
      
      {/* Absolute geometric glowing radial shapes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-100/40 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-100/40 rounded-full blur-[110px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dynamic transition container */}
        <div className="bg-white/65 backdrop-blur-xl rounded-[32px] border border-white/85 shadow-2xl shadow-cyan-900/5 overflow-hidden p-6 sm:p-10">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form-entry"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Headline Info */}
                <div className="text-center space-y-3" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                    {t.title}
                  </h3>
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
                    {t.subtitle}
                  </p>
                </div>

                {/* Secure Form Body */}
                <form 
                  onSubmit={handleSubmit} 
                  name="consultation" 
                  data-netlify="true" 
                  data-netlify-honeypot="bot-field"
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2"
                >
                  <input type="hidden" name="form-name" value="consultation" />
                  <input type="hidden" name="bot-field" />
                  
                  {/* Name field */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">{t.labelName} *</label>
                    <div className="relative">
                      <input
                        id="form-name-input"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder={t.placeholderName}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-rose-400 focus:ring-rose-250' : 'border-slate-200/80 focus:border-cyan-500 focus:ring-cyan-100'} bg-white/40 focus:bg-white focus:ring-4 text-sm font-medium text-slate-800 transition-all font-sans outline-none`}
                        dir="auto"
                      />
                      {errors.name && <AlertCircle className="absolute right-3 top-3.5 w-4.5 h-4.5 text-rose-500" />}
                    </div>
                  </div>

                  {/* Country Field */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">{t.labelCountry}</label>
                    <input
                      id="form-country-input"
                      type="text"
                      value={form.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      placeholder={t.placeholderCountry}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white/40 focus:bg-white focus:ring-4 focus:ring-cyan-100 focus:border-cyan-500 text-sm font-medium text-slate-800 transition-all font-sans outline-none"
                      dir="auto"
                    />
                  </div>

                  {/* Language Selection */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">{t.labelLang} *</label>
                    <div className="relative">
                      <input
                        id="form-lang-input"
                        type="text"
                        value={form.preferredLanguage}
                        onChange={(e) => handleInputChange('preferredLanguage', e.target.value)}
                        placeholder={t.placeholderLang}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.preferredLanguage ? 'border-rose-400 focus:ring-rose-250' : 'border-slate-200/80 focus:border-cyan-500 focus:ring-cyan-100'} bg-white/40 focus:bg-white focus:ring-4 text-sm font-medium text-slate-800 transition-all font-sans outline-none`}
                        dir="auto"
                      />
                      {errors.preferredLanguage && <AlertCircle className="absolute right-3 top-3.5 w-4.5 h-4.5 text-rose-500" />}
                    </div>
                  </div>

                  {/* Destination City */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">
                      {t.labelCity} {currentLang === 'zh' ? '(可选)' : '(Optional)'}
                    </label>
                    <div className="relative">
                      <input
                        id="form-city-input"
                        type="text"
                        name="destinationCity"
                        value={form.destinationCity}
                        onChange={(e) => handleInputChange('destinationCity', e.target.value)}
                        placeholder={t.placeholderCity}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200/80 focus:border-cyan-500 focus:ring-cyan-100 bg-white/40 focus:bg-white focus:ring-4 text-sm font-medium text-slate-800 transition-all font-sans outline-none"
                        dir="auto"
                      />
                    </div>
                  </div>

                  {/* Medical need details */}
                  <div className="hidden" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                  </div>

                  {/* Contact Type selector tabs */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">{t.labelContactType}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['WhatsApp', 'Email', 'WeChat'] as const).map((type) => (
                        <button
                          id={`contact-tab-${type}`}
                          key={type}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, contactType: type }))}
                          className={`py-2 px-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                            form.contactType === type
                              ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                              : 'bg-white/40 text-slate-600 border-slate-200/80 hover:bg-white/90'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info Detail Value input */}
                  <div className="flex flex-col space-y-1.5" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <label className="text-xs font-semibold text-slate-700 tracking-wide font-sans">{t.labelContactVal} *</label>
                    <div className="relative">
                      <input
                        id="form-contactval-input"
                        type="text"
                        value={form.contactValue}
                        onChange={(e) => handleInputChange('contactValue', e.target.value)}
                        placeholder={t.placeholderContactVal}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.contactValue ? 'border-rose-400 focus:ring-rose-250' : 'border-slate-200/80 focus:border-cyan-500 focus:ring-cyan-100'} bg-white/40 focus:bg-white focus:ring-4 text-sm font-medium text-slate-800 transition-all font-sans outline-none`}
                        dir="auto"
                      />
                      {errors.contactValue && <AlertCircle className="absolute right-3 top-3.5 w-4.5 h-4.5 text-rose-500" />}
                    </div>
                  </div>

                  {/* Submit Button & direct whatsapp link action */}
                  <div className="md:col-span-2 pt-4 flex flex-col sm:flex-row gap-4">
                    <button
                      id="form-submit-btn"
                      type="submit"
                      disabled={isPending}
                      data-netlify="true"
                      className="flex-1 px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer"
                    >
                      {isPending ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>{t.submitting}</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <span>Quick Contact</span>
                        </span>
                      )}
                    </button>

                    <a
                      href="https://wa.me/message/4IP2WCSZR6HIK1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-4 rounded-xl font-semibold text-emerald-700 bg-emerald-50/70 border border-emerald-200/40 hover:bg-emerald-100/40 shadow-sm transition-all text-center flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-emerald-600" />
                      <span>{t.directWhatsApp}</span>
                    </a>
                  </div>

                </form>
              </motion.div>
            ) : (
              /* High engagement Success & matching result console visual module */
              <motion.div
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 py-4 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100/80 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <div className="space-y-3" style={{ textAlign: dir === 'rtl' ? 'right' : undefined }}>
                  <h3 className="font-display font-black text-2xl text-slate-900">
                    {currentLang === 'zh' ? '提交成功' : 'Submission Successful'}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xl mx-auto font-sans">
                    {currentLang === 'zh'
                      ? '资料提交成功，我们将尽快联系您，需要紧急协助，请用“WhatsApp快速联系”'
                      : 'Submission successful. We will contact you as soon as possible. For urgent assistance, please use "Quick Chat via WhatsApp".'}
                  </p>
                </div>

                {/* Simulated Verification Companion profile card block */}
                {matchedCompanion && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="max-w-md mx-auto bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-white/80 shadow-xl space-y-4 text-left relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-2.5 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-bl-xl text-[9px] font-mono tracking-wider font-bold uppercase flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> {currentLang === 'zh' ? '最佳推荐人选' : currentLang === 'ar' ? 'البديل الأمثل' : currentLang === 'ru' ? 'Лучший кандидат' : currentLang === 'es' ? 'Acompañante Óptimo' : currentLang === 'id' ? 'Pencocokan Terbaik' : 'Optimal Match'}
                    </div>

                    <div className="flex items-center gap-4" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
                      <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/50 flex items-center justify-center text-3xl shadow-sm">
                        {matchedCompanion.avatar}
                      </div>
                      <div className="space-y-1" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                        <h4 className="font-display font-medium text-sm sm:text-base text-slate-800 flex items-center gap-1.5" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
                          <span>{matchedCompanion.name}</span>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-100/80 text-emerald-800">★ {matchedCompanion.rating}</span>
                        </h4>
                        <p className="text-[11px] font-medium text-slate-400 font-sans" style={{ direction: 'ltr' }}>
                          📍 {currentLang === 'zh' ? '提供专属陪诊服务' : currentLang === 'ar' ? 'دعم مستهدف لـ' : currentLang === 'ru' ? 'Адресная помощь в г.' : currentLang === 'es' ? 'Soporte Específico para' : currentLang === 'id' ? 'Dukungan Khusus untuk' : 'Targeted Support for'} {form.destinationCity || 'Target City'}
                        </p>
                      </div>
                    </div>

                    {/* Vouched companion specifics details */}
                    <div className="pt-3 border-t border-slate-200/50 space-y-2 text-xs" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                      <p className="font-sans text-slate-650">
                        <strong className="text-slate-800">{currentLang === 'zh' ? '服务语言' : currentLang === 'ar' ? 'اللغات' : currentLang === 'ru' ? 'Языки' : currentLang === 'es' ? 'Idiomas' : currentLang === 'id' ? 'Bahasa' : 'Languages'}: </strong> {matchedCompanion.languages.join(', ')}
                      </p>
                      <p className="font-sans text-slate-650">
                        <strong className="text-slate-800">{currentLang === 'zh' ? '擅长科室' : currentLang === 'ar' ? 'المهارات السريرية' : currentLang === 'ru' ? 'Специализация' : currentLang === 'es' ? 'Especialidad Clínica' : currentLang === 'id' ? 'Keahlian Klinis' : 'Clinic Skills'}: </strong> {matchedCompanion.spec}
                      </p>
                      <p className="font-sans text-slate-650">
                        <strong className="text-slate-800">{currentLang === 'zh' ? '从业背景' : currentLang === 'ar' ? 'الخبرة والخلفية' : currentLang === 'ru' ? 'Опыт работы' : currentLang === 'es' ? 'Experiencia laboral' : currentLang === 'id' ? 'Latar Belakang' : 'Background'}: </strong> {matchedCompanion.experience}
                      </p>
                    </div>

                    <div className="rounded-xl bg-cyan-50/40 border border-cyan-100/30 p-3 flex items-center gap-2.5" style={{ flexDirection: dir === 'rtl' ? 'row-reverse' : 'row' }}>
                      <UserCheck className="w-4 h-4 text-cyan-600 flex-shrink-0" />
                      <span className="text-[11px] font-medium text-cyan-900 font-sans" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                        {currentLang === 'zh' ? '该实名认证陪诊员已就位，随时准备为您提供服务。' : 'This certified companion is on call and ready to assist you.'}
                      </span>
                    </div>

                  </motion.div>
                )}

                <p className="text-xs font-mono text-slate-400 italic pt-2">
                  {t.successWait}
                </p>

                <div className="pt-2">
                  <button
                    id="form-reset-btn"
                    onClick={() => {
                      setIsSubmitted(false);
                      setForm({
                        name: '',
                        country: '',
                        preferredLanguage: '',
                        destinationCity: '',
                        medicalNeed: '',
                        contactType: 'WhatsApp',
                        contactValue: '',
                      });
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-cyan-600 underline font-sans cursor-pointer"
                  >
                    {currentLang === 'zh' ? '再次提交匹配需求' : currentLang === 'ar' ? 'إرسال طلب توفيق آخر' : currentLang === 'ru' ? 'Отправить новый запрос' : currentLang === 'es' ? 'Enviar otra solicitud' : currentLang === 'id' ? 'Kirim permohonan baru' : 'Submit another match request'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
