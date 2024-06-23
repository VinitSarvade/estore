import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'bun:test';

import ProductImage from './product-image';

describe('ProductImage', () => {
  it('replaces an image that fails to load and retries when the src changes', () => {
    const image = (src: string) => (
      <ProductImage src={src} alt="Cardigan" width={10} height={10} />
    );
    const { container, rerender } = render(image('/gone.jpg'));

    fireEvent.error(container.querySelector('img')!);
    expect(container.querySelector('img')).toBeNull();
    expect(
      container.querySelector('[role="img"]')!.getAttribute('aria-label'),
    ).toBe('Cardigan');

    rerender(image('/ok.jpg'));
    expect(container.querySelector('img')).not.toBeNull();
  });
});
