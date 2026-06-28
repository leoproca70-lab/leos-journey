import { Helmet } from 'react-helmet-async';
import { useLang } from '@/lib/i18n';

interface SeoProps {
  title: string;
  description: string;
  /** Absolute or root-relative URL to a representative image for social sharing. */
  image?: string;
  /** Open Graph type, e.g. "website" or "article". */
  type?: string;
}

/**
 * Sets per-page metadata: document title, meta description, Open Graph and
 * Twitter card tags, and keeps the <html lang> attribute in sync with the
 * currently selected language for screen readers and search engines.
 */
export default function Seo({ title, description, image, type = 'website' }: SeoProps) {
  const { t, lang } = useLang();
  const siteName = t.seo.siteName;

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={lang === 'es' ? 'es_ES' : 'en_US'} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
}
