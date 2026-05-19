import { Link } from 'react-router-dom';
import AmbientSound from '../components/AmbientSound';
import ArticleCard from '../components/ArticleCard';
import HeroParticles from '../components/HeroParticles';
import NewsletterForm from '../components/NewsletterForm';
import SectionHeading from '../components/SectionHeading';
import { articles, categories, todayNote } from '../data/editorial';

const tools = [
  {
    title: '3 分钟呼吸计时器',
    text: '跟着柔和节奏，把注意力从屏幕带回身体。',
  },
  {
    title: '睡前声音清单',
    text: '挑选适合夜晚的小声音，给房间留一层安静边界。',
  },
  {
    title: '今日心情小纸条',
    text: '写下一句今天的感受，只留在当前浏览器里。',
  },
];

export default function HomePage() {
  const featuredArticles = articles.filter((article) => article.featured);

  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Wind Healing Hall</p>
          <h1>风愈小厅</h1>
          <p className="hero__subtitle">给疲惫的日子，留一盏乡野的灯。</p>
          <p>
            这里收集草药茶、睡前练习、四季厨房、散步笔记，以及让生活慢下来的小方法。
          </p>
          <div className="hero__actions">
            <Link to="/articles" className="button button--primary">
              开始阅读
            </Link>
            <a href="#today-note" className="button button--secondary">
              查看今日风信
            </a>
            <AmbientSound />
          </div>
        </div>
        <div className="hero__art" aria-label="木桌、草药、茶杯、窗外田野的原创乡野插画">
          <div className="hero__window" />
          <div className="hero__field" />
          <HeroParticles />
          <div className="hero__table">
            <span className="hero__cup" />
            <span className="hero__notebook" />
            <span className="hero__herbs" />
          </div>
        </div>
      </section>

      <section id="today-note" className="today-note">
        <p className="eyebrow">今日风信</p>
        <p>{todayNote}</p>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="Six Rooms"
          title="在不同的小房间里，慢慢读"
          description="每个栏目都像乡野小屋的一扇门，通向睡眠、草药、厨房、散步、呼吸和手账。"
        />
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category.id} to={`/articles?category=${category.id}`} className="category-card">
              <span>{category.name}</span>
              <p>{category.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="Featured"
          title="精选文章"
          description="从一篇短文开始，把今天轻轻放下。"
        />
        <div className="article-grid">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} featured />
          ))}
        </div>
      </section>

      <section className="page-section page-section--tint">
        <SectionHeading
          eyebrow="Small Tools"
          title="免费疗愈工具"
          description="不用注册，也不用准备什么。给自己三分钟，就可以开始。"
        />
        <div className="tool-preview-grid">
          {tools.map((tool) => (
            <article key={tool.title} className="tool-preview-card">
              <span className="tool-preview-card__icon" aria-hidden="true" />
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="newsletter-band">
        <div>
          <p className="eyebrow">Weekly Letter</p>
          <h2>每周收到一封乡野疗愈信</h2>
          <p>没有催促，只有一篇短文、一段呼吸、和一点季节的消息。</p>
        </div>
        <NewsletterForm />
      </section>
    </main>
  );
}
