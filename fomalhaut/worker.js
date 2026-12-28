import { sky, sentence } from './sky.js';
import { line } from './line.js';
import glyphs from './glyphs.json';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const now = sky(Date.now());
    const headers = { 'Cache-Control': 'public, max-age=300' };

    if (url.pathname === '/banner.webp') {
      const image = await env.ASSETS.fetch(new URL(`/banner-${now.light}.webp`, url));
      return new Response(image.body, { headers: { ...headers, 'Content-Type': 'image/webp' } });
    }
    if (url.pathname === '/line.svg') {
      return new Response(line(sentence(now), url.searchParams.get('theme'), glyphs), { headers: { ...headers, 'Content-Type': 'image/svg+xml' } });
    }
    return Response.redirect('https://ehtian.dev/', 302);
  },
};
