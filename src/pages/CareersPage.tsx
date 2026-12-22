import { Award, Check, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CAREER_OPENING, COMPANY, IMAGES } from '../data/company';
import { ConnectForm } from '../components/ConnectForm';
import { SafeImage } from '../components/SafeImage';

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Submit Form or Call HR',
    desc: `Share your details below or call ${COMPANY.contacts.hr.name} at ${COMPANY.contacts.hr.phone}.`,
  },
  {
    step: '02',
    title: 'Walk-in Interview',
    desc: 'Bring basic ID proof and 10th pass qualification documents to our Sodepur office.',
  },
  {
    step: '03',
    title: 'Instant Joining & Post',
    desc: 'Receive site assignment, uniform guidance, and shift briefing with 98% selection rate.',
  },
];

export function CareersPage() {
  return (
    <div className="bg-page-careers pb-8">
      {/* Sunlit Campus Hero */}
      <section className="relative overflow-hidden mx-2 sm:mx-4 mt-2 sm:mt-3 rounded-3xl bg-slate-900 text-white border border-pink-300/60 shadow-xl">
        <div className="absolute inset-0">
          <img
            src={IMAGES.bgCareers}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-pink-950/75 to-navy-950/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-8 lg:py-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-pink-200 uppercase mb-2">
                Join Our Security Team
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-white">
                Now Hiring: Security Guard — Kolkata
              </h1>
              <p className="mt-3 text-sm sm:text-base text-pink-50 leading-relaxed">
                Stable monthly pay, 12 hrs duty schedule, respectful supervision, and instant joining across Kolkata and North 24 Parganas.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-amber-300 font-semibold">
                <span>{CAREER_OPENING.selectionRate}</span>
                <span aria-hidden="true" className="text-pink-300/70">·</span>
                <span>{CAREER_OPENING.dutyHours}</span>
                <span aria-hidden="true" className="text-pink-300/70">·</span>
                <span>{CAREER_OPENING.joining}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#apply-form"
                  className="inline-flex items-center px-6 py-3 text-sm font-bold text-navy-950 bg-gradient-to-r from-amber-300 to-amber-400 rounded-full hover:from-amber-200 hover:to-amber-300 transition-colors"
                >
                  Apply Online
                </a>
                <a
                  href={`tel:${COMPANY.contacts.hr.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-pink-200/50 bg-white/10 backdrop-blur-xs rounded-full hover:bg-white/20 transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  {COMPANY.contacts.hr.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl p-1.5 bg-gradient-to-br from-amber-300 via-pink-400 to-amber-400 shadow-2xl">
                <div className="aspect-[16/10] rounded-[1.35rem] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={IMAGES.careersTeam}
                    alt="Disciplined security guard team attending morning roll-call briefing"
                    className="w-full h-full object-cover"
                    fallbackLabel="Security Guard Team Briefing"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Designed Frame for Open Vacancy Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Ornate Vacancy Frame */}
          <div className="lg:col-span-7 vacancy-frame-outer">
            <div className="vacancy-frame-inner p-6 sm:p-8 relative overflow-hidden">
              {/* Decorative corner flourishes */}
              <svg
                className="absolute top-3 left-3 w-7 h-7 text-amber-500/80 pointer-events-none"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 20V6a4 4 0 0 1 4-4h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <svg
                className="absolute top-3 right-3 w-7 h-7 text-amber-500/80 pointer-events-none"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path d="M8 2h14a4 4 0 0 1 4 4v14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <svg
                className="absolute bottom-3 left-3 w-7 h-7 text-pink-600/70 pointer-events-none"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 8v14a4 4 0 0 0 4 4h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <svg
                className="absolute bottom-3 right-3 w-7 h-7 text-pink-600/70 pointer-events-none"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path d="M26 8v14a4 4 0 0 1-4 4H8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              {/* Header inside decorative frame */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-pink-200/80">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-pink-700 uppercase">
                    <Award className="w-4 h-4 text-amber-600" />
                    Open Vacancy Details
                  </p>
                  <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                    Job Role: {CAREER_OPENING.role}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-700 font-medium">
                    <MapPin className="w-4 h-4 text-pink-600 shrink-0" />
                    {CAREER_OPENING.location}
                  </p>
                </div>

                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 text-navy-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm">
                  <Clock className="w-4 h-4" />
                  {CAREER_OPENING.dutyHours}
                </div>
              </div>

              {/* Framed Criteria Ledger */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-pink-50 border border-pink-200">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700">Salary</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 font-mono tabular-nums">
                    {CAREER_OPENING.salary}
                  </p>
                  <p className="text-xs text-slate-600">({CAREER_OPENING.salaryNote})</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Duty Hours</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{CAREER_OPENING.dutyHours}</p>
                  <p className="text-xs text-slate-600">Day &amp; night shifts available</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-pink-200">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700">Age</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 font-mono tabular-nums">
                    {CAREER_OPENING.age}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-pink-200">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700">Qualification</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{CAREER_OPENING.qualification}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-pink-200">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700">Joining</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{CAREER_OPENING.joining}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-100 border border-amber-300">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-900">Selection Rate</p>
                  <p className="mt-0.5 text-sm font-bold text-amber-950 font-mono tabular-nums">
                    {CAREER_OPENING.selectionRate}
                  </p>
                </div>
              </div>

              {/* Benefits & Support inside the same ornate frame */}
              <div className="mt-6 pt-5 border-t-2 border-dashed border-pink-200">
                <h3 className="inline-flex items-center gap-2 text-base font-bold text-slate-900 mb-3">
                  <ShieldCheck className="w-4 h-4 text-pink-700" />
                  Benefits &amp; Support
                </h3>
                <ul className="space-y-2">
                  {CAREER_OPENING.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <span className="w-5 h-5 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Guard Portrait + HR Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white bg-white shadow-lg">
              <SafeImage
                src={IMAGES.securityGuard}
                alt="Uniformed security guard standing at corporate access desk"
                className="w-full h-full"
                fallbackLabel="Security Guard Position"
              />
            </div>

            <div className="bg-navy-950 text-white rounded-3xl p-6 border-2 border-amber-400/70 shadow-xl">
              <p className="text-xs font-bold tracking-wider text-amber-400 uppercase">
                Direct HR Interview Desk
              </p>
              <p className="mt-1.5 text-xl font-bold text-white">{COMPANY.contacts.hr.name}</p>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                Call to confirm your walk-in interview slot at F-16, School Road, Sodepur.
              </p>
              <a
                href={`tel:${COMPANY.contacts.hr.phone}`}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-navy-950 bg-amber-400 rounded-full hover:bg-amber-300 transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4" />
                +91 {COMPANY.contacts.hr.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compact 3-Step Hiring Process Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HIRING_STEPS.map((item) => (
            <div key={item.step} className="p-5 bg-white/90 border border-pink-200 rounded-3xl shadow-xs">
              <p className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pink-600 text-white font-mono tabular-nums text-xs font-bold">
                {item.step}
              </p>
              <h3 className="mt-3 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Application Form */}
      <section id="apply-form" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ConnectForm
          heading="Apply for Security Guard"
          subtitle="Submit your details below for instant interview scheduling with our HR desk."
          submitLabel="Submit Application"
          defaultRequirement="Applying for Security Guard position (12 hrs duty, Kolkata, West Bengal)"
          requirementPlaceholder="Mention preferred duty area, past experience (if any), and when you can join"
          sourceLabel="Careers Security Guard Application"
        />
      </section>
    </div>
  );
}
