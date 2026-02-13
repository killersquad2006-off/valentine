# 💕 Valentine's Interactive Website

A romantic, interactive scrapbook website celebrating your love story — with cinematic animations, particle effects, a vinyl music player, and a beautiful pastel aesthetic.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)

---

## ✨ Features

### 🏠 Home Page
- **Cinematic Intro Movie** — Animated scrapbook pages with tap-to-continue
- **Hero Section** — Polaroid-framed couple photos with floating animations
- **Live Countdown Timer** — Tracks relationship milestones (days, hours, minutes, seconds)
- **"Will you be my Valentine?"** — Interactive question with a playful runaway NO button
- **Celebration Overlay** — Confetti burst + animated 3D heart on accepting
- **Love Letter Popup** — Typewriter-reveal love letter with unlock interaction

### 📅 Timeline
- **Desktop**: Vertical alternating roadmap with heart connectors
- **Mobile**: Scroll-through scrapbook story cards

### 🎵 Songs
- **Vinyl Record Player** — Spinning vinyl with album art
- **Audio Player** — Play/pause, progress bar, waveform visualization
- **Voice Messages** — Dedicated section for personal voice notes

### 📸 Gallery
- **Desktop**: Masonry grid collage with Polaroid frames
- **Mobile**: Swipeable vertical album
- **Lightbox** — Full-screen view with next/prev navigation

### ✨ Effects
- **Particle Systems** — Floating hearts, petals, and fireflies
- **Cursor Trail** — Heart trail on desktop, sparkle on mobile tap
- **Secret Easter Egg** — Hidden heart with a special message

---

## 🛠️ Tech Stack

| Category       | Technology                            |
|---------------|---------------------------------------|
| **Framework** | Next.js 16 (App Router)              |
| **Language**  | TypeScript 5                          |
| **UI**        | React 19                              |
| **Styling**   | Tailwind CSS 4 + PostCSS              |
| **Animations**| Framer Motion 12 + GSAP 3             |
| **3D**        | React Three Fiber / Drei (desktop)    |
| **Fonts**     | Cormorant Garamond, Poppins, Dancing Script, Alex Brush (Google Fonts) |
| **Deploy**    | Vercel                                |

---

## 📁 Project Structure

```
valentine-website/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (fonts, nav, metadata)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles + Tailwind theme
│   ├── gallery/page.tsx        # Gallery page
│   ├── songs/page.tsx          # Songs page
│   └── timeline/page.tsx       # Timeline page
│
├── components/                 # React components (20 total)
│   ├── navigation/             # NavWrapper, DesktopNav, MobileNav
│   ├── intro/                  # IntroMovie
│   ├── home/                   # HeroSection, CountdownTimer, ValentineQuestion,
│   │                           #   CelebrationOverlay, LoveLetterPopup, LoveLetterUnlock
│   ├── timeline/               # MilestoneCard
│   ├── songs/                  # VinylPlayer, AudioPlayer
│   ├── gallery/                # Lightbox
│   ├── effects/                # ParticleSystem, CursorTrail
│   ├── ui/                     # HeartButton, PolaroidFrame, ScrapbookCard
│   └── easter-egg/             # SecretHeart
│
├── data/                       # Content data
│   ├── timeline.ts             # Relationship milestones
│   ├── songs.ts                # Songs & voice messages
│   └── gallery.ts              # Gallery items
│
├── hooks/                      # Custom React hooks
│   ├── useAudio.ts             # Audio playback hook
│   └── useMediaQuery.ts        # Responsive breakpoint hook
│
├── lib/                        # Utilities & configuration
│   ├── constants.ts            # Colors, nav items, relationship date
│   └── fonts.ts                # Google Fonts configuration
│
├── public/                     # Static assets
│   ├── images/                 # Couple photos, gallery, timeline, song covers
│   ├── audio/                  # Songs (song1-3.mp3) + voice messages (voice1-2.mp3)
│   └── PLACEHOLDER_GUIDE.md    # Guide for replacing placeholder images
│
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind theme (colors, animations, fonts)
├── postcss.config.mjs          # PostCSS with Tailwind plugin
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies & scripts
```

---

## 📦 Installation

### Prerequisites

- **Node.js** ≥ 18.18 (required by Next.js 16)
- **npm** ≥ 9 (comes with Node.js)
- **Git** (for version control & Vercel deployment)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/valentine-website.git
cd valentine-website

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Customization

### Your Content

| What to customize               | File                                     |
|---------------------------------|------------------------------------------|
| Relationship start date         | `lib/constants.ts`                       |
| Timeline milestones & dates     | `data/timeline.ts`                       |
| Songs, artists & dedications    | `data/songs.ts`                          |
| Gallery photo captions          | `data/gallery.ts`                        |
| Love letter text                | `components/home/LoveLetterUnlock.tsx`   |

### Your Media

Replace the placeholder files in `public/` with your own (see `public/PLACEHOLDER_GUIDE.md`):

| Media                      | Path                            | Notes                    |
|----------------------------|---------------------------------|--------------------------|
| Couple photos (hero)       | `public/images/couple-1.jpg`, `couple-2.jpg` | Min 1200px wide |
| Relationship start photo   | `public/images/relationship-start.jpg` | –                        |
| Timeline photos (×8)       | `public/images/timeline/`       | Named per `data/timeline.ts` |
| Gallery photos (×12)       | `public/images/gallery/`        | `photo1.jpg` – `photo12.jpg` |
| Song covers (×3)           | `public/images/songs/`          | `cover1.jpg` – `cover3.jpg`  |
| Songs (×3)                 | `public/audio/`                 | `song1.mp3` – `song3.mp3` (< 5MB each) |
| Voice messages (×2)        | `public/audio/`                 | `voice1.mp3`, `voice2.mp3`            |

### Theme

- **Colors**: Edit `tailwind.config.ts` → `theme.extend.colors`
- **Fonts**: Edit `lib/fonts.ts` to use different Google Fonts
- **Animations**: Edit `tailwind.config.ts` → `theme.extend.animation`

---

## 🚀 Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/valentine-website.git
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub.

3. **Click "Add New..." → "Project"**.

4. **Import your GitHub repository** (`valentine-website`).

5. **Configure the project** — Vercel auto-detects Next.js. You don't need to change any settings:
   - **Framework Preset**: Next.js *(auto-detected)*
   - **Build Command**: `next build` *(default)*
   - **Output Directory**: `.next` *(default)*
   - **Install Command**: `npm install` *(default)*
   - **No environment variables required**

6. **Click "Deploy"** — Vercel will install dependencies, build the project, and deploy it. Your site will be live at `https://<your-project>.vercel.app` within ~1 minute.

7. **(Optional) Add a custom domain**:
   - Go to **Project Settings → Domains**
   - Add your domain (e.g., `valentine.yourdomain.com`)
   - Follow Vercel's DNS instructions

### Option 2: Deploy via Vercel CLI

```bash
# 1. Install the Vercel CLI globally
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy (follow the interactive prompts)
vercel

# 4. Deploy to production
vercel --prod
```

### Option 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/<your-username>/valentine-website)

> Replace `<your-username>` with your GitHub username.

### After Deploying

- **Automatic deployments**: Every push to `main` triggers a new deployment
- **Preview deployments**: Every pull request gets a unique preview URL
- **Rollbacks**: One-click rollback to any previous deployment from the Vercel dashboard
- **Analytics**: Enable Vercel Analytics in Project Settings for traffic insights

---

## 🧑‍💻 Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Serve the production build locally
npm run lint     # Run ESLint
```

---

## 📱 Responsive Design

| Breakpoint | Navigation  | Layout                                 |
|------------|------------|----------------------------------------|
| Mobile     | Bottom floating nav | Stacked cards, swipe gestures, sparkle taps |
| Desktop    | Top cinematic nav | Side-by-side layouts, hover effects, 3D heart |

---

## ⚡ Performance

- Lazy loading for images
- GPU-accelerated CSS and Framer Motion animations
- Battery-efficient particle systems
- Reduced-motion media query support
- Google Fonts with `display: swap` for zero flash of invisible text

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm install` fails | Ensure Node.js ≥ 18.18. Run `node -v` to check. |
| Fonts not loading | Clear your browser cache; Google Fonts need internet access. |
| Images not showing | Verify image files exist at the paths in `data/*.ts`. |
| Audio not playing | Most browsers require a user gesture before audio plays. Click the play button. |
| Build errors with Three.js | Three.js is only imported on the client side. If SSR errors appear, ensure components using Three.js have `'use client'` at the top. |
| Vercel deploy fails | Check the build logs in the Vercel dashboard. Common fix: ensure `package-lock.json` is committed. |

---

## 📄 License

This is a personal project template. Feel free to use and customize it for your own romantic website!

---

<p align="center">Made with 💕 for someone special</p>
