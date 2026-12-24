import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotebookPaper } from './NotebookPaper';

describe('NotebookPaper', () => {
  it('renders the cover paper with stitching, ruled lines, and grain', () => {
    const { container } = render(<NotebookPaper variant="cover" />);

    const paper = container.querySelector('.notebook-paper');
    expect(paper).not.toBeNull();
    expect(paper).toHaveClass('notebook-paper--cover');
    expect(container.querySelector('.notebook-paper__stitch')).not.toBeNull();
    expect(container.querySelector('.notebook-paper__ruled')).not.toBeNull();
    expect(container.querySelector('.notebook-paper__grain')).not.toBeNull();
  });

  it('renders the left and right page variants', () => {
    const left = render(<NotebookPaper variant="left" />);
    const right = render(<NotebookPaper variant="right" />);

    expect(left.container.querySelector('.notebook-paper--left')).not.toBeNull();
    expect(right.container.querySelector('.notebook-paper--right')).not.toBeNull();
  });
});
