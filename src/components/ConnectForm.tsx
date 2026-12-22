import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { COMPANY } from '../data/company';

interface ConnectFormProps {
  heading?: string;
  subtitle?: string;
  submitLabel?: string;
  defaultRequirement?: string;
  requirementPlaceholder?: string;
  sourceLabel?: string;
  compact?: boolean;
}

export function ConnectForm({
  heading = 'Connect With Us',
  subtitle = 'Share your requirement and our team will reach out promptly.',
  submitLabel = 'Submit Request',
  defaultRequirement = '',
  requirementPlaceholder = 'Describe guards needed, warehouse labour, shift timing, or job inquiry',
  sourceLabel = 'Website Inquiry',
  compact = false,
}: ConnectFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [requirement, setRequirement] = useState(defaultRequirement);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+\s-]/g, '').trim();
    const digitsOnly = cleanedPhone.replace(/\D/g, '');
    const cleanedEmail = email.trim();
    const cleanedLocation = location.trim();
    const cleanedReq = requirement.trim();

    if (!cleanedName) {
      setStatus('error');
      setFeedback('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setStatus('error');
      setFeedback('Please enter a valid 10-digit phone number.');
      return;
    }
    if (cleanedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address or leave the field blank.');
      return;
    }
    if (!cleanedLocation) {
      setStatus('error');
      setFeedback('Please enter your location or site area.');
      return;
    }
    if (!cleanedReq) {
      setStatus('error');
      setFeedback('Please enter your requirement.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(COMPANY.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: sourceLabel,
          name: cleanedName,
          number: cleanedPhone,
          email: cleanedEmail || 'Not provided',
          location: cleanedLocation,
          requirement: cleanedReq,
        }),
      });

      if (!response.ok) {
        let serverError = 'Unable to send your request right now. Please try calling us directly.';
        try {
          const data = await response.json();
          if (data?.errors && Array.isArray(data.errors) && data.errors[0]?.message) {
            serverError = data.errors[0].message;
          }
        } catch {
          // keep fallback message
        }
        setStatus('error');
        setFeedback(serverError);
        return;
      }

      setStatus('success');
      setFeedback('Thank you. Your details have been submitted and our team will contact you shortly.');
      setName('');
      setPhone('');
      setEmail('');
      setLocation('');
      setRequirement(defaultRequirement);
    } catch {
      setStatus('error');
      setFeedback('Network error while submitting the form. Please check your connection or call 8910835709.');
    }
  }

  return (
    <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-amber-400 via-amber-200/70 to-amber-600 shadow-2xl">
      <div className="rounded-[1.4rem] bg-gradient-to-br from-navy-950 via-slate-900 to-navy-950 overflow-hidden text-white">
        {/* Luxury header bar */}
        <div className="px-6 sm:px-8 py-5 bg-gradient-to-r from-amber-500/15 via-transparent to-amber-400/10 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{heading}</h3>
            <p className="mt-1 text-sm text-slate-300 leading-relaxed">{subtitle}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-amber-300" />
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`name-${sourceLabel}`} className="block text-xs font-semibold text-amber-200/90 mb-1.5 ml-1">
                Full Name <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`name-${sourceLabel}`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/15 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor={`phone-${sourceLabel}`} className="block text-xs font-semibold text-amber-200/90 mb-1.5 ml-1">
                Phone Number <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`phone-${sourceLabel}`}
                  name="number"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full h-11 pl-10 pr-4 text-sm font-mono tabular-nums text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/15 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`email-${sourceLabel}`} className="block text-xs font-semibold text-amber-200/90 mb-1.5 ml-1">
                Email <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`email-${sourceLabel}`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/15 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor={`location-${sourceLabel}`} className="block text-xs font-semibold text-amber-200/90 mb-1.5 ml-1">
                Location <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`location-${sourceLabel}`}
                  name="location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Sodepur, Dum Dum, Kolkata"
                  className="w-full h-11 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/15 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor={`req-${sourceLabel}`} className="block text-xs font-semibold text-amber-200/90 mb-1.5 ml-1">
              Requirement <span className="text-amber-400">*</span>
            </label>
            <div className="relative">
              <MessageSquareText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <textarea
                id={`req-${sourceLabel}`}
                name="requirement"
                required
                rows={compact ? 3 : 4}
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                placeholder={requirementPlaceholder}
                className="w-full pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:bg-white/15 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-all resize-y"
              />
            </div>
          </div>

          {status === 'success' && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-sm"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-300" />
              <span>{feedback}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-500/20 border border-red-400/40 text-red-100 text-sm"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-bold text-navy-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 rounded-full hover:from-amber-200 hover:to-amber-400 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {submitLabel}
                </>
              )}
            </button>

            <p className="text-xs text-slate-300">
              Urgent? Call{' '}
              <a
                href={`tel:${COMPANY.contacts.hr.phone}`}
                className="font-mono tabular-nums font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2"
              >
                {COMPANY.contacts.hr.phone}
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
