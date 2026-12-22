import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CLIENT_SITES, IMAGES } from '../data/company';
import { SafeImage } from '../components/SafeImage';

type SectorFilter = 'all' | 'Residential Complex' | 'Quick-Commerce Logistics' | 'Industrial Manufacturing';

const SECTOR_TABS: { id: SectorFilter; label: string }[] = [
  { id: 'all', label: 'All Sites' },
  { id: 'Residential Complex', label: 'Residential' },
  { id: 'Quick-Commerce Logistics', label: 'Quick-Commerce' },
  { id: 'Industrial Manufacturing', label: 'Manufacturing' },
];

const CORRIDORS = ['Paikpara', 'Dum Dum', 'Kalindi', 'Birati', 'Uttarpara', 'Sodepur', 'North 24 Parganas'];

export function SitesPage() {
  const [sector, setSector] = useState<SectorFilter>('all');

  const visibleSites =
    sector === 'all'
      ? CLIENT_SITES
      : CLIENT_SITES.filter((s) => s.sector === sector);

  const featuredSite = sector === 'all' ? CLIENT_SITES[0] : null;
  const listSites = sector === 'all' ? CLIENT_SITES.slice(1) : visibleSites;

  return (
    <div className="bg-page-sites pb-8">
      {/* Aerial Twilight Hero framed cleanly on the wooden backdrop */}
      <section className="relative mx-2 sm:mx-4 mt-2 sm:mt-3 rounded-3xl bg-navy-950 text-white overflow-hidden border border-amber-300/40 shadow-2xl">
        <div className="absolute inset-0">
          <img
            src={IMAGES.bgSites}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/65 to-amber-950/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-12 text-center">
          <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase mb-2">
            Operational Footprint
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight max-w-3xl mx-auto text-white">
            Safeguarding residential towers, fulfillment hubs, and factories
          </h1>
          <p className="mt-3 text-sm sm:text-base text-amber-50/90 max-w-2xl mx-auto leading-relaxed">
            Active guard and manpower deployments across Paikpara, Dum Dum, Kalindi, Birati, Uttarpara, and Sodepur.
          </p>

          <div
            className="mt-6 inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 bg-white/10 backdrop-blur-md border border-amber-200/30 rounded-full"
            role="tablist"
            aria-label="Filter client sites by sector"
          >
            {SECTOR_TABS.map((tab) => {
              const active = sector === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSector(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-navy-950 font-bold'
                      : 'text-white hover:bg-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Sites Dossier Cards resting on Wooden Background */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {featuredSite && (
          <article className="bg-amber-50/95 border-2 border-amber-200/90 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-7 bg-slate-100 min-h-[240px] lg:min-h-[340px]">
              <SafeImage
                src={featuredSite.image}
                alt={featuredSite.imageAlt}
                fit={featuredSite.imageFit}
                fallbackType="building"
                fallbackLabel={featuredSite.name}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
              <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                01 · Featured {featuredSite.sector}
              </p>
              <h2 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-slate-900">
                {featuredSite.name}
              </h2>
              <p className="mt-2 inline-flex items-start gap-1.5 text-sm font-semibold text-amber-900">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" />
                {featuredSite.location}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                {featuredSite.description}
              </p>
              <div className="mt-4 pt-4 border-t border-amber-200 text-xs text-slate-600">
                Scope: <span className="font-semibold text-slate-900">{featuredSite.scope}</span>
              </div>
            </div>
          </article>
        )}

        <div className="space-y-5">
          {listSites.map((site, idx) => {
            const displayIndex = featuredSite ? idx + 2 : idx + 1;
            return (
              <article
                key={site.id}
                className="bg-amber-50/95 border-2 border-amber-200/90 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch shadow-xl"
              >
                <div
                  className={`md:col-span-4 min-h-[190px] ${
                    site.imageFit === 'contain'
                      ? 'bg-white p-7 border-b md:border-b-0 md:border-r border-amber-200/70'
                      : 'bg-slate-100'
                  }`}
                >
                  <SafeImage
                    src={site.image}
                    alt={site.imageAlt}
                    fit={site.imageFit}
                    fallbackType="building"
                    fallbackLabel={site.name}
                    className="w-full h-full"
                  />
                </div>
                <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 font-medium">
                    <span className="font-mono tabular-nums font-bold text-amber-800">0{displayIndex}.</span>
                    <span>{site.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{site.scope}</span>
                  </div>
                  <h2 className="mt-1.5 font-display font-bold text-xl sm:text-2xl text-slate-900">
                    {site.name}
                  </h2>
                  <p className="mt-1.5 inline-flex items-start gap-1.5 text-sm font-semibold text-amber-900">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" />
                    {site.location}
                  </p>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
                    {site.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Regional Corridor Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-950/92 text-white border border-amber-300/40 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-xl">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Active coverage corridors across Kolkata
            </h2>
            <p className="mt-1.5 text-sm text-amber-200 leading-relaxed">
              {CORRIDORS.join(' · ')}
            </p>
          </div>
          <a
            href="/contact.html"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-navy-950 bg-amber-400 rounded-full hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            Schedule Site Assessment
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
