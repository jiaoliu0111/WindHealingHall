import { Link } from 'react-router-dom';
import { categories } from '../data/editorial';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="eyebrow">Wind Healing Hall</p>
        <h2>原创自然疗愈杂志</h2>
        <p>以草药、睡眠、散步和四季饮食为线索，记录让生活慢下来的小方法。</p>
      </div>
      <div className="footer-links">
        <Link to="/articles">浏览文章</Link>
        <Link to="/tools">打开疗愈工具</Link>
        <Link to="/about">关于与合作</Link>
      </div>
      <div className="footer-categories">
        {categories.map((category) => (
          <span key={category.id}>{category.name}</span>
        ))}
      </div>
    </footer>
  );
}
