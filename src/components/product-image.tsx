'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

import { ImageOffIcon } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

export default function ProductImage(props: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps['src']>();

  if (failedSrc !== props.src) {
    return <Image {...props} onError={() => setFailedSrc(props.src)} />;
  }

  const { alt, fill, width, height } = props;

  return (
    <div
      role="img"
      aria-label={alt || 'Image unavailable'}
      className={cn(
        'flex shrink-0 items-center justify-center bg-gray-100 text-gray-400',
        fill && 'absolute inset-0',
      )}
      style={fill ? undefined : { width, height }}
    >
      <ImageOffIcon aria-hidden className="h-1/4 w-1/4 max-h-12 max-w-12" />
    </div>
  );
}
