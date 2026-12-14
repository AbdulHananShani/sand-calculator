# Sand Calculator

Free US-focused sand calculators (cubic yards, US tons, 50 lb bags) plus SEO guides.
Live at https://www.sandcalculator.online — Next.js on Vercel, blog posts in Supabase,
images on Cloudinary.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Environment variables (Vercel → Settings → Environment Variables)

See `.env.example`. Important security notes:

- `ADMIN_PASSWORD` is **server-side only**. Never use a `NEXT_PUBLIC_` password:
  anything prefixed `NEXT_PUBLIC_` is shipped to every visitor's browser.
  Set a new strong password and delete any old `NEXT_PUBLIC_ADMIN_PASSWORD`.
- `ADMIN_API_TOKEN` is a long random token for authorized automation.
  Blog create/update/delete and image upload require either an admin
  session cookie (from `/admin` login) or `Authorization: Bearer <token>`.
- `SUPABASE_SERVICE_ROLE_KEY` and `CLOUDINARY_API_SECRET` are server secrets.
  Never commit real values; `.env.local` is gitignored.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (e.g. `G-XXXXXXX`) and
  `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (e.g. `ca-pub-...`) enable Google
  Analytics / AdSense when set. These IDs are public by design. GA4 is wired in production (measurement ID set in Vercel).

## Blog publishing API

```bash
curl -X POST https://www.sandcalculator.online/api/blogs \
  -H "Authorization: Bearer $ADMIN_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"...","excerpt":"...","content":"<h2>...</h2><p>...</p>",
       "author":"Sand Calculator Team","category":"Guides",
       "faqs":[{"question":"...","answer":"..."}]}'
```

Posts render server-side at `/blog/<slug>` and are included in `/sitemap.xml`
automatically.

## Deploy

Pushing to `main` on GitHub auto-deploys via Vercel. Set environment
variables in Vercel **before** deploying changes that depend on them
(especially `ADMIN_PASSWORD`, or admin login will be locked).
