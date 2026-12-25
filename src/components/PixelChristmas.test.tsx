import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PixelChristmas } from './PixelChristmas';

const CHARACTER_SPRITES = [
  'santa',
  'reindeer',
  'snowman',
  'tree',
  'gift',
  'stocking',
  'candy-cane',
  'bauble',
  'bell',
  'star',
];

describe('PixelChristmas', () => {
  it('renders pixel-art Christmas characters and snowflakes around the desk', () => {
    const { container } = render(<PixelChristmas dancing={false} />);
    const scene = container.querySelector('.pixel-scene');

    expect(scene).not.toBeNull();
    expect(scene).toHaveAttribute('aria-hidden', 'true');
    expect(scene).toHaveAttribute('data-dancing', 'false');
    expect(scene).not.toHaveClass('pixel-scene--dancing');

    for (const name of CHARACTER_SPRITES) {
      expect(container.querySelector(`[data-sprite="${name}"]`)).not.toBeNull();
    }

    expect(container.querySelectorAll('[data-sprite="snowflake"]').length).toBeGreaterThan(0);
  });

  it('dances only while the music is playing', () => {
    const { container, rerender } = render(<PixelChristmas dancing={false} />);
    const scene = container.querySelector('.pixel-scene');

    expect(scene).not.toHaveClass('pixel-scene--dancing');

    rerender(<PixelChristmas dancing />);

    expect(scene).toHaveClass('pixel-scene--dancing');
    expect(scene).toHaveAttribute('data-dancing', 'true');
  });

  it('draws every sprite as crisp pixel rectangles', () => {
    const { container } = render(<PixelChristmas dancing={false} />);
    const svgs = container.querySelectorAll('svg');

    expect(svgs.length).toBeGreaterThan(CHARACTER_SPRITES.length);

    svgs.forEach((svg) => {
      expect(svg).toHaveAttribute('shape-rendering', 'crispEdges');
      expect(svg.querySelectorAll('rect').length).toBeGreaterThan(0);
    });
  });
});
