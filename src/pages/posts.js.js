import { getCollection } from 'astro:content';

const SITE = 'https://my-blog.dibbledap.workers.dev';

export async function GET() {
  const entries = await getCollection('blog');
  const posts = entries
    .sort((a, b) => b.data.pubDate - a.data.pubDate)
    .map((p) => ({
      id: p.id,
      title: p.data.title,
      description: p.data.description,
      date: p.data.pubDate,
      cover: p.data.heroImage ? new URL(p.data.heroImage, SITE).href : null,
      html: (p.rendered?.html ?? '').replaceAll('src="/uploads/', `src="${SITE}/uploads/`),
    }));

  return new Response(`window.BLOG_POSTS = ${JSON.stringify(posts)};`, {
    headers: { 'Content-Type': 'text/javascript' },
  });
}
