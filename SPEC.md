# Portfolio Website — SPEC.md

## 1. Concept & Vision

A dark, high-contrast portfolio website inspired by shoring.io. The personality is **confident, minimal, and bold** — pitch-black backgrounds make content pop, lime-green accents signal energy and modernity. The experience feels premium, editorial, and slightly underground — like a design studio that doesn't need to try hard to impress.

Design personality: Dark Brutalist Minimalism. Every section is a statement.

---

## 2. Design Language

### Aesthetic Direction
Inspired by shoring.io: pitch-black canvas (#050505), neon lime accents (#BFFF00), editorial typography scale, card-based grid layout, scroll-driven animations.

### Color Palette
| Role | Hex | Usage |
|------|-----|-------|
| Background | `#050505` | Page background |
| Surface | `#0A0A0A` | Cards, elevated surfaces |
| Surface 2 | `#141414` | Slightly raised cards |
| Border | `#1F1F1F` | Card borders, dividers |
| Accent | `#BFFF00` | Lime green — CTAs, highlights, hover states |
| Accent Dim | `#8FBF00` | Hover state of accent |
| Text Primary | `#FFFFFF` | Headlines, key text |
| Text Secondary | `#A0A0A0` | Body text, descriptions |
| Text Tertiary | `#5A5A5A` | Muted labels, captions |

### Typography
- **Heading Font**: Syne (Google Fonts) — bold, geometric, distinctive
  - URL: `https://fonts.google.com/specimen/Syne`
- **Body Font**: Inter (Google Fonts) — clean, readable
  - URL: `https://fonts.google.com/specimen/Inter`
- **Mono Font**: JetBrains Mono — for code/numbers

#### Type Scale
| Token | Size | Weight | Font |
|-------|------|--------|------|
| `text-display` | 80px / 5rem | 800 | Syne |
| `text-hero` | 56px / 3.5rem | 700 | Syne |
| `text-h1` | 40px / 2.5rem | 700 | Syne |
| `text-h2` | 32px / 2rem | 700 | Syne |
| `text-h3` | 24px / 1.5rem | 600 | Syne |
| `text-body-lg` | 18px / 1.125rem | 400 | Inter |
| `text-body` | 16px / 1rem | 400 | Inter |
| `text-small` | 14px / 0.875rem | 400 | Inter |
| `text-caption` | 12px / 0.75rem | 500 | Inter |

#### Letter Spacing
- Headings: `-0.02em` to `-0.04em`
- Body: `0`
- All-caps labels: `0.12em`

### Spatial System (8pt grid)
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 24px
- `space-6`: 32px
- `space-7`: 48px
- `space-8`: 64px
- `space-9`: 96px
- `space-10`: 128px
- `space-11`: 192px

### Motion Philosophy
- **Micro-interactions**: 150-200ms, `ease-out`
- **Section entrances**: Fade + slide-up, 400-600ms, `ease-out`, staggered 80ms
- **Hover states**: Scale 1.02, border-color change to accent, 200ms
- **Page transitions**: Fade + translate Y 20px, 300ms
- **Infinite marquee**: Linear, 30s loop, continuous
- **No decorative-only animation** — every animation conveys meaning

### Visual Assets
- **Icons**: Lucide React (consistent stroke, minimal style)
- **Images**: Project screenshots, Unsplash for placeholder
- **Decorative**: CSS-based geometric shapes, lime accent lines, grid overlays

---

## 3. Layout & Structure

### Pages
1. **Home (`/`)** — Hero + Marquee + Featured Projects + Stats + CTA
2. **About (`/about`)** — Philosophy + Skills + Timeline + Team
3. **Projects (`/projects`)** — Filterable grid with category tabs
4. **Contact (`/contact`)** — Form + Social links + Info

### Navigation
- Fixed top navbar, 64px height
- Logo (left) + Nav links (center/right) + CTA button
- Mobile: hamburger menu, full-screen overlay
- Links: About, Projects, Contact
- Active state: lime underline

### Footer
- Dark surface (#0A0A0A)
- Logo + copyright + social links (GitHub, LinkedIn, Dribbble, Twitter)
- Simple, minimal

### Responsive Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 4. Features & Interactions

### Home Page
- **Hero Section**: Full viewport height, large display text, lime CTA button, subtle background grid pattern
- **Infinite Marquee**: Continuous scrolling text strip with lime accent
- **Featured Projects**: 3-4 project cards in grid, hover reveals overlay with title + category
- **Stats Section**: 3-4 stats (years experience, projects, clients), large numbers in lime
- **CTA Section**: Bold headline + lime button

### About Page
- **Intro**: Large heading + paragraph about philosophy
- **Skills Grid**: Icon + label cards in grid
- **Timeline**: Vertical timeline of career/experience
- **Values**: 3-4 value cards with icons

### Projects Page
- **Filter Tabs**: All, Web, Mobile, Branding, UI/UX
- **Project Grid**: Masonry-style grid, 2-3 columns
- **Project Card**: Image, title, category, year. Hover: scale + overlay with arrow icon
- **Load More**: Button or infinite scroll

### Contact Page
- **Info Section**: Email, location, availability status
- **Form**: Name, Email, Subject, Message → Submit
- **Form States**: Default, Loading (spinner), Success (confirmation), Error (inline messages)
- **Social Links**: GitHub, LinkedIn, Dribbble, Twitter

### Global Interactions
- Smooth scroll navigation
- Page transition fade
- Hover on all clickable elements (scale + border-color)
- Mobile menu: slide-in from right

---

## 5. Component Inventory

### `<Navbar />`
- States: Default (transparent on top, solid on scroll), Mobile (hamburger)
- Elements: Logo, nav links (with active indicator), CTA button
- Mobile: hamburger → full-screen overlay menu

### `<HeroSection />`
- Full viewport, flex center
- Large Syne heading (animated word-by-word on load)
- Subtitle text
- Lime CTA button
- Subtle grid background pattern

### `<MarqueeStrip />`
- Infinite horizontal scroll
- Text: service keywords repeated
- Speed: 30s loop, linear easing
- Pauses on hover

### `<ProjectCard />`
- States: Default, Hover (overlay + scale), Active
- Image with aspect-ratio 4:3
- Overlay: dark gradient + title + arrow icon
- Border: 1px #1F1F1F → #BFFF00 on hover

### `<Button />`
- Variants: `primary` (lime bg, black text), `secondary` (transparent, lime border), `ghost`
- States: Default, Hover (dim lime), Active (scale 0.98), Disabled (opacity 0.4)
- Sizes: `sm`, `md`, `lg`

### `<SectionHeader />`
- Eyebrow label (all-caps, lime, small)
- Heading (Syne, large)
- Optional description

### `<Footer />`
- Dark surface background
- Logo, tagline, social icons
- Copyright line

### `<ContactForm />`
- Fields: Name, Email, Subject, Message
- Validation: required fields, email format
- States: idle, submitting, success, error

---

## 6. Technical Approach

### Framework
- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** (CSS-first config)
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **HeroUI** (selective use for form components)

### Architecture
```
app/
├── [locale]/           ← i18n route group
│   ├── page.tsx        ← Home
│   ├── about/page.tsx  ← About
│   ├── projects/page.tsx ← Projects
│   └── contact/page.tsx ← Contact
│   ├── layout.tsx      ← Root layout with Navbar/Footer
│   └── providers.tsx
├── globals.css         ← Design tokens + base styles
components/
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── home/
│   ├── HeroSection.tsx
│   ├── MarqueeStrip.tsx
│   ├── FeaturedProjects.tsx
│   ├── StatsSection.tsx
│   └── CTASection.tsx
├── projects/
│   ├── ProjectCard.tsx
│   └── ProjectGrid.tsx
├── about/
│   ├── AboutIntro.tsx
│   ├── SkillsGrid.tsx
│   └── Timeline.tsx
├── contact/
│   └── ContactForm.tsx
└── ui/
    ├── Button.tsx
    └── SectionHeader.tsx
```

### API / Data
- Static project data in `lib/data.ts`
- Contact form: client-side with simulated submission

### Performance
- Next.js Image optimization for all images
- Font preloading (next/font/google)
- Lazy loading for below-fold sections
- Route-based code splitting
