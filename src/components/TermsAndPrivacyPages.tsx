import React from 'react';
import { ShieldCheck, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TermsAndPrivacyProps {
  type: 'terms' | 'privacy';
  onBack: () => void;
}

export const TermsAndPrivacyPages: React.FC<TermsAndPrivacyProps> = ({ type, onBack }) => {
  const { isUrdu } = useLanguage();

  if (type === 'terms') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#722F37] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isUrdu ? 'کیئر ہب ہوم پیج پر واپس جائیں' : 'Back to CareHub Global Home'}</span>
        </button>

        <div className="space-y-3 border-b border-[#E8DDD2] pb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-[#722F37] uppercase tracking-wider">
            <span>{isUrdu ? 'قانونی شرائط و ضوابط' : 'Legal Governance'}</span>
            <span className="text-[#C8B2A4]" aria-hidden="true">·</span>
            <span className="text-[#78615A] normal-case font-medium">
              {isUrdu ? 'تازہ ترین اشاعت: دسمبر 2026' : 'Effective Date: December 2026'}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#4A121A]">
            {isUrdu ? 'شرائطِ استعمال (Terms of Use)' : 'Terms of Use & Medical Disclaimer'}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E5A54] leading-relaxed">
            {isUrdu
              ? 'براہِ کرم کیئر ہب گلوبل پلیٹ فارم، ہیلتھ ڈیش بورڈ، 11 ممالک کی ہسپتال ڈائریکٹری، نفسیاتی عوارض کی رہنمائی یا طبی غذائی پلانز استعمال کرنے سے پہلے ان شرائط کو غور سے پڑھیں۔'
              : 'Please read these Terms of Use carefully before accessing the CareHub Global health portal, vital tracking dashboard, 11-country hospital directory, psychological disorder guides, or clinical nutrition resources.'}
          </p>
        </div>

        {/* Emergency Medical Disclaimer Callout */}
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-rose-800">
            <AlertTriangle className="w-4 h-4 text-rose-700" />
            <span>{isUrdu ? 'اہم طبی دستبرداری (Medical Disclaimer)' : 'Important International Medical Disclaimer'}</span>
          </div>
          <p className="text-xs leading-relaxed">
            {isUrdu ? (
              <>
                کیئر ہب گلوبل ایک تعلیمی اور ڈیجیٹل ہیلتھ آگاہی پلیٹ فارم ہے۔ یہ براہِ راست ڈاکٹر اور مریض کے تعلق، ایمرجنسی ڈسپیچ یا ذاتی کلینیکل تشخیص کا متبادل نہیں ہے۔ اگر آپ کو سینے میں درد، سانس لینے میں دشواری، فالج کی علامات یا ہنگامی طبی صورتحال ہو تو فوراً اپنے ملک کے ایمرجنسی نمبر (<strong>911 / 999 / 112 / 1122 / 000 / 119</strong>) پر کال کریں یا قریبی ہسپتال ایمرجنسی جائیں۔
              </>
            ) : (
              <>
                CareHub Global is strictly an educational health information and personal tracking interface aligned with WHO, CDC, and NHS references. It does NOT establish a physician-patient relationship, prescribe controlled medications, or provide emergency dispatch. In chest pain, breathing distress, stroke symptoms, or severe crisis, dial your local emergency service (<strong>911, 999, 112, 1122, 000, or 119</strong>) immediately.
              </>
            )}
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-[#4A121A] leading-relaxed bg-white p-6 sm:p-8 rounded-3xl border border-[#E0D2C7]">
          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-[#4A121A]">
              {isUrdu ? '1. شرائط کی منظوری' : '1. Acceptance of Terms'}
            </h2>
            <p className="text-[#6E5A54]">
              {isUrdu
                ? 'کیئر ہب ویب سائٹ یا اس کے کسی بھی تعلیمی ٹول تک رسائی حاصل کر کے آپ ان شرائطِ استعمال کے پابند ہونے سے اتفاق کرتے ہیں۔ اگر آپ ان شرائط سے متفق نہیں ہیں تو براہِ کرم پلیٹ فارم استعمال نہ کریں۔'
                : 'By accessing or using CareHub Global across desktop or mobile browsers, you agree to abide by these Terms of Use and all applicable healthcare disclaimers. If you do not agree, please discontinue use of the site.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-[#4A121A]">
              {isUrdu ? '2. تعلیمی مقصد، نفسیاتی آگاہی اور غذائی پلانز' : '2. Educational Content, Mental Health Guides & Nutrition'}
            </h2>
            <p className="text-[#6E5A54]">
              {isUrdu
                ? 'تمام غذائی پلانز (بشمول ذیابیطس اور DASH ڈائٹ)، بیماریوں اور نفسیاتی عوارض کی تفصیل WHO، CDC اور مستند طبی ادب کے مطابق ترتیب دی گئی ہے۔ تاہم ہر فرد کی جسمانی و ذہنی کیفیت مختلف ہوتی ہے، اس لیے کسی بھی دوا یا علاج میں تبدیلی سے پہلے مستند معالج سے مشورہ ضروری ہے۔'
                : 'All nutrition protocols, disease articles, psychological disorder explainers, and AI medical consultation summaries are compiled from international public health consensus (WHO, CDC, NHS, NIH). Individual medical requirements vary by age, kidney/liver profile, allergies, and prescriptions—always consult a licensed clinician before changing any therapy.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-[#4A121A]">
              {isUrdu ? '3. عالمی 11 ممالک کی ہسپتال ڈائریکٹری' : '3. Global 11-Country Hospital Directory'}
            </h2>
            <p className="text-[#6E5A54]">
              {isUrdu
                ? '11 ممالک کے 45+ ہسپتالوں کے پتے، ہیلپ لائن نمبرز، بستروں کی گنجائش اور شعبہ جات عوامی طبی رجسٹریز سے مرتب کیے گئے ہیں۔ کیئر ہب ان ہسپتالوں کا مالک یا منتظم نہیں ہے اور علاج یا فیس کے معاملات میں فریق نہیں ہے۔'
                : 'Hospital addresses, emergency numbers, bed capacities, and department listings across 11 countries are curated from public institutional records for reference only. CareHub Global does not own, operate, or warrant hospital availability, wait times, insurance coverage, or medical outcomes.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-[#4A121A]">
              {isUrdu ? '4. صارف کا ڈیٹا اور ذمہ داری' : '4. User Health Tracking & Fair Use'}
            </h2>
            <p className="text-[#6E5A54]">
              {isUrdu
                ? 'بلڈ پریشر، شوگر اور وزن کے اندراجات کی درستگی صارف کی اپنی ذمہ داری ہے۔ آپ اپنے تمام محفوظ کردہ ریکارڈ کے خود مالک ہیں۔ پلیٹ فارم پر خودکار حملے (automated scraping یا abuse) ممنوع ہیں۔'
                : 'Users are responsible for verifying their own entered biomarker readings. Automated scraping, denial-of-service attempts, or misuse of the AI consultation endpoint is strictly prohibited.'}
            </p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-200">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#722F37] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{isUrdu ? 'کیئر ہب ہوم پیج پر واپس جائیں' : 'Back to CareHub Global Home'}</span>
      </button>

      <div className="space-y-3 border-b border-[#E8DDD2] pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-[#722F37] uppercase tracking-wider">
          <span>{isUrdu ? 'ڈیٹا پرائیویسی اور رازداری' : 'Data Privacy & Confidentiality'}</span>
          <span className="text-[#C8B2A4]" aria-hidden="true">·</span>
          <span className="text-[#78615A] normal-case font-medium">
            {isUrdu ? 'GDPR اور عالمی معیار کے مطابق' : 'GDPR & Privacy-by-Design Aligned · Updated Dec 2026'}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#4A121A]">
          {isUrdu ? 'رازداری کی پالیسی (Privacy Policy)' : 'Privacy Policy'}
        </h1>
        <p className="text-xs sm:text-sm text-[#6E5A54] leading-relaxed">
          {isUrdu
            ? 'کیئر ہب گلوبل میں آپ کی صحت کے اعداد و شمار، بلڈ شوگر ریکارڈ اور طبی سوالات مکمل طور پر خفیہ رہتے ہیں۔ جانیں کہ ہم آپ کے ڈیٹا کی حفاظت کیسے کرتے ہیں۔'
            : 'At CareHub Global, your vital logs, lab interpretations, and medical queries are handled with strict privacy-first principles.'}
        </p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-[#4A121A] leading-relaxed bg-white p-6 sm:p-8 rounded-3xl border border-[#E0D2C7]">
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <span>
              {isUrdu ? 'تیسرے فریق کو ڈیٹا فروخت نہ کرنے کی مکمل ضمانت' : 'Zero Third-Party Data Sale Guarantee'}
            </span>
          </div>
          <p className="text-[#6E5A54]">
            {isUrdu
              ? 'کیئر ہب آپ کی ذاتی صحت کی پیمائش، بلڈ پریشر ریڈنگز یا سوالات کسی فارما کمپنی، انشورنس ادارے یا اشتہاری کمپنی کو ہرگز فروخت، کرایہ یا منتقل نہیں کرتا۔'
              : 'CareHub Global never sells, rents, or trades user health metrics, lab inputs, or consultation queries to third-party advertisers, data brokers, or insurance entities.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-[#4A121A]">
            {isUrdu ? '1. معلومات جو ہم محفوظ کرتے ہیں' : '1. Information Processed'}
          </h2>
          <ul className="list-disc pl-5 text-[#6E5A54] space-y-1">
            <li>
              {isUrdu
                ? 'بائیو مارکر لاگز: سسٹولک و ڈائیسٹولک بلڈ پریشر، فاسٹنگ بلڈ شوگر، وزن، پانی اور قدموں کی تعداد۔'
                : 'Health Metrics Logs: Blood pressure, blood glucose, weight, hydration, and daily steps that you enter voluntarily.'}
            </li>
            <li>
              {isUrdu
                ? 'AI طبی مشورے: آپ کا سوال صرف جواب تیار کرنے کے لیے سرور پر پروسیس ہوتا ہے اور مستقل ذاتی پروفائل سے منسلک نہیں کیا جاتا۔'
                : 'Medical Queries: Prompts submitted to the AI Medical Helper are validated, sanitized, and processed strictly to generate educational responses.'}
            </li>
            <li>
              {isUrdu
                ? 'زبان کی ترجیح: انگریزی یا اردو زبان کی سیٹنگ تاکہ آپ کا انتخاب برقرار رہے۔'
                : 'Preference Settings: Language preference (English/Urdu) and personal medication schedule entries saved locally in your browser.'}
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-[#4A121A]">
            {isUrdu ? '2. مقامی اسٹوریج اور سیکیورٹی کنٹرولز' : '2. Local-First Storage & Transport Security'}
          </h2>
          <p className="text-[#6E5A54]">
            {isUrdu
              ? 'آپ کے روزانہ کے ہیلتھ ریکارڈ بنیادی طور پر آپ کے اپنے براؤزر اسٹوریج (Local Storage) میں محفوظ رہتے ہیں اور تمام رابطہ HTTPS اور سخت HTTP سیکیورٹی ہیڈرز کے تحت ہوتا ہے۔'
              : 'Your daily metrics remain primarily stored in your own browser storage. All network traffic enforces HTTPS transport encryption, strict Content Security Policy (CSP), rate limiting, and sanitized input handling.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-[#4A121A]">
            {isUrdu ? '3. کوکیز اور سرچ انجن انڈیکسنگ' : '3. Cookies & Search Engine Indexing'}
          </h2>
          <p className="text-[#6E5A54]">
            {isUrdu
              ? 'ہم غیر ضروری کراس سائٹ اشتہاری ٹریکنگ کوکیز استعمال نہیں کرتے۔ عوامی معلوماتی صفحات (ہسپتال ڈائریکٹری، بیماریاں، نفسیاتی عوارض) گوگل سرچ انجن کی آسانی کے لیے انڈیکس کیے جاتے ہیں۔'
              : 'CareHub Global does not deploy intrusive cross-site advertising cookies. Public educational guides and hospital directory routes are structured for search engine indexing without exposing any private user logs.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-[#4A121A]">
            {isUrdu ? '4. آپ کے GDPR اور ڈیٹا حقوق' : '4. Your Data Control & Erasure Rights'}
          </h2>
          <p className="text-[#6E5A54]">
            {isUrdu
              ? 'آپ کسی بھی وقت اپنے براؤزر کی سیٹنگز یا ہیلتھ ڈیش بورڈ سے اپنا تمام ریکارڈ حذف یا پرنٹ/ایکسپورٹ کر سکتے ہیں۔'
              : 'You may export, print, or clear your locally saved vitals and tracker entries at any time with zero account lock-in.'}
          </p>
        </section>
      </div>
    </div>
  );
};
