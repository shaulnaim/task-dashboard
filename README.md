# Task Dashboard

A modern, full-stack task management dashboard built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Real-time task management** — create, update, and filter tasks
- **Analytics dashboard** — bar chart and pie chart breakdowns by status
- **REST API** — built-in Next.js API routes with filtering support
- **TypeScript throughout** — strict typing for all components and API
- **Responsive design** — mobile-first with Tailwind CSS
- **Search & filter** — live search and status filtering

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?status=done` | Filter by status |
| GET | `/api/tasks?priority=high` | Filter by priority |
| POST | `/api/tasks` | Create new task |

## Project Structure

```
src/
├── app/
│   ├── api/tasks/route.ts     # REST API endpoint
│   ├── components/
│   │   ├── TaskCard.tsx       # Task card component
│   │   └── StatsCard.tsx      # Statistics card
│   ├── page.tsx               # Main dashboard
│   └── layout.tsx             # Root layout
└── types/
    └── index.ts               # TypeScript types
```

## Author

**Shaul Naim** — Senior Front-End Developer  
[LinkedIn](https://linkedin.com/in/shaul-naim-997a6654)
