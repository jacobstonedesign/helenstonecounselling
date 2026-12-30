# Helen Stone Counselling

Website for Helen Stone, a person-centred counsellor and supervisor based in Bingley, West Yorkshire.

**Live:** https://helenstonecounselling.co.uk

![Helen Stone Counselling homepage](docs/screenshot.jpg)

## Features

- Multi-page site: about, qualifications and experience, person-centred approach, trauma debriefing, supervision, fees, workshops, contact and privacy policy
- Copy kept in content files (`src/lib/site-content.ts`, `src/lib/workshops-content.ts`) so pages can be updated without editing components
- A shared `SectionPageLayout` keeps the inner pages consistent
- Contact form built with React Hook Form, with server-side validation and delivery through [Resend](https://resend.com) (`src/app/api/contact`)
- Favicon and Apple touch icon generated in code (`icon.tsx`, `apple-icon.tsx`)
- Generated sitemap and robots, plus JSON-LD structured data for local search

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · React Hook Form · Resend · Fraunces (self-hosted via Fontsource)

## Running locally

```bash
npm install
cp .env.local.example .env.local   # then fill in the values
npm run dev                        # http://localhost:3000
```
