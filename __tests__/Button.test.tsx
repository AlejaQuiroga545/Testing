import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '@/app/components/ui/Button';

describe('Button', () => {
  test('renderiza el texto correcto', () => {
    render(<Button label="Click me" />);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  test('dispara onClick al hacer clic', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();

    render(<Button label="Click me" onClick={handleClick} />);
    await user.click(screen.getByRole('button', { name: /click me/i }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('respeta el estado disabled', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();

    render(<Button label="Disabled" onClick={handleClick} disabled />);
    const btn = screen.getByRole('button', { name: /disabled/i });

    expect(btn).toBeDisabled();
    await user.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });
});