# Deckyvision — Drone Photography Portfolio

A cinematic portfolio website for an aspiring drone photographer building experience and offering affordable rates. Built with Next.js 16, TypeScript, and Tailwind CSS.

![Drone Portfolio](https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=80&auto=format&fit=crop)

## ✨ Features

- 🎬 **Cinematic Hero** — Full-screen video background with elegant animations
- 📸 **Gallery System** — Organized galleries with category filtering and lightbox viewer
- 🔒 **Private Client Galleries** — Password-protected galleries for private sessions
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

1. Place your video file in `public/videos/`
2. Edit `src/data/galleries.ts` to add a new clip entry
3. Add the clip to the appropriate gallery's `clips` array

### Hero Video

Replace `public/videos/hero-reel.mp4` with your best drone footage (15-30 second loop recommended). The site will show a beautiful gradient fallback until you add your video.

## 🔒 Private Client Galleries

Create password-protected galleries for clients:

1. Edit `src/data/client-galleries.ts`
2. Add a new gallery with a unique `slug` and `password`
3. Share the link: `yoursite.com/client/{slug}`
4. Client enters the password to access their gallery

Demo: Visit `/client/demo-session-2024` with password `demo2024`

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

- **Galleries**: `src/data/galleries.ts`
- **Client galleries**: `src/data/client-galleries.ts`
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
