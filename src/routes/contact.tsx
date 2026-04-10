import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send, CheckCircle, Github, Linkedin, Twitter } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  if (submitted) {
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
        <div style={{ textAlign: 'center', maxWidth: '420px' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '9999px',
              background: 'rgba(0,212,255,0.12)',
              border: '2px solid rgba(0,212,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              boxShadow: '0 0 30px rgba(0,212,255,0.2)',
            }}
          >
            <CheckCircle size={36} color="#00d4ff" />
          </div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'oklch(0.97 0.005 240)',
              marginBottom: '0.75rem',
            }}
          >
            Message Sent!
          </h2>
          <p style={{ color: 'oklch(0.6 0.012 240)', lineHeight: 1.6, marginBottom: '2rem' }}>
            Thanks for reaching out. I'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-outline-cyan"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-label">Get In Touch</span>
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
            Let's <span className="gradient-text">Connect</span>
          </h1>
          <p style={{ color: 'oklch(0.6 0.012 240)', marginTop: '1rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Have a project in mind, a question, or just want to say hello? Drop me a
            message and I'll get back to you within 24 hours.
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

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { icon: <Github size={18} />, label: 'GitHub', href: 'https://github.com/alexdev' },
            { icon: <Linkedin size={18} />, label: 'LinkedIn', href: 'https://linkedin.com/in/alexdev' },
            { icon: <Twitter size={18} />, label: 'Twitter', href: 'https://twitter.com/alexdev' },
            { icon: <Mail size={18} />, label: 'Email', href: 'mailto:hello@alexdev.io' },
          ].map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              style={{
                width: 42,
                height: 42,
                borderRadius: '0.625rem',
                background: 'oklch(0.18 0.02 240)',
                border: '1px solid oklch(0.25 0.02 240)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'oklch(0.6 0.012 240)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'
                e.currentTarget.style.color = '#00d4ff'
                e.currentTarget.style.background = 'rgba(0,212,255,0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'oklch(0.25 0.02 240)'
                e.currentTarget.style.color = 'oklch(0.6 0.012 240)'
                e.currentTarget.style.background = 'oklch(0.18 0.02 240)'
              }}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Form */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={(e) => {
            e.preventDefault()
            setLoading(true)
            const form = e.currentTarget
            const formData = new FormData(form)
            fetch('/contact.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(
                formData as unknown as Record<string, string>,
              ).toString(),
            }).then(() => {
              setLoading(false)
              setSubmitted(true)
            })
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label
                htmlFor="name"
                style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'oklch(0.65 0.015 240)',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="input-dark"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'oklch(0.65 0.015 240)',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="input-dark"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'oklch(0.65 0.015 240)',
                marginBottom: '0.5rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              className="input-dark"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'oklch(0.65 0.015 240)',
                marginBottom: '0.5rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="input-dark"
              placeholder="Tell me about your project or idea..."
              style={{ resize: 'none' }}
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn-cyan"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                border: 'none',
                fontSize: '0.95rem',
              }}
            >
              <Send size={16} />
              {loading ? 'Sending…' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
