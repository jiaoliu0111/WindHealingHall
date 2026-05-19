import { articles, categories, getArticleBySlug, getRelatedArticles } from './editorial';

describe('editorial data', () => {
  it('defines the six approved magazine categories', () => {
    expect(categories.map((category) => category.name)).toEqual([
      '睡眠木屋',
      '草药茶室',
      '四季厨房',
      '散步笔记',
      '呼吸练习',
      '乡野手账',
    ]);
  });

  it('includes enough launch articles for a rich first page', () => {
    expect(articles.length).toBeGreaterThanOrEqual(12);
    expect(articles.every((article) => article.slug && article.readingTime)).toBe(true);
  });

  it('finds articles by slug', () => {
    expect(getArticleBySlug('rainy-night-sleep-rituals')?.title).toBe('雨天睡不着时，可以做的五件小事');
  });

  it('returns related articles from the same category without the current article', () => {
    const related = getRelatedArticles('rainy-night-sleep-rituals');
    expect(related.every((article) => article.slug !== 'rainy-night-sleep-rituals')).toBe(true);
    expect(related.length).toBeGreaterThan(0);
  });
});
