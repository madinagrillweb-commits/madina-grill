import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const EXT = ['.mp4', '.webm', '.mov'];

export async function GET() {
  try {
    const dir = path.join(process.cwd(), 'public', 'videos');
    if (!fs.existsSync(dir)) {
      return NextResponse.json([]);
    }
    const files = fs.readdirSync(dir);
    const videos = files
      .filter((f) => EXT.includes(path.extname(f).toLowerCase()))
      .sort()
      .map((f) => `/videos/${f}`);
    return NextResponse.json(videos);
  } catch {
    return NextResponse.json([]);
  }
}
