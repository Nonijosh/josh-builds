import { marked } from 'marked'
import { createFileRoute } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Briefcase, GraduationCap, Download } from 'lucide-react'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

function Resume() {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-label">Career Overview</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginTop: '0.75rem' }}>
            <h1
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: 'oklch(0.97 0.005 240)',
                lineHeight: 1.1,
              }}
            >
              My <span className="gradient-text">Resume</span>
            </h1>
            <a
              href="#"
              className="btn-outline-cyan"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                fontSize: '0.875rem',
              }}
            >
              <Download size={15} />
              Download PDF
            </a>
          </div>
          <div
            style={{
              height: '2px',
              background: 'linear-gradient(90deg, #00d4ff, transparent)',
              marginTop: '1.5rem',
              borderRadius: '1px',
            }}
          />
        </div>

        {/* Career Summary */}
        <div
          className="card-hover"
          style={{
            background: 'oklch(0.14 0.02 240)',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <h2
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#00d4ff',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                }}
              >
                About Me
              </h2>
              <p
                style={{
                  color: 'oklch(0.7 0.012 240)',
                  lineHeight: 1.75,
                  fontSize: '0.95rem',
                }}
              >
                Senior frontend engineer with 4+ years building high-traffic web products
                at Stripe and Vercel. I specialize in React, TypeScript, and developer
                experience — writing code that is fast by default, accessible out of the
                box, and a joy for the next engineer to maintain.
              </p>
            </div>
            <img
              src="/headshot-on-white.jpg"
              alt="Professional headshot"
              style={{
                width: '140px',
                height: '168px',
                borderRadius: '0.875rem',
                objectFit: 'cover',
                border: '2px solid rgba(0,212,255,0.2)',
                boxShadow: '0 0 30px rgba(0,212,255,0.1)',
                flexShrink: 0,
              }}
            />
          </div>
        </div>

        {/* Work Experience */}
        <section style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '0.625rem',
                background: 'rgba(0,212,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Briefcase size={18} color="#00d4ff" />
            </div>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 800,
                color: 'oklch(0.97 0.005 240)',
              }}
            >
              Work Experience
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {allJobs.map((job) => (
              <div
                key={job.jobTitle}
                className="timeline-item card-hover"
                style={{
                  background: 'oklch(0.14 0.02 240)',
                  borderRadius: '1rem',
                  padding: '1.75rem',
                  marginLeft: '1rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: 'oklch(0.97 0.005 240)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {job.jobTitle}
                    </h3>
                    <p style={{ color: '#00d4ff', fontWeight: 500, fontSize: '0.9rem' }}>
                      {job.company}
                      {job.location ? ` · ${job.location}` : ''}
                    </p>
                  </div>
                  <span
                    style={{
                      background: 'rgba(0,212,255,0.1)',
                      border: '1px solid rgba(0,212,255,0.2)',
                      color: '#00d4ff',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      padding: '0.3rem 0.85rem',
                      borderRadius: '9999px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {job.startDate} — {job.endDate || 'Present'}
                  </span>
                </div>

                {job.summary && (
                  <p style={{ color: 'oklch(0.65 0.012 240)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {job.summary}
                  </p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {job.tags.map((tag) => (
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

                {job.content && (
                  <div
                    className="prose-dark"
                    style={{ marginTop: '1rem', fontSize: '0.875rem' }}
                    dangerouslySetInnerHTML={{ __html: marked(job.content) as string }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '0.625rem',
                background: 'rgba(168,85,247,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GraduationCap size={18} color="#a855f7" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'oklch(0.97 0.005 240)' }}>
              Education
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {allEducations.map((education) => (
              <div
                key={education.school}
                className="timeline-item card-hover"
                style={{
                  background: 'oklch(0.14 0.02 240)',
                  borderRadius: '1rem',
                  padding: '1.75rem',
                  marginLeft: '1rem',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'oklch(0.97 0.005 240)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {education.school}
                </h3>
                {education.summary && (
                  <p style={{ color: 'oklch(0.65 0.012 240)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                    {education.summary}
                  </p>
                )}
                {education.content && (
                  <div
                    className="prose-dark"
                    style={{ marginTop: '1rem', fontSize: '0.875rem' }}
                    dangerouslySetInnerHTML={{ __html: marked(education.content) as string }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
