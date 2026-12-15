import { useState, FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Instagram,
  Mail,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  Send,
  Clock,
  Building2,
  Check,
} from 'lucide-react';
import { BRANCHES, BranchName, BUSINESS_INFO } from '../data/p5Data';
import { ALL_SERVICES } from '../data/services';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

const BRANCH_EMBED_URLS: Record<BranchName, string> = {
  'Noida Sec 78': BUSINESS_INFO.googleMapsEmbedUrl,
  'Noida Sec 18':
    'https://www.google.com/maps?q=P5+Fitness,+Sector+18,+Noida,+Uttar+Pradesh&output=embed',
  'Gaur City 1, Greater Noida':
    'https://www.google.com/maps?q=P5+Fitness,+Gaur+City+1,+Greater+Noida,+Uttar+Pradesh&output=embed',
};

export function ContactPage() {
  const [selectedBranch, setSelectedBranch] = useState<BranchName>('Noida Sec 78');
  const [selectedService, setSelectedService] = useState<string>(ALL_SERVICES[0].title);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeBranchInfo =
    BRANCHES.find((b) => b.name === selectedBranch) || BRANCHES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsAppHref = `${BUSINESS_INFO.primaryWhatsApp}?text=${encodeURIComponent(
    `Hi P5 Fitness! I have an inquiry.\nLocation: ${selectedBranch}\nService: ${selectedService}\nName: ${fullName || 'Visitor'}\nPhone: ${phone || 'N/A'}\nMessage: ${message || 'Looking for membership & trial details.'}`
  )}`;

  const handleSelectBranch = (branchName: BranchName) => {
    setSelectedBranch(branchName);
    const formEl = document.getElementById('contact-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="py-16 sm:py-20 border-b border-white/10 bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              3 Branches · Noida &amp; Greater Noida
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight">
              Visit or Message P5 Fitness
            </h1>
            <p className="text-base text-zinc-300 leading-relaxed">
              P5 Fitness has three branches: Noida Sec 78, Noida Sec 18, and Gaur City 1, Greater Noida. Reach our coaching desk on{' '}
              <a href={BUSINESS_INFO.primaryPhoneTel} className="text-white hover:text-[#C69214]">
                {BUSINESS_INFO.primaryPhoneShort}
              </a>
              , email us at{' '}
              <a href={BUSINESS_INFO.emailHref} className="text-[#C69214] hover:underline">
                {BUSINESS_INFO.email}
              </a>
              , or choose your preferred location and service below.
            </p>
          </div>
        </div>
      </section>

      {/* Our 3 Branches Across Noida & Greater Noida */}
      <section className="py-14 sm:py-16 border-b border-white/10 bg-[#0B0B0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              P5 Fitness Branches
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              P5 Fitness Has Three Branches
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Train consistently close to home or work across our three Noida and Greater Noida centers: 1. Noida Sec 78, 2. Noida Sec 18, and 3. Gaur City 1, Greater Noida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANCHES.map((branch, idx) => {
              const isSelected = selectedBranch === branch.name;
              return (
                <article
                  key={branch.id}
                  className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5 border transition-colors ${
                    isSelected
                      ? 'bg-[#1A1A1F] border-[#C69214]'
                      : 'bg-[#121216] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-[#C69214] tabular-nums">
                          Branch {idx + 1} · {branch.number}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mt-1">
                          {idx + 1}. {branch.name}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">{branch.subtitle}</p>
                      </div>
                      <Building2 className="w-5 h-5 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
                    </div>

                    <div className="space-y-2 text-sm text-zinc-300 pt-2 border-t border-white/10">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </p>
                      <p className="flex items-start gap-2 text-xs text-zinc-400 tabular-nums">
                        <Clock className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{branch.hours}</span>
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {branch.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectBranch(branch.name)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#C69214] text-[#0B0B0D]'
                          : 'border border-[#C69214]/60 text-[#C69214] hover:bg-[#C69214] hover:text-[#0B0B0D]'
                      }`}
                    >
                      {isSelected ? 'Selected Location' : 'Select This Location'}
                    </button>
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-[#C69214] transition-colors"
                    >
                      Directions
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Split-Screen Layout */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact Details & Google Map */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                  Official Contact Details
                </h2>

                <div className="flex items-start gap-3 text-sm sm:text-base text-zinc-300">
                  <MapPin className="w-5 h-5 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">P5 Fitness · {activeBranchInfo.name}</p>
                    <p className="text-zinc-400 mt-0.5">{activeBranchInfo.address}</p>
                    <p className="text-xs text-zinc-400 mt-1 tabular-nums">{activeBranchInfo.hours}</p>
                  </div>
                </div>

                {/* Official Email */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#C69214] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                  <span className="text-xs text-zinc-400">Front Desk Email</span>
                </div>

                {/* Primary Phone + WhatsApp */}
                <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={BUSINESS_INFO.primaryPhoneTel}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#C69214] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.primaryPhoneShort}</span>
                    <span className="text-xs font-normal text-zinc-400">(Primary)</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.primaryWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C69214] text-[#0B0B0D] text-xs font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    WhatsApp Quick-Chat
                  </a>
                </div>

                {/* Secondary Phone */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={BUSINESS_INFO.secondaryPhoneTel}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#C69214] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.secondaryPhoneShort}</span>
                    <span className="text-xs font-normal text-zinc-400">(Secondary)</span>
                  </a>
                </div>

                {/* Instagram & Google Maps */}
                <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-200 hover:text-[#C69214] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                  </a>
                  <a
                    href={activeBranchInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69214] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <GoogleMapEmbed
              heightClass="h-[320px] flex-1"
              embedUrl={BRANCH_EMBED_URLS[selectedBranch]}
              title={`P5 Fitness — ${selectedBranch}`}
            />
          </div>

          {/* Right Column: Inquiry Form */}
          <div
            id="contact-inquiry-form"
            className="lg:col-span-6 bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-10 flex flex-col justify-center"
          >
            {!submitted ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                    Send an Inquiry
                  </p>
                  <h2 className="font-display text-3xl font-bold text-white uppercase tracking-wide mt-1">
                    Get Membership &amp; Coaching Details
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 92203 71767"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-location" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Location
                      </label>
                      <select
                        id="contact-location"
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value as BranchName)}
                        className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C69214]"
                      >
                        {BRANCHES.map((branch, idx) => (
                          <option key={branch.id} value={branch.name}>
                            {idx + 1}. {branch.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Service
                      </label>
                      <select
                        id="contact-service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C69214]"
                      >
                        {ALL_SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your preferred workout timings or questions about plans..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214] resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#FF2E2E]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm hover:bg-[#D8A428] transition-colors cursor-pointer shadow-[0_0_24px_rgba(198,146,20,0.22)]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Submit Inquiry
                  </button>
                </form>
              </div>
            ) : (
              <div className="py-10 text-center space-y-5">
                <CheckCircle2 className="w-14 h-14 text-[#C69214] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-3xl font-bold text-white uppercase">
                  Inquiry Received!
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{fullName}</span>. Our{' '}
                  <span className="text-[#C69214]">{selectedBranch}</span> desk at P5 Fitness will call you shortly on{' '}
                  <span className="text-white tabular-nums">{phone}</span> regarding{' '}
                  <span className="text-[#C69214]">{selectedService}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Message on WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-lg border border-white/15 text-sm font-medium text-zinc-200 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
