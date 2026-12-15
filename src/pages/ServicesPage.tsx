import { ArrowRight, Check, Dumbbell } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, PageRoute } from '../data/p5Data';
import { ALL_SERVICES, SERVICES_HUB_FAQS } from '../data/services';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection } from '../components/ServiceFaqSection';
import { TrialGoal } from '../components/FreeTrialModal';

interface ServicesPageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenTrialModal: (goal?: TrialGoal, context?: string) => void;
}

export function ServicesPage({ onNavigate, onOpenTrialModal }: ServicesPageProps) {
  return (
    <div>
      {/* Hero Section + CTA #1 */}
      <section className="relative py-16 sm:py-24 border-b border-white/10 overflow-hidden bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                P5 Fitness · Complete Coaching Ecosystem
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight leading-[1.06]">
                11 Specialized Fitness Services Under the P5 Fitness Brand
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                Every body arrives at P5 Fitness with a different starting point and a distinct objective. Some members step onto our floors to shed stubborn midsection weight or rebuild lower-back stability after desk-heavy workweeks. Others want heavier squat and bench numbers, sculpted muscle definition, sustainable healthy weight gain, energetic Cardio Training, or calming morning Yoga Sessions.
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Instead of offering a vague one-size-fits-all membership, we structure eleven clear, coach-led services spanning Weight Training, Strength and Conditioning, Weight Loss, Weight Gain, Cardio Training, Muscle Training, Body Transformation, Core &amp; Abs Training, Fitness Consultation, Diet and Nutrition Guidance, and Yoga Sessions. Explore any discipline below for complete training methodologies, progress timelines, and guidance.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenTrialModal('Strength')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm shadow-[0_0_24px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Free Trial
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#all-services-directory"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
                >
                  Browse All 11 Services
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-white/10 bg-[#1A1A1F]">
                <ResilientImage
                  src={IMAGES.heroGymFloor}
                  alt="P5 Fitness complete training floor"
                  className="w-full h-full object-cover"
                  fallbackTitle="P5 Fitness Services"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 11-Service Directory */}
      <section id="all-services-directory" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
            Complete Service Directory
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
            Explore Dedicated Programs &amp; Coaching Guides
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Select any of our eleven specialized services below to inspect full program methodology, equipment setups across P5 Fitness floors, expected 12-week milestones, and service-specific FAQs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SERVICES.map((service) => (
            <article
              key={service.slug}
              className="bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C69214]/60 transition-colors"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#121216]">
                  <ResilientImage
                    src={service.heroImage}
                    alt={`${service.title} at P5 Fitness`}
                    className="w-full h-full object-cover"
                    fallbackTitle={service.title}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-mono text-[#C69214] tabular-nums">
                      {service.index}. Service
                    </span>
                    <span>{service.sessionDuration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{service.homeSummary}</p>
                  <p className="text-xs text-zinc-400 pt-1">
                    Ideal for: <span className="text-zinc-200">{service.idealFor}</span>
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <a
                  href={`/services/${service.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${service.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C69214] hover:underline whitespace-nowrap shrink-0"
                >
                  Read Full Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenTrialModal(service.trialGoal, service.title)}
                  className="text-xs font-semibold text-zinc-200 hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Try Free
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mid-Page Training Ecosystem & CTA #2 */}
      <section className="py-16 sm:py-20 bg-[#121216] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                Integrated Results System
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
                How P5 Fitness Combines Equipment, Coaching &amp; Daily Nutrition
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Great transformations rarely happen from a single isolated exercise class. Across P5 Fitness, our eleven services operate as an interconnected ecosystem. A member pursuing body recomposition might begin with a 45-minute Fitness Consultation to spot hip or shoulder mobility gaps, lock in three weekly Weight Training or Muscle Training splits on our Olympic racks and pin-loaded stations, layer in two Cardio Training or Core &amp; Abs finishers, and follow practical Diet and Nutrition Guidance tailored to vegetarian or non-vegetarian home kitchens.
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                For endurance athletes and busy professionals, pairing Strength and Conditioning with restorative Yoga Sessions protects knees, lengthens tight hamstrings, and accelerates nervous-system recovery so productivity stays high both inside the gym and at work. Every P5 Fitness zone is sanitized continuously, well ventilated, and supported by certified coaches who track measurable progression rather than guessing workouts day to day.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <Dumbbell className="w-6 h-6 text-[#C69214]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                  Choosing Your Primary Track
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Fat Loss &amp; Inch Reduction:</strong> Combine our Weight Loss Program, Cardio Training intervals, Core &amp; Abs stability, and balanced Indian nutrition swaps.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Lean Mass &amp; Physique Building:</strong> Anchor around Weight Training, Muscle Training hypertrophy blocks, or our calorie-surplus Weight Gain Program.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Total 90-Day Reset:</strong> Follow Body Transformation with bi-weekly measurements, Fitness Consultation checkpoints, and customized coaching.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Athletic Stamina &amp; Mobility:</strong> Unite Strength and Conditioning power blocks with calming, joint-opening Yoga Sessions.
                  </span>
                </li>
              </ul>

              <div className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenTrialModal('Strength')}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm hover:bg-[#D8A428] transition-colors cursor-pointer"
                >
                  Book Free Trial
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-2xl font-bold text-white uppercase">
              From First Consultation to Long-Term P5 Fitness Consistency
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Every service listed on this page is backed by attentive floor coaching at P5 Fitness. Whether you train at 5:30 AM before commuting or unwind during calm evening hours after 8:15 PM, our trainers ensure equipment transitions remain smooth, weights stay organized, and progressive overload stays measurable. During your opening week, we pair a movement assessment with practical load targets across our Olympic racks, dumbbells, pin-loaded chest presses, leg curls, low cable rows, and cushioned treadmills.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Instead of forcing rigid cookie-cutter spreadsheets onto busy modern schedules, P5 Fitness helps working professionals, homemakers, students, and senior beginners combine complementary disciplines—such as pairing Weight Training with restorative Yoga Sessions, uniting Cardio Training with Core &amp; Abs work, or backing up a 90-day Body Transformation with home-cooked Diet and Nutrition Guidance. Start with one complimentary session today and feel the difference structured coaching makes.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Every service operates inside a clean, climate-controlled atmosphere from 5:30 AM until 10:30 PM Monday through Saturday and 7:00 AM until 8:00 PM on Sundays. Members who appreciate unhurried rack availability can take advantage of quieter windows on Wednesday mornings, Friday nights after 8:15 PM, and Saturday mornings, while evening batches offer vibrant energy for group Zumba and guided conditioning sessions.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Whether you are comparing 1-on-1 Personal Training, Weight Loss Programs, healthy Weight Gain coaching, or general floor memberships, our transparent digital billing supports UPI, Google Pay, debit cards, credit cards, and NFC tap payments with zero hidden fees. Have questions before visiting? Call our front desk at 092203 71767 or 092113 07660, or write directly to info@p5fitness.com.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Every program guide on this site explains movement science, form safety checklists, 12-week progress benchmarks, and practical nutrition pairings so you know precisely what to expect before ever stepping onto the floor. Select any service card above to read its full roadmap, or reserve a complimentary day pass to experience the P5 Fitness coaching culture firsthand.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              From beginner barbell introductions and knee-friendly elliptical endurance blocks to peaceful morning Pranayama and high-energy evening Zumba, P5 Fitness brings complete training clarity under one high-standard brand—helping you move stronger, recover deeper, and stay consistent all year long.
            </p>
          </div>
        </div>
      </section>

      {/* 5 FAQs for Services Hub */}
      <ServiceFaqSection
        title="Frequently Asked Questions About P5 Fitness Services"
        subtitle="Clear answers on starting safely, combining programs, nutrition support, and booking your complimentary trial at P5 Fitness."
        faqs={SERVICES_HUB_FAQS}
      />

      {/* Bottom CTA #3 */}
      <section className="py-16 sm:py-20 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
            Experience Any Service Free at P5 Fitness
          </h2>
          <p className="text-base text-zinc-300">
            Reserve your complimentary 1-day trial pass at P5 Fitness or reach us anytime at{' '}
            <a href={BUSINESS_INFO.emailHref} className="text-[#C69214] hover:underline">
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenTrialModal('Strength')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm shadow-[0_0_28px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Free Trial
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
