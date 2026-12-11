# Content Management System

This site uses **Decap CMS** (formerly Netlify CMS) for easy content management without touching code.

## Access the Admin Interface

Visit: **https://deckyvision.co.uk/admin/**

## What You Can Manage

### Public Galleries
- Create new gallery collections (Toronto, Scottish Coastline, etc.)
- Add video clips with Vimeo URLs
- Upload thumbnails
- Set gallery metadata (title, description, category, featured status)

### Client Galleries
- Create private client galleries
- Set optional passwords (leave empty for link-only access)
- Manage client video content
- Add download links per clip, or one ZIP for the whole gallery
- Control access via unique URLs

## Workflow

1. **Login with GitHub** - Use your GitHub account to authenticate
2. **Edit Content** - Use the visual editor to add/modify galleries
3. **Save** - Changes create a commit in your repository
4. **Deploy** - GitHub Actions rebuilds the site and publishes it to GitHub Pages

## Adding a New Client

1. Go to **Client Galleries** in the admin
2. Click **New Client Gallery**
3. Fill in:
   - **ID**: Unique identifier (e.g., `john-smith`)
   - **Slug**: URL-friendly name (e.g., `john-smith`) → becomes `/client/john-smith`
   - **Client Name**: Display name
   - **Password**: Leave empty for open access, or set a password
   - **Shoot Date**: When the session took place
   - **Cover Image**: Upload a thumbnail
4. Add video clips with Vimeo URLs
5. (Optional) Add **Download All URL** — a ZIP with every clip — and a **Download URL**
   per clip so the client gets download buttons
6. Click **Publish**

## Adding a New Public Gallery

1. Go to **Public Galleries** in the admin
2. Click **New Gallery**
3. Fill in gallery details
4. Add video clips
5. Set as **Featured** if you want it on the homepage
6. Click **Publish**

## Image Uploads

When you upload images through the CMS:
- They're automatically saved to `/public/images/uploads/`
- Referenced with the path `/images/uploads/filename.jpg`
- Committed directly to your GitHub repository

## Video URLs

For Vimeo videos, use the **player URL** format:
```
https://player.vimeo.com/video/VIDEO_ID
```

You can get this from the Vimeo share/embed options.

Any other URL (an MP4/MOV on your own storage, for example) plays in the browser's
native player instead. See [VIDEO-HOSTING.md](../VIDEO-HOSTING.md) for where to host
large client libraries once Vimeo's 5 GB cap bites.

## Download Links

Two optional fields drive the download buttons — leave them empty and no button shows:

| Field | Where | Effect |
| --- | --- | --- |
| **Download URL** | each clip | Download icon on the card and in the player |
| **Download All URL** | client gallery | One-click ZIP for the whole gallery; without it, *Download all* starts each clip in turn |

Notes:

- Use a **direct file link** (`…/clip.mp4`, `…/gallery.zip`) for a real save. Your host
  must send `Content-Disposition: attachment`, otherwise the browser plays the file in a
  new tab instead of downloading it.
- A page link (Vimeo, Drive, Dropbox) also works — it simply opens in a new tab.
- Gallery passwords are checked in the browser, so download URLs are only as private as
  the files themselves. Use expiring/signed links for sensitive client footage.

## Technical Details

- **CMS Location**: `/public/admin/`
- **Config**: `/public/admin/config.yml`
- **Data Storage**: `/src/data/galleries/*.json` and `/src/data/client-galleries/*.json`
- **Backend**: GitHub (content stored in your repository)
- **Auth**: GitHub OAuth via Netlify's OAuth service — **see the warning below**

## First-Time Setup

> **⚠️ Admin login is currently broken on GitHub Pages.**
>
> This site was migrated back from Netlify to GitHub Pages. Decap's GitHub
> backend can only authenticate through an external OAuth service, and the
> config in `public/admin/config.yml` still points at Netlify's
> (`base_url: https://api.netlify.com`), which only issues tokens for sites
> hosted on Netlify. Public site pages work fine; `/admin/` login does not.
> A replacement auth option must be chosen and configured before the CMS is
> usable again. The steps below describe the previous Netlify setup and are
> kept for reference only.

The CMS logged in with **GitHub**, using Netlify's OAuth service. That needed a
GitHub OAuth App to be connected to the Netlify site (one-time setup):

1. **Create a GitHub OAuth App**
   - On GitHub go to **Settings → Developer settings → OAuth Apps → New OAuth App**
   - **Application name**: `Deckyvision CMS` (anything you like)
   - **Homepage URL**: `https://deckyvision.co.uk`
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
   - Click **Register application**, then **Generate a new client secret**
   - Keep the **Client ID** and **Client Secret** handy

2. **Install it on Netlify**
   - In Netlify, open Manage and search for 'OAuth'
   - Choose **Install provider** → **GitHub**
   - Paste the Client ID and Client Secret and save

3. **Log in**
   - Visit `/admin/`, click **Login with GitHub** and approve access
   - Your GitHub account needs write access to `Deckydec18/deckyVision`

> Netlify Identity and Git Gateway are **not** used by this setup.

## Support

For issues or questions:
- Check the [Decap CMS documentation](https://decapcms.org/)
- Review the config at `/public/admin/config.yml`
- Check GitHub commits for recent changes
