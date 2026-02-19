# v0 Landing Pages Router

**Spin up v0 landing pages and instantly serve them under your domain. No redeployment required.**

This is a lightweight routing layer that lets marketing teams create landing pages in [v0.dev](https://v0.dev), deploy them independently, and serve them under your main domain (e.g., `yourdomain.com/lp/campaign-name`) without touching your main codebase.

## Features

- **Instant routing** — Register a new page and it's live immediately
- **No redeploys** — Your main project never needs to be redeployed for new pages
- **Edge-powered** — Middleware runs on Vercel Edge Functions with ~1ms latency
- **Admin dashboard** — Visual UI for managing landing pages (no curl required)
- **API access** — Programmatic CRUD for automation workflows
- **Demo mode** — Works locally without any external services

## Quick Start

### Option 1: Deploy This Project

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/v0-landing-pages-router)

1. Click the button above to deploy
2. Add your Upstash Redis credentials (or skip for demo mode)
3. Start registering landing pages at `/`

### Option 2: Add to Your Existing Vercel Project

Copy these files into your existing Next.js project:

```
middleware.ts                    # Root level
src/lib/kv.ts                   # Redis client with demo fallback
src/app/api/lp/route.ts         # CRUD API
src/app/api/lp/lookup/route.ts  # Lookup API for middleware
```

Install the dependency:

```bash
npm install @upstash/redis
```

Add environment variables to your Vercel project:

```
UPSTASH_REDIS_REST_URL=your-redis-url
UPSTASH_REDIS_REST_TOKEN=your-redis-token
LP_ADMIN_TOKEN=your-secret-token
```

That's it. Your existing routes are unaffected — only `/lp/*` paths are handled by this system.

## How It Works

```
┌──────────────────────────────────────────────────────────────────┐
│                         Your Domain                               │
│                      (yourdomain.com)                             │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│   Request: /lp/campaign-x                                         │
│              │                                                    │
│              ▼                                                    │
│   ┌─────────────────────┐                                         │
│   │     Middleware      │  ◄── Runs on Vercel Edge (~1ms)         │
│   │  (edge function)    │                                         │
│   └──────────┬──────────┘                                         │
│              │                                                    │
│              ▼                                                    │
│   ┌─────────────────────┐                                         │
│   │    Upstash Redis    │  ◄── Lookup: lp:campaign-x              │
│   │   (slug → URL map)  │      Returns: https://v0-xxx.vercel.app │
│   └──────────┬──────────┘                                         │
│              │                                                    │
│              ▼                                                    │
│   ┌─────────────────────┐                                         │
│   │      Rewrite        │  ◄── Server-side proxy (invisible)      │
│   │  (reverse proxy)    │                                         │
│   └──────────┬──────────┘                                         │
│              │                                                    │
│              ▼                                                    │
│   ┌─────────────────────┐                                         │
│   │   v0 Deployment     │  ◄── Your landing page                  │
│   │ (v0-xxx.vercel.app) │                                         │
│   └─────────────────────┘                                         │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

1. **Request comes in** to `yourdomain.com/lp/campaign-x`
2. **Middleware intercepts** and looks up `campaign-x` in Redis
3. **Redis returns** the mapped URL (`https://v0-campaign-x.vercel.app`)
4. **Middleware rewrites** the request to that URL (server-side proxy)
5. **User sees** the v0 page but the URL stays as `yourdomain.com/lp/campaign-x`

## Usage

### Via Admin Dashboard

1. Go to your deployed app's root URL (`/`)
2. Click "Add Landing Page"
3. Enter the slug (e.g., `spring-sale`) and v0 URL (e.g., `https://spring-sale-lp.vercel.app`)
4. Click "Register Page"
5. Visit `/lp/spring-sale` — it's live!

### Via API

```bash
# List all pages
curl https://yourdomain.com/api/lp \
  -H "Authorization: Bearer YOUR_LP_ADMIN_TOKEN"

# Register a page
curl -X POST https://yourdomain.com/api/lp \
  -H "Authorization: Bearer YOUR_LP_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"slug": "spring-sale", "url": "https://spring-sale-lp.vercel.app"}'

# Delete a page
curl -X DELETE https://yourdomain.com/api/lp \
  -H "Authorization: Bearer YOUR_LP_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"slug": "spring-sale"}'
```

### Batch Registration Script

For registering multiple pages at once:

```bash
#!/bin/bash
TOKEN="YOUR_LP_ADMIN_TOKEN"
BASE="https://yourdomain.com/api/lp"

declare -A PAGES=(
  ["spring-sale"]="https://spring-sale-lp.vercel.app"
  ["pricing"]="https://pricing-page-v0.vercel.app"
  ["enterprise"]="https://enterprise-demo.vercel.app"
)

for slug in "${!PAGES[@]}"; do
  echo "Registering $slug..."
  curl -s -X POST "$BASE" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"slug\":\"$slug\",\"url\":\"${PAGES[$slug]}\"}"
  echo ""
done
```

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the admin dashboard.

Without Redis credentials, the app runs in **demo mode** with pre-populated sample pages.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `UPSTASH_REDIS_REST_URL` | No* | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | No* | Upstash Redis REST token |
| `LP_ADMIN_TOKEN` | No* | Secret token for API authentication |

*Without Redis credentials, the app runs in **demo mode** with in-memory storage (data resets on each deployment).

## Setting Up Upstash Redis

1. Go to [console.upstash.com](https://console.upstash.com)
2. Create a new Redis database
3. Copy the REST URL and REST Token
4. Add them to your Vercel project's environment variables

Or use the Vercel integration:
1. Go to your Vercel project → Storage
2. Click "Create" → "Upstash Redis"
3. Connect to your project — environment variables are added automatically

## SEO Considerations

### Canonical URLs

Add this to each v0 landing page's `<head>`:

```html
<link rel="canonical" href="https://yourdomain.com/lp/your-slug" />
```

### Block Direct Indexing of .vercel.app URLs

In your v0 project's `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Robots-Tag",
          "value": "noindex"
        }
      ]
    }
  ]
}
```

## Troubleshooting

### Assets not loading

The middleware forwards subpaths (CSS, JS, images) automatically. If assets break:

1. Check the v0 app doesn't use custom `basePath` or `assetPrefix` in `next.config.js`
2. Ensure assets use relative paths (Next.js default)

### CORS issues

Rewrites are server-side, so CORS isn't an issue for page content. However, if your v0 page makes client-side API calls to its own `.vercel.app` domain, those will fail. Solutions:

- Use relative API paths in the v0 app
- Keep landing pages stateless (no API calls)

### Cold starts

Middleware runs on Vercel Edge Functions with near-zero cold start. Redis lookups are ~1ms. Total added latency: negligible.

## Project Structure

```
├── docker-compose.yml         # Local Redis for development
├── src/
│   ├── middleware.ts          # Edge middleware for /lp/* routing
│   ├── app/
│   │   ├── page.tsx           # Homepage with live pages
│   │   ├── admin/
│   │   │   └── page.tsx       # Admin dashboard UI
│   │   ├── layout.tsx         # Root layout
│   │   └── api/
│   │       └── lp/
│   │           ├── route.ts   # CRUD API (list, create, delete)
│   │           └── lookup/
│   │               └── route.ts  # Lookup API for middleware
│   └── lib/
│       └── kv.ts              # Redis client (local + Upstash support)
├── .env.example               # Environment template
└── README.md
```

## License

MIT

---

Built with [Next.js](https://nextjs.org), [Vercel Edge Middleware](https://vercel.com/docs/functions/edge-middleware), and [Upstash Redis](https://upstash.com).
