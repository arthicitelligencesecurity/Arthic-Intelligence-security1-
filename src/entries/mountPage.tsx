import { createRoot } from 'react-dom/client';
import type { ReactNode } from 'react';
import '../index.css';

// Register global Google Maps quota / auth error listeners before React mount
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

export function mountPage(element: ReactNode) {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;
  createRoot(rootEl).render(element);
}
