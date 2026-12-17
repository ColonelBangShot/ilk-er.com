// Sınavı bitirir: cevapları sunucuda puanlar ve sonuç e-postasının alanlarını döner.
// Web3Forms ücretsiz planda yalnızca tarayıcıdan gönderime izin verdiği için
// e-postayı sayfa gönderir; puan ve doğru/yanlış bilgisi burada hesaplanır.
import { verifySession, grade, HOTELS, POSITIONS, LANGS } from '../../../../lib/exam/engine';
import { json, badOrigin, readJson } from '../../../../lib/exam/http';

export const dynamic = 'force-dynamic';

const clean = (s, n) => (typeof s === 'string' ? s.trim().slice(0, n) : '');

export async function POST(req) {
  if (badOrigin(req)) return json({ error: 'origin' }, 403);
  const body = await readJson(req, 100000);
  if (!body) return json({ error: 'bad_request' }, 400);
  let session;
  try {
    session = verifySession(body.token);
  } catch (e) {
    console.error('exam/submit', e?.message);
    return json({ error: 'server' }, 500);
  }
  if (!session || !Array.isArray(session.ids)) return json({ error: 'bad_token' }, 400);

  const r = grade(session, body.answers);
  const name = clean(body.name, 120) || 'Aday';
  const email = clean(body.email, 200) || '—';
  const em = Math.floor(r.elapsed / 60);
  const es = r.elapsed % 60;
  const durum = body.invalidated
    ? 'GEÇERSIZ — Kural ihlali'
    : r.late
      ? 'SÜRE AŞIMI — süre dolduktan sonra gönderildi'
      : 'TAMAMLANDI';

  return json({
    fields: {
      subject: `FO Sınav Sonucu — ${HOTELS[session.hotel]} / ${POSITIONS[session.pos]} / ${name}`,
      from_name: 'FO Assessment System',
      aday_adi: name,
      aday_email: email,
      tesis: HOTELS[session.hotel],
      pozisyon: POSITIONS[session.pos],
      dil_seviye: `${LANGS[session.lang]} / ${String(session.level).toUpperCase()}`,
      puan: `${r.score}%`,
      dogru_yanlis: `${r.correct} / ${r.total}`,
      cevaplanan: `${r.answered} / ${r.total}`,
      sure: `${em} dk ${es} sn`,
      durum,
      tarih: new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }),
      cevaplar: r.answersText,
    },
  });
}
