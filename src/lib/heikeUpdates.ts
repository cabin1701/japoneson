// The Heike Story の新しい記事。旅のシリーズに入っている記事は除く。
import { getCollection } from 'astro:content';

// 旅のシリーズのタグ。シリーズを足したら、ここにも足す。
const SERIES = [
  'The Women of the Heike — Kyoto',
  'Las mujeres del clan Heike — Kioto',
  'Following the Heike Trail',
  'Siguiendo la ruta de los Heike',
  'The Dazaifu Exile — Fukuoka',
  'El exilio en Dazaifu — Fukuoka',
  'Remembering Taira no Kiyotsune',
  'Recordando a Taira no Kiyotsune',
 ];
export async function getHeikeUpdates(lang: 'en' | 'es') {
  const category = lang === 'es' ? 'La Historia de los Heike' : 'The Heike Story';
  const posts = await getCollection('essay', ({ data }) =>
    data.lang === lang && !data.draft &&
    (data.category || []).includes(category) &&
    !(data.tags || []).some((t) => SERIES.includes(t))
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
