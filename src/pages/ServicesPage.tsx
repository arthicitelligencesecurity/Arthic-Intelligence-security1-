import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGES, ServiceCategory, SERVICES } from '../data/company';
import { SafeImage } from '../components/SafeImage';

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'security', label: 'Security Guards' },
  { id: 'workforce', label: 'Warehouse Labour' },
  { id: 'facility', label: 'Helpers & Housekeeping' },
];

const DEPLOYMENT_STEPS = [
  {
    step: '01',
    title: 'Site Assessment',
    detail: 'We inspect entry points, shift hours, footfall, and specific operational duties.',
  },
  {
    step: '02',
    title: 'Staff Screening',
    detail: 'Personnel are verified, briefed on site protocols, and prepared in proper uniform.',
  },
  {
    step: '03',
    title: 'Shift Handover',
    detail: 'Assigned guards, labour, or helpers report on schedule with structured roll call.',
  },
  {
    step: '04',
    title: 'Ongoing Supervision',
    detail: 'Routine supervisor checks and backup staffing keep every post covered consistently.',
  },
];

export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-page-services pb-8">
      {/* Bright Marble Architectural Hero */}
      <section className="relative overflow-hidden mx-2 sm:mx-4 mt-2 sm:mt-3 rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
        <div className="absolute inset-0">
          <img
            src={IMAGES.bgServices}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-white/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-amber-800 uppercase mb-2">
              Services &amp; Workforce Division
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-slate-900">
              Dedicated guards, industrial labour, and facility support teams
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              Structured staffing tailored for residential societies, corporate towers, quick-commerce warehouses, and manufacturing units across Kolkata.
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/85 backdrop-blur-sm border border-slate-300/70 rounded-full"
              role="tablist"
              aria-label="Filter services by category"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs font-semibold'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              <span className="font-mono tabular-nums font-bold text-slate-900">{filteredServices.length}</span> active {filteredServices.length === 1 ? 'category' : 'categories'}
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Rounded Editorial Showcase Rows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {filteredServices.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              className={`rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs ${
                reversed ? 'surface-dot-slate' : 'bg-white'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full"
                      fallbackLabel={service.title}
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="text-xs font-bold tracking-wider text-amber-700 uppercase">
                    <span className="font-mono tabular-nums">{service.number}.</span> {service.categoryLabel}
                  </p>
                  <h2 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4">
                    {service.coverage.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-800">
                        <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <a
                      href="/contact.html"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-full hover:bg-amber-700 transition-colors"
                    >
                      Request {service.title}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Dark Navy Operational Deployment Timeline */}
      <section className="mx-2 sm:mx-4 rounded-3xl surface-grid-dark text-white overflow-hidden border border-slate-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-1">
              How We Deploy
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              A disciplined four-step onboarding workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-slate-800 pt-6">
            {DEPLOYMENT_STEPS.map((item) => (
              <div key={item.step} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-mono tabular-nums text-2xl font-bold text-amber-400">
                  {item.step}
                </p>
                <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-300">
              Need a combined security and warehouse manpower proposal?
            </p>
            <a
              href="/contact.html"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-navy-950 bg-amber-400 rounded-full hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              Contact Sales Desk
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
