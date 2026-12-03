# CareHub Global – WHO Health Hub, Hospitals & AI Medical Guide

An international, bilingual (English & Urdu) healthcare awareness, global hospital directory, psychological disorders guide, lab report checker, vitals tracker, clinical nutrition, and AI medical guidance platform aligned with WHO, CDC, and NHS clinical standards.

## Key Features
- **Global Hospital Directory**: 50 verified leading hospitals across 11 global countries (United States, United Kingdom, Canada, Germany, Switzerland, United Arab Emirates, Saudi Arabia, Singapore, Australia, Japan, and Pakistan) with country/city/specialty/emergency filters and local emergency hotline badges.
- **Psychological Disorders Encyclopedia**: Dedicated guides for OCD, Autism Spectrum Disorder (ASD), ADHD, Schizophrenia, Major Depressive Disorder, and Generalized Anxiety Disorder covering definitions, causes, signs, treatments, and crisis helplines.
- **AI Medical Consultant**: Multi-turn WHO-aligned consultation powered by Gemini API with structured clinical guidance fallback.
- **WHO Vitals & Health Dashboard**: Track blood pressure, fasting/post-meal blood glucose, weight, heart rate, steps, and hydration with WHO range indicators.
- **Self-Care & Clinical Tools**: Lab report checker (CBC, HbA1c, Lipid Profile, LFT, RFT), BMI & Calorie calculator, First Aid emergency guide, Skincare routines, Clinical nutrition plans, and Daily fitness/stress relief routines.
- **International SEO & Google Search Console Ready**: Dynamic route-level meta titles, descriptions, high-intent global health keywords, canonical URLs, OpenGraph/Twitter cards, JSON-LD Schema.org structured data, `/sitemap.xml`, and `/robots.txt` automatically rewritten to your live deployment domain.

## Local Development
```bash
npm install
cp .env.example .env
# Optionally set GEMINI_API_KEY in .env for live Gemini AI medical responses
npm run dev
```

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: CareHub Global WHO Health Portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Deploy to Vercel
1. Go to [Vercel](https://vercel.com) and import your GitHub repository.
2. Vercel auto-detects **Vite** (`npm run build` -> `dist`) and automatically deploys `/api/*.ts` serverless functions (`vercel.json` is pre-configured).
3. *(Optional)* Add `GEMINI_API_KEY` in **Project Settings -> Environment Variables** for live Gemini AI consultation responses (WHO clinical fallback works automatically even without a key).
4. *(Optional)* Add `SITE_URL` if using a custom domain, or let Vercel's `VERCEL_PROJECT_PRODUCTION_URL` auto-configure your canonical tags, `/sitemap.xml`, and `/robots.txt` at build time.
5. After deployment, submit `https://YOUR_DOMAIN/sitemap.xml` inside **Google Search Console -> Sitemaps**.
