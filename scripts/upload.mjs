#!/usr/bin/env node

/**
 * Upload Script — Add new clips to your drone portfolio
 *
 * Usage:
 *   node scripts/upload.mjs --gallery "coastal-escapes" --title "Sunset Flyover" --video ./my-clip.mp4 --location "Malibu"
 *
 * This script:
 *   1. Copies your video file to the public/videos/ directory
 *   2. Prompts you for a thumbnail image (or uses a placeholder)
 *   3. Updates the gallery data file with the new clip entry
 *
 * Options:
 *   --gallery   Gallery ID to add the clip to (required)
 *   --title     Clip title (required)
 *   --video     Path to the video file (required)
 *   --thumb     Path to thumbnail image (optional)
 *   --location  Location name (optional)
 *   --duration  Clip duration e.g. "1:30" (optional, defaults to "0:00")
 *   --desc      Clip description (optional)
 *   --client    Add to client galleries instead (optional, flag)
 *   --slug      Client gallery slug (required if --client)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Parse CLI arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const parsed = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) {
      const key = args[i].slice(2);
      if (args[i + 1] && !args[i + 1].startsWith('--')) {
        parsed[key] = args[++i];
      } else {
        parsed[key] = true;
      }
    }
  }
  return parsed;
}

const args = parseArgs();

// Validate required args
if (!args.gallery && !args.client) {
  console.error('❌ Error: --gallery <id> is required (or use --client --slug <slug>)');
  process.exit(1);
}
if (!args.title) {
  console.error('❌ Error: --title <title> is required');
  process.exit(1);
}
if (!args.video) {
  console.error('❌ Error: --video <path> is required');
  process.exit(1);
}

// Resolve paths
const videoSource = path.resolve(args.video);
if (!fs.existsSync(videoSource)) {
  console.error(`❌ Video file not found: ${videoSource}`);
  process.exit(1);
}

// Generate clip ID
const clipId = args.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Generate video filename
const ext = path.extname(videoSource);
const videoFilename = `${clipId}${ext}`;
const videoDest = path.join(ROOT, 'public', 'videos', videoFilename);

// Ensure videos directory exists
const videosDir = path.join(ROOT, 'public', 'videos');
if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}

// Copy video file
console.log(`📹 Copying video to public/videos/${videoFilename}...`);
fs.copyFileSync(videoSource, videoDest);
console.log('✅ Video copied successfully!');

// Handle thumbnail
let thumbnailPath = args.thumb || '';
if (args.thumb) {
  const thumbSource = path.resolve(args.thumb);
  const thumbExt = path.extname(thumbSource);
  const thumbFilename = `${clipId}-thumb${thumbExt}`;
  const thumbDest = path.join(ROOT, 'public', 'images', thumbFilename);

  const imagesDir = path.join(ROOT, 'public', 'images');
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }

  console.log(`🖼️  Copying thumbnail to public/images/${thumbFilename}...`);
  fs.copyFileSync(thumbSource, thumbDest);
  thumbnailPath = `/images/${thumbFilename}`;
  console.log('✅ Thumbnail copied successfully!');
} else {
  thumbnailPath = 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&auto=format&fit=crop';
  console.log('ℹ️  No thumbnail provided. Using placeholder image.');
  console.log('   You can update the thumbnail later in the gallery data file.');
}

// Build clip entry
const clipEntry = {
  id: clipId,
  title: args.title,
  description: args.desc || '',
  videoUrl: `/videos/${videoFilename}`,
  thumbnail: thumbnailPath,
  duration: args.duration || '0:00',
  location: args.location || '',
};

// Determine which data file to update
const dataFile = args.client
  ? path.join(ROOT, 'src', 'data', 'client-galleries.ts')
  : path.join(ROOT, 'src', 'data', 'galleries.ts');

const dataContent = fs.readFileSync(dataFile, 'utf-8');

// Find the target gallery and insert the new clip
const targetId = args.client ? args.slug : args.gallery;
if (!targetId) {
  console.error('❌ Error: --slug is required when using --client');
  process.exit(1);
}

// Check if the gallery exists in the file
if (!dataContent.includes(`'${targetId}'`) && !dataContent.includes(`"${targetId}"`)) {
  console.error(`❌ Gallery "${targetId}" not found in ${dataFile}`);
  console.log('Available galleries:');
  const idMatches = dataContent.match(/id:\s*['"]([^'"]+)['"]/g);
  if (idMatches) {
    idMatches.forEach((m) => {
      const id = m.match(/['"]([^'"]+)['"]/)[1];
      if (id !== clipId) console.log(`  - ${id}`);
    });
  }
  process.exit(1);
}

// Build the clip entry string
const clipString = `      {
        id: '${clipEntry.id}',
        title: '${clipEntry.title.replace(/'/g, "\\'")}',
        description: '${clipEntry.description.replace(/'/g, "\\'")}',
        videoUrl: '${clipEntry.videoUrl}',
        thumbnail: '${clipEntry.thumbnail}',
        duration: '${clipEntry.duration}',
        location: '${clipEntry.location.replace(/'/g, "\\'")}',
      },`;

// Find the clips array of the target gallery and append
// This regex looks for the gallery with matching id, then finds its clips array
const galleryIdRegex = new RegExp(
  `(id:\\s*['"]${targetId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"][\\s\\S]*?clips:\\s*\\[)`,
);

const match = dataContent.match(galleryIdRegex);
if (!match) {
  console.error(`❌ Could not find clips array for gallery "${targetId}"`);
  process.exit(1);
}

const insertPos = match.index + match[0].length;
const updatedContent = dataContent.slice(0, insertPos) + '\n' + clipString + dataContent.slice(insertPos);

fs.writeFileSync(dataFile, updatedContent, 'utf-8');
console.log(`✅ Clip "${args.title}" added to gallery "${targetId}"!`);

console.log('\n🎉 Upload complete! Your clip has been added.');
console.log('   Run `npm run dev` to preview your changes locally.');
console.log('   Commit and push to trigger a GitHub Pages deployment.');
