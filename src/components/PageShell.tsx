import { ReactNode, useEffect, useState } from 'react';
import { PageRoute } from '../data/company';
import { Footer } from './Footer';
import { GeminiChatbot } from './GeminiChatbot';
import { Header } from './Header';
import { LoadingScreen } from './LoadingScreen';

interface PageShellProps {
  currentPage: PageRoute;
  children: ReactNode;
}

const PAGE_BG_CLASS: Record<PageRoute, string> = {
  home: 'bg-page-home',
  services: 'bg-page-services',
  sites: 'bg-page-sites',
  careers: 'bg-page-careers',
  contact: 'bg-page-contact',
};

export function PageShell({ currentPage, children }: PageShellProps) {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col text-slate-900 ${PAGE_BG_CLASS[currentPage]}`}>
      <LoadingScreen />
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPage={currentPage} />
      <main className="flex-1 page-enter">{children}</main>
      <Footer />
      <GeminiChatbot />
    </div>
  );
}
