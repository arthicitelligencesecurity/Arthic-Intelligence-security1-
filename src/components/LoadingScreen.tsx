import { useEffect, useState } from 'react';
import { COMPANY } from '../data/company';
import { SafeImage } from './SafeImage';

const SECURITY_QUOTES = [
  'Safety is not a gadget, it is a disciplined state of mind.',
  'Vigilance today secures the peace of tomorrow.',
  'True security is built on trust, integrity, and constant readiness.',
  'Protecting what matters most starts with people you can rely on.',
  'Discipline and alertness are the strongest shields of any premise.',
  'Peace of mind begins the moment trained hands take the watch.',
  'Security is everyone’s comfort — and our full-time responsibility.',
  'Every safe workplace stands on quiet, dependable dedication.',
  'Prevention is the highest form of protection.',
  'Committed guards turn concern into confidence, day and night.',
  'Strength with courtesy defines professional security.',
  'Your safety is our priority — across every shift, every gate, every hour.',
];

const LAST_QUOTE_KEY = 'ais_last_loading_quote_idx';

function pickNextQuote(): string {
  try {
    const rawPrev = window.sessionStorage.getItem(LAST_QUOTE_KEY);
    const prevIdx = rawPrev !== null ? Number(rawPrev) : -1;
    let nextIdx = Math.floor(Math.random() * SECURITY_QUOTES.length);

    if (SECURITY_QUOTES.length > 1 && nextIdx === prevIdx) {
      nextIdx = (prevIdx + 1 + Math.floor(Math.random() * (SECURITY_QUOTES.length - 1))) % SECURITY_QUOTES.length;
    }

    window.sessionStorage.setItem(LAST_QUOTE_KEY, String(nextIdx));
    return SECURITY_QUOTES[nextIdx];
  } catch {
    return SECURITY_QUOTES[Math.floor(Math.random() * SECURITY_QUOTES.length)];
  }
}

export function LoadingScreen() {
  const [quote] = useState<string>(() => (typeof window !== 'undefined' ? pickNextQuote() : SECURITY_QUOTES[0]));
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 950;
    const startTime = performance.now();
    let frameId = 0;
    let fadeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setIsFading(true);
        fadeTimer = window.setTimeout(() => setIsDone(true), 350);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${COMPANY.shortName}`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-navy-950 text-white transition-opacity duration-350 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle warm radial backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(217, 119, 6, 0.22) 0%, rgba(10, 17, 32, 0) 58%)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center max-w-md w-full">
        {/* Framed Company Logo */}
        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden bg-white p-2 flex items-center justify-center">
              <SafeImage
                src={COMPANY.logoUrl}
                alt="Arthic Intelligence Security logo"
                fit="contain"
                className="w-full h-full rounded-full"
              />
            </div>
          </div>
        </div>

        <p className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
          {COMPANY.shortName}
        </p>

        {/* Loading Bar */}
        <div className="mt-6 w-full max-w-xs">
          <div className="h-2.5 w-full rounded-full bg-white/10 border border-white/15 overflow-hidden p-[2px]">
            <div
              className="loader-bar-fill h-full rounded-full transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 font-mono tabular-nums text-xs font-medium text-amber-300">
            Loading... {progress}%
          </p>
        </div>

        {/* Rotating Quote */}
        <blockquote className="mt-7 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-200 leading-relaxed max-w-sm">
          “{quote}”
        </blockquote>
      </div>
    </div>
  );
}
