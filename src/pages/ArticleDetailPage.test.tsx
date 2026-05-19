import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ArticleDetailPage from './ArticleDetailPage';

describe('ArticleDetailPage', () => {
  it('renders article content, quiet ad slot, and related articles', () => {
    render(
      <MemoryRouter initialEntries={['/articles/rainy-night-sleep-rituals']}>
        <Routes>
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '雨天睡不着时，可以做的五件小事' })).toBeInTheDocument();
    expect(screen.getByText('内容支持位')).toBeInTheDocument();
    expect(screen.getByText('继续读下去')).toBeInTheDocument();
  });
});
