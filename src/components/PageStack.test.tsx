import { render } from '@testing-library/react';
import { useMotionValue } from 'motion/react';
import { describe, expect, it } from 'vitest';
import { PageStack } from './PageStack';

function TestPageStack() {
  const progress = useMotionValue(0);
  return <PageStack progress={progress} />;
}

describe('PageStack', () => {
  it('renders a layered page stack without exposing it to assistive technology', () => {
    const { container } = render(<TestPageStack />);

    const stack = container.querySelector('.page-stack');
    expect(stack).not.toBeNull();
    expect(stack).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.page-stack__strip')).toHaveLength(4);
  });
});
