---
title: "Getting Started with TanStack Start"
date: "2026-01-15"
summary: "TanStack Start brings full-stack React with file-based routing, SSR, and server functions — without the Next.js lock-in."
tags: ["TanStack", "React", "TypeScript"]
author: "Alex Dev"
---

I've been using TanStack Start for three months now across two production projects. Here's the honest getting-started guide I wish I'd had.

## What TanStack Start actually is

It's a full-stack React meta-framework built on top of TanStack Router. It gives you:

- **File-based routing** with full TypeScript safety (route params, search params, all typed)
- **Server functions** — plain async functions that run only on the server, callable from any component
- **SSR/SSG** with streaming support via Vinxi
- **No vendor lock-in** — deploy to Netlify, Vercel, Cloudflare Workers, or a Node server

## The killer feature: server functions

```tsx
import { createServerFn } from '@tanstack/start'

const getUser = createServerFn({ method: 'GET' })
  .handler(async () => {
    return db.users.findFirst({ where: { id: 1 } })
  })

// Call it from a component — it serializes over HTTP automatically
function Profile() {
  const user = use(getUser())
  return <h1>{user.name}</h1>
}
```

No API routes, no `fetch('/api/...')` boilerplate. The framework handles serialization.

## My verdict

If you're building something greenfield and want type-safe routing + server functions without the Next.js opinionation, TanStack Start is worth serious consideration.
