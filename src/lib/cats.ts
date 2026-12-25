import { getCollection } from 'astro:content';

export const catPosts = async () =>
  (await getCollection('cats', ({ data }) => data.kind === 'post'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || Number(b.data.path) - Number(a.data.path));

export const excerpt = (body = '', n = 34) => {
  const t = body.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n)} […]` : t;
};
