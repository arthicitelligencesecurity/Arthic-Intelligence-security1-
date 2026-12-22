import { useEffect, useState } from 'react';
import { ArrowRight, Building2, ClipboardCheck, Phone, ShieldCheck, Users } from 'lucide-react';
import { CLIENT_SITES, COMPANY, IMAGES, SERVICES } from '../data/company';
import { ConnectForm } from '../components/ConnectForm';
import { SafeImage } from '../components/SafeImage';

const HERO_TAGLINE =
  'Security service provider specializing in guard services for residential, corporate, and commercial needs — plus verified warehouse labour & facility helpers with 24/7 supervision.';

const GOLDEN_STATS = [
  { value: '2018', label: 'Operational across Kolkata' },
  { value: '24 / 7', label: 'Day & night shift supervision' },
  { value: '4+', label: 'Active major client sites' },
  { value: '98%', label: 'Applicant selection rate' },
];

export function HomePage() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedText(HERO_TAGLINE);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(HERO_TAGLINE.slice(0, index));
      if (index >= HERO_TAGLINE.length) {
        window.clearInterval(timer);
      }
    }, 26);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-page-home">
      {/* Redesigned Hero: Logo + Red Blinking Since 2018 Dot + Highlighted Identity */}
      <section className="relative overflow-hidden mx-2 sm:mx-4 mt-2 sm:mt-3 rounded-3xl shadow-2xl border border-amber-300/60 bg-navy-950 text-white">
        <div className="absolute inset-0">
          <img
            src={IMAGES.bgHome}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-950/82 to-amber-950/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Identity & Highlight Block */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Logo + Since 2018 with red blinking dot */}
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white p-1.5 border-2 border-amber-400 shadow-lg shrink-0">
                  <SafeImage
                    src={COMPANY.logoUrl}
                    alt="Arthic Intelligence Security logo"
                    fit="contain"
                    className="w-full h-full rounded-xl"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-red-400/50 w-fit">
                    <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                      <span className="blink-red-dot absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-90" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600 ring-2 ring-red-300/70" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold tracking-wide text-white">
                      Since 2018
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-200 font-medium">
                    Sodepur, Kolkata · North 24 Parganas
                  </p>
                </div>
              </div>

              <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-white">
                <span className="text-amber-300">Arthic Intelligence Security</span>{' '}
                &amp; Labour Sourcing (OPC) Pvt. Ltd.
              </h1>

              {/* Centered bold normal-font tagline with smooth typing animation */}
              <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-400/20 via-amber-300/15 to-amber-400/20 border border-amber-300/40 backdrop-blur-xs max-w-2xl text-center">
                <p
                  className="font-sans font-bold text-sm sm:text-base text-white leading-relaxed min-h-[4.75rem] sm:min-h-[3.5rem]"
                  aria-label={HERO_TAGLINE}
                >
                  {typedText}
                  <span
                    className="typing-caret inline-block w-[2px] h-[1em] bg-amber-300 align-middle ml-1"
                    aria-hidden="true"
                  />
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="/contact.html"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-navy-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 rounded-full hover:from-amber-200 hover:to-amber-400 shadow-lg transition-all whitespace-nowrap shrink-0"
                >
                  Request Deployment
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/careers.html"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-amber-300/50 bg-white/10 backdrop-blur-xs rounded-full hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                >
                  Apply as Security Guard
                </a>
              </div>
            </div>

            {/* Right Framed Field Operations Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl p-1.5 bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 shadow-2xl">
                <div className="aspect-[4/3] lg:aspect-[5/4] rounded-[1.35rem] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={IMAGES.heroCommand}
                    alt="Uniformed Arthic Intelligence Security guards stationed at a corporate office tower in Kolkata"
                    className="w-full h-full object-cover"
                    fallbackLabel="Arthic Intelligence Security Field Operations"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Round Golden-Background Stat Frames (zero huge vertical gaps) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
          {GOLDEN_STATS.map((stat) => (
            <div
              key={stat.value}
              className="stat-gold-circle w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 border-white/90 flex flex-col items-center justify-center text-center px-3 transition-transform duration-200 hover:scale-105"
            >
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-navy-950 leading-none">
                {stat.value}
              </p>
              <p className="mt-2 text-xs sm:text-[13px] font-semibold text-amber-950 leading-snug max-w-[125px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Overview Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        <div className="bg-white/90 backdrop-blur-xs border border-orange-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-amber-800 uppercase mb-1.5">
                Company Profile
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Registered compliance &amp; disciplined supervision
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                {COMPANY.summary}
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-orange-200/80 pt-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500">GST Number</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900">{COMPANY.gst}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500">CIN ({COMPANY.roc})</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900">{COMPANY.cin}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500">Incorporated</dt>
                  <dd className="font-semibold text-slate-900">{COMPANY.incorporated}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-orange-50/90 border border-orange-200/90 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-amber-700 mb-2" />
                <h3 className="text-base font-semibold text-slate-900">Verified Guard Screening</h3>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  Every guard completes identity verification and site briefing prior to deployment.
                </p>
              </div>
              <div className="p-5 bg-orange-50/90 border border-orange-200/90 rounded-2xl">
                <Building2 className="w-5 h-5 text-amber-700 mb-2" />
                <h3 className="text-base font-semibold text-slate-900">Multi-Sector Coverage</h3>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  Active operations spanning housing complexes, quick-commerce warehouses, and factories.
                </p>
              </div>
              <div className="p-5 bg-orange-50/90 border border-orange-200/90 rounded-2xl">
                <Users className="w-5 h-5 text-amber-700 mb-2" />
                <h3 className="text-base font-semibold text-slate-900">Rapid Shift Backup</h3>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  Dedicated HR desk led by {COMPANY.contacts.hr.name} ensures smooth shift handovers.
                </p>
              </div>
              <div className="p-5 bg-orange-50/90 border border-orange-200/90 rounded-2xl">
                <ClipboardCheck className="w-5 h-5 text-amber-700 mb-2" />
                <h3 className="text-base font-semibold text-slate-900">Vendor-Ready Compliance</h3>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  GST-registered private limited entity registered with ROC Kolkata.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Architectural Grid Services Preview (tightly connected) */}
      <section className="mx-2 sm:mx-4 rounded-3xl surface-grid-dark text-white overflow-hidden border border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-1">
                Core Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Security personnel &amp; workforce sourcing
              </h2>
            </div>
            <a
              href="/services.html"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-400/40 text-xs sm:text-sm font-semibold text-amber-300 hover:bg-amber-500/30 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <article className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-slate-800 overflow-hidden">
                <SafeImage
                  src={SERVICES[0].image}
                  alt={SERVICES[0].imageAlt}
                  className="w-full h-full"
                  fallbackLabel={SERVICES[0].title}
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-amber-400 font-medium">
                    <span className="font-mono tabular-nums">{SERVICES[0].number}.</span> {SERVICES[0].categoryLabel}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-white">
                    {SERVICES[0].title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {SERVICES[0].description}
                  </p>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-5">
              {SERVICES.slice(1, 3).map((service) => (
                <article
                  key={service.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 flex-1"
                >
                  <div className="sm:col-span-5 bg-slate-800 min-h-[140px] sm:min-h-0">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full"
                      fallbackLabel={service.title}
                    />
                  </div>
                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
                    <p className="text-xs text-amber-400 font-medium">
                      <span className="font-mono tabular-nums">{service.number}.</span> {service.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Active Sites Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-bold tracking-wider text-amber-800 uppercase mb-1">
              Active Deployments
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Major client sites across Kolkata
            </h2>
          </div>
          <a
            href="/sites.html"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-orange-200 text-xs sm:text-sm font-semibold text-slate-900 hover:border-amber-500 transition-colors whitespace-nowrap shrink-0"
          >
            View all sites
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLIENT_SITES.map((site) => (
            <a
              key={site.id}
              href="/sites.html"
              className="group bg-white border border-orange-200 rounded-3xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all"
            >
              <div
                className={`aspect-[4/3] overflow-hidden ${
                  site.imageFit === 'contain' ? 'bg-white p-5' : 'bg-slate-100'
                }`}
              >
                <SafeImage
                  src={site.image}
                  alt={site.imageAlt}
                  fit={site.imageFit}
                  fallbackType="building"
                  fallbackLabel={site.name}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs text-amber-700 font-medium">{site.sector}</p>
                <h3 className="mt-1 text-base font-bold text-slate-900">{site.name}</h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-snug">{site.location}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Premium Connect With Us Section */}
      <section id="home-connect" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-amber-800 uppercase mb-1">
                Direct Inquiry
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Connect with our operations desk
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                Need uniformed guards, warehouse labour, or applying for a post? Send your details or call us directly.
              </p>
            </div>

            <div className="space-y-4 bg-white border border-orange-200 rounded-3xl p-5 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-amber-800" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">HR Department (Hiring &amp; Interviews)</p>
                  <p className="text-sm font-bold text-slate-900">{COMPANY.contacts.hr.name}</p>
                  <a
                    href={`tel:${COMPANY.contacts.hr.phone}`}
                    className="text-sm font-mono tabular-nums font-medium text-amber-800 hover:underline"
                  >
                    +91 {COMPANY.contacts.hr.phone}
                  </a>
                </div>
              </div>
              <div className="pt-3.5 border-t border-orange-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-amber-800" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Managing Director (Business &amp; Contracts)</p>
                  <p className="text-sm font-bold text-slate-900">{COMPANY.contacts.md.name}</p>
                  <a
                    href={`tel:${COMPANY.contacts.md.phone}`}
                    className="text-sm font-mono tabular-nums font-medium text-amber-800 hover:underline"
                  >
                    +91 {COMPANY.contacts.md.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConnectForm
              heading="Connect With Us"
              subtitle="Fill in your details below and we will get back to you quickly."
              submitLabel="Send Inquiry"
              sourceLabel="Home Page Connect Form"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
