import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PixelPagePals } from './PixelPagePals';

describe('PixelPagePals', () => {
  it('renders cute pixel Christmas pals for the tree page', () => {
    const { container } = render(<PixelPagePals />);
    const layer = container.querySelector('.pixel-page-pals');

    expect(layer).not.toBeNull();
    expect(layer).toHaveAttribute('aria-hidden', 'true');

    const pals = container.querySelectorAll('[data-pixel-pal]');
    expect(pals.length).toBeGreaterThanOrEqual(6);

    for (const name of ['snowman', 'gingerbread', 'gift-a', 'gift-b', 'candy-cane']) {
      expect(container.querySelector(`[data-pixel-pal="${name}"]`)).not.toBeNull();
    }

    expect(container.querySelectorAll('[data-pixel-pal^="snowflake"]').length).toBeGreaterThan(0);

    container.querySelectorAll('svg').forEach((svg) => {
      expect(svg).toHaveAttribute('shape-rendering', 'crispEdges');
      expect(svg.querySelectorAll('rect').length).toBeGreaterThan(0);
    });
  });
});
