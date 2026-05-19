import { NavLink } from 'react-router-dom';

const navItems = [
  { label: '首页', to: '/' },
  { label: '文章', to: '/articles' },
  { label: '疗愈工具', to: '/tools' },
  { label: '关于', to: '/about' },
];

export default function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand" aria-label="风愈小厅首页">
        <span className="brand__mark">WH</span>
        <span>
          <strong>风愈小厅</strong>
          <small>Wind Healing Hall</small>
        </span>
      </NavLink>
      <nav className="site-nav" aria-label="主导航">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className="site-nav__link">
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
