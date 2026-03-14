# Delight — Application Analysis & Architecture Overview

**Date:** 2026-03-14
**Version:** 1.0

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Application Overview](#application-overview)
3. [Tech Stack](#tech-stack)
4. [Repository Structure](#repository-structure)
5. [Backend Architecture](#backend-architecture)
6. [Frontend Architecture](#frontend-architecture)
7. [Data Model](#data-model)
8. [Authentication Flow](#authentication-flow)
9. [AI/LLM Strategy](#aillm-strategy)
10. [Infrastructure & Deployment](#infrastructure--deployment)
11. [Current Development Status](#current-development-status)
12. [Architecture Visualization](#architecture-visualization)

---

## Executive Summary

**Delight** is an emotionally intelligent AI companion platform that transforms overwhelming goals into achievable daily missions. It combines AI coaching, narrative world-building, and structured progress tracking to help users maintain momentum on difficult ambitions. The target operating cost is **$0.50/user/day**.

The platform is in early development (Epic 1 foundation complete, Epic 2 memory system in progress) with a marketing site live and core backend APIs operational.

---

## Application Overview

### Core Concepts

| Concept | Description |
|---------|-------------|
| **Companion (Eliza)** | Primary AI coach that adapts to user emotions and progress |
| **Character Personas** | Secondary AI characters (Lyra, Thorne, Elara) with distinct personalities |
| **Missions** | Daily achievable tasks decomposed from larger goals |
| **Narrative Engine** | Generates personalized stories that adapt to real-world progress |
| **World State** | Time-aware zones (Arena, Observatory, Commons) with dynamic availability |
| **Memory System** | 3-tier memory (Personal/Project/Task) with semantic vector search |
| **DCI Score** | Daily Consistency Index tracking streak and engagement |

### Key Differentiators

- **Narrative framing** — goals become quests in personalized story worlds
- **Emotional intelligence** — AI detects emotions and adapts coaching style
- **Multi-character system** — different AI personas for different domains
- **Adaptive difficulty** — missions scale with energy level and burnout risk

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 15 + React 19 + TypeScript | App Router, SSR, client components |
| **Styling** | Tailwind CSS + Framer Motion | Dark theme, glass morphism, animations |
| **Auth** | Clerk | OAuth, 2FA, magic links, webhooks |
| **Backend** | Python 3.11+ + FastAPI | Async REST API |
| **ORM** | SQLAlchemy 2.0 (async) + Alembic | Database operations + migrations |
| **Database** | Supabase (PostgreSQL 16+ + pgvector) | Structured data + vector embeddings |
| **AI/LLM** | OpenAI GPT-4o-mini / GPT-4o | Chat, narratives, embeddings |
| **Emotion** | cardiffnlp/roberta (planned) | 7-emotion detection (self-hosted) |
| **Orchestration** | LangGraph (planned) | Multi-agent AI workflows |
| **Queue** | ARQ + Redis/Upstash | Background jobs |
| **Real-time** | SSE + WebSocket (planned) | AI streaming + world state |

---

## Repository Structure

```
belight/
├── packages/
│   ├── frontend/                    # Next.js 15 App
│   │   ├── src/
│   │   │   ├── app/                 # App Router pages
│   │   │   │   ├── (marketing)/     # Landing, /why, /waitlist, /future
│   │   │   │   ├── dashboard/       # Protected dashboard (placeholder)
│   │   │   │   ├── sign-in/         # Clerk auth pages
│   │   │   │   └── sign-up/
│   │   │   ├── components/
│   │   │   │   ├── marketing/       # 15+ interactive demo components
│   │   │   │   └── navigation/      # MainNav with auth state
│   │   │   ├── lib/services/        # API client (mock for now)
│   │   │   └── types/               # TypeScript interfaces
│   │   └── middleware.ts            # Clerk route protection
│   │
│   ├── backend/                     # FastAPI Application
│   │   ├── app/
│   │   │   ├── api/v1/              # REST endpoints (health, users, webhooks)
│   │   │   ├── models/              # SQLAlchemy models (User, Memory)
│   │   │   ├── schemas/             # Pydantic validation (user, webhook, memory)
│   │   │   ├── services/            # Business logic (ClerkService)
│   │   │   ├── agents/              # LangGraph agents (planned)
│   │   │   ├── workers/             # ARQ background jobs (planned)
│   │   │   ├── core/                # Config, auth, dependencies
│   │   │   └── db/                  # Session management, Alembic migrations
│   │   ├── tests/                   # pytest (unit + integration)
│   │   └── main.py                  # FastAPI entry point
│   │
│   └── shared/                      # Shared TypeScript types
│       └── types/                   # User, Mission, Character, Narrative, Progress
│
├── docs/                            # Architecture, epics, stories, specs
├── docker-compose.yml               # Local PostgreSQL + Redis
├── Makefile                         # Dev commands (install, dev, test, lint)
└── pnpm-workspace.yaml              # Monorepo config
```

---

## Backend Architecture

### API Endpoints (Implemented)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | No | API metadata |
| `GET` | `/api/v1/health` | No | System health (DB + Redis status) |
| `GET` | `/api/v1/users/me` | Bearer JWT | Authenticated user profile |
| `POST` | `/api/v1/webhooks/clerk` | Svix HMAC | Clerk user lifecycle events |

### Service Layer

- **ClerkService** — Idempotent user creation/update from webhook events. Extracts email, constructs display name, manages user records.
- **Authentication** — Clerk JWT verification (RS256 production, HS256 test mode). Anti-enumeration: returns 401 not 404 for missing users.

### Database Session Management

- Async engine with `asyncpg` driver
- Connection pooling: 10 pool size, 20 max overflow
- Auto-commit/rollback per request via FastAPI dependency injection

---

## Frontend Architecture

### Page Structure

| Route | Type | Description |
|-------|------|-------------|
| `/` | Marketing | Hero with typewriter animation, 7+ interactive demo sections |
| `/why` | Marketing | Manifesto with 5 thesis statements |
| `/waitlist` | Marketing | Early access signup (Google Forms) |
| `/future` | Marketing | Roadmap with 6 feature tracks |
| `/sign-in` | Auth | Clerk sign-in modal |
| `/sign-up` | Auth | Clerk sign-up modal |
| `/dashboard` | Protected | Placeholder (post-login landing) |

### Interactive Marketing Components

| Component | What It Demonstrates |
|-----------|---------------------|
| **NarrativeDemo** | AI narrative generation across 4 world types |
| **MissionControl** | Energy slider that adjusts mission recommendations |
| **Companions** | 4 AI character selector with chat preview |
| **Constellation** | SVG star map showing 4 growth attributes |
| **WorldMap** | Interactive map with 4 zones and live agent counts |
| **DailyLoop** | 24-hour timeline with phase-based engagement |
| **FeatureDeepDive** | Fractal goal decomposition + narrative evolution |
| **CollaborativeStory** | Multiplayer shared narrative progression |
| **Globe** | 3D rotating globe with floating data points |

### Design System

- **Theme:** Dark mode with amber/gold primary, purple secondary
- **Typography:** System fonts (zero network requests)
- **Effects:** Glass morphism (backdrop blur), slow pulse/float animations
- **Responsive:** Mobile-first with md/lg Tailwind breakpoints

---

## Data Model

### Implemented Models

```
┌──────────────────────┐
│       users           │
├──────────────────────┤
│ id (UUID PK)         │
│ clerk_user_id (UQ)   │
│ email                │
│ display_name         │
│ timezone             │
│ created_at           │
│ updated_at           │
├──────────────────────┤
│ 1:1 → preferences   │
│ 1:N → memories       │
│ 1:N → collections    │
└──────────────────────┘

┌──────────────────────┐       ┌─────────────────────────┐
│  user_preferences     │       │  memory_collections      │
├──────────────────────┤       ├─────────────────────────┤
│ id (UUID PK)         │       │ id (UUID PK)            │
│ user_id (FK)         │       │ user_id (FK)            │
│ custom_hours (JSONB) │       │ collection_type          │
│ theme                │       │ name                    │
│ comm_prefs (JSONB)   │       │ description             │
│ onboarding_completed │       │ created_at              │
└──────────────────────┘       └─────────────────────────┘

┌──────────────────────────────┐
│          memories             │
├──────────────────────────────┤
│ id (UUID PK)                 │
│ user_id (FK → users)         │
│ memory_type (ENUM)           │
│   PERSONAL - never pruned    │
│   PROJECT  - medium-term     │
│   TASK     - 30-day auto-prune│
│ content (TEXT)               │
│ embedding (Vector[1536])     │  ← pgvector HNSW index
│ extra_data (JSONB)           │
│ created_at                   │
│ accessed_at                  │
└──────────────────────────────┘
```

### Planned Models (Future Epics)

- **Goals** — Long-term ambitions with dimensions (growth/health/craft/connection)
- **Missions** — Daily tasks decomposed from goals
- **Characters** — AI persona definitions and relationship tracking
- **NarrativeState** — Story progression, chapters, zone unlocks
- **Progress** — DCI scores, streaks, highlight reels

---

## Authentication Flow

```
┌──────────┐     ┌──────────┐     ┌──────────────┐     ┌──────────┐
│  Browser  │────▶│  Clerk   │────▶│  Next.js     │────▶│ FastAPI  │
│           │     │  (Auth)  │     │  Middleware   │     │ Backend  │
└──────────┘     └──────────┘     └──────────────┘     └──────────┘
     │                │                   │                   │
     │  1. Sign in    │                   │                   │
     │───────────────▶│                   │                   │
     │                │  2. JWT issued    │                   │
     │◀───────────────│                   │                   │
     │                │                   │                   │
     │  3. Request with Bearer token      │                   │
     │───────────────────────────────────▶│                   │
     │                │  4. Verify JWT    │                   │
     │                │◀──────────────────│                   │
     │                │  5. Valid ✓       │                   │
     │                │──────────────────▶│                   │
     │                │                   │  6. API call      │
     │                │                   │──────────────────▶│
     │                │                   │                   │ 7. Verify JWT
     │                │                   │                   │    via JWKS
     │                │                   │  8. Response      │
     │                │                   │◀──────────────────│
     │  9. Rendered page                  │                   │
     │◀───────────────────────────────────│                   │

Webhook Flow (User Lifecycle):
  Clerk ──webhook──▶ POST /api/v1/webhooks/clerk
                      │ Svix signature verification
                      │ user.created → ClerkService.create_or_update_user()
                      │ user.updated → ClerkService.create_or_update_user()
                      ▼
                   PostgreSQL (users table)
```

---

## AI/LLM Strategy

### Model Selection & Cost

| Model | Use Case | Cost (per 1M tokens) | Frequency |
|-------|----------|---------------------|-----------|
| GPT-4o-mini | Chat, personas, quest generation | $0.15 in / $0.60 out | Every interaction |
| GPT-4o | Premium narrative generation | $2.50 in / $10 out | Less frequent |
| text-embedding-3-small | Semantic memory | $0.02 per 1M tokens | On memory write |
| roberta (self-hosted) | 7-emotion detection | Free (compute only) | Every message |

**Target:** ~$0.03/user/day actual, well within $0.50 budget.

### Memory Architecture

```
                    ┌─────────────────────────────────┐
                    │        User Message              │
                    └──────────┬──────────────────────┘
                               │
                    ┌──────────▼──────────────────────┐
                    │     Emotion Detection            │
                    │   (roberta - 7 emotions)         │
                    └──────────┬──────────────────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
    ┌─────────────┐  ┌──────────────┐  ┌─────────────┐
    │  PERSONAL    │  │   PROJECT    │  │    TASK      │
    │  Never prune │  │  Medium-term │  │  30-day prune│
    │              │  │              │  │              │
    │ Identity     │  │ Goals        │  │ Missions     │
    │ Preferences  │  │ Progress     │  │ Context      │
    │ Emotions     │  │ Milestones   │  │ Temp notes   │
    └──────┬──────┘  └──────┬──────┘  └──────┬──────┘
           │                │                │
           └────────────────┼────────────────┘
                            ▼
                 ┌────────────────────┐
                 │   pgvector HNSW    │
                 │  (1536-dim cosine) │
                 │  Semantic Search   │
                 └────────────────────┘
```

---

## Infrastructure & Deployment

### Development Modes

| Mode | Database | Redis | Command |
|------|----------|-------|---------|
| **Cloud** (recommended) | Supabase | Upstash | `make cloud-dev` |
| **Local** | Docker PostgreSQL 16 | Docker Redis 7 | `make local` |

### Planned Production Stack

```
┌─────────────┐    ┌───────────────┐    ┌──────────────┐
│   Vercel     │    │  Railway /    │    │  Supabase    │
│  (Frontend)  │───▶│  Fly.io       │───▶│ (PostgreSQL  │
│  Edge CDN    │    │  (FastAPI)    │    │  + pgvector) │
└─────────────┘    └───────┬───────┘    └──────────────┘
                           │
                    ┌──────▼──────┐
                    │   Upstash   │
                    │   (Redis)   │
                    └─────────────┘
```

### Monitoring (Planned)

- **Sentry** — Error tracking and performance monitoring
- **Health endpoint** — `/api/v1/health` for uptime checks

---

## Current Development Status

### Epic Progress

| Epic | Name | Status | Stories Done |
|------|------|--------|-------------|
| 1 | User Onboarding & Foundation | Mostly complete | 3/5 (1 deferred) |
| 2 | Companion & Memory System | In progress | 1/7 |
| 3 | Goal & Mission Management | Backlog | 0/7 |
| 4 | Narrative Engine | Backlog | 0/7 |
| 5 | Progress & Analytics | Backlog | 0/6 |
| 6 | World State & Time System | Backlog | 0/5 |
| 7 | Nudge & Outreach | Backlog | 0/5 |
| 8 | Evidence & Reflection | Backlog | 0/6 |

### What's Working Now

- Monorepo with frontend/backend/shared packages
- PostgreSQL with pgvector extension and 4 migrations applied
- Clerk authentication (JWT verification, webhook sync, 38/38 tests passing)
- Health check endpoint with DB/Redis status
- Marketing site with 15+ interactive demo components
- Protected dashboard route (placeholder)
- Comprehensive test suite with async database isolation

### What's Next

- Story 2.2: Memory service implementation (CRUD + semantic search)
- Story 2.5: Companion chat UI
- Story 2.3: Eliza agent with LangGraph
- Story 1.5: Deployment pipeline (CI/CD)

---

## Architecture Visualization

```
╔══════════════════════════════════════════════════════════════════════════════════╗
║                          DELIGHT SYSTEM ARCHITECTURE                           ║
╠══════════════════════════════════════════════════════════════════════════════════╣
║                                                                                ║
║  ┌─────────────────────────────────────────────────────────────────────────┐    ║
║  │                         CLIENT LAYER                                   │    ║
║  │                                                                        │    ║
║  │  ┌────────────────────────────────────────────────────────────────┐    │    ║
║  │  │              Next.js 15 + React 19 + TypeScript               │    │    ║
║  │  │                                                                │    │    ║
║  │  │  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌────────────┐  │    │    ║
║  │  │  │Marketing │  │ Dashboard │  │  Auth    │  │ Companion  │  │    │    ║
║  │  │  │  Pages   │  │  (WIP)    │  │ (Clerk) │  │ Chat (WIP) │  │    │    ║
║  │  │  └──────────┘  └───────────┘  └──────────┘  └────────────┘  │    │    ║
║  │  │                                                                │    │    ║
║  │  │  ┌──────────────────────────────────────────────────────────┐ │    │    ║
║  │  │  │ Tailwind CSS · Framer Motion · Dark Theme · Glass UI    │ │    │    ║
║  │  │  └──────────────────────────────────────────────────────────┘ │    │    ║
║  │  └────────────────────────────────────────────────────────────────┘    │    ║
║  └─────────────────────────────────────────────────────────────────────────┘    ║
║                            │              │                                     ║
║                     HTTPS/REST       SSE Stream (planned)                       ║
║                            │              │                                     ║
║  ┌─────────────────────────▼──────────────▼────────────────────────────────┐    ║
║  │                         API LAYER                                       │    ║
║  │                                                                         │    ║
║  │  ┌──────────────────────────────────────────────────────────────────┐   │    ║
║  │  │                    FastAPI (async)                               │   │    ║
║  │  │                                                                  │   │    ║
║  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │   │    ║
║  │  │  │ /health  │  │/users/me │  │/webhooks │  │ /sse/* (WIP) │   │   │    ║
║  │  │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘   │   │    ║
║  │  │                                                                  │   │    ║
║  │  │  ┌──────────────────────────────────────────────────────────┐   │   │    ║
║  │  │  │ Middleware: CORS · Clerk JWT Auth · Request Validation   │   │   │    ║
║  │  │  └──────────────────────────────────────────────────────────┘   │   │    ║
║  │  └──────────────────────────────────────────────────────────────────┘   │    ║
║  └─────────────────────────────────────────────────────────────────────────┘    ║
║                            │                                                    ║
║  ┌─────────────────────────▼───────────────────────────────────────────────┐    ║
║  │                       SERVICE LAYER                                     │    ║
║  │                                                                         │    ║
║  │  ┌──────────────┐  ┌───────────────┐  ┌────────────────────────────┐   │    ║
║  │  │ ClerkService │  │MemoryService  │  │     AI Agent Layer         │   │    ║
║  │  │              │  │   (WIP)       │  │        (planned)           │   │    ║
║  │  │ User sync    │  │               │  │                            │   │    ║
║  │  │ Webhook      │  │ CRUD          │  │  ┌──────┐  ┌──────────┐  │   │    ║
║  │  │ handling     │  │ Semantic      │  │  │Eliza │  │Character │  │   │    ║
║  │  │              │  │ search        │  │  │Agent │  │ Personas │  │   │    ║
║  │  │              │  │ Tier mgmt     │  │  └──────┘  └──────────┘  │   │    ║
║  │  └──────────────┘  └───────────────┘  │                            │   │    ║
║  │                                        │  ┌──────────────────────┐ │   │    ║
║  │                                        │  │  LangGraph Orchestr. │ │   │    ║
║  │                                        │  └──────────────────────┘ │   │    ║
║  │                                        └────────────────────────────┘   │    ║
║  └─────────────────────────────────────────────────────────────────────────┘    ║
║                            │                          │                         ║
║  ┌─────────────────────────▼──────────┐  ┌────────────▼────────────────────┐   ║
║  │         DATA LAYER                 │  │       EXTERNAL SERVICES          │   ║
║  │                                    │  │                                  │   ║
║  │  ┌──────────────────────────────┐  │  │  ┌────────────────────────────┐ │   ║
║  │  │  Supabase (PostgreSQL 16)   │  │  │  │     OpenAI API             │ │   ║
║  │  │                              │  │  │  │                            │ │   ║
║  │  │  ┌────────┐  ┌────────────┐ │  │  │  │  GPT-4o-mini  (chat)     │ │   ║
║  │  │  │ users  │  │ memories   │ │  │  │  │  GPT-4o       (narrative)│ │   ║
║  │  │  │ prefs  │  │ Vector[1536│ │  │  │  │  Embeddings   (search)  │ │   ║
║  │  │  └────────┘  │ HNSW index │ │  │  │  └────────────────────────────┘ │   ║
║  │  │              └────────────┘ │  │  │                                  │   ║
║  │  │  ┌────────────────────────┐ │  │  │  ┌────────────────────────────┐ │   ║
║  │  │  │  pgvector extension   │ │  │  │  │     Clerk                  │ │   ║
║  │  │  │  Cosine similarity    │ │  │  │  │  Auth · Webhooks · JWKS   │ │   ║
║  │  │  └────────────────────────┘ │  │  │  └────────────────────────────┘ │   ║
║  │  └──────────────────────────────┘  │  │                                  │   ║
║  │                                    │  │  ┌────────────────────────────┐ │   ║
║  │  ┌──────────────────────────────┐  │  │  │  Redis / Upstash          │ │   ║
║  │  │  SQLAlchemy 2.0 (async)     │  │  │  │  ARQ job queue            │ │   ║
║  │  │  Alembic migrations (4)     │  │  │  │  Caching                  │ │   ║
║  │  │  asyncpg driver             │  │  │  └────────────────────────────┘ │   ║
║  │  └──────────────────────────────┘  │  │                                  │   ║
║  └────────────────────────────────────┘  └──────────────────────────────────┘   ║
║                                                                                ║
╚══════════════════════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════════════════════╗
║                          DATA FLOW DIAGRAM                                     ║
╠══════════════════════════════════════════════════════════════════════════════════╣
║                                                                                ║
║   User Action          Frontend              Backend              Database     ║
║   ──────────          ────────              ───────              ────────       ║
║                                                                                ║
║   Sign Up ──────────▶ Clerk Modal                                              ║
║                        │                                                       ║
║                        ▼                                                       ║
║                      Clerk Cloud ─── webhook ──▶ /webhooks/clerk               ║
║                        │                          │                            ║
║                        │                          ▼                            ║
║                        │                     ClerkService                      ║
║                        │                          │                            ║
║                        │                          ▼                            ║
║                      JWT Token              INSERT users ──────▶ PostgreSQL    ║
║                        │                                                       ║
║   View Profile ──────▶ GET /users/me                                          ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     Verify JWT (JWKS)                                          ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     SELECT user ◀──────────────── PostgreSQL                   ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     UserResponse ──────────────▶ Browser                       ║
║                                                                                ║
║   Chat (planned) ────▶ POST /companion/chat                                   ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     Emotion Detection (roberta)                                ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     Retrieve Memories ◀──── pgvector cosine search             ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     LangGraph Agent ──────▶ OpenAI GPT-4o-mini                 ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     SSE Stream ────────────────▶ Browser                       ║
║                          │                                                     ║
║                          ▼                                                     ║
║                     Store Memory ──────────────▶ pgvector (1536-dim)           ║
║                                                                                ║
╚══════════════════════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════════════════════╗
║                       EPIC ROADMAP & PROGRESS                                  ║
╠══════════════════════════════════════════════════════════════════════════════════╣
║                                                                                ║
║  Epic 1: Onboarding & Foundation    ██████████████████████░░  80%  (3/5 done)  ║
║  Epic 2: Companion & Memory         ███░░░░░░░░░░░░░░░░░░░░  14%  (1/7 done)  ║
║  Epic 3: Goal & Mission Mgmt        ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║  Epic 4: Narrative Engine            ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║  Epic 5: Progress & Analytics        ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║  Epic 6: World State & Time          ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║  Epic 7: Nudge & Outreach            ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║  Epic 8: Evidence & Reflection       ░░░░░░░░░░░░░░░░░░░░░░░   0%  (backlog)  ║
║                                                                                ║
║  Overall MVP Progress:  ████░░░░░░░░░░░░░░░░░░░  ~8%  (4/48 stories done)    ║
║                                                                                ║
╚══════════════════════════════════════════════════════════════════════════════════╝
```

---

*Generated from codebase analysis on 2026-03-14*
