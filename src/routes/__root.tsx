import { HeadContent, Scripts, createRootRoute, Link, useRouterState } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Alex Dev — Full-Stack Engineer' },
      { name: 'description', content: 'Portfolio of Alex Dev, a full-stack engineer building modern web experiences.' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const NAV_LINKS = [
  { to: '/' as const, label: 'Home' },
  { to: '/resume' as const, label: 'Resume' },
  { to: '/projects' as const, label: 'Projects' },
  { to: '/contact' as const, label: 'Contact' },
]

function Nav() {
  const router = useRouterState()
  const pathname = router.location.pathname
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backdropFilter: 'blur(16px)',
        background: 'rgba(10, 15, 30, 0.85)',
        borderBottom: '1px solid rgba(0,212,255,0.1)',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            textDecoration: 'none',
          }}
          onClick={() => setMobileOpen(false)}
        >
          <span className="gradient-text">alex.dev</span>
        </Link>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${pathname === to ? 'active' : ''}`}
              style={{ textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: mobileOpen ? '#00d4ff' : 'oklch(0.7 0.015 240)',
            display: 'none',
            padding: '4px',
          }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          style={{
            background: 'rgba(10, 15, 30, 0.97)',
            borderTop: '1px solid rgba(0,212,255,0.08)',
            padding: '1.25rem 1.5rem 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: 'none',
                padding: '0.75rem 0',
                fontSize: '1.05rem',
                fontWeight: 600,
                color: pathname === to ? '#00d4ff' : 'oklch(0.7 0.015 240)',
                borderBottom: '1px solid oklch(0.18 0.02 240)',
                transition: 'color 0.2s',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body style={{ background: '#0a0f1e', minHeight: '100vh' }}>
        <Nav />
        <main style={{ paddingTop: '64px' }}>
          <Outlet />
        </main>
        <footer
          style={{
            borderTop: '1px solid rgba(0,212,255,0.08)',
            padding: '2rem 1.5rem',
            textAlign: 'center',
            color: 'oklch(0.45 0.01 240)',
            fontSize: '0.85rem',
          }}
        >
          <p>© {new Date().getFullYear()} Alex Dev · Built with TanStack Start &amp; deployed on Netlify</p>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
