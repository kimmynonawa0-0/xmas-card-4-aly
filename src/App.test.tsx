import { render, screen, within } from '@testing-library/react';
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

  it('opens the Freedom Wall and pins a note', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cover = screen.getByRole('button', { name: 'Open the Christmas notebook' });
    await user.click(cover);

    const wallButton = screen.getByRole('button', { name: /open the wall/i });
    await user.click(wallButton);

    const dialog = screen.getByRole('dialog', { name: /freedom wall dialog/i });
    expect(within(dialog).getByText(/no notes yet/i)).toBeInTheDocument();

    const composer = within(dialog).getByLabelText('New Freedom Wall note');
    await user.type(composer, 'You are appreciated');
    await user.click(within(dialog).getByRole('button', { name: /pin it/i }));

    expect(within(dialog).getByText('You are appreciated')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('xmas-notebook-wall-notes-v1') ?? '[]')).toHaveLength(1);
  });
});
