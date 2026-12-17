import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { segments } from '@/content/segments';
import type { Locale } from '@/i18n';

export default function SegmentGrid() {
  const t = useTranslations('solutions');
  const l = useLocale() as Locale;
  return (
    <div className="seglist four">
      {segments.filter((s) => !s.local).map((s) => (
        <Link key={s.id} className="segcard" href={`/${l}/solutions/${s.slug[l]}`} style={{ ['--c' as any]: s.colour }}>
          <span className="k">{s.eyebrow[l]}</span>
          <span className="t">{s.h1[l]}</span>
          <span className="go">{t('open')} →</span>
        </Link>
      ))}
    </div>
  );
}
