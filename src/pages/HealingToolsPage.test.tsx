import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HealingToolsPage from './HealingToolsPage';

describe('HealingToolsPage', () => {
  it('runs the breathing timer interaction and saves a local mood note', async () => {
    render(<HealingToolsPage />);
    expect(screen.getByRole('heading', { name: '疗愈工具' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '开始呼吸' }));
    expect(screen.getByText(/正在进行/)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('今日心情'), '今天想早点休息');
    expect(screen.getByDisplayValue('今天想早点休息')).toBeInTheDocument();
  });
});
