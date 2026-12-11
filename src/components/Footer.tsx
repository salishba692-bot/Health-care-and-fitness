import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { GLOBAL_COUNTRIES } from '../data/hospitalsData';
import { COUNTRY_URDU } from '../data/urduTranslations';
import { PakistanCity } from '../types';
import { useLanguage } from '../context/LanguageContext';
import carehubLogo from '../assets/images/carehub_pakistan_logo_1794558080113.jpg';

interface FooterProps {
  onNavigateTab: (tab: string) => void;
  onNavigateToCity?: (city: PakistanCity) => void;
  onNavigateToCountry?: (country: string) => void;
  onOpenEmergencyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateTab,
  onNavigateToCountry,
  onOpenEmergencyModal
}) => {
  const { isUrdu } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4A121A] text-[#FAF7F2] border-t border-[#6B1E28] pt-14 pb-10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => { onNavigateTab('home'); scrollToTop(); }}
              className="flex items-center space-x-3 cursor-pointer group select-none"
            >
              <img
                src={carehubLogo}
                alt="CareHub Global Logo"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-xl object-cover shadow-md border border-amber-300/40 bg-[#FAF7F2]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-serif font-bold text-white tracking-tight">
                    {isUrdu ? 'کیئر ہب' : 'CareHub'}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 font-semibold border border-amber-300/30">
                    {isUrdu ? 'گلوبل • WHO' : 'Global • WHO'}
                  </span>
                </div>
                <p className="text-[11px] text-rose-200 mt-0.5">
                  {isUrdu ? 'عالمی صحت، 11 ممالک کے ہسپتال اور AI ہب' : 'International Healthcare, AI Consult & Global Hospitals'}
                </p>
              </div>
            </div>

            <p className="text-xs text-rose-100/80 leading-relaxed">
              {isUrdu
                ? 'کیئر ہب گلوبل عالمی ادارہ صحت (WHO)، CDC اور NHS کی سفارشات کے مطابق صحت کی نگرانی، نفسیاتی عوارض کی آگاہی، ذیابیطس و بلڈ پریشر کے مستند ڈائٹ پلان اور دنیا کے 11 عالمی ممالک کے 50 بہترین ہسپتالوں کی ڈائریکٹری فراہم کرتا ہے۔'
                : 'CareHub Global delivers WHO, CDC, and NHS aligned vitals tracking, psychological disorder guides, medical nutrition plans, AI health consultation, and verified hospital directories across 11 global countries.'}
            </p>

            <div className="p-3.5 rounded-2xl bg-[#58111A] border border-[#782330] flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-amber-200 uppercase tracking-wider block">
                  {isUrdu ? 'عالمی ایمرجنسی 24/7' : 'Global Emergency 24/7'}
                </span>
                <span className="text-xs text-rose-100">
                  {isUrdu ? '911 | 999 | 112 | 998 | 1122 | 000 | 119' : '911 · 999 · 112 · 998 · 1122 · 000 · 119'}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenEmergencyModal}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                {isUrdu ? 'ہیلپ لائنز' : 'Hotlines'}
              </button>
            </div>
          </div>

          {/* Quick Hub Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-200">
              {isUrdu ? 'صحت کے ماڈیولز' : 'Health Guides & Tools'}
            </h4>
            <ul className="space-y-2 text-xs text-rose-100/90">
              <li>
                <button type="button" onClick={() => { onNavigateTab('first-aid'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left font-semibold text-amber-100">
                  {isUrdu ? 'ابتدائی طبی امداد گائیڈ (First Aid)' : 'First Aid Guide (9 Emergencies)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('ai-consult'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'اے آئی میڈیکل کنسلٹنٹ (WHO)' : 'AI Medical Consultant (WHO)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('dashboard'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'صحت کا ڈیش بورڈ اور بی ایم آئی' : 'Health Metrics Dashboard'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('tools'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'لیب رپورٹ چیکر، کیلکولیٹر اور ویکسین' : 'Lab Checker, Calculators & Vaccines'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('hospitals'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? '11 ممالک کے 45+ عالمی ہسپتال' : 'Global 11-Country Hospital Directory'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('nutrition'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'شوگر، بی پی اور کولیسٹرول ڈائٹس' : 'Diabetes, BP & Cholesterol Diets'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('exercises'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'WHO روزانہ فٹنس ورزشیں' : 'WHO Daily Fitness Exercises'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('diseases'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'بیماریوں کی انسائیکلوپیڈیا اور علاج' : 'Diseases & Treatment Guide'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('happiness'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'خوشی کے چار سنہری اصول' : 'The Four Laws of Happiness'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('stress'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer text-left">
                  {isUrdu ? 'ذہنی دباؤ اور سٹریس ریلیز طریقے' : 'Stress Relief Tricks & Tips'}
                </button>
              </li>
            </ul>
          </div>

          {/* 11 Global Countries */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-200">
              {isUrdu ? '11 عالمی ممالک کے ہسپتال' : '11 Global Countries'}
            </h4>
            <ul className="space-y-1.5 text-xs text-rose-100/85">
              {GLOBAL_COUNTRIES.map((countryObj) => (
                <li key={countryObj.name}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigateToCountry) {
                        onNavigateToCountry(countryObj.name);
                      } else {
                        onNavigateTab('hospitals');
                      }
                      scrollToTop();
                    }}
                    className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <span>{countryObj.flag}</span>
                    <span>{isUrdu ? (COUNTRY_URDU[countryObj.name] || countryObj.name) : countryObj.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Nutrition Protocols & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-200">
              {isUrdu ? 'طبی وسائل اور قوانین' : 'Health Guides & Legal'}
            </h4>
            <ul className="space-y-2 text-xs text-rose-100/90">
              <li>
                <button type="button" onClick={() => { onNavigateTab('articles'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer">
                  {isUrdu ? 'طبی مضامین اور گائیڈز' : 'Evidence-Based Health Articles'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('faq'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer">
                  {isUrdu ? 'اکثر پوچھے گئے سوالات (FAQ)' : 'Common Questions (FAQ)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('nutrition'); scrollToTop(); }} className="hover:text-amber-200 transition-colors cursor-pointer">
                  {isUrdu ? 'WHO کم نمک DASH پروٹوکول' : 'Low-Salt High BP Diet Guide'}
                </button>
              </li>
              <li className="pt-2 border-t border-[#6B1E28]">
                <button type="button" onClick={() => { onNavigateTab('terms'); scrollToTop(); }} className="hover:text-amber-200 transition-colors block cursor-pointer">
                  {isUrdu ? 'استعمال کی شرائط (Terms of Use)' : 'Terms of Use'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => { onNavigateTab('privacy'); scrollToTop(); }} className="hover:text-amber-200 transition-colors block cursor-pointer">
                  {isUrdu ? 'رازداری کی پالیسی (Privacy Policy)' : 'Privacy Policy'}
                </button>
              </li>
              <li className="pt-2 border-t border-[#6B1E28]">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-200 mb-1">
                  {isUrdu ? 'پارٹنر پلیٹ فارم' : 'Partner Platform'}
                </span>
                <a
                  href="https://careerguidance-five.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-amber-100 hover:text-amber-200 underline underline-offset-4 transition-colors"
                >
                  <span>AspireHub</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Medical Disclaimer */}
        <div className="pt-8 border-t border-[#6B1E28] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-rose-200/75">
          <p className="text-center md:text-left leading-relaxed max-w-3xl">
            {isUrdu
              ? '© 2026 کیئر ہب گلوبل۔ جملہ حقوق محفوظ ہیں۔ تمام طبی رہنمائی عالمی ادارہ صحت (WHO)، CDC اور NHS کی سفارشات کے مطابق تعلیمی آگاہی کے لیے ہے اور مستند ڈاکٹر کے معائنے کا متبادل نہیں ہے۔'
              : '© 2026 CareHub Global. All rights reserved. Educational health guides follow WHO, CDC, and NHS consensus guidance and do not replace professional diagnosis or emergency medical care.'}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#58111A] hover:bg-[#722F37] text-white border border-[#782330] transition-colors cursor-pointer shrink-0"
          >
            <span>{isUrdu ? 'اوپر جائیں' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
