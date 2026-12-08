import React, { useState, useEffect } from 'react';
import { PhoneCall, ShieldAlert, X, MapPin, Globe } from 'lucide-react';
import { GLOBAL_COUNTRIES } from '../data/hospitalsData';
import { useLanguage } from '../context/LanguageContext';
import { CITY_URDU, COUNTRY_URDU } from '../data/urduTranslations';

interface EmergencyDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface EmergencyContact {
  name: string;
  country: string;
  city: string;
  service: string;
  phone: string;
  speedDial: string;
  badge: string;
}

export const EmergencyDirectoryModal: React.FC<EmergencyDirectoryModalProps> = ({
  isOpen,
  onClose
}) => {
  const { isUrdu } = useLanguage();
  const [selectedScope, setSelectedScope] = useState<string>('All');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const emergencyContacts: EmergencyContact[] = [
    {
      name: isUrdu ? 'امریکہ اور کینیڈا ایمرجنسی 911' : 'United States & Canada Emergency (911)',
      country: 'United States',
      city: 'Nationwide (USA & Canada)',
      service: isUrdu ? 'ایمبولینس، پولیس اور فائر ایمرجنسی 24/7' : '24/7 Medical Ambulance, Trauma & Fire Dispatch',
      phone: '911',
      speedDial: '911',
      badge: '911 · 24/7'
    },
    {
      name: isUrdu ? 'برطانیہ NHS اور ایمرجنسی (999 / 111)' : 'United Kingdom Emergency (999) & NHS (111)',
      country: 'United Kingdom',
      city: 'London, Oxford & UK',
      service: isUrdu ? 'شدید ہنگامی حالت میں 999 اور فوری طبی مشورے کے لیے 111' : '999 Life-Threatening ER · 111 Urgent NHS Triage',
      phone: '999',
      speedDial: '999',
      badge: '999 / 111'
    },
    {
      name: isUrdu ? 'یورپ و جرمنی ایمرجنسی (112)' : 'European Union & Germany Emergency (112)',
      country: 'Germany',
      city: 'Berlin, Munich & EU',
      service: isUrdu ? 'یورپ بھر میں ایمبولینس اور ہسپتال ایمرجنسی' : 'Pan-European Ambulance & Medical Rescue',
      phone: '112',
      speedDial: '112',
      badge: '112 · EU'
    },
    {
      name: isUrdu ? 'سوئٹزرلینڈ ایمبولینس (144)' : 'Switzerland Medical Emergency (144 / 112)',
      country: 'Switzerland',
      city: 'Zurich & Geneva',
      service: isUrdu ? 'سوئس ایمبولینس اور فوری طبی امداد' : 'Swiss Medical Rescue & Rega Air Dispatch',
      phone: '144',
      speedDial: '144',
      badge: '144 / 112'
    },
    {
      name: isUrdu ? 'متحدہ عرب امارات ایمبولینس (998)' : 'UAE Ambulance (998) & Police (999)',
      country: 'United Arab Emirates',
      city: 'Dubai & Abu Dhabi',
      service: isUrdu ? 'دبئی و ابوظہبی 24/7 ایمبولینس سروس' : 'National Ambulance & Trauma Response',
      phone: '998',
      speedDial: '998',
      badge: '998 · UAE'
    },
    {
      name: isUrdu ? 'سعودی عرب ریڈ کریسنٹ ایمبولینس (997)' : 'Saudi Red Crescent Medical Emergency (997)',
      country: 'Saudi Arabia',
      city: 'Riyadh & Kingdom-wide',
      service: isUrdu ? 'سعودی ہلال احمر 24/7 ایمبولینس' : '24/7 Saudi Red Crescent Paramedic Dispatch',
      phone: '997',
      speedDial: '997',
      badge: '997 · KSA'
    },
    {
      name: isUrdu ? 'سنگاپور SCDF ایمبولینس (995)' : 'Singapore Emergency Ambulance (995)',
      country: 'Singapore',
      city: 'Singapore',
      service: isUrdu ? 'فوری ایمرجنسی ایمبولینس اور ٹراما مدد' : 'SCDF Life-Threatening Medical & Cardiac Dispatch',
      phone: '995',
      speedDial: '995',
      badge: '995 · SG'
    },
    {
      name: isUrdu ? 'آسٹریلیا ٹرپل زیرو (000)' : 'Australia Triple Zero Emergency (000)',
      country: 'Australia',
      city: 'Melbourne, Sydney & Australia',
      service: isUrdu ? 'ایمبولینس، ٹراما اور فوری مدد' : 'Nationwide Ambulance & Emergency Services',
      phone: '000',
      speedDial: '000',
      badge: '000 · AU'
    },
    {
      name: isUrdu ? 'جاپان ایمبولینس اور فائر (119)' : 'Japan Ambulance & Fire Dispatch (119)',
      country: 'Japan',
      city: 'Tokyo & Japan-wide',
      service: isUrdu ? 'ایمبولینس اور فوری ہسپتال ٹرانسفر' : '24/7 Medical Ambulance & Emergency Transport',
      phone: '119',
      speedDial: '119',
      badge: '119 · JP'
    },
    {
      name: isUrdu ? 'پاکستان نیشنل ریسکیو 1122 (سرکاری)' : 'Pakistan National Rescue 1122',
      country: 'Pakistan',
      city: 'All Pakistan',
      service: isUrdu ? 'ملک گیر سرکاری ایمبولینس اور ہنگامی طبی امداد' : 'Official Disaster, Ambulance & Medical Trauma',
      phone: '1122',
      speedDial: '1122',
      badge: isUrdu ? 'مفت 24/7' : '1122 · PK'
    },
    {
      name: isUrdu ? 'ایدھی فاؤنڈیشن ایمبولینس (115)' : 'Edhi Foundation Ambulance (115)',
      country: 'Pakistan',
      city: 'All Pakistan',
      service: isUrdu ? 'پاکستان بھر میں 24/7 مفت ایمرجنسی ایمبولینس' : 'Nationwide 24/7 Emergency Ambulance Fleet',
      phone: '115',
      speedDial: '115',
      badge: '115 · Charity'
    },
    {
      name: isUrdu ? 'این آئی سی وی ڈی (NICVD) دل کا ایمرجنسی سینٹر' : 'NICVD Chest Pain & Heart ER',
      country: 'Pakistan',
      city: 'Karachi',
      service: isUrdu ? 'مفت انجیو پلاسٹی اور ہارٹ اٹیک کی فوری ایمرجنسی' : 'Primary Angioplasty & Acute Cardiac Emergency',
      phone: '+92 21 9920 1275',
      speedDial: '02199201275',
      badge: 'Karachi ER'
    },
    {
      name: isUrdu ? 'پنجاب انسٹی ٹیوٹ آف کارڈیالوجی (PIC)' : 'Punjab Institute of Cardiology (PIC) ER',
      country: 'Pakistan',
      city: 'Lahore',
      service: isUrdu ? '24/7 ہارٹ اٹیک اور انجیو پلاسٹی ایمرجنسی' : '24/7 Acute Cardiac & Angioplasty Center',
      phone: '+92 42 9920 3051',
      speedDial: '04299203051',
      badge: 'Lahore ER'
    },
    {
      name: isUrdu ? 'پمز (PIMS) ہسپتال اسلام آباد ایمرجنسی' : 'PIMS Hospital Emergency',
      country: 'Pakistan',
      city: 'Islamabad & Rawalpindi',
      service: isUrdu ? 'وفاقی دارالحکومت کا 24/7 ٹراما اور برن سینٹر' : 'Federal Capital 24/7 Trauma & Burn Center',
      phone: '+92 51 926 1170',
      speedDial: '0519261170',
      badge: 'Islamabad ER'
    },
    {
      name: isUrdu ? 'امنگ ذہنی صحت ہیلپ لائن (پاکستان)' : 'Umang Mental Health Crisis Line (Pakistan)',
      country: 'Pakistan',
      city: 'All Pakistan',
      service: isUrdu ? '24/7 مفت ذہنی دباؤ اور بحران کی مشاورت' : '24/7 Confidential Mental Health & Crisis Support',
      phone: '+92 311 7786264',
      speedDial: '03117786264',
      badge: isUrdu ? 'ذہنی صحت' : 'Mental Health'
    }
  ];

  const filteredContacts = emergencyContacts.filter((c) => {
    if (selectedScope === 'All') return true;
    if (selectedScope === 'Americas') return c.country === 'United States' || c.country === 'Canada';
    if (selectedScope === 'Europe') return c.country === 'United Kingdom' || c.country === 'Germany' || c.country === 'Switzerland';
    if (selectedScope === 'MiddleEast') return c.country === 'UAE' || c.country === 'Saudi Arabia';
    if (selectedScope === 'AsiaPacific') return c.country === 'Singapore' || c.country === 'Australia' || c.country === 'Japan' || c.country === 'Pakistan';
    return c.country === selectedScope;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-modal-title"
        className="w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#D9C4B5] overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 bg-[#58111A] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600/30 border border-rose-400 flex items-center justify-center text-amber-200 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 id="emergency-modal-title" className="font-serif text-lg sm:text-xl font-bold">
                {isUrdu ? 'عالمی 24/7 ایمرجنسی ہیلپ لائن نمبرز' : 'Global 24/7 Emergency Hotlines'}
              </h3>
              <p className="text-xs text-rose-200">
                {isUrdu
                  ? `${GLOBAL_COUNTRIES.length} ممالک کے فوری ایمبولینس اور ٹراما نمبرز`
                  : `Direct ambulance & medical crisis numbers across ${GLOBAL_COUNTRIES.length} countries`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-rose-200 hover:text-white hover:bg-rose-900/50 rounded-xl cursor-pointer"
            aria-label={isUrdu ? 'ایمرجنسی ڈائریکٹری بند کریں' : 'Close emergency modal'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scope Filter Bar */}
        <div className="px-5 py-3 bg-white border-b border-[#E8DDD2] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'All', label: isUrdu ? 'تمام عالمی نمبرز' : 'All Global' },
            { id: 'Americas', label: isUrdu ? 'امریکہ و کینیڈا (911)' : 'Americas (911)' },
            { id: 'Europe', label: isUrdu ? 'برطانیہ و یورپ (999/112)' : 'UK & Europe (999/112)' },
            { id: 'MiddleEast', label: isUrdu ? 'مشرقِ وسطیٰ (998/997)' : 'Middle East (998/997)' },
            { id: 'AsiaPacific', label: isUrdu ? 'ایشیا پیسیفک' : 'Asia-Pacific' }
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setSelectedScope(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedScope === tab.id
                  ? 'bg-[#722F37] text-white shadow-2xs'
                  : 'bg-[#FAF7F2] text-[#5F4B44] border border-[#D9C4B5] hover:bg-[#F2EAE2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Contacts List */}
        <div className="p-5 overflow-y-auto space-y-2.5">
          {filteredContacts.map((contact, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-white rounded-2xl border border-[#E0D2C7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-rose-400 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-semibold text-xs sm:text-sm text-[#4A121A]">{contact.name}</h4>
                  <span className="text-[11px] font-bold text-[#722F37] flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    {isUrdu ? (COUNTRY_URDU[contact.country] || contact.country) : contact.country}
                  </span>
                  <span className="text-[11px] text-[#78615A] flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {isUrdu ? (CITY_URDU[contact.city] || contact.city) : contact.city}
                  </span>
                </div>
                <p className="text-[11px] text-[#78615A] mt-0.5">{contact.service}</p>
                <span className="text-xs font-mono font-bold text-[#722F37] mt-1 block">{contact.phone}</span>
              </div>

              <a
                href={`tel:${contact.speedDial}`}
                className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 shadow-2xs transition-colors cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{isUrdu ? 'ابھی کال کریں' : 'Call Now'}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#E8DDD2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#78615A]">
          <span>
            {isUrdu
              ? 'ایمرجنسی کال کرتے وقت ہمیشہ اپنا ملک، شہر، مکمل پتہ اور مریض کی حالت واضح بتائیں۔'
              : 'Always state your exact location, street address, and patient symptoms to emergency dispatchers.'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#FAF7F2] hover:bg-[#EDE4DC] border border-[#D9C4B5] rounded-xl font-semibold cursor-pointer self-end sm:self-auto"
          >
            {isUrdu ? 'بند کریں' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
