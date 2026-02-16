import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const EXT = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

export async function GET() {
  try {
    const dir = path.join(process.cwd(), 'public', 'gallery');
    if (!fs.existsSync(dir)) {
      return NextResponse.json([]);
    }
    const files = fs.readdirSync(dir);
    const images = files
      .filter((f) => EXT.includes(path.extname(f).toLowerCase()))
      .sort()
      .map((f) => `/gallery/${f}`);
    return NextResponse.json(images);
  } catch {
    return NextResponse.json([]);
  }
}
