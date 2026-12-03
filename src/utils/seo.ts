import { Article, Disease } from '../types';
import { PsychologicalDisorder } from '../data/psychologicalDisordersData';

export interface SeoRouteMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  schemaType?: 'MedicalWebPage' | 'FAQPage' | 'MedicalCondition' | 'Article' | 'WebPage';
  breadcrumbs: { name: string; path: string }[];
  extraSchema?: Record<string, unknown>;
}

const SITE_NAME = 'CareHub Global';

const DEFAULT_GLOBAL_KEYWORDS =
  'global hospital directory, WHO health guidelines, CDC preventive care, NHS health guide, AI medical consultant, blood test lab report checker, WHO BMI calculator, blood pressure tracker, blood sugar log, psychological disorders OCD ADHD autism schizophrenia, DASH diet, type 2 diabetes diet plan, first aid CPR burns, CareHub Global';

export function getPathForRoute(
  activeTab: string,
  selectedDisease?: Disease | null,
  selectedArticle?: Article | null,
  selectedDisorder?: PsychologicalDisorder | null
): string {
  switch (activeTab) {
    case 'home':
      return '/';
    case 'disease-detail':
      return selectedDisease ? `/diseases/${selectedDisease.id}` : '/diseases';
    case 'article-detail':
      return selectedArticle ? `/articles/${selectedArticle.slug}` : '/articles';
    case 'disorder-detail':
      return selectedDisorder ? `/disorders/${selectedDisorder.id}` : '/';
    case 'dashboard':
    case 'ai-consult':
    case 'tools':
    case 'hospitals':
    case 'nutrition':
    case 'exercises':
    case 'diseases':
    case 'articles':
    case 'first-aid':
    case 'happiness':
    case 'stress':
    case 'faq':
    case 'terms':
    case 'privacy':
      return `/${activeTab}`;
    default:
      return '/';
  }
}

export function buildSeoMeta(
  activeTab: string,
  selectedDisease?: Disease | null,
  selectedArticle?: Article | null,
  selectedDisorder?: PsychologicalDisorder | null
): SeoRouteMeta {
  const path = getPathForRoute(activeTab, selectedDisease, selectedArticle, selectedDisorder);

  if (activeTab === 'disease-detail' && selectedDisease) {
    return {
      title: `${selectedDisease.name} – Symptoms & Treatment | ${SITE_NAME}`,
      description: `${selectedDisease.definition.slice(0, 148).trim()}...`,
      keywords: `${selectedDisease.name}, ${selectedDisease.scientificName || ''}, ${selectedDisease.category}, ${selectedDisease.name} symptoms, ${selectedDisease.name} causes, ${selectedDisease.name} treatment, WHO clinical guide, ${SITE_NAME}`.replace(/,\s*,/g, ','),
      canonicalPath: path,
      schemaType: 'MedicalCondition',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Diseases Guide', path: '/diseases' },
        { name: selectedDisease.name, path }
      ],
      extraSchema: {
        '@type': 'MedicalCondition',
        name: selectedDisease.name,
        alternateName: selectedDisease.scientificName,
        description: selectedDisease.definition,
        signOrSymptom: selectedDisease.symptoms.early.slice(0, 5).map((s) => ({
          '@type': 'MedicalSymptom',
          name: s
        })),
        possibleTreatment: selectedDisease.treatment.medical.slice(0, 4).map((t) => ({
          '@type': 'MedicalTherapy',
          name: t
        }))
      }
    };
  }

  if (activeTab === 'disorder-detail' && selectedDisorder) {
    return {
      title: `${selectedDisorder.title.en} – Causes & Care | ${SITE_NAME}`,
      description: `${selectedDisorder.whatIsLead.en.slice(0, 148).trim()}...`,
      keywords: `${selectedDisorder.title.en}, ${selectedDisorder.shortName.en}, ${selectedDisorder.shortName.en} symptoms, ${selectedDisorder.shortName.en} causes, ${selectedDisorder.shortName.en} treatment, ${selectedDisorder.treatment.therapyTitle.en}, mental health support, WHO mental health guide, ${SITE_NAME}`,
      canonicalPath: path,
      schemaType: 'MedicalCondition',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Psychological Disorders', path: '/' },
        { name: selectedDisorder.shortName.en, path }
      ],
      extraSchema: {
        '@type': 'MedicalCondition',
        name: selectedDisorder.title.en,
        description: selectedDisorder.whatIsLead.en,
        signOrSymptom: selectedDisorder.symptoms.map((s) => ({
          '@type': 'MedicalSymptom',
          name: s.title.en
        })),
        possibleTreatment: {
          '@type': 'MedicalTherapy',
          name: selectedDisorder.treatment.therapyTitle.en
        }
      }
    };
  }

  if (activeTab === 'article-detail' && selectedArticle) {
    return {
      title: `${selectedArticle.title.slice(0, 44)} | ${SITE_NAME}`,
      description: `${selectedArticle.summary.slice(0, 152).trim()}`,
      keywords: `${selectedArticle.title}, ${selectedArticle.category}, ${selectedArticle.tags.join(', ')}, evidence-based medical guide, ${SITE_NAME}`,
      canonicalPath: path,
      schemaType: 'Article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Clinical Articles', path: '/articles' },
        { name: selectedArticle.title, path }
      ],
      extraSchema: {
        '@type': 'MedicalScholarlyArticle',
        headline: selectedArticle.title,
        description: selectedArticle.summary,
        author: {
          '@type': 'Person',
          name: selectedArticle.author
        }
      }
    };
  }

  const staticRoutes: Record<string, Omit<SeoRouteMeta, 'canonicalPath'>> = {
    hospitals: {
      title: `Global Hospitals Directory (11 Countries, 50 Centers) | ${SITE_NAME}`,
      description: 'Search 50 verified top hospitals across 11 global countries in North America, Europe, the Middle East, and Asia-Pacific with 24/7 ER numbers.',
      keywords: 'best hospitals worldwide, global hospital directory, 24/7 emergency hospitals, Mayo Clinic, Cleveland Clinic, Johns Hopkins, NHS hospitals London, Toronto General Hospital, Charite Berlin, Zurich University Hospital, Cleveland Clinic Abu Dhabi, Singapore General Hospital, Tokyo University Hospital, Royal Melbourne Hospital, Aga Khan Hospital',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Global Hospitals Directory', path: '/hospitals' }
      ]
    },
    'ai-consult': {
      title: `AI Medical Consultant (WHO-Aligned Guidance) | ${SITE_NAME}`,
      description: 'Ask evidence-based medical questions on symptoms, causes, WHO-aligned care options, lab values, and nutrition in English or Urdu.',
      keywords: 'AI medical consultant, free AI doctor helper, symptom checker online, WHO medical advice, Urdu medical AI chat, medicine guidance, blood test explanation AI',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'AI Medical Consultant', path: '/ai-consult' }
      ]
    },
    dashboard: {
      title: `Personal Health Metrics & BP/Sugar Tracker | ${SITE_NAME}`,
      description: 'Track daily blood pressure, fasting blood glucose, BMI, hydration, and activity trends aligned with WHO targets and print PDF reports.',
      keywords: 'blood pressure tracker, fasting blood glucose log, health vitals dashboard, WHO BMI tracker, diabetes logbook, hypertension daily monitor, printable health report',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Health Dashboard', path: '/dashboard' }
      ]
    },
    tools: {
      title: `Lab Report Checker & WHO Clinical Calculators | ${SITE_NAME}`,
      description: 'Interpret CBC, HbA1c, lipid panels, calculate BMI & cardiovascular scores, check WHO child vaccines, and manage daily medication schedules.',
      keywords: 'free lab report checker, CBC blood test analyzer, HbA1c normal range, lipid profile LDL triglycerides checker, creatinine ALT normal range, WHO BMI calculator, heart risk calculator, child immunization schedule EPI',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lab Checker & WHO Tools', path: '/tools' }
      ]
    },
    'first-aid': {
      title: `Step-by-Step First Aid Guide for Emergencies | ${SITE_NAME}`,
      description: 'Practical first aid instructions for burns, choking, severe bleeding, fractures, heatstroke, snake bites, electric shock, heart attack, and fainting.',
      keywords: 'first aid guide, emergency first aid steps, burns treatment first aid, choking Heimlich maneuver, heart attack warning signs, snake bite first aid, heatstroke emergency care, severe bleeding control',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'First Aid Guide', path: '/first-aid' }
      ]
    },
    nutrition: {
      title: `Diabetes, High BP & Cholesterol Diet Plans | ${SITE_NAME}`,
      description: 'Follow WHO & DASH nutrition protocols with structured weekly meal schedules for blood sugar control, hypertension, and heart health.',
      keywords: 'type 2 diabetes diet plan, DASH diet for high blood pressure, low sodium meal plan, cholesterol lowering diet, low GI meal plan, heart healthy nutrition, weekly diet schedule',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Clinical Nutrition Plans', path: '/nutrition' }
      ]
    },
    exercises: {
      title: `WHO Daily Fitness & Mobility Exercises | ${SITE_NAME}`,
      description: 'Evidence-based home exercises for cardiovascular strength, insulin sensitivity, spine mobility, balance, and healthy longevity.',
      keywords: 'WHO physical activity guidelines, daily home workout, exercises for diabetes blood sugar, blood pressure lowering walk, spine mobility exercises, morning stretching routine, healthy aging fitness',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'WHO Fitness Exercises', path: '/exercises' }
      ]
    },
    diseases: {
      title: `Medical Disease Encyclopedia & Causes | ${SITE_NAME}`,
      description: 'Explore definitions, symptoms, medical treatments, and emergency warning signs for 12+ common cardiovascular, metabolic, and infectious diseases.',
      keywords: 'disease encyclopedia, symptoms and treatment guide, diabetes mellitus, hypertension, coronary heart disease, dengue fever, typhoid fever, malaria, fatty liver NAFLD, kidney disease CKD, asthma COPD, migraine',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Disease Encyclopedia', path: '/diseases' }
      ]
    },
    articles: {
      title: `Evidence-Based Health & Preventive Articles | ${SITE_NAME}`,
      description: 'Read clinician-reviewed health guides on reversing prehypertension, managing diabetes blood sugar, lipid profiles, and infectious disease care.',
      keywords: 'medical articles, preventive cardiology, reverse prehypertension naturally, diabetes meal sequencing, ApoB LDL cholesterol guide, dengue critical phase warning signs',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Health Articles', path: '/articles' }
      ]
    },
    happiness: {
      title: `Four Laws of Happiness – Mental Wellbeing | ${SITE_NAME}`,
      description: 'Understand Dopamine, Serotonin, Oxytocin & Endorphins with a daily 15-minute routine aligned with WHO mental health guidance.',
      keywords: 'four laws of happiness, dopamine serotonin oxytocin endorphins, mental wellbeing habits, daily happiness checklist, brain health routine, WHO mental wellness',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Four Laws of Happiness', path: '/happiness' }
      ]
    },
    stress: {
      title: `Stress Relief Breathing & Calming Exercises | ${SITE_NAME}`,
      description: 'Practice guided slow breathing, vagus-nerve relaxation, and fast 60-second stress-release habits for cortisol balance and better sleep.',
      keywords: 'stress relief breathing timer, physiological sigh breathing, 4-7-8 breathing exercise, vagus nerve calming, reduce cortisol naturally, anxiety grounding 5-4-3-2-1',
      schemaType: 'MedicalWebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Stress Relief', path: '/stress' }
      ]
    },
    faq: {
      title: `Frequently Asked Health & Platform Questions | ${SITE_NAME}`,
      description: 'Find clear answers about CareHub Global hospital directories, WHO calculators, privacy protection, and evidence-based nutrition plans.',
      keywords: 'CareHub Global FAQ, emergency hospital search help, DASH diet questions, Asian WHO BMI cutoffs, private health metrics security',
      schemaType: 'FAQPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' }
      ]
    },
    terms: {
      title: `Terms of Use & Medical Disclaimer | ${SITE_NAME}`,
      description: 'Review CareHub Global Terms of Use, educational health disclaimers, global hospital directory terms, and user responsibilities.',
      keywords: 'CareHub Global terms of use, medical website disclaimer, educational health platform terms, emergency medical notice',
      schemaType: 'WebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms' }
      ]
    },
    privacy: {
      title: `Privacy Policy – GDPR & Health Data Protection | ${SITE_NAME}`,
      description: 'Learn how CareHub Global protects your privacy with local-first storage, zero third-party data sales, and strict security controls.',
      keywords: 'CareHub Global privacy policy, GDPR health data privacy, zero tracking health tracker, secure vitals storage',
      schemaType: 'WebPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' }
      ]
    }
  };

  const matched = staticRoutes[activeTab];
  if (matched) {
    return { ...matched, canonicalPath: path };
  }

  return {
    title: 'CareHub Global – WHO Health Hub, Hospitals & AI Medical Guide',
    description:
      'Explore 50 verified hospitals across 11 global countries, free lab report checker, WHO BMI & health tracker, psychological disorders guide, diet plans & AI consult.',
    keywords: DEFAULT_GLOBAL_KEYWORDS,
    canonicalPath: '/',
    schemaType: 'MedicalWebPage',
    breadcrumbs: [{ name: 'Home', path: '/' }]
  };
}

export function applySeoMetaToDocument(meta: SeoRouteMeta) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const origin = window.location.origin;
  const fullUrl = `${origin}${meta.canonicalPath}`;

  document.title = meta.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="keywords"]', 'content', meta.keywords);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', fullUrl);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', fullUrl);
  }

  const schemaEl = document.getElementById('carehub-dynamic-schema');
  if (schemaEl) {
    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: b.name,
        item: `${origin}${b.path}`
      }))
    };

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: origin,
        logo: `${origin}/carehub-logo.jpg`
      },
      {
        '@type': meta.schemaType || 'MedicalWebPage',
        name: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        url: fullUrl
      },
      breadcrumbSchema
    ];

    if (meta.extraSchema) {
      graph.push(meta.extraSchema);
    }

    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph
    });
  }
}
