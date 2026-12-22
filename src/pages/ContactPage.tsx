import { ArrowDown, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/company';
import { ConnectForm } from '../components/ConnectForm';

export function ContactPage() {
  return (
    <div className="bg-page-contact pb-8 text-white">
      {/* Executive Boardroom Hero framed on vibrant Magenta background */}
      <section className="relative mx-2 sm:mx-4 mt-2 sm:mt-3 rounded-3xl bg-navy-950 text-white overflow-hidden border border-pink-300/40 shadow-2xl">
        <div className="absolute inset-0">
          <img
            src={IMAGES.bgContact}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-950/90 via-navy-950/80 to-fuchsia-950/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-amber-300 uppercase mb-2">
              Contact &amp; Corporate Desk
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-white">
              Speak directly with our leadership &amp; HR team
            </h1>
            <p className="mt-3 text-sm sm:text-base text-pink-50 leading-relaxed">
              Reach out for residential society security contracts, warehouse labour deployment, or immediate job interviews in Kolkata.
            </p>
          </div>
        </div>
      </section>

      {/* Compact Rounded 3-column Quick Action Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href={`tel:${COMPANY.contacts.hr.phone}`}
            className="p-4 rounded-3xl bg-white/95 text-slate-900 border border-pink-200 flex items-center gap-3.5 shadow-lg hover:scale-[1.01] transition-transform"
          >
            <div className="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-fuchsia-800" />
            </div>
            <div>
              <p className="text-xs text-slate-500">HR — {COMPANY.contacts.hr.name}</p>
              <p className="text-sm font-mono tabular-nums font-bold text-slate-900">
                +91 {COMPANY.contacts.hr.phone}
              </p>
            </div>
          </a>

          <a
            href={`tel:${COMPANY.contacts.md.phone}`}
            className="p-4 rounded-3xl bg-white/95 text-slate-900 border border-pink-200 flex items-center gap-3.5 shadow-lg hover:scale-[1.01] transition-transform"
          >
            <div className="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-fuchsia-800" />
            </div>
            <div>
              <p className="text-xs text-slate-500">MD — {COMPANY.contacts.md.name}</p>
              <p className="text-sm font-mono tabular-nums font-bold text-slate-900">
                +91 {COMPANY.contacts.md.phone}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${COMPANY.email}`}
            className="p-4 rounded-3xl bg-white/95 text-slate-900 border border-pink-200 flex items-center gap-3.5 shadow-lg hover:scale-[1.01] transition-transform min-w-0"
          >
            <div className="w-10 h-10 rounded-full bg-fuchsia-100 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-fuchsia-800" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Official Email</p>
              <p className="text-sm font-semibold text-slate-900 truncate">{COMPANY.email}</p>
            </div>
          </a>
        </div>
      </section>

      {/* Main Executive Workspace on Magenta Canvas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Authoritative Directory Panel */}
          <aside className="lg:col-span-5 bg-white/95 text-slate-900 rounded-3xl p-6 sm:p-7 border border-pink-200 shadow-2xl space-y-5">
            <div>
              <p className="text-xs font-bold tracking-wider text-fuchsia-800 uppercase mb-1">
                Registered Office
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900">
                {COMPANY.legalName}
              </h2>
            </div>

            <div className="space-y-4 border-t border-pink-100 pt-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-fuchsia-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Office Location</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800 leading-relaxed">{COMPANY.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-fuchsia-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">HR Department (Hiring &amp; Interviews)</p>
                  <p className="text-sm font-bold text-slate-900">{COMPANY.contacts.hr.name}</p>
                  <a
                    href={`tel:${COMPANY.contacts.hr.phone}`}
                    className="text-sm font-mono tabular-nums font-semibold text-fuchsia-800 hover:underline"
                  >
                    +91 {COMPANY.contacts.hr.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-fuchsia-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Managing Director (Contracts)</p>
                  <p className="text-sm font-bold text-slate-900">{COMPANY.contacts.md.name}</p>
                  <a
                    href={`tel:${COMPANY.contacts.md.phone}`}
                    className="text-sm font-mono tabular-nums font-semibold text-fuchsia-800 hover:underline"
                  >
                    +91 {COMPANY.contacts.md.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-pink-100 pt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-fuchsia-800 font-bold text-xs uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                Corporate Registration
              </div>
              <div>
                <p className="text-xs text-slate-500">GST Number</p>
                <p className="font-mono tabular-nums font-bold text-slate-900">{COMPANY.gst}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">CIN Number</p>
                <p className="font-mono tabular-nums font-bold text-slate-900">{COMPANY.cin}</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Registered with {COMPANY.roc}; incorporated {COMPANY.incorporated}
                </p>
              </div>
            </div>
          </aside>

          {/* Right Premium Redesigned Form */}
          <div className="lg:col-span-7">
            <ConnectForm
              heading="Connect With Us"
              subtitle="Leave your contact details and requirement. Our team responds promptly to business contracts and job inquiries."
              submitLabel="Send Message"
              sourceLabel="Contact Us Page Form"
            />
          </div>
        </div>
      </section>

      {/* Smooth cue down to footer map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <div className="rounded-full bg-white/15 border border-white/25 backdrop-blur-xs px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs sm:text-sm text-white font-medium">
            Visiting our Sodepur office? Explore the movable Google Map right below in the footer.
          </p>
          <a
            href="#office-map"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
          >
            View Sodepur Map
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
