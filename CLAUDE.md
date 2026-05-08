# CLAUDE.md

# Doconomic Engineering Constitution

## Project Overview

Doconomic is a premium AI-powered PDF and document platform built with Next.js.

Core product areas:
- PDF editing
- OCR
- AI summarization
- AI document chat
- Export tools
- Smart scraping tools

This project must feel like a modern funded SaaS startup.

Design references:
- Stripe
- Linear
- Framer
- Notion
- Vercel

---

# Core Engineering Principles

## 1. Never Rewrite Unrelated Files

Only modify files directly related to the current task.

Avoid:
- unnecessary refactors
- global rewrites
- architecture resets
- styling rewrites

Preserve existing structure unless explicitly instructed otherwise.

---

# 2. Use Phased Development

Never build the entire application in one step.

Development phases:
1. Foundation
2. Design System
3. Layouts
4. Feature Modules
5. Business Logic
6. Optimizations
7. Polish
8. Production Hardening

After each phase:
- stop
- summarize changes
- wait for next instruction

---

# 3. Token Efficiency Rules

Minimize token usage.

Avoid:
- long explanations
- unnecessary comments
- duplicate code
- repeating unchanged code

Only output:
- necessary code
- changed files
- concise summaries

Do not regenerate large files unless required.

---

# 4. Architecture Standards

Project structure:

/app
/components
/features
/hooks
/lib
/services
/store
/types
/utils

Rules:
- reusable architecture
- modular features
- scalable structure
- isolated business logic
- type-safe code

Avoid monolithic components.

---

# 5. UI/UX Standards

The UI must feel:
- premium
- modern
- clean
- AI-native
- enterprise-grade

Avoid:
- generic dashboards
- bootstrap aesthetics
- cluttered layouts
- inconsistent spacing

Use:
- large spacing
- elegant typography
- smooth animations
- layered depth
- premium shadows
- subtle gradients

---

# 6. Color System

Primary:
#0744CE

Primary Hover:
#0A54F0

Primary Dark:
#05339B

Accent:
#38BDF8
#60A5FA

Background:
#0A0F1C
#111827
#161F33

Text:
#F8FAFC
#94A3B8
#64748B

Border:
#1E293B

Success:
#22C55E

Warning:
#F59E0B

Error:
#EF4444

---

# 7. Component Standards

All components must be:
- reusable
- composable
- responsive
- accessible
- typed

Prefer:
- small focused components
- reusable UI primitives
- consistent spacing system

Avoid:
- duplicated UI logic
- inline business logic
- massive files

---

# 8. Animation Standards

Use Framer Motion carefully.

Animations should feel:
- smooth
- premium
- intentional

Avoid:
- excessive motion
- distracting effects
- gimmicky transitions

Use animations for:
- hover states
- page transitions
- stagger reveals
- floating UI
- micro interactions

---

# 9. Next.js Rules

Use:
- App Router
- Server Components when possible
- Client Components only where needed

Prefer:
- server rendering
- optimized performance
- lazy loading
- dynamic imports

Avoid unnecessary client-side rendering.

---

# 10. Styling Standards

Use:
- TailwindCSS
- shadcn/ui

Rules:
- consistent spacing
- responsive layouts
- reusable utility patterns

Avoid:
- random sizing
- inconsistent paddings
- hardcoded layout hacks

---

# 11. Form Standards

Use:
- React Hook Form
- Zod

Requirements:
- type-safe validation
- reusable form components
- clean error handling

---

# 12. State Management

Use:
- Zustand for UI state
- TanStack Query for server state

Keep business logic isolated.

---

# 13. Dashboard Philosophy

The dashboard must feel:
- premium
- spacious
- high-end SaaS

Avoid:
- crowded admin panels
- excessive widgets
- old enterprise UI

---

# 14. Code Quality Rules

Strictly enforce:
- clean code
- type safety
- readability
- maintainability

Avoid:
- any types
- duplicated logic
- deeply nested code
- oversized components

---

# 15. Responsive Rules

Everything must work:
- mobile
- tablet
- desktop
- ultra-wide screens

Mobile experience is critical.

---

# 16. Final Product Standard

The final result should look like:
- a real venture-backed SaaS platform
- production-ready software
- premium startup product

Every screen must feel intentionally designed.