# Invoice Reminder

Minimal SaaS starter built with:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase (Auth + Postgres)

## Features

- Email/password auth
- Protected dashboard
- Customers CRUD
- Invoices CRUD
- Invoice status enum: `draft`, `sent`, `paid`, `overdue`
- Dashboard cards:
  - Unpaid total
  - Overdue count
  - Paid this month
- Recent invoices table
- Public invoice page at `/pay/[token]`
- Mobile-friendly UI

## Project Structure

```text
.
├── app
│   ├── api/logout/route.ts
│   ├── auth
│   │   ├── actions.ts
│   │   ├── sign-in/page.tsx
│   │   └── sign-up/page.tsx
│   ├── customers
│   │   ├── [id]/edit/page.tsx
│   │   ├── actions.ts
│   │   ├── new/page.tsx
│   │   └── page.tsx
│   ├── dashboard/page.tsx
│   ├── invoices
│   │   ├── [id]/edit/page.tsx
│   │   ├── actions.ts
│   │   ├── new/page.tsx
│   │   └── page.tsx
│   ├── pay/[token]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── app-shell.tsx
│   ├── invoice-form.tsx
│   ├── recent-invoices.tsx
│   ├── stat-cards.tsx
│   └── status-badge.tsx
├── db
│   └── schema.sql
├── lib
│   ├── auth.ts
│   ├── database.types.ts
│   ├── supabase
│   │   ├── client.ts
│   │   └── server.ts
│   ├── types.ts
│   └── utils.ts
├── .env.example
├── middleware.ts
├── package.json
└── tailwind.config.ts
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create env file:
```bash
cp .env.example .env.local
```

3. Fill `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. In Supabase SQL editor, run:
- `db/schema.sql`

5. Start app:
```bash
npm run dev
```

## Notes

- Protected routes are handled by `middleware.ts`.
- Data ownership is enforced with RLS (`auth.uid() = user_id`).
- Public invoice page uses secure SQL RPC functions keyed by token.
