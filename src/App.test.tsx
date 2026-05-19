import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App shell', () => {
  it('renders the brand and main navigation', () => {
    render(<App />, { wrapper: MemoryRouter });
    expect(screen.getByLabelText('风愈小厅首页')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '文章' })).toHaveAttribute('href', '/articles');
    expect(screen.getByRole('link', { name: '疗愈工具' })).toHaveAttribute('href', '/tools');
    expect(screen.getByRole('link', { name: '关于' })).toHaveAttribute('href', '/about');
  });
});
