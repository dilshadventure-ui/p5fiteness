import { Award, Calendar, ArrowRight } from 'lucide-react';
import { TRAINERS, TrainerProfile } from '../data/p5Data';
import { ResilientImage } from '../components/ResilientImage';
import { TrialGoal } from '../components/FreeTrialModal';

interface TeamPageProps {
  onOpenTrialModal: (goal?: TrialGoal, trainerName?: string) => void;
}

export function TeamPage({ onOpenTrialModal }: TeamPageProps) {
  const featuredCoaches = TRAINERS.filter((t) => Boolean(t.image));
  const specialistCoaches = TRAINERS.filter((t) => !t.image);

  const renderFeaturedCard = (trainer: TrainerProfile) => (
    <article
      key={trainer.id}
      className="bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-white/25"
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-[#121216] relative">
        <ResilientImage
          src={trainer.image}
          alt={`${trainer.name} — ${trainer.role} at P5 Fitness`}
          className="w-full h-full object-cover object-top"
          fallbackTitle={trainer.name}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A1A1F] to-transparent"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="text-xs text-zinc-400">
            <span className="text-[#C69214] font-medium">{trainer.role}</span>
            <span aria-hidden="true"> · </span>
            <span>{trainer.experience}</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
            {trainer.name}
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{trainer.bio}</p>

          <div className="pt-2 space-y-2 border-t border-white/10">
            <div className="flex items-start gap-2 text-xs text-zinc-300">
              <Award className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{trainer.certifications.join(' · ')}</span>
            </div>
            <p className="text-xs text-zinc-400">
              <span className="text-zinc-200 font-medium">Specialties: </span>
              {trainer.specialties.join(' · ')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenTrialModal(trainer.trialGoal, trainer.name)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Book a Session
        </button>
      </div>
    </article>
  );

  return (
    <div>
      {/* Hero Header */}
      <section className="py-16 sm:py-20 border-b border-white/10 bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              Coaching Roster · P5 Fitness
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight">
              Meet the Coaches Behind P5 Fitness.
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Every trainer at P5 Fitness holds recognized national or international credentials and specializes in safe, measurable progress—from foundational movement mechanics and barbell strength to Weight Loss, Weight Gain, Nutrition Guidance, and daily Zumba &amp; Yoga.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Lead Coaches Grid (3 Cards with 3:4 portraits) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCoaches.map(renderFeaturedCard)}
        </div>

        {/* Specialist Floor Coaches (2 Architectural Typographic Cards = 5 Cards Total) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specialistCoaches.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-[#1A1A1F] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-white/25 transition-colors"
            >
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-xl bg-[#0B0B0D] border border-white/15 flex items-center justify-center shrink-0">
                  <span className="font-display text-2xl font-bold text-[#C69214] tracking-wider">
                    {trainer.initials}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-zinc-400">
                    <span className="text-[#C69214] font-medium">{trainer.role}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{trainer.experience}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                    {trainer.name}
                  </h2>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{trainer.bio}</p>

              <div className="space-y-2 pt-3 border-t border-white/10 text-xs">
                <div className="flex items-start gap-2 text-zinc-300">
                  <Award className="w-4 h-4 text-[#C69214] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{trainer.certifications.join(' · ')}</span>
                </div>
                <p className="text-zinc-400">
                  <span className="text-zinc-200 font-medium">Specialties: </span>
                  {trainer.specialties.join(' · ')}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenTrialModal(trainer.trialGoal, trainer.name)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book a Session
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
