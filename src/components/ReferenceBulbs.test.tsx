import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReferenceBulbs } from './ReferenceBulbs';

describe('ReferenceBulbs', () => {
  it('renders six cover bulbs that match the reference cover design', () => {
    const { container } = render(<ReferenceBulbs />);

    const svg = container.querySelector('.reference-bulbs');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg).toHaveAttribute(
      'aria-label',
      'Hanging Christmas bulbs matching the reference cover',
    );
    expect(container.querySelectorAll('circle')).toHaveLength(12);
    expect(container.querySelectorAll('rect')).toHaveLength(6);
    expect(container.querySelectorAll('line')).toHaveLength(6);
  });

  it('renders six tree-page bulbs that match the inside-left reference design', () => {
    const { container } = render(<ReferenceBulbs variant="tree" />);

    const svg = container.querySelector('.reference-bulbs');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute(
      'aria-label',
      'Hanging Christmas bulbs matching the inside-left reference page',
    );
    expect(container.querySelectorAll('circle')).toHaveLength(12);
    expect(container.querySelectorAll('rect')).toHaveLength(6);
    expect(container.querySelectorAll('line')).toHaveLength(6);
  });
});
