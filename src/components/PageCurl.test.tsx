import { render } from '@testing-library/react';
import { useMotionValue } from 'motion/react';
import { describe, expect, it } from 'vitest';
import { PageCurl } from './PageCurl';

function TestPageCurl() {
  const progress = useMotionValue(0);
  return <PageCurl progress={progress} />;
}

describe('PageCurl', () => {
  it('renders a curl overlay without exposing it to assistive technology', () => {
    const { container } = render(<TestPageCurl />);

    const curl = container.querySelector('.page-curl');
    expect(curl).not.toBeNull();
    expect(curl).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('path')).toHaveLength(2);
  });
});
