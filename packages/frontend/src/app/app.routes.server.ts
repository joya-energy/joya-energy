import { RenderMode, ServerRoute } from '@angular/ssr';
import { BLOG_POSTS } from './blogs/data/blog-posts';

const blogPrerenderParams = async () => BLOG_POSTS.map((p) => ({ id: p.id }));

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: blogPrerenderParams,
  },
  {
    // Keep legacy /blogs/:id crawlable while canonical path is /blog/:id
    path: 'blogs/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: blogPrerenderParams,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
