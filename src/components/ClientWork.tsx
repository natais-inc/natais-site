import { useLocale, useTranslations } from 'next-intl';
import { clientWork } from '@/content/site';

export default function ClientWork() {
  const t = useTranslations('clientWork');
  const locale = useLocale();
  return (
    <section className="clientwork">
      <div>
        <span className="eyebrow">{t('eyebrow')}</span>
        <h2 style={{ margin: '.6rem 0' }}>{t('title')}</h2>
        <p className="lede">{t('lede')}</p>
      </div>
      {clientWork.map((w) => (
        <article className="card" key={w.slug} style={{ ['--c' as any]: w.colour }}>
          <div className="top">
            <h3>{t(`${w.slug}.name`)}</h3>
            <span className="status">{t('delivered')}</span>
          </div>
          <p>{t(`${w.slug}.summary`)}</p>
          <dl className="facts">
            <div>
              <dt>{t('clientLabel')}</dt>
              <dd>{w.client}, {t(`${w.slug}.clientPlace`)}</dd>
              {w.clientLinks.length > 0 && (
                <dd className="clientlinks">
                  {w.clientLinks.map((c) => (
                    <a key={c.url} className="cardlink" href={c.url} target="_blank" rel="noopener noreferrer">{c.label} →</a>
                  ))}
                </dd>
              )}
            </div>
            <div>
              <dt>{t('roleLabel')}</dt>
              <dd>{t(`${w.slug}.role`)}</dd>
            </div>
          </dl>
          <div className="metrics">
            {w.metrics.map((m) => (
              <div className="metric" key={m.key}>
                <span className="n">{locale === 'en' && m.nEn ? m.nEn : m.n}</span>
                <span className="l">{t(`${w.slug}.${m.key}`)}</span>
              </div>
            ))}
          </div>
          <ul className="worklinks">
            {w.links.map((l) => (
              <li key={l.key}>
                <span>{t(`${w.slug}.${l.key}`)}</span>
                <a className="cardlink" href={l.url} target="_blank" rel="noopener noreferrer">{l.label} →</a>
              </li>
            ))}
          </ul>
          <p className="ownership">{t('ownership')}</p>
        </article>
      ))}
    </section>
  );
}
