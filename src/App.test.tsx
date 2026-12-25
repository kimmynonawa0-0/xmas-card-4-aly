import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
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

  it('shows the full updated Christmas letter in paragraphs', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));

    const letter = screen.getByLabelText('Christmas letter');
    expect(letter.textContent).toContain('ehehe.\n\nI know Christmas');
    expect(letter).toHaveTextContent(/andito lang ako for u, wiling to listen/i);
    expect(letter).toHaveTextContent(/im so proud of u alyyyy/i);
    expect(letter).toHaveTextContent(
      /makapunta narin jan sa australia tapos makiss ka mwehehe/i,
    );
  });

  it('makes the pixel Christmas crew dance and tries to start the music right away', async () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play');
    const { container } = render(<App />);
    const scene = container.querySelector('.pixel-scene');

    expect(scene).toHaveClass('pixel-scene--dancing');

    await waitFor(() => {
      expect(playSpy).toHaveBeenCalled();
    });
  });

  it('does not show edit text or music toolbar controls', () => {
    render(<App />);

    expect(screen.queryByRole('button', { name: /edit text/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /background music/i })).not.toBeInTheDocument();
  });

  it('restores the open notebook and current page after a reload', async () => {
    const user = userEvent.setup();
    const { container, unmount } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));
    await user.click(screen.getByRole('button', { name: /freedom wall/i }));

    expect(container.querySelector('.page-turn-leaf')).toHaveAttribute('data-turned', 'true');
    expect(container.querySelector('.card-page__wall-layer')).toHaveAttribute(
      'aria-hidden',
      'false',
    );

    unmount();

    const reloaded = render(<App />);

    expect(
      screen.getByRole('button', { name: 'Close the Christmas notebook' }),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(reloaded.container.querySelector('.page-turn-leaf')).toHaveAttribute(
      'data-turned',
      'true',
    );
    expect(reloaded.container.querySelector('.card-page__wall-layer')).toHaveAttribute(
      'aria-hidden',
      'false',
    );
  });

  it('stays on the cover after reloading a notebook that was closed', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));
    // Toggle closed with the keyboard so the test does not depend on the
    // opening spring animation having passed the halfway point yet.
    screen.getByRole('button', { name: 'Close the Christmas notebook' }).focus();
    await user.keyboard('{Enter}');
    unmount();

    render(<App />);

    expect(screen.getByRole('button', { name: 'Open the Christmas notebook' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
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
      const feed = within(screen.getByRole('log'));
      expect(feed.getByText('You are appreciated')).toBeInTheDocument();
      expect(feed.getByText('Alex')).toBeInTheDocument();

      const stored = JSON.parse(localStorage.getItem('xmas-notebook-wall-notes-v1') ?? '[]');
      expect(stored).toHaveLength(1);
      expect(stored[0]).toMatchObject({
        name: 'Alex',
        text: 'You are appreciated',
      });
      expect(typeof stored[0].createdAt).toBe('string');
    });
  });
});
