import { buildSecurityTxt } from '@/lib/security-txt';

export const revalidate = 86400;

export async function GET() {
  return new Response(await buildSecurityTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  });
}
