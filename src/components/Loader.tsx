import { useCallback, useEffect, useRef, useState } from 'react';
import { getCopy, getLocalizedInfo, type Lang } from '../i18n';

const LOADER_SEEN_KEY = 'minip-loader-seen';

interface LoaderProps {
  lang: Lang;
  onActiveChange?: (active: boolean) => void;
}

function shouldSkipLoader(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (window.location.hash && window.location.hash.length > 1) return true;
  try {
    if (window.sessionStorage.getItem(LOADER_SEEN_KEY) === '1') return true;
  } catch {
    // Ignore storage access errors
  }
  return false;
}

export function Loader({ lang, onActiveChange }: LoaderProps) {
  const [hidden, setHidden] = useState<boolean>(shouldSkipLoader);
  const [leaving, setLeaving] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);
  const unmountTimerRef = useRef<number | null>(null);
  const t = getCopy(lang);
  const info = getLocalizedInfo(lang);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    if (countRef.current) {
      countRef.current.textContent = '100%';
    }
    setLeaving(true);
    document.body.style.overflow = '';
    onActiveChange?.(false);

    unmountTimerRef.current = window.setTimeout(() => {
      setHidden(true);
    }, 740);
  }, [onActiveChange]);

  useEffect(() => {
    if (hidden) {
      onActiveChange?.(false);
      return;
    }

    try {
      window.sessionStorage.setItem(LOADER_SEEN_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    onActiveChange?.(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const minDurationMs = 340;
    const maxDurationMs = 650;
    const start = performance.now();
    let rafId = 0;
    let fontsReady = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const tick = (now: number) => {
      if (dismissedRef.current) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / maxDurationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      if (countRef.current) {
        countRef.current.textContent = `${Math.round(eased * 100)}%`;
      }

      if ((fontsReady && elapsed >= minDurationMs) || elapsed >= maxDurationMs) {
        dismiss();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      if (unmountTimerRef.current !== null) {
        window.clearTimeout(unmountTimerRef.current);
      }
      document.body.style.overflow = prevOverflow;
      onActiveChange?.(false);
    };
  }, [hidden, dismiss, onActiveChange]);

  if (hidden) return null;

  return (
    <div
      className={`loader${leaving ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t.loader.ariaLabel}
      onClick={dismiss}
    >
      <div className="loader-name">
        <span className="loader-title">{info.name}</span>
        <span className="loader-sub">{t.loader.subtitle}</span>
      </div>
      <div className="loader-count" ref={countRef} aria-hidden="true">
        0%
      </div>
    </div>
  );
}
