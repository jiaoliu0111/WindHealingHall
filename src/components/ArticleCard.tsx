import { Link } from 'react-router-dom';
import type { Article } from '../data/editorial';
import { getCategory } from '../data/editorial';

type ArticleCardProps = {
  article: Article;
  featured?: boolean;
};

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const category = getCategory(article.categoryId);

  return (
    <article className={featured ? 'article-card article-card--featured' : 'article-card'}>
      <div className="article-card__image" aria-hidden="true">
        <span>{article.imageTone}</span>
      </div>
      <div className="article-card__body">
        <p className="eyebrow">{category ? `栏目 · ${category.name}` : '栏目'}</p>
        <h3>
          <Link to={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <span className="article-card__meta">{article.readingTime}</span>
      </div>
    </article>
  );
}
