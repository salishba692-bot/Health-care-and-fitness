import { GoogleGenAI } from '@google/genai';

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

function sanitizePlainText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function buildStructuredFallback(query: string, preferUrdu: boolean): string {
  const qLower = query.toLowerCase();
  if (preferUrdu) {
    return `[WHO اور عالمی طبی رہنمائی برائے: "${query}"]\n\n1. ابتدائی طبی جائزہ: براہ کرم اپنا بلڈ پریشر، شوگر اور جسمانی درجہ حرارت چیک کریں۔\n2. WHO معیاری علاج: صاف پانی کا استعمال بڑھائیں، ڈاکٹر کی مقررہ ادویات جاری رکھیں اور بغیر مشورے کے درد کش ادویات نہ لیں۔\n3. ہنگامی صورتحال: تیز بخار، سانس میں دشواری یا سینے میں درد کی صورت میں اپنے ملک کے ایمرجنسی نمبر (1122 / 911 / 999 / 112) پر کال کریں یا قریبی بڑے ہسپتال تشریف لے جائیں۔`;
  }

  if (qLower.includes('sugar') || qLower.includes('diabetes')) {
    return `### WHO Clinical Guidance: Type 2 Diabetes Mellitus

**1. WHO Clinical Definition & Diagnostic Criteria**
- Fasting Plasma Glucose (FPG) >= 126 mg/dL (7.0 mmol/L)
- HbA1c >= 6.5% (48 mmol/mol)
- 2-hour Postprandial Glucose >= 200 mg/dL (11.1 mmol/L)

**2. Evidence-Based Treatment Overview**
- First-line lifestyle changes alongside physician-prescribed therapies such as Metformin, SGLT2 inhibitors, or GLP-1 receptor agonists depending on kidney and cardiovascular profile.
- Always consult a licensed physician or endocrinologist before adjusting doses.

**3. Emergency Warning Signs**
If experiencing severe dehydration, rapid breathing, fruity breath odor, or blood glucose > 350 mg/dL with confusion, seek emergency hospital care immediately (911 / 999 / 112 / 1122).`;
  }

  if (qLower.includes('bp') || qLower.includes('blood pressure') || qLower.includes('hypertension')) {
    return `### WHO Clinical Guidance: Hypertension & Blood Pressure

**1. WHO Diagnostic Ranges**
- Normal: < 120 / 80 mmHg
- Stage 2 Hypertension: >= 140 / 90 mmHg (requires medical evaluation)

**2. Lifestyle & DASH Guidance**
- Restrict sodium below 2,000 mg/day, increase potassium-rich leafy greens, and aim for 150+ minutes of moderate activity weekly.

**3. Emergency Warning Signs**
BP >= 180/120 mmHg with severe headache, blurred vision, or chest pain is a medical emergency—call local emergency services immediately.`;
  }

  return `### WHO & International Clinical Guidance: ${query}

**1. Baseline Assessment**
Please record resting Blood Pressure, Blood Glucose, pulse, and temperature, and share them with a licensed healthcare professional.

**2. Safe General Care**
Stay well hydrated, follow prescribed therapies consistently, and avoid unverified self-medication.

**3. Emergency Warning Signs**
For chest pain, severe shortness of breath, sudden weakness, or acute deterioration, contact your local emergency hotline (911, 999, 112, 1122, 000, or 119) immediately.`;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    let body: Record<string, unknown> = {};
    try {
      body =
        typeof req.body === 'string'
          ? (JSON.parse(req.body) as Record<string, unknown>)
          : ((req.body as Record<string, unknown>) || {});
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
    }

    const query = sanitizePlainText(body.query, 1200);
    if (query.length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter a valid medical question (minimum 2 characters).' });
    }

    const preferUrdu = body.lang === 'ur';
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        success: true,
        answer: buildStructuredFallback(query, preferUrdu)
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const languageDirective = preferUrdu
      ? 'The user currently has the app set to URDU (اردو) mode. Respond clearly in natural Urdu script (اردو) with clear headings and include standard English medical/medicine terms in parentheses for safety and clarity, unless the user explicitly asks in English.'
      : 'Support English, Roman Urdu, and Urdu seamlessly matching the user query language.';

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

    const history = body.history;
    const contentsPayload =
      Array.isArray(history) && history.length > 0
        ? [
            ...history
              .filter(
                (m: unknown): m is { role: 'user' | 'assistant'; text: string } =>
                  Boolean(m) &&
                  typeof m === 'object' &&
                  typeof (m as { text?: unknown }).text === 'string' &&
                  ((m as { role?: unknown }).role === 'user' || (m as { role?: unknown }).role === 'assistant')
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
    } catch {
      answerText = buildStructuredFallback(query, preferUrdu);
    }

    return res.status(200).json({
      success: true,
      answer: answerText || buildStructuredFallback(query, preferUrdu)
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Error processing medical consultation. Please try again shortly.'
    });
  }
}
