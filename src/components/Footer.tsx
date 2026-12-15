import { Instagram, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, PageRoute } from '../data/p5Data';

interface FooterProps {
  onNavigate: (path: PageRoute) => void;
  onOpenTrialModal: () => void;
}

export function Footer({ onNavigate, onOpenTrialModal }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0D] border-t border-white/10 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3.5 group"
            >
              <span className="h-14 w-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 border border-[#C69214]/40">
                <img
                  src="/assets/aistudio/Glossy_P5_Fitness_Logo_c9dcc662.png"
                  alt="P5 Fitness Logo"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-display text-2xl font-bold tracking-wide text-white">
                P5 <span className="text-[#C69214]">FITNESS</span>
              </span>
            </a>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Strength, conditioning, cardio, Zumba, Yoga, and certified personal coaching built around the P5 Fitness training standard.
            </p>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#0B0B0D] bg-[#C69214] rounded-lg hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Free Trial
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wider uppercase text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="text-zinc-400 hover:text-[#C69214] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Hours */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wider uppercase text-white mb-4">
              Our Branches
            </h3>
            <div className="space-y-2.5 text-sm text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
                <ul className="space-y-1 text-zinc-300">
                  <li>1. Noida Sec 78</li>
                  <li>2. Noida Sec 18</li>
                  <li>3. Gaur City 1, Greater Noida</li>
                </ul>
              </div>
              <p className="text-xs text-zinc-400 tabular-nums pt-1">{BUSINESS_INFO.hoursSummary}</p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69214] hover:underline"
              >
                View Branch Details
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Contact & Social */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wider uppercase text-white mb-4">
              Call & Connect
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.primaryPhoneTel}
                className="flex items-center gap-2.5 text-zinc-200 hover:text-[#C69214] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C69214] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.primaryPhoneShort}</span>
              </a>
              <a
                href={BUSINESS_INFO.secondaryPhoneTel}
                className="flex items-center gap-2.5 text-zinc-200 hover:text-[#C69214] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C69214] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.secondaryPhoneShort}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-2.5 text-zinc-200 hover:text-[#C69214] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C69214] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 pt-1 text-zinc-200 hover:text-[#C69214] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C69214] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} P5 Fitness. All rights reserved.</p>
          <p>Strength · Conditioning · Zumba &amp; Yoga · UPI, Cards &amp; NFC Accepted</p>
        </div>
      </div>
    </footer>
  );
}
