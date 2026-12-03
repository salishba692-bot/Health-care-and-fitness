export interface FaqItem {
  id: string;
  category: 'General' | 'Hospitals & Emergency' | 'Diet & Nutrition' | 'Metrics Tracking';
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is CareHub Global and how does it serve users?',
    answer: 'CareHub Global is an international digital healthcare and wellness portal aligned with WHO, CDC, and NHS guidance. It offers proactive vitals tracking, psychological disorder guides, medical nutrition plans (for Diabetes, High Blood Pressure, and Cholesterol), lab report interpretation, and a verified emergency hospital directory spanning 11 global countries.'
  },
  {
    id: 'faq-2',
    category: 'Hospitals & Emergency',
    question: 'How do I locate the closest emergency hospital in my country or city?',
    answer: 'Navigate to our "Hospitals" directory. Filter hospitals across 11 global countries and major cities, toggle the "24/7 Emergency Only" filter, or search by medical specialty (e.g. Cardiology, Trauma, Pediatrics, Oncology, Neurology). Each card provides one-touch telephone links, national emergency numbers, and Google Maps navigation.'
  },
  {
    id: 'faq-3',
    category: 'Hospitals & Emergency',
    question: 'Which hospitals in the directory provide free, public, or charity-supported medical care?',
    answer: 'CareHub Global includes leading public, universal-healthcare, and charitable trust institutions worldwide—including NHS hospitals in the UK, public university centers in Germany and Canada, and non-profit charity hospitals providing subsidized or free tertiary care.'
  },
  {
    id: 'faq-4',
    category: 'Diet & Nutrition',
    question: 'Can the diabetes and hypertension diet plans be customized for traditional South Asian meals?',
    answer: 'Yes! Our clinical nutrition plans are explicitly engineered for local culinary realities. For instance, rather than mandating exotic western ingredients, our diabetes protocol recommends substituting refined white wheat with chana flour (besan) or barley (jau) flatbreads, pairing lentils with salads first, and using cold-pressed oils instead of hydrogenated vanaspati ghee.'
  },
  {
    id: 'faq-5',
    category: 'Metrics Tracking',
    question: 'How does the fitness metrics dashboard visualize health trends over time?',
    answer: 'Our Health Dashboard allows you to log daily systolic and diastolic blood pressure, fasting glucose, body weight, daily step counts, resting heart rate, and water intake. The system calculates your BMI using Asian-specific cutoff criteria, flags health risk thresholds, and renders interactive multi-point trend curves across 7-day, 14-day, and 30-day timelines.'
  },
  {
    id: 'faq-6',
    category: 'General',
    question: 'Is my health metrics data private and secure?',
    answer: 'Absolutely. Your health metrics, logs, and personal profile information are stored safely in your browser session and encrypted storage. CareHub adheres to strict health privacy principles and never sells, monetizes, or shares personal clinical metrics with third parties or insurance agencies.'
  },
  {
    id: 'faq-7',
    category: 'Diet & Nutrition',
    question: 'What is the DASH diet and why is it recommended for high blood pressure?',
    answer: 'DASH stands for Dietary Approaches to Stop Hypertension. It emphasizes sodium restriction (less than 1,500mg daily) while prioritizing foods abundant in potassium, magnesium, and calcium (such as spinach, beetroots, dahi, and seeds). Multiple clinical trials show DASH can drop systolic blood pressure by up to 11-14 mmHg within weeks.'
  }
];
