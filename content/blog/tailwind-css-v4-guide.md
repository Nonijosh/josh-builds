---
title: "Tailwind CSS v4: The Things Nobody Warned You About"
date: "2026-02-01"
summary: "v4 rewrites the config model around CSS variables and a new Vite plugin. Here are the gotchas I hit migrating a real project."
tags: ["Tailwind CSS", "CSS", "Frontend"]
author: "Alex Dev"
---

Tailwind v4 is a clean break from v3. The config format, the JIT model, and even how dark mode works are all different. Here's what tripped me up.

## No more `tailwind.config.js`

Theme customization now lives directly in your CSS file using `@theme`:

```css
@theme {
  --color-brand: oklch(0.85 0.2 195);
  --font-display: 'Cal Sans', sans-serif;
}
```

This is cleaner — your design tokens are in one place, visible to both CSS and the browser's DevTools.

## The `source()` directive matters

By default v4 scans your entire project. On monorepos this can be slow. Be explicit:

```css
@import "tailwindcss" source("../src");
```

## Dark mode changed

The `darkMode: 'class'` config option is gone. Instead you define a custom variant:

```css
@custom-variant dark (&:is(.dark *));
```

## What I like

Fewer files to configure, CSS variables for everything (so your design tokens work in JS too), and the Vite plugin is significantly faster than the old PostCSS pipeline.
