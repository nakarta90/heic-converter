# Deployment Instructions

## Quick Deploy (3 commands)

```bash
cd "/Users/jp/Documents/Claude/Projects/HEIC converter"
npm install
vercel
```

Vercel will ask:
- Set up and deploy? → **Y**
- Which scope? → Select your team
- Link to existing project? → **N**
- Project name? → `heic-converter` (or whatever you prefer)
- Directory? → `./`
- Override settings? → **N**

## Set Environment Variable

After the first deploy, add your ConvertAPI token:

```bash
vercel env add CONVERTAPI_TOKEN
```

When prompted, paste your ConvertAPI secret/token and select all environments (Production, Preview, Development).

**Important:** The JWT token you provided earlier is short-lived (~1 hour). For production, use your ConvertAPI **API Secret** from https://www.convertapi.com/a/auth — it looks like `secret_XXXXXXX` and doesn't expire.

## Deploy to Production

```bash
vercel --prod
```

## After Deployment

1. Update `SITE_URL` in `src/lib/constants.ts` to match your actual Vercel URL
2. Add a custom domain in Vercel dashboard if desired
3. Redeploy after the URL change: `vercel --prod`
