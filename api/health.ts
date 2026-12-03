import { HOSPITALS_DATA } from '../src/data/hospitalsData';
import { DISEASES_DATA } from '../src/data/diseasesData';
import { PSYCHOLOGICAL_DISORDERS_DATA } from '../src/data/psychologicalDisordersData';

interface VercelReq {
  method?: string;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

export default function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  return res.status(200).json({
    ok: true,
    service: 'CareHub Global Health Portal API',
    hospitalsCount: HOSPITALS_DATA.length,
    diseasesCount: DISEASES_DATA.length,
    disordersCount: PSYCHOLOGICAL_DISORDERS_DATA.length
  });
}
