import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('renders the approved hero, today note, categories, tools, and newsletter', () => {
    render(<HomePage />, { wrapper: MemoryRouter });
    expect(screen.getByRole('heading', { name: '风愈小厅' })).toBeInTheDocument();
    expect(screen.getByText('给疲惫的日子，留一盏乡野的灯。')).toBeInTheDocument();
    expect(screen.getByText('今日风信')).toBeInTheDocument();
    expect(screen.getByText('睡眠木屋')).toBeInTheDocument();
    expect(screen.getByText('3 分钟呼吸计时器')).toBeInTheDocument();
    expect(screen.getByLabelText('首页雪粒子动效')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '订阅' })).toBeInTheDocument();
  });

  it('starts original ambient music only after user interaction', async () => {
    render(<HomePage />, { wrapper: MemoryRouter });

    expect(screen.getByRole('button', { name: '开启环境音' })).toBeInTheDocument();
    expect(screen.getByTitle('原创钢琴与琵琶环境音')).toBeInTheDocument();
    expect(screen.queryByText('环境音播放中')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '开启环境音' }));

    expect(screen.getByRole('button', { name: '暂停环境音' })).toBeInTheDocument();
    expect(screen.getByText('环境音播放中')).toBeInTheDocument();
  });
});
