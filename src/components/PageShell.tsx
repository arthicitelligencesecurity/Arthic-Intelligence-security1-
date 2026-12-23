import { AlertCircle } from 'lucide-react';
import { PageRoute } from '../data/company';

interface PageShellProps {
  currentPage: PageRoute;
  children?: React.ReactNode;
}

export function PageShell(_props: PageShellProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-10 text-center shadow-2xl">
        <div className="mx-auto w-14 h-14 rounded-full bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mb-5">
          <AlertCircle className="w-7 h-7 text-amber-400" strokeWidth={1.75} />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Website Closed
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          This website is currently closed and is no longer accepting inquiries, applications, or chat messages.
        </p>

        <div className="mt-6 pt-5 border-t border-slate-800 text-xs text-slate-500">
          Arthic Intelligence Security
        </div>
      </div>
    </div>
  );
}
