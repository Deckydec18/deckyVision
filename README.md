# Deckyvision — Drone Photography Portfolio

A cinematic portfolio website for an aspiring drone photographer building experience and offering affordable rates. Built with Next.js 16, TypeScript, and Tailwind CSS.

![Drone Portfolio](https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=80&auto=format&fit=crop)

## ✨ Features

- 🎬 **Cinematic Hero** — Full-screen video background with elegant animations
- 📸 **Gallery System** — Organized galleries with category filtering and lightbox viewer
- 🎛️ **Custom Video Player** — Seek bar with buffered range, ±10s skip, volume, fullscreen, keyboard shortcuts
- 🔒 **Private Client Galleries** — Password-protected galleries for private sessions
- ⬇️ **Client Downloads** — Per-clip download buttons plus "Download all" (ZIP or staggered)
- 📱 **Fully Responsive** — Optimized for all devices
- ♿ **Accessible** — Keyboard navigation, reduced motion support, WCAG AA contrast
- 🚀 **Static Export** — Deploys to GitHub Pages with zero server costs
- 🎨 **Premium Design** — Dark cinematic theme with gold accents
- ⚡ **Fast Performance** — Static generation, optimized fonts, lazy loading
- 📧 **Working Contact Form** — Opens email client with pre-filled message
- 📝 **Visual CMS** — Manage galleries and clients through Decap CMS (no coding required)

## 📝 Content Management

This site includes **Decap CMS** for easy content management:

- **Admin URL**: `https://deckyvision.co.uk/admin/`
- **Manage galleries**: Add/edit public galleries and video clips
- **Manage clients**: Create private client galleries with optional passwords
- **Upload images**: Thumbnails are automatically saved to your repository
- **No coding required**: Visual editor for all content

See [ADMIN.md](./ADMIN.md) for detailed setup instructions.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start
```

## 📁 Project Structure

```
drone-portfolio/
├── public/
│   ├── videos/          # Video files (add your clips here)
│   ├── images/          # Thumbnail images
│   ├── og-image.jpg     # Social sharing preview image (add your own)
│   ├── robots.txt       # Search engine directives
│   └── sitemap.xml      # XML sitemap
├── src/
│   ├── app/             # Next.js pages
│   │   ├── page.tsx     # Home page
│   │   ├── gallery/     # Gallery page
│   │   ├── contact/     # Contact page
│   │   └── client/      # Client portal + private galleries
│   ├── components/      # React components
│   ├── data/            # Gallery data & site config
│   ├── lib/             # Utilities
│   └── types/           # TypeScript types
├── scripts/
│   └── upload.mjs       # CLI tool to add clips
└── .github/
    └── workflows/
        └── deploy.yml   # GitHub Pages deployment
```

## 🎥 Adding Your Videos

### Method 1: Upload Script (Recommended)

```bash
# Add a clip to a gallery
node scripts/upload.mjs \
  --gallery "scottish-coastline" \
  --title "Sunset Over the Bay" \
  --video ./my-footage.mp4 \
  --location "Ayr, Scotland" \
  --duration "1:30" \
  --desc "Golden hour flyover of the coastline" \
  --thumb ./thumbnail.jpg
```

### Method 2: Manual

1. Place your video file in `public/videos/` (or host it — see [VIDEO-HOSTING.md](./VIDEO-HOSTING.md))
2. Edit `src/data/galleries/<gallery-id>.json` to add a new clip entry
3. Add the clip to that gallery's `clips` array

> ⚠️ `scripts/upload.mjs` still targets the old `src/data/galleries.ts` layout and no
> longer matches the JSON data files — use the CMS or edit the JSON directly for now.

### Hero Video

Replace `public/videos/hero-reel.mp4` with your best drone footage (15-30 second loop recommended). The site will show a beautiful gradient fallback until you add your video.

## 🔒 Private Client Galleries

Create password-protected galleries for clients:

1. Create `src/data/client-galleries/<slug>.json` and list it in `src/data/client-index.ts`
2. Give the gallery a unique `slug` and (optionally) a `password`
3. Share the link: `yoursite.com/client/{slug}`
4. Client enters the password to access their gallery

Demo: Visit `/client/demo-session-2024` with password `demo2024`

> The password is checked in the browser and ships in the static bundle — a speed bump,
> not a lock. See [VIDEO-HOSTING.md](./VIDEO-HOSTING.md) for private delivery options.

## ⬇️ Client Downloads

Add a `downloadUrl` to any clip and the download buttons appear automatically:

- **Per clip** — icon on the gallery card (always visible on touch, on hover with a
  mouse) and inside the player.
- **Per gallery** — *Download all* in the gallery header. It uses `downloadAllUrl`
  (a ZIP) when set, otherwise starts each clip's `downloadUrl` one after another.

```jsonc
{
  "slug": "sara-omrani",
  "downloadAllUrl": "https://cdn.example.com/sara/sara-all.zip",
  "clips": [
    {
      "videoUrl": "https://cdn.example.com/sara/aerial-session.mp4",
      "downloadUrl": "https://cdn.example.com/sara/aerial-session.mp4",
      "downloadFilename": "Sara-Omrani-Aerial-Session.mp4"
    }
  ]
}
```

Cross-origin files only *save* when the host sends `Content-Disposition: attachment`;
otherwise the browser opens them in a tab. Same-origin files (`/videos/x.mp4`) always
save in place. Details and hosting options: [VIDEO-HOSTING.md](./VIDEO-HOSTING.md).

## 🎛️ Video Player

Vimeo clips play through a custom control bar (Vimeo's own chrome is disabled):

- Drag or click the seek bar; buffered range is shown in grey
- Play/pause, ±10 s skip, volume + mute, fullscreen
- Keyboard: `Space`/`K` play-pause, `←`/`→` skip 5 s, `↑`/`↓` volume, `M` mute,
  `F` fullscreen, `Home`/`End` jump, `Esc` close
- Controls fade out during playback and return on any movement

Non-Vimeo `videoUrl`s use the browser's native `<video controls>` player.

## 🌐 Deploying to GitHub Pages

### Step 1: Create a GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit - Deckyvision drone portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under "Build and deployment", set **Source** to **GitHub Actions**
3. The included workflow (`.github/workflows/deploy.yml`) will automatically build and deploy on every push to `main`

### Step 3: Custom Domain (Optional)

1. In GitHub Pages settings, add your custom domain
2. Create a `CNAME` file in the `public/` folder with your domain
3. Update your DNS settings to point to GitHub Pages

### Step 4: Update Site Config

Edit `src/data/site-config.ts` to customize:
- Site name, tagline, description
- Contact email
- Social media links (Instagram linked)
- About text and services

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:
- `gold` — Primary accent color
- `dark` — Background shades

### Fonts

The site uses:
- **Bebas Neue** — Display/heading font
- **Inter** — Body text font

Fonts are loaded via `next/font` for optimal performance (zero layout shift).

### Content

- **Galleries**: `src/data/galleries/*.json` (registered in `src/data/index.ts`)
- **Client galleries**: `src/data/client-galleries/*.json` (registered in `src/data/client-index.ts`)
- **Site info**: `src/data/site-config.ts`

## 📧 Contact Form

The contact form uses `mailto:` to open the user's email client with a pre-filled message. If no email client is configured, fallback buttons allow direct emailing or copying the email address.

## 🖼️ Social Sharing Image

Add an `og-image.jpg` (1200x630px) to the `public/` folder for social media preview cards when sharing your site.

## 🛠️ Tech Stack

- **Next.js 16** — React framework with App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **React Icons** — Beautiful icon set
- **next/font** — Optimized font loading

## ♿ Accessibility

- Skip-to-content link for keyboard users
- Full keyboard navigation support
- Respects `prefers-reduced-motion`
- WCAG AA color contrast compliance
- Semantic HTML and ARIA labels

## 📄 License

MIT — Use freely for your own portfolio!
