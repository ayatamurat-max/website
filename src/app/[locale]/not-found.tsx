import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');
  const tNav = useTranslations('Header');
  return (
    <section style={{ padding: '6rem 0 7rem' }}>
      <div className="container text-center">
        <span className="section-tag">404</span>
        <h1 style={{ margin: '0.5rem 0 1rem' }}>{t('title')}</h1>
        <p style={{ maxWidth: 520, margin: '0 auto 2rem', color: 'var(--color-text-light)', lineHeight: 1.7 }}>{t('desc')}</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary">{tNav('home')}</Link>
          <Link href="/rinoplasti" className="btn btn-outline">{tNav('rhinoplasty')}</Link>
          <Link href="/blog" className="btn btn-outline">{tNav('blog')}</Link>
          <Link href="/iletisim" className="btn btn-outline">{tNav('contact')}</Link>
        </div>
      </div>
    </section>
  );
}
