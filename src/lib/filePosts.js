import fs from 'fs';
import path from 'path';

// File-based posts live in src/content/posts/*.json and are published by
// committing to GitHub (Vercel auto-deploys). They merge with Supabase
// posts from the admin panel; a file post wins on slug collision.
// This gives daily automation version control and rollback with no
// shared passwords or API tokens.
const POSTS_DIR = path.join(process.cwd(), 'src/content/posts');

export function getFilePosts() {
  try {
    if (!fs.existsSync(POSTS_DIR)) return [];
    return fs
      .readdirSync(POSTS_DIR)
      .filter((file) => file.endsWith('.json'))
      .map((file) => {
        try {
          const post = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
          if (!post.slug || !post.title || !post.content) return null;
          return {
            id: `file-${post.slug}`,
            author: 'Sand Calculator Team',
            category: 'Guides',
            faqs: [],
            ...post,
            created_at: post.created_at || post.date,
            updated_at: post.updated_at || post.created_at || post.date,
            read_time:
              post.read_time ||
              `${Math.max(1, Math.ceil(post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200))} min read`,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } catch {
    return [];
  }
}

export function getFilePostBySlug(slug) {
  return getFilePosts().find((post) => post.slug === slug) || null;
}

export function mergePosts(filePosts, dbPosts) {
  const seen = new Set(filePosts.map((post) => post.slug));
  return [...filePosts, ...dbPosts.filter((post) => !seen.has(post.slug))].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
}
