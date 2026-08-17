<p align="center">
  <img src="frontend/dashboard/public/logo.svg" width="100" alt="InsightBoard logo" />
</p>

<h1 align="center">InsightBoard</h1>
<p align="center"><b>A self-hosted product analytics platform: a tracking SDK, an event pipeline, and a dashboard.</b></p>

<p align="center">
  <img alt="Backend" src="https://img.shields.io/badge/backend-FastAPI-009688?logo=fastapi&logoColor=white">
  <img alt="Frontend" src="https://img.shields.io/badge/dashboard-React%20%2B%20TypeScript-61DAFB?logo=react&logoColor=white">
  <img alt="Analytics" src="https://img.shields.io/badge/analytics-ClickHouse-FFCC01?logo=clickhouse&logoColor=black">
  <img alt="SDK" src="https://img.shields.io/badge/sdk-TypeScript-3178C6?logo=typescript&logoColor=white">
</p>

InsightBoard is a Mixpanel/Amplitude-style product analytics stack you run
yourself: drop the JS SDK into a web app, events flow through a FastAPI
ingestion API and Kafka into ClickHouse, and a React dashboard turns that
into event trends, retention funnels, session heatmaps, and custom boards.

## Features

- **Event ingestion API**: JWT-authenticated, Redis-backed sliding-window
  rate limiting, batches published to Kafka.
- **JS/TS tracking SDK**: batches events client-side, buffers to
  `localStorage` when offline, flushes on an interval.
- **Streaming aggregation**: a Kafka consumer batches events into
  ClickHouse (`MergeTree`/`SummingMergeTree` tables, partitioned by month)
  and rolls up hourly/daily aggregates for fast dashboard queries.
- **Dashboard**: event trends, a funnel builder, session heatmaps, a
  drag-and-drop custom dashboard builder, and a live event feed, all in
  React + TypeScript + Tailwind.

## Architecture

```mermaid
flowchart LR
    APP[Your web app] -->|track events| SDK[InsightBoard JS SDK]
    SDK -->|batched POST /track| API

    subgraph API["Ingestion API (FastAPI)"]
        AUTH[JWT auth]
        RATE[Redis rate limiter]
    end

    API -->|events| KAFKA[(Kafka)]
    KAFKA --> AGG[Aggregator\nbatch consumer]
    AGG -->|raw + rollups| CH[(ClickHouse)]

    DASH[React Dashboard] -->|queries| CH
    DASH -->|auth| API
```

## Quickstart

```bash
git clone https://github.com/Heet852003/InsightBoard.git
cd InsightBoard
docker compose up -d
```

Or run each piece directly:

```bash
# Ingestion API
cd backend/api
pip install -r requirements.txt
uvicorn app.main:app --reload

# Aggregator (separate terminal)
cd backend/aggregator
pip install -r requirements.txt
python app/main.py

# Dashboard (separate terminal)
cd frontend/dashboard
npm install
npm start
```

Prerequisites: Node 16+, Python 3.9+, PostgreSQL, Kafka, Redis, ClickHouse
(or just use `docker compose up -d`).

## Using the SDK

```ts
import InsightBoard from "insightboard-sdk";

const ib = new InsightBoard({ apiKey: "YOUR_KEY", apiUrl: "https://your-api/track" });
ib.init("user-123");

ib.track("signed_up", { plan: "pro" });
```

Events are queued client-side and flushed every 5 seconds (configurable),
so calling `track` never blocks the caller on a network round trip.

## Repository layout

```
backend/api/          FastAPI ingestion API: auth, rate limiting, Kafka producer
backend/aggregator/    Kafka consumer that batches events into ClickHouse
frontend/dashboard/    React + TypeScript dashboard
sdk/js/                TypeScript client SDK (published as insightboard-sdk)
```

## License

MIT. See [LICENSE](LICENSE) for details.