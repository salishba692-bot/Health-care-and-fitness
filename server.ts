import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { HOSPITALS_DATA } from './src/data/hospitalsData.ts';
import { DISEASES_DATA } from './src/data/diseasesData.ts';
import { NUTRITION_PLANS } from './src/data/nutritionPlansData.ts';
import { ARTICLES_DATA } from './src/data/articlesData.ts';
import { INITIAL_METRICS_DATA } from './src/data/fitnessMetricsData.ts';
import { PSYCHOLOGICAL_DISORDERS_DATA } from './src/data/psychologicalDisordersData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

// Global Security Headers Middleware
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  }
  next();
});

// Lightweight In-Memory Sliding Window Rate Limiter
function createRateLimiter(maxRequests: number, windowMs: number, message: string) {
  const hits = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      return res.status(429).json({ success: false, message });
    }

    recent.push(now);
    hits.set(ip, recent);

    if (hits.size > 2000) {
      for (const [key, timestamps] of hits.entries()) {
        if (timestamps.every((ts) => now - ts >= windowMs)) {
          hits.delete(key);
        }
      }
    }
    next();
  };
}

const apiGeneralLimiter = createRateLimiter(120, 60_000, 'Too many requests. Please wait a moment.');
const aiConsultLimiter = createRateLimiter(20, 60_000, 'AI consultation rate limit reached. Please try again in a minute.');
const metricsWriteLimiter = createRateLimiter(30, 60_000, 'Too many metric updates. Please wait a minute.');

app.use('/api', apiGeneralLimiter);

function sanitizePlainText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function getSafeBaseUrl(req: Request): string {
  if (process.env.APP_URL && /^https?:\/\//i.test(process.env.APP_URL)) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const rawHost = Array.isArray(forwardedHost) ? forwardedHost[0] : (forwardedHost || req.headers.host);
  if (rawHost && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost)) {
    const proto = req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production' ? 'https' : req.protocol || 'http';
    return `${proto}://${rawHost}`;
  }
  return 'https://health-care-and-fitness.vercel.app';
}

// Persistent JSON file storage for vitals metrics across server restarts
const METRICS_STORE_PATH = '/tmp/carehub-metrics.json';

function loadMetricsStore() {
  try {
    if (fs.existsSync(METRICS_STORE_PATH)) {
      const raw = fs.readFileSync(METRICS_STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Could not read persisted metrics store, using defaults:', err);
  }
  return [...INITIAL_METRICS_DATA];
}

function saveMetricsStore(data: typeof INITIAL_METRICS_DATA) {
  try {
    fs.writeFileSync(METRICS_STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist metrics store:', err);
  }
}

let userMetricsStore = loadMetricsStore();

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'CareHub Global Health Portal API',
    hospitalsCount: HOSPITALS_DATA.length,
    diseasesCount: DISEASES_DATA.length,
    disordersCount: PSYCHOLOGICAL_DISORDERS_DATA.length
  });
});

// API: Global Hospitals Directory (11 Countries, 45+ Hospitals)
app.get('/api/hospitals', (req: Request, res: Response) => {
  const { country, city, zone, specialty, emergency, q } = req.query;
  let results = [...HOSPITALS_DATA];

  if (country && typeof country === 'string' && country !== 'All') {
    const c = sanitizePlainText(country, 60).toLowerCase();
    results = results.filter(h => h.country.toLowerCase() === c);
  }

  if (city && typeof city === 'string' && city !== 'All') {
    const ct = sanitizePlainText(city, 80).toLowerCase();
    results = results.filter(h => h.city.toLowerCase() === ct);
  }

  if (zone && typeof zone === 'string' && zone !== 'All') {
    const zn = sanitizePlainText(zone, 80).toLowerCase();
    results = results.filter(h => h.zone && h.zone.toLowerCase() === zn);
  }

  if (specialty && typeof specialty === 'string' && specialty !== 'All') {
    const sp = sanitizePlainText(specialty, 80).toLowerCase();
    results = results.filter(h => h.specialties.some(s => s.toLowerCase().includes(sp)));
  }

  if (emergency === 'true') {
    results = results.filter(h => h.emergencyAvailable);
  }

  if (q && typeof q === 'string') {
    const term = sanitizePlainText(q, 100).toLowerCase();
    if (term) {
      results = results.filter(h =>
        h.name.toLowerCase().includes(term) ||
        h.country.toLowerCase().includes(term) ||
        h.address.toLowerCase().includes(term) ||
        h.city.toLowerCase().includes(term) ||
        (h.zone && h.zone.toLowerCase().includes(term)) ||
        h.specialties.some(s => s.toLowerCase().includes(term))
      );
    }
  }

  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/hospitals/:id', (req: Request, res: Response) => {
  const safeId = sanitizePlainText(req.params.id, 80);
  const hospital = HOSPITALS_DATA.find(h => h.id === safeId);
  if (!hospital) {
    return res.status(404).json({ success: false, message: 'Hospital not found' });
  }
  res.json({ success: true, data: hospital });
});

// Multi-Turn AI Medical Consultant & Treatment Guidance Endpoint (Gemini API)
app.post('/api/ai/medical-consult', aiConsultLimiter, async (req: Request, res: Response) => {
  try {
    const { query: rawQuery, history, lang } = req.body || {};
    const query = sanitizePlainText(rawQuery, 1200);

    if (query.length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter a valid medical question (minimum 2 characters).' });
    }

    const preferUrdu = lang === 'ur';
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        success: true,
        answer: preferUrdu
          ? `[WHO اور عالمی طبی رہنمائی برائے: "${query}"]\n\n1. ابتدائی طبی جائزہ: براہ کرم اپنا بلڈ پریشر، شوگر اور جسمانی درجہ حرارت چیک کریں۔\n2. WHO معیاری علاج: صاف پانی کا استعمال بڑھائیں، ڈاکٹر کی مقررہ ادویات جاری رکھیں اور بغیر مشورے کے درد کش ادویات نہ لیں۔\n3. ہنگامی صورتحال: تیز بخار، سانس میں دشواری یا سینے میں درد کی صورت میں اپنے ملک کے ایمرجنسی نمبر (1122 / 911 / 999 / 112) پر کال کریں یا قریبی بڑے ہسپتال تشریف لے جائیں۔`
          : `[WHO & Global Evidence-Based Guidance for: "${query}"]\n\n1. Clinical Assessment: Please record baseline vitals (Blood Pressure, Blood Glucose, Body Temperature).\n2. Standard WHO Care: Maintain adequate hydration, continue prescribed medications, and consult a licensed physician before taking unverified over-the-counter NSAIDs.\n3. Emergency Care: If acute chest pain, breathing distress, or neurological numbness occurs, call your local emergency number (911, 999, 112, or 1122) immediately.`
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const languageDirective = preferUrdu
      ? `The user currently has the app set to URDU (اردو) mode. Respond clearly in natural Urdu script (اردو) with clear headings and include standard English medical/medicine terms in parentheses for safety and clarity, unless the user explicitly asks in English.`
      : `Support English, Roman Urdu, and Urdu seamlessly matching the user's query language.`;

    const systemInstruction = `You are CareHub Global's Clinical Health Information Assistant aligned with the World Health Organization (WHO), CDC, NHS, and American Heart Association (AHA).
Strict Safety Rules:
- Provide clear, educational medical guidance only—never claim to establish a definitive personal diagnosis and never prescribe personalized or controlled drug dosing regimens.
- Clearly note that a licensed physician or pharmacist must verify diagnosis, allergies, kidney/liver function, and medication doses before starting or stopping any treatment.
- If the user mentions red-flag emergency or crisis symptoms (chest pain, breathing difficulty, stroke symptoms, severe bleeding, suicidal thoughts/self-harm), instruct them at the very top of your response to immediately contact emergency services (911, 999, 112, 988, 1122, 000, or 119).
- Cite reputable international guidelines (WHO, CDC, NHS, AHA, ADA, or NIMH) where relevant.

Structure initial answers clearly:
1. Condition Overview & WHO Clinical Context
2. Common Causes & Risk Factors
3. Standard Evidence-Based Care Options (with clinician verification reminder)
4. Safe Nutrition & Lifestyle Habits
5. Red-Flag Emergency Warning Signs & References (WHO/CDC/NHS)
For follow-up questions in an ongoing conversation, directly address the specific follow-up using prior context while maintaining these safety rules. ${languageDirective}`;

    const contentsPayload = Array.isArray(history) && history.length > 0
      ? [
          ...history
            .filter((m: unknown): m is { role: 'user' | 'assistant'; text: string } =>
              Boolean(m) &&
              typeof m === 'object' &&
              typeof (m as any).text === 'string' &&
              ((m as any).role === 'user' || (m as any).role === 'assistant')
            )
            .slice(-10)
            .map((m) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: sanitizePlainText(m.text, 1500) }]
            })),
          { role: 'user', parts: [{ text: query }] }
        ]
      : query;

    let answerText = '';
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: contentsPayload,
        config: {
          systemInstruction
        }
      });
      answerText = response.text || '';
    } catch (genAiErr: any) {
      console.warn('Gemini transient API notice, generating structured WHO clinical fallback:', genAiErr?.message);

      const qLower = query.toLowerCase();
      if (qLower.includes('sugar') || qLower.includes('diabetes')) {
        answerText = `### WHO Clinical Guidance: Type 2 Diabetes Mellitus

**1. WHO Clinical Definition & Diagnostic Criteria**
- Fasting Plasma Glucose (FPG) ≥ 126 mg/dL (7.0 mmol/L)
- HbA1c ≥ 6.5% (48 mmol/mol)
- 2-hour Postprandial Glucose ≥ 200 mg/dL (11.1 mmol/L)

**2. Evidence-Based Treatment Overview**
- First-line lifestyle changes alongside physician-prescribed therapies such as Metformin, SGLT2 inhibitors, or GLP-1 receptor agonists depending on kidney and cardiovascular profile.
- Always consult a licensed physician or endocrinologist before adjusting doses.

**3. Emergency Warning Signs**
If experiencing severe dehydration, rapid breathing, fruity breath odor, or blood glucose > 350 mg/dL with confusion, seek emergency hospital care immediately (911 / 999 / 112 / 1122).`;
      } else if (qLower.includes('bp') || qLower.includes('blood pressure') || qLower.includes('hypertension')) {
        answerText = `### WHO Clinical Guidance: Hypertension & Blood Pressure

**1. WHO Diagnostic Ranges**
- Normal: < 120 / 80 mmHg
- Stage 2 Hypertension: ≥ 140 / 90 mmHg (requires medical evaluation)

**2. Lifestyle & DASH Guidance**
- Restrict sodium below 2,000 mg/day, increase potassium-rich leafy greens, and aim for 150+ minutes of moderate activity weekly.

**3. Emergency Warning Signs**
BP ≥ 180/120 mmHg with severe headache, blurred vision, or chest pain is a medical emergency—call local emergency services immediately.`;
      } else {
        answerText = `### WHO & International Clinical Guidance: ${query}

**1. Baseline Assessment**
Please record resting Blood Pressure, Blood Glucose, pulse, and temperature, and share them with a licensed healthcare professional.

**2. Safe General Care**
Stay well hydrated, follow prescribed therapies consistently, and avoid unverified self-medication.

**3. Emergency Warning Signs**
For chest pain, severe shortness of breath, sudden weakness, or acute deterioration, contact your local emergency hotline (911, 999, 112, 1122, 000, or 119) immediately.`;
      }
    }

    res.json({
      success: true,
      answer: answerText || 'Unable to generate medical guidance.'
    });
  } catch (error) {
    console.error('AI Medical Consult Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing medical consultation. Please try again shortly.'
    });
  }
});

// API: Disease Encyclopedia
app.get('/api/diseases', (req: Request, res: Response) => {
  const { category, q } = req.query;
  let results = [...DISEASES_DATA];

  if (category && typeof category === 'string' && category !== 'All') {
    const cat = sanitizePlainText(category, 60).toLowerCase();
    results = results.filter(d => d.category.toLowerCase() === cat);
  }

  if (q && typeof q === 'string') {
    const term = sanitizePlainText(q, 100).toLowerCase();
    if (term) {
      results = results.filter(d =>
        d.name.toLowerCase().includes(term) ||
        (d.scientificName && d.scientificName.toLowerCase().includes(term)) ||
        d.definition.toLowerCase().includes(term) ||
        d.causes.some(c => c.toLowerCase().includes(term)) ||
        d.symptoms.early.some(s => s.toLowerCase().includes(term)) ||
        d.symptoms.acute.some(s => s.toLowerCase().includes(term))
      );
    }
  }

  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/diseases/:id', (req: Request, res: Response) => {
  const safeId = sanitizePlainText(req.params.id, 80);
  const disease = DISEASES_DATA.find(d => d.id === safeId);
  if (!disease) {
    return res.status(404).json({ success: false, message: 'Disease not found' });
  }
  res.json({ success: true, data: disease });
});

// API: Nutrition & Medical Diets
app.get('/api/nutrition-plans', (_req: Request, res: Response) => {
  res.json({ success: true, count: NUTRITION_PLANS.length, data: NUTRITION_PLANS });
});

app.get('/api/nutrition-plans/:id', (req: Request, res: Response) => {
  const safeId = sanitizePlainText(req.params.id, 80);
  const plan = NUTRITION_PLANS.find(p => p.id === safeId);
  if (!plan) {
    return res.status(404).json({ success: false, message: 'Nutrition plan not found' });
  }
  res.json({ success: true, data: plan });
});

// API: Clinical Articles
app.get('/api/articles', (_req: Request, res: Response) => {
  res.json({ success: true, count: ARTICLES_DATA.length, data: ARTICLES_DATA });
});

// API: Health Metrics Tracking (File-backed persistence with strict validation)
app.get('/api/metrics', (_req: Request, res: Response) => {
  res.json({ success: true, count: userMetricsStore.length, data: userMetricsStore });
});

app.post('/api/metrics', metricsWriteLimiter, (req: Request, res: Response) => {
  const body = req.body || {};
  const weightKg = Number(body.weightKg);
  const systolicBp = Number(body.systolicBp);
  const diastolicBp = Number(body.diastolicBp);
  const fastingGlucose = Number(body.fastingGlucose);

  if (
    !Number.isFinite(weightKg) || weightKg < 20 || weightKg > 350 ||
    !Number.isFinite(systolicBp) || systolicBp < 50 || systolicBp > 280 ||
    !Number.isFinite(diastolicBp) || diastolicBp < 30 || diastolicBp > 180 ||
    !Number.isFinite(fastingGlucose) || fastingGlucose < 20 || fastingGlucose > 800
  ) {
    return res.status(400).json({ success: false, message: 'Vital metrics must be valid physiological numbers.' });
  }

  const rawDate = typeof body.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.date.trim())
    ? body.date.trim()
    : new Date().toISOString().split('T')[0];

  const postMealVal = body.postMealGlucose !== undefined && body.postMealGlucose !== '' ? Number(body.postMealGlucose) : undefined;
  const hrVal = body.restingHeartRate !== undefined ? Number(body.restingHeartRate) : 72;
  const waterVal = body.waterIntakeLiters !== undefined ? Number(body.waterIntakeLiters) : 2.5;
  const stepsVal = body.stepsCount !== undefined ? Number(body.stepsCount) : 6000;
  const safeNotes = sanitizePlainText(body.notes, 500);

  const newEntry = {
    id: `m-${Date.now()}`,
    date: rawDate,
    weightKg,
    systolicBp,
    diastolicBp,
    fastingGlucose,
    postMealGlucose: postMealVal !== undefined && Number.isFinite(postMealVal) && postMealVal >= 20 && postMealVal <= 900 ? postMealVal : undefined,
    restingHeartRate: Number.isFinite(hrVal) && hrVal >= 30 && hrVal <= 220 ? hrVal : 72,
    waterIntakeLiters: Number.isFinite(waterVal) && waterVal >= 0 && waterVal <= 15 ? waterVal : 2.5,
    stepsCount: Number.isFinite(stepsVal) && stepsVal >= 0 && stepsVal <= 100000 ? stepsVal : 6000,
    notes: safeNotes || undefined
  };

  userMetricsStore.push(newEntry);
  if (userMetricsStore.length > 500) {
    userMetricsStore = userMetricsStore.slice(-500);
  }
  saveMetricsStore(userMetricsStore);
  res.status(201).json({ success: true, message: 'Metric recorded successfully', data: newEntry });
});

// SEO: Dynamic Robots.txt matching live host
app.get('/robots.txt', (req: Request, res: Response) => {
  const host = getSafeBaseUrl(req);
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /
Disallow: /api/

User-agent: Bingbot
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: Anthropic-AI
Allow: /
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /api/

User-agent: Google-Extended
Allow: /
Disallow: /api/

User-agent: Applebot-Extended
Allow: /
Disallow: /api/

# CareHub Global Sitemap & AI Index
Sitemap: ${host}/sitemap.xml
# LLMs Summary: ${host}/llms.txt
`;
  res.header('Content-Type', 'text/plain; charset=utf-8');
  res.send(robotsTxt);
});

// SEO: Dynamic Sitemap.xml using clean GSC-indexable paths
app.get('/sitemap.xml', (req: Request, res: Response) => {
  const host = getSafeBaseUrl(req);
  const now = new Date().toISOString().split('T')[0];

  const staticPaths = [
    { path: '/', freq: 'daily', priority: '1.0' },
    { path: '/hospitals', freq: 'weekly', priority: '0.95' },
    { path: '/ai-consult', freq: 'daily', priority: '0.9' },
    { path: '/dashboard', freq: 'daily', priority: '0.9' },
    { path: '/tools', freq: 'weekly', priority: '0.9' },
    { path: '/first-aid', freq: 'weekly', priority: '0.9' },
    { path: '/diseases', freq: 'weekly', priority: '0.9' },
    { path: '/nutrition', freq: 'weekly', priority: '0.85' },
    { path: '/exercises', freq: 'weekly', priority: '0.85' },
    { path: '/articles', freq: 'weekly', priority: '0.85' },
    { path: '/happiness', freq: 'weekly', priority: '0.8' },
    { path: '/stress', freq: 'weekly', priority: '0.8' },
    { path: '/faq', freq: 'monthly', priority: '0.7' },
    { path: '/terms', freq: 'monthly', priority: '0.5' },
    { path: '/privacy', freq: 'monthly', priority: '0.5' }
  ];

  const staticXml = staticPaths.map(p => `
  <url>
    <loc>${host}${p.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('');

  const disorderUrls = PSYCHOLOGICAL_DISORDERS_DATA.map(d => `
  <url>
    <loc>${host}/disorders/${d.id}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`).join('');

  const diseaseUrls = DISEASES_DATA.map(d => `
  <url>
    <loc>${host}/diseases/${d.id}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

  const articleUrls = ARTICLES_DATA.map(a => `
  <url>
    <loc>${host}/articles/${a.slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>`).join('');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticXml}${disorderUrls}${diseaseUrls}${articleUrls}
</urlset>`;

  res.header('Content-Type', 'application/xml; charset=utf-8');
  res.send(sitemapXml);
});

// Setup dev server with Vite or production static files
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`CareHub Global WHO Health Server running on port ${PORT} [${isProduction ? 'Production' : 'Development'}]`);
  });
}

startServer();
