import { useState } from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
};

export default function SmartImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  priority = false,
}: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-forest/10 ${wrapperClassName}`}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className={`absolute inset-0 bg-gradient-to-br from-forest via-forest-700 to-forest-900 ${className}`}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      )}
    </div>
  );
}