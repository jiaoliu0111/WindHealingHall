import { Link, useParams } from 'react-router-dom';
import AdSlot from '../components/AdSlot';
import ArticleCard from '../components/ArticleCard';
import NewsletterForm from '../components/NewsletterForm';
import { getArticleBySlug, getCategory, getRelatedArticles } from '../data/editorial';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <main className="page article-detail">
        <p className="eyebrow">Not Found</p>
        <h1>这篇文章还在路上</h1>
        <p>也许它正在某个有风的下午被写下。</p>
        <Link to="/articles" className="button button--primary">
          回到文章
        </Link>
      </main>
    );
  }

  const category = getCategory(article.categoryId);
  const related = getRelatedArticles(article.slug);

  return (
    <main className="page article-detail">
      <article>
        <header className="article-hero">
          <p className="eyebrow">{category ? `栏目 · ${category.name}` : '栏目'}</p>
          <h1>{article.title}</h1>
          <p className="article-detail__excerpt">{article.excerpt}</p>
          <div className="article-meta">
            <span>{article.author}</span>
            <span>{article.publishedAt}</span>
            <span>{article.readingTime}</span>
          </div>
          <div className="article-detail__image" aria-label={article.imageTone}>
            {article.imageTone}
          </div>
        </header>

        <div className="article-body">
          {article.body.map((paragraph, index) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <blockquote>慢下来不是退后，而是重新听见身体和季节的声音。</blockquote>
        </div>

        <AdSlot />

        <section className="affiliate-note">
          <p>推荐内容会保持克制，并与正文清楚区分。</p>
        </section>
      </article>

      <section className="related-section">
        <h2>继续读下去</h2>
        <div className="related-grid">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>

      <section className="article-newsletter">
        <NewsletterForm />
      </section>
    </main>
  );
}
