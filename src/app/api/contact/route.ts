import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Limite simple par adresse IP : 5 messages par 10 minutes.
// Tenue en mémoire, donc par instance du serveur : elle freine l'abus courant,
// elle ne remplace pas une limite partagée entre instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip, Date.now())) {
    return NextResponse.json({ error: 'too many requests' }, { status: 429, headers: { 'Retry-After': '600' } });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }

  // Champ piège : un robot le remplit, un humain ne le voit pas. On répond « ok » sans rien envoyer.
  if (String(payload.company_url ?? '').trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(payload.name ?? '').trim().slice(0, 200);
  const org = String(payload.org ?? '').trim().slice(0, 200);
  const email = String(payload.email ?? '').trim().slice(0, 200);
  const subject = String(payload.subject ?? '').trim().slice(0, 200);
  const message = String(payload.message ?? '').trim().slice(0, 5000);
  const website = String(payload.website ?? '').trim().slice(0, 300);
  const task = String(payload.task ?? '').trim().slice(0, 500);
  const teamSize = String(payload.teamSize ?? '').trim().slice(0, 20);
  const tools = String(payload.tools ?? '').trim().slice(0, 500);
  const extra = [
    website && `Site web actuel : ${website}`,
    task && `Tâche la plus longue : ${task}`,
    teamSize && task && `Taille de l'organisation : ${teamSize}`,
    tools && `Logiciels utilisés : ${tools}`,
  ].filter(Boolean).join('\n');
  if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!key || !to || !from) {
    // Non configuré : on le dit au visiteur au lieu d'annoncer un envoi qui n'a pas eu lieu.
    console.error('[contact] envoi non configuré — message non livré');
    return NextResponse.json({ error: 'not configured' }, { status: 503 });
  }

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[natais.ca] ${subject || 'Message'} — ${name}`,
      text: `Nom : ${name}\nOrganisation : ${org || '—'}\nCourriel : ${email}\nSujet : ${subject}\n${extra ? extra + '\n' : ''}\n${message}\n`,
    });
    if (error) {
      console.error('[contact] erreur du service de courriel', error);
      return NextResponse.json({ error: 'send failed' }, { status: 502 });
    }
  } catch (err) {
    console.error('[contact] exception pendant l\'envoi', err);
    return NextResponse.json({ error: 'send failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
