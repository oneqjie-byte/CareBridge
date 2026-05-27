export type LanguageCode = 'en' | 'zh' | 'ar' | 'ru' | 'es' | 'id';

export interface FormState {
  name: string;
  country: string;
  preferredLanguage: string;
  destinationCity: string;
  medicalNeed: string;
  contactType: 'WhatsApp' | 'Email' | 'WeChat';
  contactValue: string;
}

export interface PainPointItem {
  emoji: string;
  title: string;
  description: string;
}

export interface SolutionItem {
  icon: string;
  title: string;
  description: string;
}

export interface StepItem {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface TrustItem {
  icon: string;
  badge: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
