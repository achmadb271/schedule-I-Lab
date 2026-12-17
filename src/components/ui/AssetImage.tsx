import { useState, useEffect } from 'react';
import { useAssetUrl } from '../../hooks/useAssetUrl';

interface AssetImageProps {
  slug: string;
  fallbackEmoji: string;
  boxClass?: string;
  imgClass?: string;
}

export function AssetImage({
  slug,
  fallbackEmoji,
  boxClass = 'w-8 h-8 rounded-lg',
  imgClass = 'w-full h-full object-contain',
}: AssetImageProps) {
  const { url } = useAssetUrl(slug);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${boxClass}`}
    >
      <span className="leading-none">{fallbackEmoji}</span>
      {url && !failed && (
        <img
          src={url}
          alt={slug}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 bg-[#090d16]/90 ${imgClass}`}
        />
      )}
    </span>
  );
}
