import { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Dumbbell,
  CreditCard,
  CalendarCheck,
  ArrowRight,
  HeartPulse,
  Sparkles,
  Users,
} from 'lucide-react';
import { IMAGES, BUSINESS_INFO, PageRoute } from '../data/p5Data';
import { ResilientImage } from '../components/ResilientImage';
import { TrialGoal } from '../components/FreeTrialModal';

interface AboutPageProps {
  onOpenTrialModal: (goal?: TrialGoal, context?: string) => void;
  onNavigate: (path: PageRoute) => void;
}

type FacilityTab = 'free-weights' | 'cardio' | 'group-studio';

const FACILITY_TABS: Record<
  FacilityTab,
  {
    label: string;
    title: string;
    description: string;
    extendedNote: string;
    image: string;
    trialGoal: TrialGoal;
    specs: string[];
  }
> = {
  'free-weights': {
    label: 'Free Weights Area',
    title: 'Biomechanics & Calibrated Strength Floor',
    description:
      'Built for progressive strength training without compromises—featuring heavy-duty power racks, Olympic lifting platforms, pin-loaded chest presses, seated leg curls, and low cable row stations.',
    extendedNote:
      'Every rack and bench sits on high-density anti-shock rubber flooring with generous spotting clearance so lifters never collide with neighboring stations during heavy squats, overhead presses, or dumbbell rows.',
    image: IMAGES.strengthZone,
    trialGoal: 'Strength',
    specs: [
      'Commercial Olympic Power Racks & Deadlift Platforms',
      'Pin-Loaded Chest Press, Leg Curl & Low Cable Row Stations',
      'Full Dumbbell Run (2.5 kg – 50 kg) & EZ-Curl Barbells',
      'Anti-shock high-density rubber flooring across the bay',
    ],
  },
  cardio: {
    label: 'Cardio Deck',
    title: 'High-Output Conditioning & Endurance Zone',
    description:
      'Engineered with clean architectural sightlines, our cardio deck pairs motorized incline treadmills and low-impact cross-trainers with a kettlebell and battle-rope conditioning strip.',
    extendedNote:
      'Designed to serve both dedicated endurance runners and beginners targeting gentle fat-loss incline walks, the cardio deck stays cool, ventilated, and thoroughly wiped down across all daily hours.',
    image: IMAGES.cardioStudio,
    trialGoal: 'Cardio',
    specs: [
      'Commercial Incline Treadmills with digital pace telemetry',
      'Smooth-stride Elliptical Cross-Trainers for joint-friendly cardio',
      'Dedicated HIIT conditioning turf, kettlebells & plyo boxes',
      'Climate-controlled ventilation for high-intensity intervals',
    ],
  },
  'group-studio': {
    label: 'Group Studio',
    title: 'Sprung-Floor Zumba & Yoga Studio',
    description:
      'An acoustic, mirror-walled studio dedicated to rhythmic Zumba sessions and restorative Yoga flows—giving P5 Fitness members spacious movement comfort away from the heavy racks.',
    extendedNote:
      'Whether you arrive at 6:30 AM for Pranayama and Surya Namaskar or join an evening Zumba rhythm batch after work, our sprung hardwood flooring cushions knees and ankles while crisp studio acoustics keep energy focused.',
    image: IMAGES.heroGymFloor,
    trialGoal: 'Zumba & Yoga',
    specs: [
      'Shock-absorbing studio flooring & full-wall mirrors',
      'Daily morning & evening Zumba choreography batches',
      'Guided Hatha, Vinyasa & post-work mobility Yoga',
      'Sanitized yoga mats, blocks & resistance bands provided',
    ],
  },
};

export function AboutPage({ onOpenTrialModal, onNavigate }: AboutPageProps) {
  const [activeTab, setActiveTab] = useState<FacilityTab>('free-weights');
  const activeFacility = FACILITY_TABS[activeTab];

  return (
    <div>
      {/* Hero / Story & Mission */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                About P5 Fitness · Strength, Conditioning &amp; Transformation
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight leading-[1.08]">
                A Modern Fitness Brand Built Around Real Results
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                P5 Fitness was founded with a straightforward mission: unite commercial-grade strength biomechanics, spotless hygiene, and supportive certified coaching into one welcoming training experience for beginners, working professionals, and dedicated lifters alike.
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Whether you are stepping onto a gym floor for the first time, chasing a new barbell personal best before work, or unwinding in an evening Zumba or Yoga batch, our trainers keep your form sharp and your routine consistent. Every square foot of a P5 Fitness floor is planned to eliminate the three biggest frustrations members face at ordinary gyms: poorly maintained machines, overcrowded racks, and rushed coaching.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenTrialModal('Strength')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Experience P5 Fitness Free
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore 11 Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-white/10 bg-[#1A1A1F]">
                <ResilientImage
                  src={IMAGES.heroGymFloor}
                  alt="P5 Fitness training floor and strength equipment"
                  className="w-full h-full object-cover"
                  fallbackTitle="P5 Fitness Studio"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose P5 Fitness Grid */}
      <section className="py-16 sm:py-24 bg-[#121216] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Brand Standards &amp; Convenience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Why Members Choose P5 Fitness
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              From spotless changing bays to smooth-arc biomechanics and practical Indian nutrition coaching, every operational detail at P5 Fitness is designed around long-term member consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <ShieldCheck className="w-7 h-7 text-[#C69214]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Clean, Sanitized Lockers &amp; Restrooms
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Dedicated housekeeping keeps locker bays, showers, restrooms, and machine upholstery sanitized throughout morning and evening batches so you can head straight to the office or home comfortably. Clean towels, fresh air circulation, and organized dumbbell racks remain non-negotiable daily habits on our floors.
              </p>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <Dumbbell className="w-7 h-7 text-[#C69214]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Ergonomic Biomechanics Equipment
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Train safely on smooth-arc pin-loaded chest presses, seated leg curls, low cable rows, commercial power racks, and balanced free weights maintained weekly. Our maintenance protocol ensures cables glide silently without fraying, benches lock solidly, and barbell knurling stays crisp.
              </p>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <CalendarCheck className="w-7 h-7 text-[#C69214]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Flexible Membership Plans
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Transparent monthly, quarterly, half-yearly, and annual memberships built around member flexibility—with zero hidden lock-in surprises and optional 1-on-1 coaching packs. Whether you want general floor access, Yoga &amp; Zumba classes, or full 90-day Body Transformation support, plans stay straightforward.
              </p>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <CreditCard className="w-7 h-7 text-[#C69214]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Instant Digital Payment Convenience
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Fast desk checkouts supporting UPI / Google Pay, PhonePe, debit &amp; credit cards, and contactless NFC tap-to-pay for memberships and personal training renewals. Every transaction receives an instant transparent digital receipt with clear validity dates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy & Three Core Pillars */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Our Coaching Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Built for Sustainable Strength, Not Quick Gimmicks
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Too many fitness centers sell loud promises and 21-day crash challenges that leave members exhausted, injured, or discouraged by week four. At P5 Fitness, our brand was created around a permanent commitment to human longevity, intelligent progression, and practical habits.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              We believe true transformation blends measurable strength progression, intelligent cardiovascular pacing, restorative mobility, and practical nutrition built around your family kitchen. From an eighteen-year-old student beginning a Weight Gain Program to a fifty-year-old executive restoring lower-back comfort through Yoga Sessions and Core &amp; Abs conditioning, every member deserves structured, respectful guidance.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 flex items-start gap-4">
              <Users className="w-6 h-6 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-white uppercase">
                  01. Community Without Intimidation
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  First-time gym members never feel out of place inside P5 Fitness. Our coaches introduce you to seat heights, barbell collar locking, and breathing cues during your opening Fitness Consultation so confidence replaces hesitation immediately.
                </p>
              </div>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 flex items-start gap-4">
              <HeartPulse className="w-6 h-6 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-white uppercase">
                  02. Balanced Movement Across All 11 Services
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Rather than pushing everyone onto the same cookie-cutter routine, we match members across Weight Training, Strength and Conditioning, Weight Loss, Weight Gain, Cardio Training, Muscle Training, Body Transformation, Core &amp; Abs, Diet Guidance, and Yoga Sessions based on real assessments.
                </p>
              </div>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 flex items-start gap-4">
              <Sparkles className="w-6 h-6 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-white uppercase">
                  03. Accountability That Respects Work &amp; Family Life
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Extended weekday hours (5:30 AM – 10:30 PM), transparent off-peak crowd guidance for quieter training windows, plus responsive phone and WhatsApp communication ensure your workouts fit cleanly around demanding work and family calendars.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Breakdown (Interactive Tabs) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Zone-by-Zone Walkthrough
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Facility Breakdown
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Facility Zones"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#1A1A1F] border border-white/10"
          >
            {(Object.keys(FACILITY_TABS) as FacilityTab[]).map((tabKey) => {
              const isSelected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tabKey)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C69214] text-[#0B0B0D]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {FACILITY_TABS[tabKey].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#121216]">
            <ResilientImage
              src={activeFacility.image}
              alt={activeFacility.title}
              className="w-full h-full object-cover"
              fallbackTitle={activeFacility.label}
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                {activeFacility.label}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
                {activeFacility.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeFacility.description}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {activeFacility.extendedNote}
              </p>
              <ul className="space-y-2.5 pt-2">
                {activeFacility.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onOpenTrialModal(activeFacility.trialGoal)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Free Trial in This Zone
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Standards & Member Experience */}
      <section className="py-16 sm:py-20 bg-[#121216] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              The P5 Fitness Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              Equipment Reliability, Air Comfort &amp; Transparent Onboarding
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Maintenance Without Excuses
              </h3>
              <p>
                Nothing breaks workout momentum faster than an out-of-order cable pulley, wobbly bench hinge, or frayed treadmill belt. Across P5 Fitness, technical inspections happen weekly on every power rack, pin-loaded chest press, seated leg curl, low cable row, and elliptical trainer. Smooth bearings and clean upholstery mean you focus purely on muscular effort and steady breathing.
              </p>
              <p>
                Climate-controlled ventilation also runs consistently year-round through intense summer afternoons and cool winter mornings, ensuring indoor air feels crisp and breathable during high-output Cardio Training, Strength and Conditioning, and morning Yoga Sessions.
              </p>
            </div>

            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Honest Guidance Before You Commit
              </h3>
              <p>
                Every prospective member is invited to experience P5 Fitness through a complimentary 1-day trial pass before choosing a membership tier. Walk through our three training zones, meet our certified trainers, test our free weights and studio floor firsthand, and review transparent monthly, quarterly, half-yearly, and annual membership options with zero aggressive pressure.
              </p>
              <p>
                Connect with our coaching desk anytime on {BUSINESS_INFO.primaryPhoneShort}, {BUSINESS_INFO.secondaryPhoneShort}, or via email at{' '}
                <a href={BUSINESS_INFO.emailHref} className="text-[#C69214] hover:underline">
                  {BUSINESS_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <h3 className="font-display text-xl font-bold text-white uppercase">
              Serving Beginners, Parents, Students &amp; Competitive Lifters Alike
            </h3>
            <p>
              Stepping into P5 Fitness feels welcoming regardless of where your fitness journey stands today. Young professionals build career-long postural resilience after work, students safely learn barbell mechanics and healthy Weight Gain fundamentals, parents carve out energetic 50-minute Zumba or Weight Loss hours, and seasoned lifters push heavy compound progressions on calibrated racks—all sharing one respectful, spotless floor.
            </p>
            <p>
              Every membership includes guidance on floor etiquette, proper towel and hydration habits, and access to our transparent off-peak crowd schedule so you never waste valuable morning or evening minutes waiting around crowded equipment. Claim your complimentary 1-day pass anytime and experience the P5 Fitness difference firsthand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-zinc-300 leading-relaxed">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 space-y-2.5">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Spotless Sanitization Standards
              </h3>
              <p>
                Hygiene sets the tone for how safe and comfortable a gym feels. At P5 Fitness, full-time staff sanitize dumbbells, barbell knurling, pin-loaded pads, elliptical handles, studio yoga mats, changing benches, and washrooms continuously between peak morning and evening surges. Fresh ventilation and organized weight trees make every session feel crisp and disciplined.
              </p>
            </div>
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 space-y-2.5">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Unified Multi-Branch Standards
              </h3>
              <p>
                Across every P5 Fitness center—Noida Sec 78, Noida Sec 18, and Gaur City 1, Greater Noida—members enjoy consistent coaching rigor, clean locker amenities, well-kept equipment lines, and extended 5:30 AM to 10:30 PM weekday hours that fit effortlessly around busy schedules.
              </p>
            </div>
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 space-y-2.5">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Holistic Progress Beyond the Scale
              </h3>
              <p>
                True fitness shows up in steadier afternoon focus, stronger knees on staircases, deeper sleep, and lowered work stress—not merely shifting numbers on a bathroom scale. Through integrated Weight Training, Conditioning, Core stability, Indian home nutrition guidance, and restorative Yoga Sessions, our coaches track energy, circumference inches, and movement longevity together.
              </p>
            </div>
          </div>

          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <h3 className="font-display text-xl font-bold text-white uppercase">
              A Long-Term Fitness Partner Built Around Real Lives
            </h3>
            <p>
              Fitness transformations rarely move in a straight line. Work travel, festival gatherings, busy quarter-end office deadlines, and family responsibilities happen to everyone—which is why rigid drill-sergeant gym cultures routinely fail working adults. At P5 Fitness, our coaches help you adjust workout frequency smoothly between three-day busy weeks and five-day high-momentum training blocks so you never fall into an all-or-nothing trap.
            </p>
            <p>
              From your complimentary trial walkthrough and initial 45-minute Fitness Consultation to celebrating one-year strength and stamina milestones with coaches who know your goals by name, every detail of the P5 Fitness experience is crafted to keep our members stronger, healthier, and moving with pride year after year.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Safety-First Biomechanics &amp; Coach Supervision
              </h3>
              <p>
                Every movement inside P5 Fitness begins with joint alignment before load escalation. Whether you are testing our heavy Olympic power racks, calibrating pin-loaded chest presses and seated leg curls, pulling smooth low cable rows, or pacing through high-incline cardio intervals, certified trainers actively circulate the floor to verify stance symmetry, breathing control, and full range of motion. Beginners gain instant confidence while seasoned lifters break past strength plateaus safely without risking avoidable shoulder, knee, or lower-back irritation.
              </p>
              <p>
                Structured warmups, clear spotting etiquette, and progressive increment logging turn unpredictable workout guesswork into reliable week-over-week momentum for every P5 Fitness member.
              </p>
            </div>
            <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-bold text-white uppercase">
                Eleven Programs Seamless Under One Membership
              </h3>
              <p>
                Rather than bouncing between fragmented studios for yoga, dance cardio, personal training, and barbell lifting, P5 Fitness unifies every fitness pillar under one brand. Pair focused Weight Training or Muscle Training sessions with rhythmic Zumba cardio, targeted Core &amp; Abs conditioning, practical home-cooked Diet and Nutrition Guidance, and calming Hatha &amp; Vinyasa Yoga—all supported by one cohesive coaching roster committed to measurable long-term health.
              </p>
              <p>
                Whether you visit early before starting your workday or unwind late in the evening, every zone remains cleanly maintained and ready whenever you walk through our doors. Reach our front desk anytime at {BUSINESS_INFO.primaryPhoneShort}, {BUSINESS_INFO.secondaryPhoneShort}, or{' '}
                <a href={BUSINESS_INFO.emailHref} className="text-[#C69214] hover:underline">
                  {BUSINESS_INFO.email}
                </a>{' '}
                to schedule your complimentary 1-day trial tour.
              </p>
              <p>
                Across every branch of P5 Fitness, our shared standard remains identical: attentive certified trainers, reliable biomechanics equipment, hygienic locker facilities, and honest support that respects your pace while challenging you to grow stronger every month. Whether your focus is Weight Loss, Muscle Training, healthy Weight Gain, or restoring posture through Yoga Sessions, P5 Fitness stands beside you at every milestone.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
