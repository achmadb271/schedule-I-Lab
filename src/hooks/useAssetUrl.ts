import { useEffect, useState } from 'react';
import { getLocalAssetBlob, resolveRemoteOrLocalUrl } from '../lib/assetDb';
import { useAppStore } from '../store/useAppStore';

export function useAssetUrl(slug: string): { url: string; source: 'indexeddb' | 'remote' | 'none' } {
  const assetConfig = useAppStore((s) => s.assetConfig);
  const assetVersion = useAppStore((s) => s.assetVersion);
  const [result, setResult] = useState<{ url: string; source: 'indexeddb' | 'remote' | 'none' }>({
    url: '',
    source: 'none',
  });

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    async function load() {
      if (assetConfig.mode === 'icon') {
        if (!cancelled) setResult({ url: '', source: 'none' });
        return;
      }

      // Check IndexedDB offline blob first in 'auto' or 'indexeddb' mode
      if (assetConfig.mode === 'auto' || assetConfig.mode === 'indexeddb') {
        try {
          const stored = await getLocalAssetBlob(slug);
          if (stored?.blob && !cancelled) {
            objectUrl = URL.createObjectURL(stored.blob);
            setResult({ url: objectUrl, source: 'indexeddb' });
            return;
          }
        } catch {
          // fallback below
        }
      }

      if (assetConfig.mode === 'indexeddb') {
        if (!cancelled) setResult({ url: '', source: 'none' });
        return;
      }

      const remote = resolveRemoteOrLocalUrl(slug, assetConfig);
      if (!cancelled) {
        setResult({ url: remote, source: remote ? 'remote' : 'none' });
      }
    }

    void load();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [slug, assetConfig, assetVersion]);

  return result;
}
