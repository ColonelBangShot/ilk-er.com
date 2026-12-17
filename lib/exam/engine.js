// Sınav motoru: soru seçimi, imzalı oturum jetonu ve puanlama.
// Yalnızca app/api/exam/* rotalarından çağrılır.
import crypto from 'crypto';
import { QB } from './bank';

export const HOTELS = { siam: 'Siam Elegance Hotels & SPA', tui: 'TUI Blue Maviss' };
export const POSITIONS = { clerk: 'Reception Clerk', night: 'Gece Resepsiyonisti', leader: 'Shift Leader' };
export const LANGS = { en: 'İngilizce', de: 'Almanca', ru: 'Rusça', tr: 'Türkçe' };
export const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const TOTALS = { clerk: 20, night: 20, leader: 25 };
export const MINUTES = { clerk: 20, night: 25, leader: 35 };
const GRACE_SECONDS = 180;

// Her soruya kalıcı bir kimlik: "havuz.anahtar.sıra"
const BY_ID = new Map();
for (const [pool, groups] of Object.entries(QB)) {
  for (const [key, list] of Object.entries(groups)) {
    list.forEach((q, i) => {
      const id = `${pool}.${key}.${i}`;
      q.id = id;
      BY_ID.set(id, q);
    });
  }
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildQuestions({ hotel, pos, lang, level }) {
  const total = TOTALS[pos] || 20;
  const langCount = Math.round(total * 0.55);
  const hospCount = total - langCount;

  let langPool = (QB[lang]?.[level] || []).filter((q) => q.pos.includes(pos));
  if (langPool.length < langCount) {
    for (const l of ['b2', 'b1', 'c1', 'a2', 'a1', 'c2']) {
      if (l === level) continue;
      const extra = (QB[lang]?.[l] || []).filter((q) => q.pos.includes(pos));
      langPool = [...langPool, ...extra];
      if (langPool.length >= langCount) break;
    }
  }
  const langQ = shuffle([...new Set(langPool)]).slice(0, langCount);

  const hospPool = lang === 'tr' ? QB.hosp_tr : QB.hosp_en;
  const hotelKey = (hotel === 'tui' ? 'tui' : 'siam') + '_' + pos;
  const hotelSpecific = (hospPool[hotelKey] || []).filter((q) => q.pos.includes(pos));
  const generic = (hospPool[pos] || []).filter((q) => q.pos.includes(pos));
  const hotelCount = Math.min(hotelSpecific.length, Math.round(hospCount * 0.65));
  const genericCount = hospCount - hotelCount;
  const hospQ = [
    ...shuffle([...hotelSpecific]).slice(0, hotelCount),
    ...shuffle([...generic]).slice(0, genericCount),
  ];

  return shuffle([...langQ, ...hospQ]);
}

// Tarayıcıya giden hali: doğru cevap bilgisi yok.
export function publicQuestion(q) {
  return { id: q.id, cat: q.cat, q: q.q, opts: shuffle(q.opts.map((o) => o.t)) };
}

// İmza anahtarı: EXAM_SECRET varsa o, yoksa projede zaten bulunan gizli
// anahtarlardan tek yönlü türetilir (anahtarın kendisi hiçbir yere çıkmaz).
let cachedSecret = null;
function secret() {
  if (cachedSecret) return cachedSecret;
  const own = process.env.EXAM_SECRET;
  if (own && own.length >= 16) return (cachedSecret = own);
  const base = process.env.ANTHROPIC_API_KEY || process.env.AUDIT_TOKEN;
  if (!base) throw new Error('No exam signing secret available');
  cachedSecret = crypto.createHash('sha256').update('ilk-er exam session v1:' + base).digest('hex');
  return cachedSecret;
}

const b64 = (buf) => Buffer.from(buf).toString('base64url');

export function signSession(payload) {
  const body = b64(JSON.stringify(payload));
  const sig = b64(crypto.createHmac('sha256', secret()).update(body).digest());
  return `${body}.${sig}`;
}

export function verifySession(token) {
  if (typeof token !== 'string' || token.length > 4000) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = b64(crypto.createHmac('sha256', secret()).update(body).digest());
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

// Puanlama: verilen cevapları jetondaki sorulara göre kontrol eder.
export function grade(session, answers) {
  const given = new Map();
  if (Array.isArray(answers)) {
    for (const a of answers) {
      if (a && typeof a.id === 'string' && typeof a.chosen === 'string' && !given.has(a.id)) {
        given.set(a.id, a.chosen.slice(0, 500));
      }
    }
  }
  const lines = [];
  let correct = 0;
  let answered = 0;
  session.ids.forEach((id, i) => {
    const q = BY_ID.get(id);
    if (!q) return;
    const chosen = given.get(id);
    const right = q.opts.find((o) => o.c);
    let mark;
    if (chosen !== undefined) answered++;
    if (chosen === undefined) {
      mark = '— Cevapsız';
    } else if (right && chosen === right.t) {
      correct++;
      mark = '✓ Doğru';
    } else {
      mark = '✗ Yanlış';
    }
    lines.push(`${i + 1}. ${q.q}\n   Cevap: ${chosen ?? '—'} — ${mark}`);
  });
  const total = session.ids.length;
  const elapsed = Math.round((Date.now() - session.iat) / 1000);
  const late = elapsed > (MINUTES[session.pos] || 20) * 60 + GRACE_SECONDS;
  return {
    correct,
    total,
    score: total ? Math.round((correct / total) * 100) : 0,
    answered,
    elapsed,
    late,
    answersText: lines.join('\n\n'),
  };
}
