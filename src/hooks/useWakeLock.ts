import { useCallback, useEffect, useState } from 'react';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener: (type: string, listener: () => void) => void;
}

export function useWakeLock() {
  const [supported] = useState(() => typeof navigator !== 'undefined' && 'wakeLock' in navigator);
  const [active, setActive] = useState(false);
  const [sentinel, setSentinel] = useState<WakeLockSentinelLike | null>(null);

  const requestLock = useCallback(async () => {
    if (!supported) return false;
    try {
      const nav = navigator as unknown as {
        wakeLock: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      const lock = await nav.wakeLock.request('screen');
      lock.addEventListener('release', () => {
        setActive(false);
        setSentinel(null);
      });
      setSentinel(lock);
      setActive(true);
      return true;
    } catch {
      setActive(false);
      return false;
    }
  }, [supported]);

  const releaseLock = useCallback(async () => {
    if (sentinel && !sentinel.released) {
      try {
        await sentinel.release();
      } catch {
        // ignore
      }
    }
    setSentinel(null);
    setActive(false);
  }, [sentinel]);

  const toggle = useCallback(async () => {
    if (active) {
      await releaseLock();
      return false;
    }
    return requestLock();
  }, [active, releaseLock, requestLock]);

  // Re-acquire lock when user comes back to tab/PWA
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'visible' && active && !sentinel) {
        void requestLock();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [active, sentinel, requestLock]);

  useEffect(() => {
    return () => {
      if (sentinel && !sentinel.released) {
        void sentinel.release();
      }
    };
  }, [sentinel]);

  return { supported, active, toggle };
}
