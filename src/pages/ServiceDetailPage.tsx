import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Users } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/p5Data';
import { ALL_SERVICES, ServiceDetail } from '../data/services';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection } from '../components/ServiceFaqSection';
import { TrialGoal } from '../components/FreeTrialModal';

interface ServiceDetailPageProps {
  service: ServiceDetail;
  onNavigate: (path: PageRoute) => void;
  onOpenTrialModal: (goal?: TrialGoal, context?: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onOpenTrialModal,
}: ServiceDetailPageProps) {
  const relatedServices = ALL_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      {/* 1. Service Hero + Book Free Trial CTA #1 */}
      <section className="py-14 sm:py-20 border-b border-white/10 bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-[#C69214] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services at P5 Fitness
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
                Service {service.index} · P5 Fitness Signature Program
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight leading-[1.06]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#C69214] font-medium">
                {service.shortTagline}
              </p>
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {/* Key Program Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/10">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400">Session Length</p>
                    <p className="text-sm font-semibold text-white tabular-nums">
                      {service.sessionDuration}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400">Recommended Pace</p>
                    <p className="text-sm font-semibold text-white tabular-nums">
                      {service.weeklyFrequency}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users className="w-4 h-4 text-[#C69214] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400">Built For</p>
                    <p className="text-sm font-semibold text-white">{service.idealFor}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenTrialModal(service.trialGoal, service.title)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm shadow-[0_0_24px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Free Trial
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS_INFO.primaryPhoneTel}
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  Call {BUSINESS_INFO.primaryPhoneShort}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[340px] rounded-xl overflow-hidden border border-white/10 bg-[#1A1A1F]">
                <ResilientImage
                  src={service.heroImage}
                  alt={`${service.title} at P5 Fitness`}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Audience & Methodology */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Ideal Member Fit
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.whoItIsForTitle}
            </h2>
            {service.whoItIsForParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Coaching Science
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.methodologyTitle}
            </h2>
            {service.methodologyParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Floor Equipment & Standards */}
      <section className="py-16 sm:py-20 bg-[#121216] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              P5 Fitness Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              {service.floorStandardsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-3"
              >
                <p className="text-xs font-mono text-[#C69214] tabular-nums">
                  0{idx + 1}. Floor Feature
                </p>
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Execution & Joint Longevity + Book Free Trial CTA #2 */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Cues, Safety & Daily Execution Checklist */}
        <div className="bg-[#121216] border border-white/10 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Execution &amp; Joint Longevity
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.safetyAndTechniqueTitle}
            </h3>
            {service.safetyAndTechniqueParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5 bg-[#1A1A1F] border border-white/10 rounded-xl p-6 space-y-4">
            <h4 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              Session Success Checklist
            </h4>
            <ul className="space-y-3 text-sm text-zinc-200">
              {service.coachingChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mid-Page Book Free Trial CTA #2 */}
        <div className="mt-12 bg-[#1A1A1F] border border-[#C69214]/40 rounded-xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
              {service.midCtaHeadline}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl">{service.midCtaCopy}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTrialModal(service.trialGoal, service.title)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Free Trial
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 5. Expected Milestones & Nutrition Integration */}
      <section className="py-16 sm:py-20 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Progress Timeline
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.milestonesTitle}
            </h2>
            {service.milestonesParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Recovery &amp; Fueling
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.nutritionIntegrationTitle}
            </h2>
            {service.nutritionIntegrationParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-2 space-y-2 text-sm text-zinc-300">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Certified coaches supporting you daily across every P5 Fitness floor
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Questions? Email us anytime at{' '}
                  <a href={BUSINESS_INFO.emailHref} className="text-[#C69214] hover:underline">
                    {BUSINESS_INFO.email}
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              The P5 Fitness Training Standard
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              {service.localEnvironmentTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              {service.localEnvironmentParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 5 Service-Specific FAQs */}
      <ServiceFaqSection
        title={`${service.title} — Frequently Asked Questions`}
        subtitle={`Everything members ask before starting ${service.title} at P5 Fitness.`}
        faqs={service.faqs}
      />

      {/* 7. Bottom Book Free Trial CTA #3 + Explore More Services */}
      <section className="py-16 sm:py-20 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
              {service.bottomCtaHeadline}
            </h2>
            <p className="text-base text-zinc-300">{service.bottomCtaCopy}</p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenTrialModal(service.trialGoal, service.title)}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm shadow-[0_0_28px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

          <div className="pt-10 border-t border-white/10">
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide mb-6">
              Explore Related Services at P5 Fitness
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${rel.slug}`);
                  }}
                  className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 hover:border-[#C69214]/60 transition-colors flex flex-col justify-between space-y-3"
                >
                  <div>
                    <p className="text-xs font-mono text-[#C69214] tabular-nums">{rel.index}. Service</p>
                    <h4 className="font-display text-xl font-bold text-white mt-1">{rel.title}</h4>
                    <p className="text-sm text-zinc-400 mt-2 line-clamp-2">{rel.homeSummary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69214]">
                    View Service Guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
