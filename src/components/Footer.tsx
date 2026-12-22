import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, NAV_ITEMS } from '../data/company';
import { SafeImage } from './SafeImage';
import { SodepurMap } from './SodepurMap';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand + About */}
          <div className="lg:col-span-4">
            <a href="/index.html" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-amber-400/70 bg-white shrink-0">
                <SafeImage
                  src={COMPANY.logoUrl}
                  alt="Arthic Intelligence Security logo"
                  fit="contain"
                  className="w-full h-full"
                />
              </div>
              <div>
                <p className="font-display font-bold text-base text-white leading-tight">
                  {COMPANY.shortName}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Est. {COMPANY.since}</p>
              </div>
            </a>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY.legalName}. {COMPANY.tagline} Supplying vetted guards, warehouse labour, and facility support across Kolkata and North 24 Parganas.
            </p>

            <dl className="mt-5 space-y-1 text-xs text-slate-400 font-mono tabular-nums">
              <div>GST: {COMPANY.gst}</div>
              <div>CIN: {COMPANY.cin}</div>
            </dl>
          </div>

          {/* Column 2: Quick Links + Direct Contact */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-amber-400 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Reach Us</h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-300">HR ({COMPANY.contacts.hr.name}): </span>
                    <a href={`tel:${COMPANY.contacts.hr.phone}`} className="font-mono tabular-nums hover:text-white">
                      {COMPANY.contacts.hr.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-300">MD ({COMPANY.contacts.md.name}): </span>
                    <a href={`tel:${COMPANY.contacts.md.phone}`} className="font-mono tabular-nums hover:text-white">
                      {COMPANY.contacts.md.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-white break-all">
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <span>{COMPANY.address}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Interactive Movable Google Map at Sodepur, Kolkata */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold text-white mb-3">
              Office Location — Sodepur, Kolkata
            </h3>
            <SodepurMap />
            <p className="mt-2 text-[11px] text-slate-500">
              Drag or zoom to explore Sodepur. Map features powered by Google Maps Platform.
            </p>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-8 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <p>
            Registered with {COMPANY.roc} · Incorporated {COMPANY.incorporated}
          </p>
        </div>
      </div>
    </footer>
  );
}
