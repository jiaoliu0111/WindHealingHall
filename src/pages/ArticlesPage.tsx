import { ChangeEvent, useMemo, useState } from 'react';
import ArticleCard from '../components/ArticleCard';
import CategoryPill from '../components/CategoryPill';
import NewsletterForm from '../components/NewsletterForm';
import SectionHeading from '../components/SectionHeading';
import { articles, categories, type CategoryId } from '../data/editorial';

type FilterId = 'all' | CategoryId;

export default function ArticlesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<FilterId>('all');

  const filteredArticles = useMemo(() => {
    const term = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === 'all' || article.categoryId === category;
      const matchesSearch =
        term.length === 0 ||
        [article.title, article.excerpt, article.imageTone].some((value) => value.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return (
    <main className="page article-listing">
      <SectionHeading
        eyebrow="Articles"
        title="乡野疗愈文章"
        description="按栏目慢慢翻，也可以搜索一杯茶、一段散步或一个睡前练习。"
      />

      <div className="article-toolbar">
        <label className="article-search" htmlFor="article-search">
          搜索文章
          <input id="article-search" value={search} onChange={handleSearch} placeholder="试试：洋甘菊、雨天、散步" />
        </label>
        <div className="article-filter" aria-label="文章栏目筛选">
          <CategoryPill label="全部" active={category === 'all'} onClick={() => setCategory('all')} />
          {categories.map((item) => (
            <CategoryPill
              key={item.id}
              label={item.name}
              active={category === item.id}
              onClick={() => setCategory(item.id)}
            />
          ))}
        </div>
      </div>

      <section className="featured-strip">
        <p className="eyebrow">本周推荐</p>
        <h2>{articles[0].title}</h2>
        <p>{articles[0].excerpt}</p>
      </section>

      <div className="article-page-layout">
        <div className="article-grid article-grid--listing">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <aside className="article-sidebar">
          <NewsletterForm />
          <div className="topic-box">
            <p className="eyebrow">热门主题</p>
            <span>睡前仪式</span>
            <span>花草茶</span>
            <span>自然散步</span>
            <span>房间整理</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
