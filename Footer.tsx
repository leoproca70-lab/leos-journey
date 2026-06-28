import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-primary text-primary-foreground py-16 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity w-fit focus-ring rounded p-1 -ml-1">
              <Heart className="w-6 h-6" strokeWidth={2.5} />
              <span className="font-serif text-2xl font-semibold tracking-tight">Leo's Journey</span>
            </Link>
            <p className="text-primary-foreground/80 max-w-sm mt-2">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-xl font-medium mb-2">{t.footer.quickLinks}</h3>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-primary-foreground/80 hover:text-white transition-colors w-fit focus-ring rounded px-1 -ml-1">{t.nav.home}</Link>
              <Link to="/blog" className="text-primary-foreground/80 hover:text-white transition-colors w-fit focus-ring rounded px-1 -ml-1">{t.footer.theBlog}</Link>
              <Link to="/resources" className="text-primary-foreground/80 hover:text-white transition-colors w-fit focus-ring rounded px-1 -ml-1">{t.nav.resources}</Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-white transition-colors w-fit focus-ring rounded px-1 -ml-1">{t.footer.aboutLeo}</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-xl font-medium mb-2">{t.footer.legal}</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t.footer.disclaimer}
            </p>
            <p className="text-primary-foreground/60 text-sm mt-4">
              &copy; {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
