import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoverBack } from './CoverBack';

describe('CoverBack', () => {
  it('renders the tree page with matching cover-style ornaments and a centered tree', () => {
    const { container } = render(<CoverBack />);

    expect(container.querySelector('.cover-back__ornaments')).not.toBeNull();
    expect(container.querySelector('.ornament-row')).not.toBeNull();
    expect(container.querySelector('.cover-back__tree')).not.toBeNull();
    expect(container.querySelector('.tree')).not.toBeNull();
  });
});
