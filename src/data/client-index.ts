import fs from 'fs';
import path from 'path';
import { ClientGallery } from '@/types';

const clientGalleriesDir = path.join(process.cwd(), 'src', 'data', 'client-galleries');

function loadClientGalleries(): ClientGallery[] {
  const files = fs.readdirSync(clientGalleriesDir).filter((f: string) => f.endsWith('.json'));
  return files.map((file: string) => {
    const content = fs.readFileSync(path.join(clientGalleriesDir, file), 'utf-8');
    return JSON.parse(content) as ClientGallery;
  });
}

const clientGalleries: ClientGallery[] = loadClientGalleries();
export default clientGalleries;
