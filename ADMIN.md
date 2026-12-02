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
- Control access via unique URLs

## Workflow

1. **Login with GitHub** - Use your GitHub account to authenticate
2. **Edit Content** - Use the visual editor to add/modify galleries
3. **Save** - Changes create a commit in your repository
4. **Deploy** - GitHub Pages automatically rebuilds the site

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
5. Click **Publish**

## Adding a New Public Gallery

1. Go to **Public Galleries** in the admin
2. Click **New Gallery**
3. Fill in gallery details
4. Add video clips
5. Set as **Featured** if you want it on the homepage
6. Click **Publish**

## Image Uploads

When you upload images through the CMS:
- They're automatically saved to `/public/images/thumbnails/`
- Referenced with the path `/images/thumbnails/filename.jpg`
- Committed directly to your GitHub repository

## Video URLs

For Vimeo videos, use the **player URL** format:
```
https://player.vimeo.com/video/VIDEO_ID
```

You can get this from the Vimeo share/embed options.

## Technical Details

- **CMS Location**: `/public/admin/`
- **Config**: `/public/admin/config.yml`
- **Data Storage**: `/src/data/galleries/*.json` and `/src/data/client-galleries/*.json`
- **Backend**: GitHub (content stored in your repository)
- **Auth**: GitHub OAuth via Netlify

## First-Time Setup

If this is your first time using the CMS, you'll need to:

1. **Enable Netlify Identity** (one-time setup):
   - Go to [Netlify](https://app.netlify.com/)
   - Connect your GitHub repository
   - Enable Identity service
   - Enable Git Gateway

2. **Invite yourself**:
   - In Netlify Identity, invite your email
   - Accept the invitation
   - You can now login at `/admin/`

## Support

For issues or questions:
- Check the [Decap CMS documentation](https://decapcms.org/)
- Review the config at `/public/admin/config.yml`
- Check GitHub commits for recent changes
