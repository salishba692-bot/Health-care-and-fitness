import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  RefreshCw,
  ClipboardList,
  Layers,
  GitBranch,
  Stethoscope,
  Share2,
  Printer,
  CheckCircle2,
  AlertTriangle,
  PhoneCall,
  Sparkles,
  Building2,
  Pill,
  HeartHandshake
} from 'lucide-react';
import { PsychologicalDisorder, PSYCHOLOGICAL_DISORDERS_DATA } from '../data/psychologicalDisordersData';
import { useLanguage } from '../context/LanguageContext';
import { MedicalSourcesDisclaimer } from './MedicalSourcesDisclaimer';

interface PsychologicalDisorderDetailPageProps {
  disorder: PsychologicalDisorder;
  onBack: () => void;
  onSelectDisorder: (disorder: PsychologicalDisorder) => void;
  onNavigateTab: (tab: string) => void;
  onAskAiAboutDisorder: (prompt: string) => void;
}

export const PsychologicalDisorderDetailPage: React.FC<PsychologicalDisorderDetailPageProps> = ({
  disorder,
  onBack,
  onSelectDisorder,
  onNavigateTab,
  onAskAiAboutDisorder
}) => {
  const { isUrdu } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/disorders/${disorder.id}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const t = (val: { en: string; ur: string }) => (isUrdu ? val.ur : val.en);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10 animate-in fade-in duration-200">
      {/* Top Back & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DDD2] pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#722F37] hover:underline cursor-pointer group self-start"
        >
          <ArrowLeft className={`w-4 h-4 transition-transform ${isUrdu ? 'rotate-180 group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`} />
          <span>{isUrdu ? 'نفسیاتی عوارض کی فہرست پر واپس جائیں' : 'Back to Psychological Disorders'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D9C4B5] hover:border-[#722F37] text-xs font-semibold text-[#4A121A] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#722F37]" />
            <span>
              {copied
                ? (isUrdu ? 'لنک کاپی ہو گیا!' : 'Link Copied!')
                : (isUrdu ? 'گائیڈ شیئر کریں' : 'Share Guide')}
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D9C4B5] hover:border-[#722F37] text-xs font-semibold text-[#4A121A] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#722F37]" />
            <span>{isUrdu ? 'گائیڈ پرنٹ کریں' : 'Print Guide'}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card (CareHub Theme) */}
      <header className="bg-gradient-to-br from-white via-[#FAF7F2] to-[#FAF0E6] rounded-3xl p-6 sm:p-10 border border-[#DFCFC2] shadow-sm space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-[#722F37]">
          {t(disorder.categoryLabel)}
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#4A121A] tracking-tight leading-tight">
          {t(disorder.title)}
        </h1>

        <p className="text-sm sm:text-base text-[#5F4B44] font-medium max-w-2xl">
          {t(disorder.subtitle)}
        </p>

        {/* Quiet inline key facts with middot separators */}
        <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#722F37] border-t border-[#E8DDD2]">
          {disorder.quickFacts.map((fact, idx) => (
            <React.Fragment key={idx}>
              <span>{t(fact)}</span>
              {idx < disorder.quickFacts.length - 1 && (
                <span aria-hidden="true" className="text-[#C8B2A4]">·</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* Section 1: Definition ("What Is [Disorder]?") */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-[#722F37]" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
            {isUrdu ? `${t(disorder.shortName)} کیا ہے؟ (تعریف)` : `What Is ${t(disorder.shortName)}?`}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E0D2C7] shadow-sm space-y-4">
          <p className="text-sm sm:text-base font-bold text-[#2D1810] leading-relaxed">
            {t(disorder.whatIsLead)}
          </p>
          <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
            {t(disorder.whatIsBody)}
          </p>
        </div>
      </section>

      {/* Section 2: Pattern / Loop Flow ("The [Disorder] Loop — Why It Keeps Growing") */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <RefreshCw className="w-5 h-5 text-[#722F37]" />
          </div>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
              {t(disorder.cycleTitle)}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F4B44] mt-0.5">
              {t(disorder.cycleSubtitle)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#E0D2C7] shadow-sm">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5">
            {disorder.cycleSteps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="px-3.5 py-2 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] text-[#4A121A] text-xs sm:text-sm font-bold shadow-2xs">
                  {t(step)}
                </div>
                {index < disorder.cycleSteps.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#722F37] shrink-0 ${isUrdu ? 'rotate-180' : ''}`}
                  />
                ) : (
                  <RefreshCw
                    aria-hidden="true"
                    className="w-4 h-4 text-[#722F37] shrink-0 ms-1"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Common Signs & Symptoms (6 Numbered Cards in 2-Column Grid) */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5 text-[#722F37]" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
            {isUrdu ? 'عام علامات اور نشانیاں' : 'Common Signs & Symptoms'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {disorder.symptoms.map((symptom, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E0D2C7] shadow-sm space-y-2.5 min-w-0"
            >
              <div className="w-7 h-7 rounded-full bg-[#FAF0E6] border border-[#DFCFC2] text-[#722F37] text-xs font-bold flex items-center justify-center">
                {index + 1}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#4A121A]">
                {t(symptom.title)}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                {t(symptom.description)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Stages: How [Disorder] Progresses */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 text-[#722F37]" />
          </div>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
              {isUrdu ? `مراحل: ${t(disorder.shortName)} کیسے بڑھتا ہے` : `Stages: How ${t(disorder.shortName)} Progresses`}
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed max-w-3xl">
          {t(disorder.stagesIntro)}
        </p>

        <div className="relative space-y-4">
          {disorder.stages.map((stage, index) => (
            <div key={index} className="flex items-start gap-3 sm:gap-4">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-9 h-9 rounded-full bg-[#722F37] text-white text-sm font-bold flex items-center justify-center shadow-sm">
                  {index + 1}
                </div>
                {index < disorder.stages.length - 1 && (
                  <div className="w-0.5 h-8 sm:h-10 bg-[#DFCFC2] mt-1.5" aria-hidden="true" />
                )}
              </div>

              <div className="flex-1 bg-white rounded-2xl p-5 border border-[#E0D2C7] shadow-sm space-y-1.5 min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-[#4A121A]">
                  {t(stage.stageLabel)}
                </h3>
                <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                  {t(stage.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Causes & Risk Factors */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <GitBranch className="w-5 h-5 text-[#722F37]" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
            {isUrdu ? 'بنیادی وجوہات اور خطرے کے عوامل (Causes)' : 'Causes & Risk Factors'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {disorder.causes.map((cause, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E0D2C7] shadow-sm space-y-2 min-w-0"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#722F37]">
                {t(cause.category)}
              </div>
              <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                {t(cause.detail)}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#FAF0E6] rounded-2xl p-5 border border-[#DFCFC2] flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#722F37] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#4A121A] font-medium leading-relaxed">
            {t(disorder.mythVsFact)}
          </p>
        </div>
      </section>

      {/* Section 6: Treatment, Therapy & Daily Care */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5 text-[#722F37]" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A121A]">
            {isUrdu ? 'مستند علاج، تھراپی اور گھریلو دیکھ بھال (Treatment)' : 'Evidence-Based Treatment & Care'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Clinical Therapy & Medications Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E0D2C7] shadow-sm space-y-5 min-w-0">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#722F37]">
                <HeartHandshake className="w-4 h-4" />
                <span>{isUrdu ? 'سائنسی نفسیاتی تھراپی' : 'Specialized Psychotherapy'}</span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#4A121A]">
                {t(disorder.treatment.therapyTitle)}
              </h3>
              <ul className="space-y-2.5">
                {disorder.treatment.therapyDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0 mt-0.5" />
                    <span>{t(detail)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F0E6DD] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#722F37]">
                <Pill className="w-4 h-4" />
                <span>{isUrdu ? 'ڈاکٹر کی تجویز کردہ ادویات' : 'Psychiatrist-Prescribed Medication'}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                {t(disorder.treatment.medicationNote)}
              </p>
            </div>
          </div>

          {/* Family Support & Urgent Warning Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E0D2C7] shadow-sm space-y-5 min-w-0 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#722F37]">
                {isUrdu ? 'گھر والوں اور روزمرہ زندگی کے لیے عملی مشورے' : 'Daily Habits & Family Support'}
              </div>
              <ul className="space-y-2.5">
                {disorder.treatment.homeSupportTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#FAF0E6] border border-[#DFCFC2] text-[#722F37] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{t(tip)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
                  {isUrdu ? 'کب فوری ڈاکٹر سے رجوع کریں' : 'When to Seek Specialist or Urgent Help'}
                </div>
                <p className="text-xs text-rose-900 leading-relaxed">
                  {t(disorder.treatment.whenToSeekUrgentHelp)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Mental Health Helpline & Action Strip */}
      <section className="bg-[#4A121A] text-[#FAF7F2] rounded-3xl p-6 sm:p-8 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-200">
            {isUrdu ? 'عالمی ذہنی صحت سپورٹ اور ہیلپ لائن' : 'Global Mental Health Support & Crisis Care'}
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
            {isUrdu
              ? 'آپ اکیلے نہیں ہیں — ماہر نفسیات یا مقامی ہیلپ لائن سے آج ہی رابطہ کریں'
              : 'Support Is Within Reach — Connect With Care Today'}
          </h3>
          <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
            {isUrdu
              ? 'ہنگامی ذہنی بحران کی صورت میں اپنے ملک کی ایمرجنسی ہیلپ لائن (988 امریکہ/کینیڈا، 111 برطانیہ، 112 یورپ، یا مقامی بحران ہاٹ لائن) پر کال کریں، یا 11 عالمی ممالک کے تصدیق شدہ ہسپتال دیکھیں۔'
              : 'In an urgent crisis, contact your national mental health or emergency helpline (USA/Canada: 988 or 911, UK: NHS 111, EU: 112, Australia: 13 11 14), or browse verified specialist hospitals across 11 global countries.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTab('hospitals')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#4A121A] hover:bg-amber-100 text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Building2 className="w-4 h-4 text-[#722F37]" />
            <span>{isUrdu ? '11 ممالک کے ہسپتال تلاش کریں' : 'Find Global Hospitals'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onAskAiAboutDisorder(
                isUrdu
                  ? `مجھے ${disorder.title.ur} کی علامات، علاج اور ماہرِ نفسیات سے مشورے کے حوالے سے رہنمائی درکار ہے۔`
                  : `I want clear guidance about ${disorder.title.en} — symptoms, evidence-based therapy options, and how to consult a specialist.`
              )
            }
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-900/70 hover:bg-rose-900 border border-rose-300/30 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>{isUrdu ? 'AI سے سوال پوچھیں' : 'Ask AI Helper'}</span>
          </button>
        </div>
      </section>

      {/* Verified Mental Health Sources & Disclaimer */}
      <MedicalSourcesDisclaimer topic="mental" onNavigateTab={onNavigateTab} />

      {/* Switcher Strip: Explore Other Psychological Disorders */}
      <section className="pt-4 border-t border-[#E8DDD2] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#4A121A]">
            {isUrdu ? 'دیگر نفسیاتی عوارض کی تفصیل پڑھیں' : 'Explore Other Psychological Disorders'}
          </h3>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-bold text-[#722F37] hover:underline cursor-pointer self-start sm:self-auto"
          >
            {isUrdu ? '← ہوم پیج پر تمام کارڈز دیکھیں' : '← Back to All 6 Cards on Homepage'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PSYCHOLOGICAL_DISORDERS_DATA.filter((d) => d.id !== disorder.id).map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => onSelectDisorder(other)}
              className="text-start bg-white hover:bg-[#FAF0E6] border border-[#E0D2C7] hover:border-[#722F37]/50 rounded-2xl p-4 transition-all cursor-pointer flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#722F37]">
                  {t(other.categoryLabel)}
                </div>
                <div className="text-sm font-serif font-bold text-[#4A121A] truncate">
                  {t(other.title)}
                </div>
              </div>
              <ArrowRight className={`w-4 h-4 text-[#722F37] shrink-0 transition-transform ${isUrdu ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
