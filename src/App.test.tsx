import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the closed Christmas notebook', () => {
    render(<App />);

    expect(screen.getByText('Merry Christmas')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open the Christmas notebook' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('opens the notebook with a click', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cover = screen.getByRole('button', { name: 'Open the Christmas notebook' });
    await user.click(cover);

    expect(screen.getByRole('button', { name: 'Close the Christmas notebook' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('does not show an inline Freedom Wall button on the letter page', () => {
    render(<App />);

    expect(screen.queryByRole('button', { name: /open the wall/i })).not.toBeInTheDocument();
  });
});
