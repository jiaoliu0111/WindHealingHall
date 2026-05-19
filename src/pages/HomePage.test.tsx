import { render, screen } from '@testing-library/react';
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
});
