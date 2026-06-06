# NearFunHub

**BUILT ON NEAR PROTOCOL**

### Where NEAR Comes Alive

**Edutainment · Talent · Culture for the NEAR Ecosystem**

NearFunHub is the edutainment and culture layer of NEAR, a creator-driven, fun-first community initiative. Full vision in **[docs/NEARFUNHUB.md](./docs/NEARFUNHUB.md)**.

**Live today:** [X @Nearfunhub](https://x.com/Nearfunhub) · [TikTok @nearfunhub](https://www.tiktok.com/@nearfunhub)

**Coming soon:** STREAK integration for daily streaks with optional NEAR stakes, community challenges, and leaderboards. [Details](./docs/NEARFUNHUB.md#coming-soon-streak-integration).

---

## NearFunHub Content Hub (this app)

This repository powers the **NearFunHub content hub**, talent and discovery for projects, builders, artists, communities, and fun outreach, with room to grow into the full edutainment platform.

> **Work in progress.** This web app is **not complete** and is still under active development. UI, routes, and features may change at any time without notice. **Projects, builders, artists, community, and events** currently show “Coming soon” until live data is available. Wallet connect is simulated until backend integrations are finished. For the current live community experience, follow us on [X](https://x.com/Nearfunhub) and [TikTok](https://www.tiktok.com/@nearfunhub).

### Documentation

- [Full vision & pitch content](./docs/NEARFUNHUB.md)
- [Plain text](./lok.txt) · [Word doc](./lok.doc)
- Pitch PDF: `docs/nearfunhub-vision.pdf`

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Without Supabase credentials, directory sections show “Coming soon” until the backend is connected.

## Database Setup

1. Create a [Supabase](https://supabase.com) project
2. Run `supabase/schema.sql` in the SQL editor
3. Add your URL and anon key to `.env.local`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home: hero, featured projects, builders, communities |
| `/projects` | Searchable project directory with filters |
| `/builders` | Leaderboard (weekly + all-time) |
| `/artists` | NFT artists and creators showcase |
| `/community` | Contributor directory by role |
| `/events` | Hackathons, meetups, workshops |
| `/dashboard` | Profile, submit project, bookmarks |
| `/admin` | Moderation panel |

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Radix primitives)
- **Framer Motion**
- **Supabase** (database)
- **next-themes** (dark/light mode)

## Features

- **Coming soon sections:** projects, builders, artists, community, events (no live directory data yet)
- Global search (`Ctrl+K`) for projects and builders (coming soon)
- Dark / light mode toggle
- NEAR wallet connect (simulated; swap for `@near-wallet-selector`)
- Google sign-in fallback (simulated)
- Upvote & bookmark projects (localStorage)
- AI project recommender (interest-based)
- Responsive mobile-first layout

## NEAR Wallet Integration

The auth provider uses a simulated wallet connection. For production:

```bash
npm install @near-wallet-selector/core @near-wallet-selector/modal-ui @near-wallet-selector/my-near-wallet
```

Update `src/components/providers/auth-provider.tsx` with the wallet selector setup.

## Project Structure

```
src/
├── app/              # App Router pages
├── components/
│   ├── ui/           # shadcn components
│   ├── layout/       # Navbar, footer, search
│   ├── home/         # Hero, sections
│   ├── projects/     # Project cards
│   └── providers/    # Theme, auth
└── lib/
    ├── data/mock.ts  # Seed data
    ├── supabase/     # Supabase client
    └── types.ts      # TypeScript types
docs/
├── NEARFUNHUB.md     # Product & vision (pitch content)
└── nearfunhub-vision.pdf
```

## License

MIT
