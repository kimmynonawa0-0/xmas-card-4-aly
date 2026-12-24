import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SketchButton } from './SketchButton';

describe('SketchButton', () => {
  it('renders a solid hand-drawn button by default', () => {
    render(<SketchButton>Pin it</SketchButton>);

    const button = screen.getByRole('button', { name: 'Pin it' });
    expect(button).toHaveClass('sketch-button');
    expect(button).toHaveClass('sketch-button--solid');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('supports the ghost variant and custom button types', () => {
    render(
      <SketchButton variant="ghost" type="submit">
        Save note
      </SketchButton>,
    );

    const button = screen.getByRole('button', { name: 'Save note' });
    expect(button).toHaveClass('sketch-button--ghost');
    expect(button).toHaveAttribute('type', 'submit');
  });
});
