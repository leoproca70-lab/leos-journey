import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Tag } from 'lucide-react';
import { POSTS } from '@/lib/posts';
import { useLang } from '@/lib/i18n';
import Seo from '@/components/Seo';

// Render inline **bold** segments within a single line of text.
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
    /^\*\*[^*]+\*\*$/.test(part) ? (
      <strong key={j} className="font-semibold text-foreground">{part.replace(/\*\*/g, '')}</strong>
    ) : (
      <span key={j}>{part}</span>
    )
  );
}

export default function BlogPost() {
  const { id } = useParams();
  const { t } = useLang();
  const post = POSTS.find((p) => p.id === Number(id));

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const related = POSTS.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  const blocks = post.content.split('\n\n').map((b) => b.trim()).filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${post.title} — ${t.seo.siteName}`}
        description={post.excerpt}
        image={post.image}
        type="article"
      />

      {/* Hero Image */}
      <section id="post-hero" className="w-full h-64 md:h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          loading="eager"
        />
      </section>

      {/* Article */}
      <section id="post-content" className="py-16 px-6">
        <div className="max-w-2xl mx-auto">

          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-primary transition-colors mb-10 focus-ring rounded"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.post.backToBlog}
          </Link>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/50 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                <Tag className="w-3 h-3" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.date}>{post.date}</time>
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-10">
              {post.title}
            </h1>
          </motion.div>

          {/* Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="prose-leo"
          >
            {blocks.map((block, i) => {
              const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);

              // Unordered list: every line begins with "- "
              if (lines.length > 0 && lines.every((l) => l.startsWith('- '))) {
                return (
                  <ul key={i}>
                    {lines.map((line, j) => (
                      <li key={j}>{renderInline(line.replace(/^-\s+/, ''))}</li>
                    ))}
                  </ul>
                );
              }

              // Standalone heading: a single line fully wrapped in **
              if (lines.length === 1 && /^\*\*[^*]+\*\*$/.test(lines[0])) {
                return (
                  <h3 key={i} className="font-serif text-xl text-foreground mt-8 mb-3">
                    {lines[0].replace(/\*\*/g, '')}
                  </h3>
                );
              }

              // Paragraph: join wrapped lines, render inline bold
              return (
                <p key={i} className="text-lg text-foreground/75 leading-relaxed mb-6">
                  {renderInline(lines.join(' '))}
                </p>
              );
            })}
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-border/50 my-14" />

          {/* Related */}
          {related.length > 0 && (
            <div>
              <p className="text-sm uppercase tracking-widest text-foreground/40 font-medium mb-6">
                {t.post.moreIn} {post.category}
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/blog/${r.id}`}
                    className="group block bg-white rounded-2xl overflow-hidden border border-border/50 hover:shadow-md transition-shadow focus-ring"
                  >
                    <img
                      src={r.image}
                      alt={r.title}
                      className="w-full h-36 object-cover"
                      loading="lazy"
                    />
                    <div className="p-5">
                      <p className="font-serif text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                        {r.title}
                      </p>
                      <p className="text-sm text-foreground/50 mt-1">{r.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
