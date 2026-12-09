import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'NATAIS, North American Technologies and AI Solutions Inc.';

const TEXT = {
  fr: { line: 'Nous bâtissons et maintenons vos logiciels, applications et sites Web.', line2: 'Puis nous formons vos équipes et vous accompagnons dans leur utilisation.', place: 'Oshawa, Ontario · Service en français et en anglais', who: ['PME', 'Automatisation et IA', 'Organismes francophones', 'Employeurs'] },
  en: { line: 'We build and maintain your software, applications and websites.', line2: 'Then we train your teams and support you in using them.', place: 'Oshawa, Ontario · Service in English and French', who: ['Small business', 'Automation and AI', 'Francophone organizations', 'Employers'] },
};

export default function OgImage({ params }: { params: { locale: string } }) {
  const t = params.locale === 'fr' ? TEXT.fr : TEXT.en;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#fff', background: 'linear-gradient(115deg,#0e9c8f 0%,#3949c8 58%,#e8483f 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 88, height: 88, borderRadius: 22, background: '#fff', color: '#3949c8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, fontWeight: 800 }}>N</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 58, fontWeight: 800, letterSpacing: 1 }}>NATAIS</div>
            <div style={{ fontSize: 24, opacity: 0.92 }}>North American Technologies and AI Solutions Inc.</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.16, maxWidth: 1056 }}>{t.line}</div>
          <div style={{ fontSize: 34, lineHeight: 1.2, maxWidth: 1056, opacity: 0.95 }}>{t.line2}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {t.who.map((w) => (
              <div key={w} style={{ display: 'flex', fontSize: 26, padding: '8px 20px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '2px solid rgba(255,255,255,0.55)' }}>{w}</div>
            ))}
          </div>
        </div>
        <div style={{ fontSize: 28, opacity: 0.92 }}>{`${t.place} · natais.ca`}</div>
      </div>
    ),
    size
  );
}
