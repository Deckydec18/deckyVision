import fs from 'fs';
import path from 'path';
import { Gallery } from '@/types';

const galleriesDir = path.join(process.cwd(), 'src', 'data', 'galleries');

function loadGalleries(): Gallery[] {
  const files = fs.readdirSync(galleriesDir).filter((f: string) => f.endsWith('.json'));
  return files.map((file: string) => {
    const content = fs.readFileSync(path.join(galleriesDir, file), 'utf-8');
    return JSON.parse(content) as Gallery;
  });
}

const galleries: Gallery[] = loadGalleries();
export default galleries;
