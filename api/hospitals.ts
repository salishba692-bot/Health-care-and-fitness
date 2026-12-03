import { HOSPITALS_DATA } from '../src/data/hospitalsData';

interface VercelReq {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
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

function getQueryString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] || '';
  return typeof value === 'string' ? value : '';
}

export default function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');

  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const query = req.query || {};
  const country = getQueryString(query.country);
  const city = getQueryString(query.city);
  const zone = getQueryString(query.zone);
  const specialty = getQueryString(query.specialty);
  const emergency = getQueryString(query.emergency);
  const q = getQueryString(query.q);

  let results = [...HOSPITALS_DATA];

  if (country && country !== 'All') {
    const c = sanitizePlainText(country, 60).toLowerCase();
    results = results.filter((h) => h.country.toLowerCase() === c);
  }

  if (city && city !== 'All') {
    const ct = sanitizePlainText(city, 80).toLowerCase();
    results = results.filter((h) => h.city.toLowerCase() === ct);
  }

  if (zone && zone !== 'All') {
    const zn = sanitizePlainText(zone, 80).toLowerCase();
    results = results.filter((h) => h.zone && h.zone.toLowerCase() === zn);
  }

  if (specialty && specialty !== 'All') {
    const sp = sanitizePlainText(specialty, 80).toLowerCase();
    results = results.filter((h) => h.specialties.some((s) => s.toLowerCase().includes(sp)));
  }

  if (emergency === 'true') {
    results = results.filter((h) => h.emergencyAvailable);
  }

  if (q) {
    const term = sanitizePlainText(q, 100).toLowerCase();
    if (term) {
      results = results.filter(
        (h) =>
          h.name.toLowerCase().includes(term) ||
          h.country.toLowerCase().includes(term) ||
          h.address.toLowerCase().includes(term) ||
          h.city.toLowerCase().includes(term) ||
          (h.zone && h.zone.toLowerCase().includes(term)) ||
          h.specialties.some((s) => s.toLowerCase().includes(term))
      );
    }
  }

  return res.status(200).json({ success: true, count: results.length, data: results });
}
