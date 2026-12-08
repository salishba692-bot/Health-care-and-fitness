import React from 'react';
import { ShieldCheck, ExternalLink, AlertTriangle, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type SourceTopic = 'general' | 'mental' | 'labs' | 'first-aid' | 'nutrition' | 'disease';

interface SourceLink {
  org: string;
  labelEn: string;
  labelUr: string;
  url: string;
}

const SOURCES_BY_TOPIC: Record<SourceTopic, SourceLink[]> = {
  general: [
    { org: 'WHO', labelEn: 'World Health Organization (WHO)', labelUr: 'عالمی ادارہ صحت (WHO)', url: 'https://www.who.int/health-topics' },
    { org: 'CDC', labelEn: 'CDC Health Information', labelUr: 'امریکی CDC صحت گائیڈ', url: 'https://www.cdc.gov/' },
    { org: 'NHS', labelEn: 'UK NHS Health A–Z', labelUr: 'برطانوی NHS طبی معلومات', url: 'https://www.nhs.uk/conditions/' }
  ],
  mental: [
    { org: 'WHO', labelEn: 'WHO Mental Health & Disorders', labelUr: 'WHO ذہنی صحت رہنمائی', url: 'https://www.who.int/news-room/fact-sheets/detail/mental-disorders' },
    { org: 'NIMH', labelEn: 'NIMH Mental Health Topics', labelUr: 'NIMH نفسیاتی تحقیق', url: 'https://www.nimh.nih.gov/health/topics' },
    { org: 'NHS', labelEn: 'NHS Mental Health Support', labelUr: 'NHS ذہنی صحت سپورٹ', url: 'https://www.nhs.uk/mental-health/' }
  ],
  labs: [
    { org: 'WHO', labelEn: 'WHO Diabetes & HbA1c Criteria', labelUr: 'WHO ذیابیطس و HbA1c معیار', url: 'https://www.who.int/health-topics/diabetes' },
    { org: 'ADA', labelEn: 'American Diabetes Association', labelUr: 'امریکن ذیابیطس ایسوسی ایشن', url: 'https://diabetes.org/about-diabetes/diagnosis' },
    { org: 'AHA', labelEn: 'AHA Cholesterol & BP Targets', labelUr: 'AHA بلڈ پریشر و کولیسٹرول', url: 'https://www.heart.org/en/health-topics' }
  ],
  'first-aid': [
    { org: 'WHO', labelEn: 'WHO Emergency & Trauma Care', labelUr: 'WHO ہنگامی طبی امداد', url: 'https://www.who.int/health-topics/emergency-care' },
    { org: 'AHA', labelEn: 'AHA CPR & Emergency Care', labelUr: 'AHA CPR اور ایمرجنسی اصول', url: 'https://cpr.heart.org/' },
    { org: 'NHS', labelEn: 'NHS First Aid Steps', labelUr: 'NHS ابتدائی طبی امداد', url: 'https://www.nhs.uk/conditions/first-aid/' }
  ],
  nutrition: [
    { org: 'WHO', labelEn: 'WHO Healthy Diet Fact Sheet', labelUr: 'WHO متوازن غذا گائیڈ', url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
    { org: 'NHLBI', labelEn: 'NIH DASH Eating Plan', labelUr: 'NIH DASH بلڈ پریشر ڈائٹ', url: 'https://www.nhlbi.nih.gov/education/dash-eating-plan' },
    { org: 'AHA', labelEn: 'AHA Heart-Healthy Diet', labelUr: 'AHA دل کے لیے صحت مند غذا', url: 'https://www.heart.org/en/healthy-living/healthy-eating' }
  ],
  disease: [
    { org: 'WHO', labelEn: 'WHO Clinical Fact Sheets', labelUr: 'WHO مستند امراض گائیڈ', url: 'https://www.who.int/news-room/fact-sheets' },
    { org: 'CDC', labelEn: 'CDC Diseases & Conditions', labelUr: 'CDC بیماریاں اور احتیاط', url: 'https://www.cdc.gov/diseasesconditions/' },
    { org: 'NHS', labelEn: 'NHS Clinical Reference', labelUr: 'NHS علاج و علامات', url: 'https://www.nhs.uk/conditions/' }
  ]
};

interface MedicalSourcesDisclaimerProps {
  topic?: SourceTopic;
  onNavigateTab?: (tab: string) => void;
  compact?: boolean;
}

export const MedicalSourcesDisclaimer: React.FC<MedicalSourcesDisclaimerProps> = ({
  topic = 'general',
  onNavigateTab,
  compact = false
}) => {
  const { isUrdu } = useLanguage();
  const sources = SOURCES_BY_TOPIC[topic] || SOURCES_BY_TOPIC.general;

  return (
    <aside
      aria-label={isUrdu ? 'طبی حوالہ جات اور دستبرداری' : 'Medical References and Disclaimer'}
      className={`rounded-2xl bg-[#FAF7F2] border border-[#E0D2C7] ${compact ? 'p-4' : 'p-5 sm:p-6'} space-y-3 print:border-gray-300`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#722F37]">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>{isUrdu ? 'مستند عالمی طبی حوالہ جات' : 'Verified International Medical Sources'}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{isUrdu ? 'WHO · CDC · NHS معیارات' : 'WHO · CDC · NHS Aligned'}</span>
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sources.map((src) => (
          <a
            key={src.url}
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FAF0E6] border border-[#D9C4B5] hover:border-[#722F37] text-xs font-semibold text-[#4A121A] transition-colors"
          >
            <span className="font-bold text-[#722F37]">{src.org}</span>
            <span>{isUrdu ? src.labelUr : src.labelEn}</span>
            <ExternalLink className="w-3 h-3 text-[#8C766F]" aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="pt-2 border-t border-[#E8DDD2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#5F4B44] leading-relaxed">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {isUrdu
              ? 'طبی دستبرداری: یہ مواد صرف تعلیمی آگاہی کے لیے ہے اور مستند ڈاکٹر کے معائنے یا تشخیص کا متبادل نہیں۔ ہنگامی حالت میں مقامی ایمرجنسی (911 / 999 / 112 / 1122) پر کال کریں۔'
              : 'Medical Disclaimer: Educational health guidance only—not a medical diagnosis or prescription. Consult a licensed clinician for care, or dial local emergency services (911 / 999 / 112 / 1122) for urgent symptoms.'}
          </span>
        </div>

        {onNavigateTab && (
          <div className="flex items-center gap-3 shrink-0 font-bold text-[#722F37]">
            <button
              type="button"
              onClick={() => {
                onNavigateTab('terms');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              {isUrdu ? 'شرائط و دستبرداری' : 'Disclaimer'}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateTab('privacy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              {isUrdu ? 'پرائیویسی' : 'Privacy'}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
