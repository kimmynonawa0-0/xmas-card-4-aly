import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoverBack } from './CoverBack';

describe('CoverBack', () => {
  it('renders the centered tree page with reference-style bulbs', () => {
    const { container } = render(<CoverBack />);

    const bulbs = container.querySelector('.cover-back__reference-bulbs');
    const tree = container.querySelector('.cover-back__tree');

    expect(bulbs).not.toBeNull();
    expect(bulbs!.querySelector('.reference-bulbs')).not.toBeNull();
    expect(bulbs!.querySelector('.reference-bulbs')).toHaveAttribute(
      'aria-label',
      'Hanging Christmas bulbs matching the inside-left reference page',
    );
    expect(tree).not.toBeNull();
    expect(tree!.querySelector('.tree')).not.toBeNull();
    expect(container.querySelector('.pixel-page-pals')).not.toBeNull();
  });
});
