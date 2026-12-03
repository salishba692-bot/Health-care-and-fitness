import fs from 'fs';
import { INITIAL_METRICS_DATA } from '../src/data/fitnessMetricsData';

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

const METRICS_STORE_PATH = '/tmp/carehub-metrics.json';

function sanitizePlainText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function loadMetricsStore() {
  try {
    if (fs.existsSync(METRICS_STORE_PATH)) {
      const raw = fs.readFileSync(METRICS_STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly to initial dataset
  }
  return [...INITIAL_METRICS_DATA];
}

function saveMetricsStore(data: typeof INITIAL_METRICS_DATA) {
  try {
    fs.writeFileSync(METRICS_STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // Ignore read-only filesystem edge cases cleanly
  }
}

export default function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const metrics = loadMetricsStore();
    return res.status(200).json({ success: true, count: metrics.length, data: metrics });
  }

  if (req.method === 'POST') {
    let body: Record<string, unknown> = {};
    try {
      body =
        typeof req.body === 'string'
          ? (JSON.parse(req.body) as Record<string, unknown>)
          : ((req.body as Record<string, unknown>) || {});
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
    }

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

    const rawDate =
      typeof body.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.date.trim())
        ? body.date.trim()
        : new Date().toISOString().split('T')[0];

    const postMealVal =
      body.postMealGlucose !== undefined && body.postMealGlucose !== ''
        ? Number(body.postMealGlucose)
        : undefined;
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
      postMealGlucose:
        postMealVal !== undefined && Number.isFinite(postMealVal) && postMealVal >= 20 && postMealVal <= 900
          ? postMealVal
          : undefined,
      restingHeartRate: Number.isFinite(hrVal) && hrVal >= 30 && hrVal <= 220 ? hrVal : 72,
      waterIntakeLiters: Number.isFinite(waterVal) && waterVal >= 0 && waterVal <= 15 ? waterVal : 2.5,
      stepsCount: Number.isFinite(stepsVal) && stepsVal >= 0 && stepsVal <= 100000 ? stepsVal : 6000,
      notes: safeNotes || undefined
    };

    const current = loadMetricsStore();
    current.push(newEntry);
    const trimmed = current.length > 500 ? current.slice(-500) : current;
    saveMetricsStore(trimmed);

    return res.status(201).json({ success: true, message: 'Metric recorded successfully', data: newEntry });
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
