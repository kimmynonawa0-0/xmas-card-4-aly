import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotebookDoodles } from './NotebookDoodles';

describe('NotebookDoodles', () => {
  it('renders four cute doodles for each page variant', () => {
    const cover = render(<NotebookDoodles variant="cover" />);
    const left = render(<NotebookDoodles variant="left" />);
    const right = render(<NotebookDoodles variant="right" />);

    for (const view of [cover, left, right]) {
      expect(view.container.querySelectorAll('.notebook-doodles__star')).toHaveLength(1);
      expect(view.container.querySelectorAll('.notebook-doodles__heart')).toHaveLength(1);
      expect(view.container.querySelectorAll('.notebook-doodles__snowflake')).toHaveLength(1);
      expect(view.container.querySelectorAll('.notebook-doodles__sparkle')).toHaveLength(1);
    }
  });
});
