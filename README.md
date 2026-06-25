# AI Engineer & Data Scientist Portfolio

A premium, production-ready personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Premium dark mode design inspired by Stripe, Linear, and Vercel
- Animated hero with typewriter effect, particle background, and stat counters
- Content-driven architecture (JSON files — no code changes needed to update content)
- Project case study pages with architecture diagrams
- Blog with categories, tags, and related articles
- GitHub integration with live stats
- Contact form with Resend email delivery
- Command palette navigation (Ctrl+K / Cmd+K)
- Scroll progress bar, page loader, and smooth animations
- Fully responsive, accessible, and SEO optimized
- Deploy-ready for Vercel

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React, React Icons
- **Forms:** React Hook Form + Zod
- **Email:** Resend
- **Analytics:** Vercel Analytics

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | No | Resend API key for contact form emails |
| `CONTACT_EMAIL` | No | Email address to receive contact form submissions |
| `GITHUB_USERNAME` | No | GitHub username for live stats (fallback data used without it) |
| `GITHUB_TOKEN` | No | GitHub personal access token for higher API rate limits |
| `NEXT_PUBLIC_SITE_URL` | No | Production URL for sitemap and robots.txt |

## Updating Content

All portfolio content lives in the `content/` directory:

```
content/
├── profile.json        # Name, bio, social links, stats
├── experience.json     # Work experience
├── skills.json         # Skills with proficiency levels
├── projects.json       # Project portfolio
├── certifications.json # Certifications
├── blog.json           # Blog posts
├── testimonials.json   # Testimonials
├── achievements.json   # Achievements & milestones
├── education.json      # Education history
└── timeline.json       # About section timeline
```

Edit these JSON files to update your portfolio without touching React components.

## Project Structure

```
src/
├── app/                # Next.js App Router pages & API routes
├── components/
│   ├── layout/         # Navbar, Footer
│   ├── sections/       # Page sections (Hero, About, etc.)
│   ├── shared/         # Reusable animated components
│   └── ui/             # Base UI components
├── lib/                # Utilities and content loaders
└── types/              # TypeScript interfaces
```

## Deployment

Deploy to Vercel with zero configuration:

```bash
npx vercel
```

Or connect your GitHub repository to [Vercel](https://vercel.com) for automatic deployments.

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT
