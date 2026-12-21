import Image from 'next/image';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getTranslation, type Post } from '@/content/blog';
import styles from '../[locale]/blog/blog.module.css';

/** Yazı kartları: yazı altındaki "İlgili yazılar", işlem ve onam sayfalarındaki "Bu konudaki yazılar" */
export default function PostCards({ title, posts }: { title: string; posts: Post[] }) {
  const locale = useLocale();
  if (posts.length === 0) return null;
  return (
    <section className={styles.moreSection}>
      <div className="container">
        <h2 className={styles.moreTitle}>{title}</h2>
        <div className={styles.moreGrid}>
          {posts.map((post) => {
            const { t, lang } = getTranslation(post, locale);
            return (
              <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.moreCard}>
                <span className={styles.moreImage}>
                  <Image src={post.shareImage} alt="" fill sizes="120px" />
                </span>
                <span lang={lang} className={styles.moreCardTitle}>{t.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
