'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

const TOPICS = ['carpool', 'site', 'diagnostic', 'partner'] as const;
type Topic = (typeof TOPICS)[number];
const LABEL: Record<Topic, 't1' | 't2' | 't3' | 't4'> = { carpool: 't1', site: 't2', diagnostic: 't3', partner: 't4' };
const SIZES = ['1-4', '5-19', '20-99', '100+'] as const;

function isTopic(v: string | null): v is Topic {
  return v !== null && (TOPICS as readonly string[]).includes(v);
}

export default function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const router = useRouter();
  const [state, setState] = useState<'idle' | 'sending' | 'error' | 'rate'>('idle');
  const [topic, setTopic] = useState<Topic>('site');

  // Les pages par clientèle renvoient ici avec ?sujet=… pour présélectionner le bon sujet.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('sujet');
    if (isTopic(wanted)) setTopic(wanted);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data: Record<string, FormDataEntryValue> = Object.fromEntries(new FormData(e.currentTarget).entries());
    data.subject = t(LABEL[topic]);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        router.push(`/${locale}/thanks`);
        return;
      }
      setState(res.status === 429 ? 'rate' : 'error');
    } catch {
      setState('error');
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>{t('name')}<input name="name" type="text" required autoComplete="name" /></label>
      <label>{t('org')}<input name="org" type="text" autoComplete="organization" /></label>
      <label>{t('email')}<input name="email" type="email" required autoComplete="email" /></label>
      <label>{t('subject')}
        <select value={topic} onChange={(e) => { if (isTopic(e.target.value)) setTopic(e.target.value); }}>
          {TOPICS.map((k) => <option key={k} value={k}>{t(LABEL[k])}</option>)}
        </select>
      </label>
      {topic === 'diagnostic' && (
        <fieldset className="diag">
          <legend>{t('diagIntro')}</legend>
          <label>{t('task')}<input name="task" type="text" required /></label>
          <label>{t('teamSize')}
            <select name="teamSize" defaultValue="1-4">
              {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>{t('tools')}<input name="tools" type="text" /></label>
        </fieldset>
      )}
      <label>{t('website')}<input name="website" type="text" inputMode="url" autoComplete="url" /></label>
      <label>{t('message')}<textarea name="message" required /></label>
      {/* Champ piège pour les robots : invisible, et un humain ne le remplit pas. */}
      <input className="hp" name="company_url" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn grad" type="submit" style={{ alignSelf: 'flex-start' }} disabled={state === 'sending'}>
        {state === 'sending' ? t('sending') : t('send')}
      </button>
      <p className="formnote">{t('consent')} <Link href={`/${locale}/privacy`}>{t('consentLink')}</Link></p>
      {state === 'error' && <p role="alert" style={{ color: 'var(--coral)', fontSize: '.9rem' }}>{t('error')}</p>}
      {state === 'rate' && <p role="alert" style={{ color: 'var(--coral)', fontSize: '.9rem' }}>{t('errorRate')}</p>}
    </form>
  );
}
