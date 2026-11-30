import "server-only";
import { cache } from "react";

import type { Post } from "./content-engine";

import { loadPosts } from "./content-engine";

export type { Post, TocEntry, PostMetadata } from "./content-engine";

// Published files are immutable until the next build/restart. Reuse the parsed
// corpus in production; development reads edits on each new render.
let publishedPosts: Promise<Post[]> | undefined;
export const getPosts = cache(() => {
  if (process.env.NODE_ENV === "production") return (publishedPosts ??= loadPosts());
  return loadPosts();
});
export async function getPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}
