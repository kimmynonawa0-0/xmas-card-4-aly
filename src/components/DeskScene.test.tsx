import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DeskScene } from './DeskScene';

describe('DeskScene', () => {
  it('renders the desk, stickers, and washi tape without exposing them to assistive tech', () => {
    const { container } = render(<DeskScene />);

    const scene = container.querySelector('.desk-scene');
    expect(scene).not.toBeNull();
    expect(scene).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.desk-sticker')).toHaveLength(4);
    expect(container.querySelectorAll('.desk-tape')).toHaveLength(4);
  });
});
