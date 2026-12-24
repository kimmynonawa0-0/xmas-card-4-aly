import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the closed Christmas notebook', () => {
    render(<App />);

    expect(screen.getByText('Merry Christmas, Aly')).toBeInTheDocument();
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
    expect(screen.getByText('12-25-2026')).toBeInTheDocument();
    expect(screen.getByText(/mery christmas alyyyyyy/i)).toBeInTheDocument();
    expect(screen.getByText(/-miko/i)).toBeInTheDocument();
  });

  it('does not show an inline Freedom Wall button on the letter page', () => {
    render(<App />);

    expect(screen.queryByRole('button', { name: /open the wall/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /freedom wall/i })).toBeInTheDocument();
  });

  it('turns to the shared Freedom Wall page and posts a message with a name', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cover = screen.getByRole('button', { name: 'Open the Christmas notebook' });
    await user.click(cover);

    const wallButton = screen.getByRole('button', { name: /freedom wall/i });
    await user.click(wallButton);

    const nameInput = screen.getByLabelText('Your name');
    const messageInput = screen.getByLabelText('Message');

    await user.type(nameInput, 'Alex');
    await user.type(messageInput, 'You are appreciated');
    await user.click(screen.getByRole('button', { name: /post to wall/i }));

    await waitFor(() => {
      expect(screen.getByText('You are appreciated')).toBeInTheDocument();
      expect(screen.getByText('Alex')).toBeInTheDocument();
    });

    const stored = JSON.parse(localStorage.getItem('xmas-notebook-wall-notes-v1') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({
      name: 'Alex',
      text: 'You are appreciated',
    });
    expect(typeof stored[0].createdAt).toBe('string');
  });
});
