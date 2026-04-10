import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { marked } from 'marked'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, User } from 'lucide-react'

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const post = allBlogs.find((p) => p._meta.path === slug)

  if (!post) {
    return (
      <div
        style={{
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'oklch(0.97 0.005 240)', marginBottom: '1rem' }}>
            Post not found
          </h1>
          <Link to="/" style={{ color: '#00d4ff', textDecoration: 'none' }}>
            ← Back to home
          </Link>
        </div>
      </div>
    )
  }

  const html = marked(post.content)

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'oklch(0.6 0.012 240)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            marginBottom: '2.5rem',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4ff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'oklch(0.6 0.012 240)')}
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>

        <article>
          <header style={{ marginBottom: '2.5rem' }}>
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: 'oklch(0.97 0.005 240)',
                lineHeight: 1.15,
                marginBottom: '1.25rem',
              }}
            >
              {post.title}
            </h1>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '1.25rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  color: 'oklch(0.55 0.01 240)',
                  fontSize: '0.875rem',
                }}
              >
                <Calendar size={14} />
                <time>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </span>
              <span style={{ color: 'oklch(0.3 0.01 240)' }}>·</span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  color: 'oklch(0.55 0.01 240)',
                  fontSize: '0.875rem',
                }}
              >
                <User size={14} />
                {post.author}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  style={{
                    borderColor: 'rgba(0,212,255,0.25)',
                    color: 'oklch(0.75 0.04 195)',
                    fontSize: '0.75rem',
                  }}
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <div
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, rgba(0,212,255,0.3), transparent)',
                marginTop: '2rem',
              }}
            />
          </header>

          <div
            className="prose-dark"
            dangerouslySetInnerHTML={{ __html: html as string }}
          />
        </article>
      </div>
    </div>
  )
}
