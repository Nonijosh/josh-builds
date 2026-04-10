import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function Projects() {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-label">Portfolio</span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: 'oklch(0.97 0.005 240)',
              lineHeight: 1.1,
              marginTop: '0.75rem',
            }}
          >
            My <span className="gradient-text">Projects</span>
          </h1>
          <p style={{ color: 'oklch(0.6 0.012 240)', marginTop: '1rem', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '560px' }}>
            A curated selection of things I've built — from side projects to production applications.
          </p>
          <div
            style={{
              height: '2px',
              background: 'linear-gradient(90deg, #00d4ff, transparent)',
              marginTop: '1.5rem',
              borderRadius: '1px',
            }}
          />
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {allProjects.map((project) => (
            <div
              key={project._meta.path}
              className="card-hover"
              style={{
                background: 'oklch(0.14 0.02 240)',
                borderRadius: '1rem',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 80,
                  height: 80,
                  background: 'radial-gradient(circle at top right, rgba(0,212,255,0.08), transparent)',
                  borderRadius: '0 1rem 0 0',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h2
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: 'oklch(0.97 0.005 240)',
                    lineHeight: 1.3,
                  }}
                >
                  {project.title}
                </h2>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#00d4ff',
                      flexShrink: 0,
                      marginLeft: '0.5rem',
                      marginTop: '2px',
                    }}
                    aria-label="Live demo"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                )}
              </div>

              <p
                style={{
                  color: 'oklch(0.62 0.012 240)',
                  lineHeight: 1.65,
                  fontSize: '0.9rem',
                  flex: 1,
                }}
              >
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    style={{
                      borderColor: 'rgba(0,212,255,0.25)',
                      color: 'oklch(0.75 0.04 195)',
                      fontSize: '0.72rem',
                    }}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid oklch(0.2 0.02 240)',
                }}
              >
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.85rem',
                      color: 'oklch(0.6 0.012 240)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4ff')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'oklch(0.6 0.012 240)')}
                  >
                    <Github size={15} />
                    Source Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.85rem',
                      color: '#00d4ff',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {allProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: 'oklch(0.45 0.01 240)' }}>
            <p>No projects yet. Add some in <code>content/projects/</code>.</p>
          </div>
        )}
      </div>
    </div>
  )
}
