// Sınavı başlatır: soruları doğru cevap bilgisi olmadan döner,
// hangi soruların sorulduğunu imzalı bir jetonda saklar.
import { buildQuestions, publicQuestion, signSession, HOTELS, POSITIONS, LANGS, LEVELS, MINUTES } from '../../../../lib/exam/engine';
import { json, badOrigin, readJson } from '../../../../lib/exam/http';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  if (badOrigin(req)) return json({ error: 'origin' }, 403);
  const body = await readJson(req, 2000);
  if (!body) return json({ error: 'bad_request' }, 400);
  const { hotel, pos, lang, level } = body;
  if (!HOTELS[hotel] || !POSITIONS[pos] || !LANGS[lang] || !LEVELS.includes(level)) {
    return json({ error: 'bad_request' }, 400);
  }
  try {
    const qs = buildQuestions({ hotel, pos, lang, level });
    if (!qs.length) return json({ error: 'no_questions' }, 500);
    const token = signSession({ v: 1, hotel, pos, lang, level, ids: qs.map((q) => q.id), iat: Date.now() });
    return json({ token, minutes: MINUTES[pos], questions: qs.map(publicQuestion) });
  } catch (e) {
    console.error('exam/start', e?.message);
    return json({ error: 'server' }, 500);
  }
}
