# Maahiti — AI Knowledge Base

An AI-powered knowledge base for non-technical users with:

1. **Interactive Explainer** — Enter any technical term (and optional context) to get a two-column explanation: technical basics + real-world applications.
2. **Article Knowledge Base** — Creator-written articles explaining AI/technical concepts in plain language, stored in a database.

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Next.js API routes, Prisma ORM
- **Database:** SQLite (local dev) / Postgres-ready
- **AI:** OpenAI-compatible API with structured JSON output

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

```bash
cp .env.example .env
# Edit .env and set DATABASE_URL (default: file:./dev.db for SQLite)
npx prisma generate
npx prisma db push
```

### 3. Configure the AI API

Add your OpenAI-compatible API key to `.env`:

```
OPENAI_API_KEY=sk-your-api-key
OPENAI_BASE_URL=https://api.openai.com/v1
```

For Azure OpenAI or other compatible providers, adjust `OPENAI_BASE_URL` accordingly.

### 4. (Optional) Seed a sample article

```bash
npm run db:seed
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

### Interactive Explainer (`/`)

- **Term** (required): Technical concept to explain (e.g. "Machine Learning", "RAG", "API")
- **Context** (optional): How you plan to use it (e.g. "building a chatbot for my small business")
- Displays two columns: *What you need to know* (left) and *How to use it* (right)
- Explanations are optionally stored in the database for reuse

### Articles (`/articles`)

- List of articles (title, summary, date) sorted by newest first
- Article detail pages with markdown rendering
- Write new articles at `/admin/articles/new`

### Create an Article via API

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "What is Machine Learning?",
    "summary": "A gentle introduction to ML for beginners.",
    "content": "## Introduction\n\nMachine learning is..."
  }'
```

## Database

### SQLite (default)

Uses `file:./dev.db` in the `prisma` directory.

### PostgreSQL

1. Change `provider` in `prisma/schema.prisma` from `sqlite` to `postgresql`
2. Set `DATABASE_URL` to your Postgres connection string
3. Run `npx prisma db push`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Prisma Studio |

## Project Structure

```
app/
  page.tsx              # Interactive explainer
  articles/
    page.tsx            # Article list
    [slug]/page.tsx     # Article detail
  admin/articles/new/
    page.tsx            # Create article form
  api/
    explain/route.ts    # POST - generate explanation
    articles/
      route.ts          # GET list, POST create
      [slug]/route.ts   # GET single article
lib/
  prisma.ts             # Prisma client singleton
  types.ts              # TypeScript types
prisma/
  schema.prisma         # Database schema
```
