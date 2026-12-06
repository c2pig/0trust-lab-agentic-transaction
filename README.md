# 0trust-lab-agentic-transaction

**Lab 2 — Controlled AI Financial Actions** for [`c2pig/0trust.dev`](https://0trust.dev) (`/agentic-transaction`, Archetype A+C).

Cross-cloud OBO token delegation, MCP policy proxy, POE spending-limit gate, and ServiceNow HITL approval.

- **Live Endpoint**: `https://lab.0trust.dev/agentic-transaction`
- **Local Dev URL**: `http://localhost:5175/agentic-transaction/`
- **API Prefix**: `/api/agentic-transaction`
- **Architecture & Diagrams**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Role-Play Seats

- **Sarah Chen** (`Sales Ops`) — *CRM + AI Copilot*
- **Marcus Thorne** (`AI Sec`) — *MCP Policy Console + POE Gate*
- **Elena Vance** (`Finance Manager`) — *ServiceNow HITL Approval Queue*

## Quick Start (Local Development)

The sandbox runs out of the box with in-memory state (`KV_BACKEND=memory`) and no external cloud secrets required:

```bash
npm ci
cp .env.example .env
npm run dev
```

This starts both the Vite frontend (`http://localhost:5175/agentic-transaction/`) and the local Hono API server (`http://127.0.0.1:8080`, proxied via `/api`).

## Verification & Build

```bash
npm run typecheck
npm test
npm run build
npm run preview   # Preview built SPA on http://localhost:4175/agentic-transaction/
```

## API Surface

- `/api/agentic-transaction/exchange`
- `/api/agentic-transaction/execute`
- `/api/agentic-transaction/approve`
- `/api/agentic-transaction/state`

## Environment Variables

See [`.env.example`](.env.example) for all supported runtime, Firestore/KV, OTLP telemetry, and optional integration variables. Never commit `.env` or real credentials.
