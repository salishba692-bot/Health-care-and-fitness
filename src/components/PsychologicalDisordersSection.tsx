import React from 'react';
import {
  Brain,
  Puzzle,
  Zap,
  Compass,
  CloudRain,
  Activity,
  ArrowRight
} from 'lucide-react';
import { PsychologicalDisorder, PSYCHOLOGICAL_DISORDERS_DATA } from '../data/psychologicalDisordersData';
import { useLanguage } from '../context/LanguageContext';

interface PsychologicalDisordersSectionProps {
  onSelectDisorder: (disorder: PsychologicalDisorder) => void;
}

const DISORDER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ocd: Brain,
  autism: Puzzle,
  adhd: Zap,
  schizophrenia: Compass,
  depression: CloudRain,
  gad: Activity
};

export const PsychologicalDisordersSection: React.FC<PsychologicalDisordersSectionProps> = ({
  onSelectDisorder
}) => {
  const { isUrdu } = useLanguage();

  return (
    <div id="psychological-disorders" className="space-y-7 sm:space-y-8 scroll-mt-24">
      {/* Section Header — Heading + 3 Clear Lines of Intro Copy */}
      <div className="space-y-3 max-w-3xl">
        <div className="text-xs font-bold uppercase tracking-wider text-[#722F37]">
          {isUrdu ? 'ذہنی صحت اور خاندانی آگاہی' : 'Mental Health & Clinical Awareness'}
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#4A121A] tracking-tight">
          {isUrdu ? 'نفسیاتی اور ذہنی عوارض (Psychological Disorders)' : 'Psychological Disorders'}
        </h2>
        <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed">
          {isUrdu
            ? 'نفسیاتی اور اعصابی عوارض کوئی کمزوری یا شرمندگی کی بات نہیں بلکہ باقاعدہ طبی بیماریاں ہیں جو دماغی کیمیکلز اور سوچ کے نظام کو متاثر کرتی ہیں۔ دنیا بھر میں کروڑوں افراد ان کا سامنا کرتے ہیں اور بروقت تشخیص، تھراپی اور ماہرِ نفسیات کے علاج سے مکمل صحت یاب یا مستحکم ہو سکتے ہیں۔ نیچے دیئے گئے 6 اہم ذہنی عوارض میں سے کسی پر بھی کلک کر کے علامات، مراحل، وجوہات اور مستند علاج کی تفصیل پڑھیں۔'
            : 'Psychological and neurodevelopmental disorders are real medical conditions of the brain—not personal weakness, bad habits, or stigma—and they are highly treatable with proper care. Every condition below affects how a person thinks, feels, focuses, or connects with loved ones, often following recognizable patterns that respond well to therapy and doctor-guided support. Explore any of the six guides below to learn clear definitions, symptom loops, causes, stages, and evidence-based treatments.'}
        </p>
      </div>

      {/* 6 Disorder Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {PSYCHOLOGICAL_DISORDERS_DATA.map((disorder) => {
          const IconComponent = DISORDER_ICONS[disorder.id] || Brain;

          return (
            <article
              key={disorder.id}
              className="bg-white rounded-2xl p-6 border border-[#E0D2C7] shadow-sm hover:border-[#722F37]/50 hover:shadow-md transition-all flex flex-col justify-between gap-5 min-w-0"
            >
              <div className="space-y-3 min-w-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF0E6] border border-[#DFCFC2] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5 text-[#722F37]" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#722F37] truncate">
                    {isUrdu ? disorder.categoryLabel.ur : disorder.categoryLabel.en}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#4A121A] leading-snug">
                  {isUrdu ? disorder.title.ur : disorder.title.en}
                </h3>

                {/* 3 concise lines matching card requirements */}
                <p className="text-xs sm:text-sm text-[#5F4B44] leading-relaxed line-clamp-3">
                  {isUrdu ? disorder.cardSummary.ur : disorder.cardSummary.en}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F0E6DD] flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold text-[#78615A]">
                  {isUrdu ? 'تعریف · علامات · وجوہات · علاج' : 'Definition · Causes · Treatment'}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDisorder(disorder)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#722F37] hover:bg-[#58111A] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer shrink-0 group"
                >
                  <span>{isUrdu ? 'تفصیل دیکھیں' : 'Explore'}</span>
                  <ArrowRight className={`w-4 h-4 transition-transform ${isUrdu ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
