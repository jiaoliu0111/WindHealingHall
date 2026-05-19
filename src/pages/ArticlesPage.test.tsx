import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ArticlesPage from './ArticlesPage';

describe('ArticlesPage', () => {
  it('filters articles by search text', async () => {
    render(<ArticlesPage />, { wrapper: MemoryRouter });
    await userEvent.type(screen.getByLabelText('搜索文章'), '洋甘菊');
    expect(screen.getByText('一杯洋甘菊茶之前，先让房间慢下来')).toBeInTheDocument();
    expect(screen.queryByText('春末散步：观察路边野花的十分钟')).not.toBeInTheDocument();
  });
});
