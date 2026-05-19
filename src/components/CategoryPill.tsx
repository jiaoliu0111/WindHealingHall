import { Link } from 'react-router-dom';

type CategoryPillProps = {
  label: string;
  active?: boolean;
  to?: string;
  onClick?: () => void;
};

export default function CategoryPill({ label, active = false, to, onClick }: CategoryPillProps) {
  const className = active ? 'category-pill category-pill--active' : 'category-pill';

  if (to) {
    return (
      <Link to={to} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {label}
    </button>
  );
}
