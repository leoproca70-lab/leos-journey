import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useLang } from '@/lib/i18n';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLang();

  const links = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.blog, path: '/blog' },
    { name: t.nav.resources, path: '/resources' },
    { name: t.nav.about, path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity focus-ring rounded-lg p-1"
          aria-label="Leo's Journey Home"
        >
          <Heart className="w-7 h-7" strokeWidth={2.5} />
          <span className="font-serif text-2xl font-semibold tracking-tight">Leo's Journey</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-lg font-medium transition-colors hover:text-primary focus-ring px-2 py-1 rounded-md",
                location.pathname === link.path
                  ? "text-primary border-b-2 border-primary"
                  : "text-foreground/70"
              )}
            >
              {link.name}
            </Link>
          ))}

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-primary/30 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors focus-ring"
            aria-label="Switch language"
          >
            <span className={cn("transition-opacity", lang === 'en' ? 'opacity-100' : 'opacity-40')}>EN</span>
            <span className="text-primary/30 mx-0.5">/</span>
            <span className={cn("transition-opacity", lang === 'es' ? 'opacity-100' : 'opacity-40')}>ES</span>
          </button>

          <Link
            to="/blog"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-colors focus-ring"
          >
            {t.nav.readBlog}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-3">
          {/* Language Toggle Mobile */}
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-primary/30 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors focus-ring"
            aria-label="Switch language"
          >
            <span className={cn(lang === 'en' ? 'opacity-100' : 'opacity-40')}>EN</span>
            <span className="text-primary/30 mx-0.5">/</span>
            <span className={cn(lang === 'es' ? 'opacity-100' : 'opacity-40')}>ES</span>
          </button>
          <button
            className="p-2 text-foreground focus-ring rounded-md"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 px-4 rounded-md focus-ring",
                  location.pathname === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/80 hover:bg-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
