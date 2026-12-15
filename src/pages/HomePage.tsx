import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CROWD_GUIDE,
  IMAGES,
  TESTIMONIALS,
  PageRoute,
} from '../data/p5Data';
import { ALL_SERVICES } from '../data/services';
import { ResilientImage } from '../components/ResilientImage';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';
import { TrialGoal } from '../components/FreeTrialModal';

interface HomePageProps {
  onOpenTrialModal: (goal?: TrialGoal, context?: string) => void;
  onNavigate: (path: PageRoute) => void;
}

export function HomePage({ onOpenTrialModal, onNavigate }: HomePageProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const selectedDay = CROWD_GUIDE[selectedDayIndex];
  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative min-h-[78vh] flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroGymFloor}
            alt="P5 Fitness modern strength training floor"
            className="w-full h-full object-cover object-center"
            fallbackTitle="P5 Fitness Floor"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/95 via-[#0B0B0D]/80 to-[#0B0B0D]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/30"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#C69214]">
              P5 Fitness · Strength, Conditioning &amp; Transformation
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] uppercase">
              Unleash Your Potential at P5 Fitness
            </h1>
            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
              Train on commercial strength racks, pin-loaded biomechanics machines, and dedicated cardio decks—backed by daily Zumba, Yoga, personalized nutrition coaching, and certified trainers across P5 Fitness.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenTrialModal('Strength')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm tracking-wide shadow-[0_0_28px_rgba(198,146,20,0.3)] hover:bg-[#D8A428] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Claim Your Free Trial
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#all-home-services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-[#0B0B0D]/60 text-white font-semibold text-sm hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Explore All 11 Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Highlights Bar (4-Column Full-Width Strip) */}
      <section aria-label="Facility Highlights" className="bg-[#121216] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="font-display text-xl font-bold text-white tracking-wide">
                Modern Strength &amp; Cardio Zone
              </p>
              <p className="text-sm text-zinc-400">
                Power racks, dumbbells up to 50 kg, pin-loaded stations &amp; incline treadmills.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl font-bold text-white tracking-wide">
                Certified Personal Trainers
              </p>
              <p className="text-sm text-zinc-400">
                Form-first barbell supervision, body recomposition &amp; structured coaching.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl font-bold text-white tracking-wide">
                Daily Zumba &amp; Yoga Classes
              </p>
              <p className="text-sm text-zinc-400">
                High-tempo morning and evening Zumba plus restorative mobility flows.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl font-bold text-white tracking-wide">
                Multi-Branch Training Access
              </p>
              <p className="text-sm text-zinc-400">
                Clean, hygienic facilities, sanitized lockers &amp; seamless digital UPI/card billing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. All 11 Services Detailed Section on Home Page */}
      <section id="all-home-services" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Complete Training Directory · P5 Fitness
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Every Fitness Service You Need Under the P5 Fitness Standard
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              At P5 Fitness, every member receives clear structure rather than aimless workouts. Explore all eleven specialized programs below—spanning heavy barbell Weight Training, athletic Strength and Conditioning, sustainable Weight Loss and Weight Gain Plans, heart-healthy Cardio Training, targeted Muscle Training, 90-day Body Transformation, Core &amp; Abs conditioning, 1-on-1 Fitness Consultation, practical Diet and Nutrition Guidance, and restorative Yoga Sessions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C69214] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Services Hub
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C69214]/60 transition-colors"
            >
              <div>
                <a
                  href={`/services/${service.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${service.slug}`);
                  }}
                  aria-label={`View ${service.title} details`}
                  className="block aspect-[4/3] w-full overflow-hidden bg-[#121216]"
                >
                  <ResilientImage
                    src={service.heroImage}
                    alt={`${service.title} at P5 Fitness`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={service.title}
                  />
                </a>

                <div className="p-6 pb-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-mono text-[#C69214] tabular-nums">{service.index}. Service</span>
                    <span>{service.sessionDuration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {service.homeSummary}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                    {service.overviewParagraphs[0]}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 space-y-4">
                <div className="pt-3 border-t border-white/10 text-xs text-zinc-400">
                  <span>{service.weeklyFrequency}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-zinc-200">{service.idealFor}</span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C69214] hover:underline whitespace-nowrap shrink-0"
                  >
                    Explore {service.title}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenTrialModal(service.trialGoal, service.title)}
                    className="text-xs font-semibold text-zinc-200 hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Trial
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Best Time to Train / Crowd Guide Widget */}
      <section className="py-16 sm:py-24 bg-[#121216] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                Floor Crowd Guide
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
                Best Time to Train Without Waiting for a Rack
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Plan your workouts around quieter off-peak windows across P5 Fitness—including Wednesday mornings, Friday nights, and Saturday mornings—versus peak evening rush hours.
              </p>

              <div className="pt-2 space-y-3 border-t border-white/10">
                <div className="flex items-center gap-2 text-sm text-white font-medium">
                  <Clock className="w-4 h-4 text-[#C69214] shrink-0" aria-hidden="true" />
                  <span>Top Quiet Windows at P5 Fitness</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Wednesday Mornings (7:30–11:30 AM) · Friday Nights (8:15–10:30 PM) · Saturday Mornings (6:30–10:00 AM)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-lg bg-[#0B0B0D] border border-white/10">
                {CROWD_GUIDE.map((item, idx) => (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedDayIndex === idx
                        ? 'bg-[#C69214] text-[#0B0B0D]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {item.day}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-medium text-[#C69214] uppercase tracking-wider">
                    {selectedDay.tag}
                  </p>
                  <p className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
                    Recommended Window: {selectedDay.bestWindow}
                  </p>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{selectedDay.summary}</p>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2">
                {selectedDay.slots.map((slot) => {
                  const barColor =
                    slot.level === 'Quiet'
                      ? 'bg-[#C69214]'
                      : slot.level === 'Moderate'
                      ? 'bg-zinc-400'
                      : 'bg-[#FF2E2E]';
                  return (
                    <div
                      key={slot.time}
                      className="flex flex-col items-center bg-[#0B0B0D] border border-white/10 rounded-lg p-3"
                    >
                      <div className="w-full h-24 flex items-end justify-center mb-2">
                        <div
                          className={`w-6 rounded-t-sm transition-all duration-300 ${barColor}`}
                          style={{ height: `${slot.occupancy}%` }}
                          aria-label={`${slot.time}: ${slot.occupancy}% capacity, ${slot.level}`}
                        />
                      </div>
                      <span className="text-xs font-mono text-white tabular-nums">{slot.time}</span>
                      <span className="text-[11px] text-zinc-400 mt-0.5">{slot.level}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials Carousel */}
      <section className="py-16 sm:py-24 bg-[#0B0B0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Member Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Real Results Across the P5 Fitness Community
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              aria-label="Previous member review"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-[#1A1A1F] border border-white/15 text-white hover:border-[#C69214] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextTestimonial}
              aria-label="Next member review"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-[#1A1A1F] border border-white/15 text-white hover:border-[#C69214] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="text-[#C69214] font-medium">{currentTestimonial.focus}</span>
                <span aria-hidden="true">·</span>
                <span>{currentTestimonial.outcome}</span>
              </div>
              <blockquote className="text-lg sm:text-2xl text-white font-medium leading-relaxed">
                “{currentTestimonial.quote}”
              </blockquote>
              <div>
                <p className="font-display text-xl font-bold text-white tracking-wide">
                  {currentTestimonial.name}
                </p>
                <p className="text-sm text-zinc-400">{currentTestimonial.role}</p>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:flex-col gap-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`flex-1 text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    idx === activeTestimonial
                      ? 'bg-[#0B0B0D] border-[#C69214] text-white'
                      : 'bg-transparent border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                  <p className="text-xs text-zinc-400 truncate mt-0.5">{item.focus}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* 6. P5 Fitness Branches & Connect Section */}
      <section className="py-16 sm:py-24 bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                  Connect With P5 Fitness
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
                  Three Branches Across Noida &amp; Greater Noida
                </h2>
                <div className="flex items-start gap-3 text-sm sm:text-base text-zinc-300 pt-2">
                  <MapPin className="w-5 h-5 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <ul className="space-y-1 text-zinc-200 font-medium">
                    <li>1. Noida Sec 78</li>
                    <li>2. Noida Sec 18</li>
                    <li>3. Gaur City 1, Greater Noida</li>
                  </ul>
                </div>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-200 hover:text-[#C69214] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <p className="text-sm text-zinc-400 tabular-nums">{BUSINESS_INFO.hoursSummary}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore All 3 Branches
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.primaryPhoneTel}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm font-medium text-white hover:border-[#C69214] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    {BUSINESS_INFO.primaryPhoneShort}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryPhoneTel}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm font-medium text-white hover:border-[#C69214] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                    {BUSINESS_INFO.secondaryPhoneShort}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex">
              <GoogleMapEmbed heightClass="min-h-[360px] lg:h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Banner */}
      <section className="py-16 sm:py-20 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
            Ready to Transform? Start with a Free Workout Session Today.
          </h2>
          <p className="text-base text-zinc-300 max-w-2xl mx-auto">
            Step onto the P5 Fitness floor or reserve your complimentary 1-day pass online in 30 seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenTrialModal('Strength')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm tracking-wide shadow-[0_0_28px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Free Trial
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center px-6 py-4 rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Front Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
