import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs, allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Code2, Layers, Zap, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function FloatingBlob({
  size,
  color,
  top,
  left,
  right,
  bottom,
  animClass,
  opacity = 0.25,
}: {
  size: number
  color: string
  top?: string
  left?: string
  right?: string
  bottom?: string
  animClass: string
  opacity?: number
}) {
  return (
    <div
      className={`blob ${animClass}`}
      style={{
        width: size,
        height: size,
        background: color,
        opacity,
        top,
        left,
        right,
        bottom,
      }}
    />
  )
}

const SKILLS = [
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'React', color: '#00d4ff' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'TanStack', color: '#ef4444' },
  { name: 'Node.js', color: '#86efac' },
  { name: 'Go', color: '#00add8' },
  { name: 'GraphQL', color: '#e10098' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'Tailwind CSS', color: '#38bdf8' },
  { name: 'Vite', color: '#a855f7' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Netlify', color: '#00d4ff' },
]

function Home() {
  const recentPosts = [...allBlogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  const featuredProjects = allProjects.slice(0, 3)

  return (
    <div>
      {/* ── Hero ── */}
      <section
        style={{
          minHeight: 'calc(100vh - 64px)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Floating background blobs */}
        <FloatingBlob
          size={500}
          color="radial-gradient(circle, #00d4ff, transparent)"
          top="-100px"
          right="-150px"
          animClass="animate-float"
          opacity={0.15}
        />
        <FloatingBlob
          size={400}
          color="radial-gradient(circle, #a855f7, transparent)"
          bottom="-100px"
          left="-100px"
          animClass="animate-float2"
          opacity={0.12}
        />
        <FloatingBlob
          size={300}
          color="radial-gradient(circle, #0099ff, transparent)"
          top="30%"
          left="40%"
          animClass="animate-float3"
          opacity={0.08}
        />

        {/* Geometric grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '4rem 1.5rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Available badge */}
          <div
            className="animate-fade-in-up"
            style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}
          >
            <span className="section-label">👋 Welcome to my portfolio</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
                color: '#22c55e',
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                letterSpacing: '0.05em',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '9999px',
                  background: '#22c55e',
                  boxShadow: '0 0 6px #22c55e',
                  display: 'inline-block',
                }}
              />
              Available for work
            </span>
          </div>

          <h1
            className="animate-fade-in-up animate-delay-100"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              color: 'oklch(0.97 0.005 240)',
            }}
          >
            Hi, I'm{' '}
            <span className="gradient-text">Alex Dev</span>
            <span className="cursor-blink" />
          </h1>

          <p
            className="animate-fade-in-up animate-delay-200"
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
              color: 'oklch(0.65 0.015 240)',
              maxWidth: '600px',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
            }}
          >
            Full-stack engineer who crafts fast, accessible, and delightful web
            experiences. I turn complex problems into elegant solutions.
          </p>

          <div
            className="animate-fade-in-up animate-delay-300"
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <Link to="/projects" className="btn-cyan" style={{ textDecoration: 'none', display: 'inline-block' }}>
              View My Work <ArrowRight style={{ display: 'inline', marginLeft: '6px' }} size={16} />
            </Link>
            <Link to="/contact" className="btn-outline-cyan" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Get In Touch
            </Link>
          </div>

          {/* Stats row */}
          <div
            className="animate-fade-in-up animate-delay-500"
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '4rem',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '4+', label: 'Years Experience' },
              { value: '30+', label: 'Projects Shipped' },
              { value: '12+', label: 'Technologies' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: '2.25rem',
                    fontWeight: 800,
                    color: '#00d4ff',
                    lineHeight: 1,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    color: 'oklch(0.5 0.01 240)',
                    marginTop: '4px',
                    letterSpacing: '0.05em',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What I Do ── */}
      <section style={{ padding: '5rem 1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">What I Do</span>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 800,
              marginTop: '0.75rem',
              color: 'oklch(0.97 0.005 240)',
            }}
          >
            Building the modern web
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {[
            {
              icon: <Code2 size={28} color="#00d4ff" />,
              title: 'Frontend Engineering',
              desc: 'Pixel-perfect React interfaces with smooth animations, accessibility, and blazing-fast performance.',
            },
            {
              icon: <Layers size={28} color="#a855f7" />,
              title: 'Full-Stack Development',
              desc: 'End-to-end solutions from REST/GraphQL APIs to database design and cloud deployments.',
            },
            {
              icon: <Zap size={28} color="#fbbf24" />,
              title: 'Performance & DX',
              desc: 'TypeScript-first development, CI/CD pipelines, and architecture decisions that scale with your team.',
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="card-hover"
              style={{
                background: 'oklch(0.14 0.02 240)',
                borderRadius: '1rem',
                padding: '2rem',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '0.875rem',
                  background: 'oklch(0.18 0.02 240)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                {icon}
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.6rem', color: 'oklch(0.97 0.005 240)' }}>
                {title}
              </h3>
              <p style={{ color: 'oklch(0.6 0.012 240)', lineHeight: 1.65, fontSize: '0.925rem' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Skills ── */}
      <section
        style={{
          padding: '5rem 1.5rem',
          background: 'oklch(0.12 0.022 240)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">
              <Sparkles size={12} style={{ display: 'inline', marginRight: '6px' }} />
              Tech Stack
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                fontWeight: 800,
                marginTop: '0.75rem',
                color: 'oklch(0.97 0.005 240)',
              }}
            >
              Tools I work with
            </h2>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
              maxWidth: '700px',
              margin: '0 auto',
            }}
          >
            {SKILLS.map(({ name, color }) => (
              <div
                key={name}
                className="skill-pill"
                style={{ '--skill-color': color } as React.CSSProperties}
              >
                <span
                  className="skill-dot"
                  style={{ background: color }}
                />
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      {featuredProjects.length > 0 && (
        <section
          style={{
            padding: '5rem 1.5rem',
          }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="section-label">Portfolio</span>
                <h2
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    fontWeight: 800,
                    marginTop: '0.75rem',
                    color: 'oklch(0.97 0.005 240)',
                  }}
                >
                  Featured Projects
                </h2>
              </div>
              <Link
                to="/projects"
                style={{
                  color: '#00d4ff',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                All projects <ArrowRight size={16} />
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {featuredProjects.map((project) => (
                <div
                  key={project._meta.path}
                  className="card-hover"
                  style={{
                    background: 'oklch(0.14 0.02 240)',
                    borderRadius: '1rem',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      color: 'oklch(0.97 0.005 240)',
                    }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ color: 'oklch(0.6 0.012 240)', lineHeight: 1.6, fontSize: '0.9rem', flex: 1 }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        style={{ borderColor: 'rgba(0,212,255,0.3)', color: '#00d4ff', fontSize: '0.75rem' }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Recent Blog Posts ── */}
      {recentPosts.length > 0 && (
        <section style={{ padding: '5rem 1.5rem', background: 'oklch(0.12 0.022 240)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="section-label">Thoughts</span>
                <h2
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    fontWeight: 800,
                    marginTop: '0.75rem',
                    color: 'oklch(0.97 0.005 240)',
                  }}
                >
                  Recent Articles
                </h2>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recentPosts.map((post) => (
                <Link
                  key={post._meta.path}
                  to="/blog/$slug"
                  params={{ slug: post._meta.path }}
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="card-hover"
                    style={{
                      background: 'oklch(0.14 0.02 240)',
                      borderRadius: '1rem',
                      padding: '1.5rem 1.75rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h3
                        style={{
                          fontWeight: 600,
                          fontSize: '1.05rem',
                          color: 'oklch(0.97 0.005 240)',
                          marginBottom: '0.4rem',
                        }}
                      >
                        {post.title}
                      </h3>
                      <p style={{ color: 'oklch(0.6 0.012 240)', fontSize: '0.875rem', lineHeight: 1.5 }}>
                        {post.summary}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
                      <time style={{ color: 'oklch(0.45 0.01 240)', fontSize: '0.8rem' }}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </time>
                      <ArrowRight size={16} color="#00d4ff" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section
        style={{
          padding: '5rem 1.5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="blob animate-float"
          style={{
            width: 400,
            height: 400,
            background: 'radial-gradient(circle, #00d4ff, transparent)',
            opacity: 0.07,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: 'oklch(0.97 0.005 240)',
              marginBottom: '1rem',
            }}
          >
            Let's build something{' '}
            <span className="gradient-text">amazing</span> together
          </h2>
          <p style={{ color: 'oklch(0.6 0.012 240)', marginBottom: '2rem', lineHeight: 1.6 }}>
            Open to full-time roles, freelance projects, and interesting collaborations.
          </p>
          <Link to="/contact" className="btn-cyan" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  )
}
