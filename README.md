# Tweakbooks Bookstore Website

A production-grade, responsive, professional web application built for **Tweakbooks**, a legacy physical bookstore located in **Bardoli, Gujarat, India**, established in **1996** by owner **Magan Lal**. The website functions as both a modern marketing landing page and a lightweight e-commerce/service platform.

---

## 🚀 Key Features

1. **E-Commerce & Retail Shop (`/shop`)** — Interactive catalog allowing users to buy curated books across 4 categories: Fanfiction, Manga, Educational, and Biography. Includes real-time search, sorting, and multi-facet filtering.
2. **Book Rental Service (`/rent` & `/shop/[slug]`)** — Flexible daily book rentals starting from ₹8/day, featuring an interactive rental price estimator and duration selectors (7, 14, and 30-day packages).
3. **Sell-Back Program (`/sell`)** — Recycling program allowing customers to sell read books back to Magan Lal. Includes an interactive request submission form and condition descriptions.
4. **Refurbished Book Spotlight** — Dedicated carousel/highlight sections promoting rebound, restored pre-loved books at up to 60% savings.
5. **Book Wikipedia (`/wiki` & `/wiki/[slug]`)** — Search-first encyclopedia of literature and manga, linking series guides (e.g. One Piece volumes) and author biographies back to in-stock store items.
6. **Admin Dashboard (`/admin`)** — Protected dashboard for Magan Lal to check store analytics (gross sales, active rentals, pending buybacks), perform CRUD on catalog listings, review sell requests (approving automatically spawns refurbished listings), and log rental returns.
7. **Mobile-First Responsiveness** — Optimized views from 360px up, featuring a sticky bottom navigation bar (Home, Shop, Wiki, Cart, Call Now) and thumb-reachable touch targets.
8. **Structured SEO** — Dynamic page meta configurations and embedded JSON-LD scripts for both `BookStore` (LocalBusiness) and `Book` schema properties.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 14+ (16.2 App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (vanilla HSL variables for Burgundy, Gold, and Cream themes)
- **Icons:** Lucide React & custom SVGs
- **State Management:** Zustand (cart & rental storage)
- **Database & ORM:** PostgreSQL + Prisma ORM (v6.19)
- **Local Fallback Engine:** Custom Node.js file-based database client (`src/lib/db.ts`) which automatically falls back to an in-memory/JSON-file database (`prisma/db-state.json`) if no live database connection is configured. Allows full CRUD testing with zero configuration.

---

## ⚙️ Local Development Setup

### Prerequisites
- Node.js version `v20.0.0` or higher
- npm version `v10.0.0` or higher

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client
```bash
npx prisma generate
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 🔒 Admin Dashboard Access

To access the protected admin panel, navigate to `/admin`.
- **Admin Email:** `admin@tweakbooks.com`
- **Admin Password:** `adminpassword123`

*(These mock credentials are pre-filled on the login screen for testing convenience).*

---

## 🗄️ Database & Environment Variables

Copy the configuration template to create your local env:
```bash
cp .env.example .env.local
```

### Connecting a Live PostgreSQL Database (e.g. Supabase or Neon)
If you decide to deploy with a live SQL database:
1. Configure `DATABASE_URL` in `.env.local` to point to your live PostgreSQL database.
2. Run database migrations and seed the data:
   ```bash
   npx prisma db push
   npx ts-node prisma/seed.ts
   ```

If no `DATABASE_URL` is configured, the application operates out-of-the-box using the local fallback engine, writing state updates directly to `prisma/db-state.json`.

---

## ☁️ Vercel Deployment

1. Initialize a git repository and push to GitHub/GitLab.
2. Connect your repository to [Vercel](https://vercel.com).
3. Set the following Environment Variables in the Vercel project settings:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `NEXTAUTH_SECRET`: A secure random string (e.g. `openssl rand -base64 32`).
   - `NEXTAUTH_URL`: Your production domain URL (e.g., `https://your-domain.vercel.app`).
4. Click **Deploy**. Vercel will build and package your Next.js application with optimized SSR routes.
