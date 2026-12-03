import { RenderMode, ServerRoute } from '@angular/ssr';
import { BLOG_POSTS } from './blogs/data/blog-posts';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return BLOG_POSTS.map((p) => ({ id: p.id }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
