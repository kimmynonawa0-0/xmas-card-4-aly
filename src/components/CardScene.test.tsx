import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { defaultCardContent } from '../lib/content';
import { saveOpenState, saveTurnedState } from '../lib/viewState';
import { CardScene } from './CardScene';

function renderScene() {
  return render(
    <CardScene
      content={defaultCardContent}
      editing={false}
      onFieldChange={() => undefined}
      notes={[]}
      onAddNote={async () => null}
    />,
  );
}

describe('CardScene', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('hides the remembered Freedom Wall page when the notebook starts closed', async () => {
    const user = userEvent.setup();
    saveOpenState(false);
    saveTurnedState(true);

    const { container } = renderScene();

    const leaf = container.querySelector('.page-turn-leaf');
    const wallLayer = container.querySelector('.card-page__wall-layer');

    expect(container.querySelector('.card-spread')).toHaveAttribute('data-state', 'closed');
    expect(leaf).toHaveAttribute('data-turned', 'true');
    expect(leaf).toHaveAttribute('inert');
    expect(wallLayer).toHaveAttribute('aria-hidden', 'true');
    expect(wallLayer).toHaveAttribute('inert');

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));

    expect(container.querySelector('.card-spread')).toHaveAttribute('data-state', 'open');
    expect(leaf).not.toHaveAttribute('inert');
    expect(wallLayer).toHaveAttribute('aria-hidden', 'false');
  });

  it('switches the visible card faces without relying on backface-visibility', () => {
    saveOpenState(false);
    saveTurnedState(false);

    const { container, unmount } = renderScene();

    expect(container.querySelector('.card-cover-face--front')).toHaveStyle({ visibility: 'visible' });
    expect(container.querySelector('.card-cover-face--back')).toHaveStyle({ visibility: 'hidden' });
    expect(container.querySelector('.page-turn-leaf__face--front')).toHaveStyle({
      visibility: 'visible',
    });
    expect(container.querySelector('.page-turn-leaf__face--back')).toHaveStyle({
      visibility: 'hidden',
    });

    unmount();
  });

  it('shows the matching face for a restored open, turned notebook', () => {
    saveOpenState(true);
    saveTurnedState(true);

    const { container } = renderScene();

    expect(container.querySelector('.card-cover-face--front')).toHaveStyle({ visibility: 'hidden' });
    expect(container.querySelector('.card-cover-face--back')).toHaveStyle({ visibility: 'visible' });
    expect(container.querySelector('.page-turn-leaf__face--front')).toHaveStyle({
      visibility: 'hidden',
    });
    expect(container.querySelector('.page-turn-leaf__face--back')).toHaveStyle({
      visibility: 'visible',
    });
  });

  it('hides the turned page when the notebook closes from the Freedom Wall page', async () => {
    const user = userEvent.setup();
    renderScene();

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));
    await user.click(screen.getByRole('button', { name: /freedom wall/i }));

    const leaf = document.querySelector('.page-turn-leaf');
    const wallLayer = document.querySelector('.card-page__wall-layer');

    expect(leaf).toHaveAttribute('data-turned', 'true');
    expect(leaf).not.toHaveAttribute('inert');

    await user.click(screen.getByRole('button', { name: 'Close the Christmas notebook' }));

    expect(document.querySelector('.card-spread')).toHaveAttribute('data-state', 'closed');
    expect(leaf).toHaveAttribute('data-turned', 'true');
    expect(leaf).toHaveAttribute('inert');
    expect(wallLayer).toHaveAttribute('aria-hidden', 'true');
    expect(wallLayer).toHaveAttribute('inert');

    await user.click(screen.getByRole('button', { name: 'Open the Christmas notebook' }));

    expect(leaf).not.toHaveAttribute('inert');
    expect(wallLayer).toHaveAttribute('aria-hidden', 'false');
  });
});
