import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('states the editorial purpose, originality boundary, collaboration route, and medical disclaimer', () => {
    render(<AboutPage />);
    expect(screen.getByText(/原创自然疗愈杂志/)).toBeInTheDocument();
    expect(screen.getByText(/不复刻任何已有角色、场景或设定/)).toBeInTheDocument();
    expect(screen.getAllByText(/品牌合作/).length).toBeGreaterThan(0);
    expect(screen.getByText(/不构成医疗建议/)).toBeInTheDocument();
  });
});
