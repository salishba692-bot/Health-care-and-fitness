import React from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Activity, 
  Salad, 
  BookOpen, 
  Search, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  PhoneCall,
  FlaskConical
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onNavigateTab: (tab: string) => void;
  onOpenSearch: () => void;
  onOpenEmergencyModal: () => void;
  onOpenScanner: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateTab,
  onOpenSearch,
  onOpenEmergencyModal,
  onOpenScanner
}) => {
  const { isUrdu } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-8 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E8DDD2]">
      {/* Decorative Warm Cream & Maroon Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#722F37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Clinical Kicker */}
        <div className="inline-flex items-center gap-2 text-[#722F37] text-xs font-bold uppercase tracking-wider mb-5">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>
            {isUrdu
              ? 'کیئر ہب گلوبل · WHO، CDC اور NHS معیارات · 11 ممالک کے ہسپتال'
              : 'CareHub Global · WHO, CDC & NHS Aligned · 11 Countries Hospital Network'}
          </span>
        </div>

        {/* Hero Title and Subtitle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#4A121A] tracking-tight leading-[1.15]">
              {isUrdu ? (
                <>
                  پوری دنیا کے لیے آپ کا قابلِ اعتماد <span className="text-[#892A3A] italic">عالمی ہیلتھ ہب</span>
                </>
              ) : (
                <>
                  Your Trusted <span className="text-[#892A3A] italic">International</span> Health & Hospital Guide.
                </>
              )}
            </h1>
            
            <p className="text-base sm:text-xl text-[#5F4B44] leading-relaxed max-w-2xl font-normal">
              {isUrdu ? (
                <>
                  <strong className="text-[#4A121A]">WHO، CDC اور NHS</strong> کی سفارشات کے مطابق بلڈ پریشر اور شوگر ٹریک کریں، <strong className="text-[#722F37]">AI میڈیکل کنسلٹنٹ</strong> سے رہنمائی لیں، نفسیاتی عوارض و لیب رپورٹس سمجھیں، اور <strong className="text-[#4A121A]">11 عالمی ممالک کے 50 مستند ہسپتال</strong> تلاش کریں۔
                </>
              ) : (
                <>
                  Track daily blood pressure and glucose to <strong className="text-[#4A121A]">WHO &amp; CDC standards</strong>, inspect lab reports, explore psychological &amp; medical guides, consult our <strong className="text-[#722F37]">AI Medical Helper</strong>, and locate <span className="font-semibold text-[#4A121A]">50 verified hospitals across 11 global countries</span>.
                </>
              )}
            </p>

            {/* Quick Interactive Search Bar Trigger */}
            <div className="pt-2">
              <div 
                onClick={onOpenSearch}
                className="max-w-xl bg-white p-2 sm:p-2.5 rounded-2xl border-2 border-[#D9C4B5] hover:border-[#722F37] shadow-md transition-all flex items-center justify-between gap-2 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 pl-2 sm:pl-3 text-[#78615A] flex-1 min-w-0">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#722F37] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="text-xs sm:text-base text-[#8C766F] font-normal truncate">
                    {isUrdu
                      ? 'ہسپتال (Mayo Clinic, NHS, AKUH, Charité)، بیماریاں یا ڈائٹ تلاش کریں...'
                      : 'Search hospitals (Mayo Clinic, NHS, AKUH, Charité), diseases, or diets...'}
                  </span>
                </div>
                <button type="button" className="bg-[#722F37] hover:bg-[#58111A] text-white px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors shrink-0 shadow-xs flex items-center gap-1.5 cursor-pointer">
                  <span>{isUrdu ? 'تلاش' : 'Search'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Popular quick query tags */}
              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-[#78615A]">
                <span className="font-medium text-[#4A121A]">{isUrdu ? 'اہم فیچرز:' : 'Quick Links:'}</span>
                <button type="button" onClick={() => onNavigateTab('first-aid')} className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-900 font-semibold border border-rose-300 hover:bg-rose-200 cursor-pointer">
                  {isUrdu ? 'ابتدائی طبی امداد (First Aid)' : 'First Aid Guide'}
                </button>
                <button type="button" onClick={() => onNavigateTab('ai-consult')} className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 font-semibold border border-amber-300 cursor-pointer">
                  {isUrdu ? 'AI طبی مشیر' : 'Ask AI Doctor'}
                </button>
                <button type="button" onClick={() => onNavigateTab('tools')} className="px-2.5 py-1 rounded-md bg-[#FAF0E6] hover:bg-[#EDE0D2] border border-[#DFCFC2] cursor-pointer">
                  {isUrdu ? 'لیب رپورٹ چیکر' : 'Lab Report Checker'}
                </button>
                <button type="button" onClick={() => onNavigateTab('exercises')} className="px-2.5 py-1 rounded-md bg-[#FAF0E6] hover:bg-[#EDE0D2] border border-[#DFCFC2] cursor-pointer">
                  {isUrdu ? 'WHO ورزشیں' : 'Daily Exercises'}
                </button>
                <button type="button" onClick={() => onNavigateTab('happiness')} className="px-2.5 py-1 rounded-md bg-[#FAF0E6] hover:bg-[#EDE0D2] border border-[#DFCFC2] cursor-pointer">
                  {isUrdu ? 'خوشی کے 4 اصول' : '4 Laws of Happiness'}
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateTab('hospitals')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#722F37] text-white hover:bg-[#58111A] font-semibold text-xs sm:text-sm shadow-md shadow-[#722F37]/25 transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{isUrdu ? '11 ممالک کے 45+ عالمی ہسپتال' : 'Explore 45+ Global Hospitals (11 Countries)'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('ai-consult')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white text-[#58111A] border-2 border-[#D9C4B5] hover:border-[#722F37] hover:bg-[#FAF7F2] font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>{isUrdu ? 'AI میڈیکل کنسلٹنٹ (WHO)' : 'Ask AI Medical Consultant'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenScanner}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-3 sm:py-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 hover:bg-amber-100 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Activity className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>{isUrdu ? 'صحت اسیسمنٹ اسکین' : 'Quick Health Check'}</span>
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-4 border-t border-[#E8DDD2]">
              <div className="flex items-center space-x-2 text-xs text-[#5F4B44]">
                <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>{isUrdu ? '11 عالمی ممالک · 50 عالمی ہسپتال' : '11 Global Countries · 50 Verified Hospitals'}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-[#5F4B44]">
                <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>{isUrdu ? 'WHO، CDC اور NHS رہنمائی' : 'WHO, CDC & NHS Aligned'}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-[#5F4B44]">
                <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>{isUrdu ? 'محفوظ و مفت ہیلتھ ڈیٹا' : 'Privacy-First & Encrypted Storage'}</span>
              </div>
            </div>
          </div>

          {/* Right Feature Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#722F37]/30 to-amber-600/20 rounded-3xl blur-md opacity-60"></div>
              
              <div className="relative bg-white rounded-3xl p-5 sm:p-7 border border-[#E0D2C7] shadow-xl space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#F0E6DD] pb-4">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#722F37] uppercase tracking-wider">
                      {isUrdu ? 'عالمی ہیلتھ ہب' : 'Quick Health Tools'}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#4A121A]">
                      {isUrdu ? 'چیک اپ، عالمی ہسپتال اور علاج' : 'Global Hospitals, Labs & Care'}
                    </h3>
                  </div>
                </div>

                {/* 4 Interactive Quick Features */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <div 
                    onClick={() => onNavigateTab('tools')}
                    className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DDD2] hover:border-[#722F37] hover:shadow-xs transition-all cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#722F37]/10 flex items-center justify-center text-[#722F37] mb-2 group-hover:scale-110 transition-transform">
                      <FlaskConical className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#4A121A]">{isUrdu ? 'لیب رپورٹ چیکر' : 'Lab Report Checker'}</h4>
                    <p className="text-[11px] text-[#78615A] mt-0.5">{isUrdu ? 'CBC، شوگر، کولیسٹرول' : 'CBC, HbA1c, Lipids'}</p>
                  </div>

                  <div 
                    onClick={() => onNavigateTab('hospitals')}
                    className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DDD2] hover:border-[#722F37] hover:shadow-xs transition-all cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-800 mb-2 group-hover:scale-110 transition-transform">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#4A121A]">{isUrdu ? '11 ممالک کے ہسپتال' : '11-Country Hospitals'}</h4>
                    <p className="text-[11px] text-[#78615A] mt-0.5">{isUrdu ? '45+ عالمی و قومی سینٹرز' : '45+ World ER Centers'}</p>
                  </div>

                  <div 
                    onClick={() => onNavigateTab('nutrition')}
                    className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DDD2] hover:border-[#722F37] hover:shadow-xs transition-all cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-800 mb-2 group-hover:scale-110 transition-transform">
                      <Salad className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#4A121A]">{isUrdu ? 'طبی ڈائٹ پلانز' : 'Clinical Diets'}</h4>
                    <p className="text-[11px] text-[#78615A] mt-0.5">{isUrdu ? 'ذیابیطس اور بلڈ پریشر' : 'Diabetes & BP DASH'}</p>
                  </div>

                  <div 
                    onClick={() => onNavigateTab('diseases')}
                    className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DDD2] hover:border-[#722F37] hover:shadow-xs transition-all cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-800 mb-2 group-hover:scale-110 transition-transform">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#4A121A]">{isUrdu ? 'امراض کا انسائیکلوپیڈیا' : 'Disease Guide'}</h4>
                    <p className="text-[11px] text-[#78615A] mt-0.5">{isUrdu ? 'وجوہات اور مکمل علاج' : 'Causes & WHO Care'}</p>
                  </div>
                </div>

                {/* Instant Emergency Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#58111A] to-[#722F37] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-amber-200 font-semibold uppercase">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{isUrdu ? 'عالمی 24/7 ایمرجنسی نمبرز' : 'Global 24/7 Emergency Hotlines'}</span>
                    </div>
                    <p className="text-xs text-rose-100 mt-0.5">
                      {isUrdu ? '11 عالمی ممالک کے تصدیق شدہ ایمرجنسی ہاٹ لائنز' : 'USA 911 · UK 999 · EU 112 · UAE 998 · AU 000'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenEmergencyModal}
                    className="w-full sm:w-auto px-3.5 py-2 bg-white text-[#58111A] hover:bg-amber-100 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer shrink-0"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-rose-700" />
                    <span>{isUrdu ? 'نمبرز دیکھیں' : 'Hotlines'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
