import { useEffect, useState } from 'react';
import { useAssetUrl } from '../../hooks/useAssetUrl';

interface AssetImageProps {
  slug: string;
  label: string;
  boxClass?: string;
  imgClass?: string;
}

function makeMonogram(label: string): string {
  const words = label
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'S1';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function AssetImage({
  slug,
  label,
  boxClass = 'w-9 h-9 rounded-lg text-xs',
  imgClass = 'w-full h-full object-contain p-0.5',
}: AssetImageProps) {
  const { url } = useAssetUrl(slug);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden select-none font-mono font-bold tracking-tight atlas-elevated atlas-text-2 ${boxClass}`}
    >
      <span>{makeMonogram(label)}</span>
      {url && !failed && (
        <img
          src={url}
          alt={label}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 bg-[var(--bg-surface)] ${imgClass}`}
        />
      )}
    </span>
  );
}
