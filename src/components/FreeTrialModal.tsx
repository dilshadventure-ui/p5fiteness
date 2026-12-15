import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { BRANCHES, BranchName, BUSINESS_INFO } from '../data/p5Data';
import { ALL_SERVICES } from '../data/services';

export type TrialGoal = 'Strength' | 'Cardio' | 'Zumba & Yoga';
export type WorkoutTime = 'Morning' | 'Evening';

interface FreeTrialModalProps {
  isOpen: boolean;
  initialGoal?: TrialGoal;
  trainerContext?: string;
  onClose: () => void;
  onSubmitted: () => void;
}

function getInitialService(initialGoal: TrialGoal, trainerContext?: string): string {
  if (trainerContext) {
    const matched = ALL_SERVICES.find(
      (s) => s.title.toLowerCase() === trainerContext.trim().toLowerCase()
    );
    if (matched) return matched.title;
  }
  if (initialGoal === 'Cardio') return 'Cardio Training';
  if (initialGoal === 'Zumba & Yoga') return 'Yoga Sessions';
  return 'Weight Training';
}

export function FreeTrialModal({
  isOpen,
  initialGoal = 'Strength',
  trainerContext,
  onClose,
  onSubmitted,
}: FreeTrialModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<string>(() =>
    getInitialService(initialGoal, trainerContext)
  );
  const [selectedLocation, setSelectedLocation] = useState<BranchName>('Noida Sec 78');
  const [preferredTime, setPreferredTime] = useState<WorkoutTime>('Morning');
  const [goal, setGoal] = useState<TrialGoal>(initialGoal);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setGoal(initialGoal);
    setSelectedService(getInitialService(initialGoal, trainerContext));
  }, [initialGoal, trainerContext]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isServiceContext =
    !!trainerContext &&
    ALL_SERVICES.some((s) => s.title.toLowerCase() === trainerContext.trim().toLowerCase());

  const cleanPhoneDigits = phone.replace(/\D/g, '');
  const whatsAppText = encodeURIComponent(
    `Hi P5 Fitness! I just claimed my FREE 1-Day Pass.\nLocation: ${selectedLocation}\nService: ${selectedService}\nName: ${fullName || 'Guest'}\nPhone: ${phone || 'N/A'}\nPreferred Time: ${preferredTime}\nGoal: ${goal}${trainerContext && !isServiceContext ? `\nRequested Coach: ${trainerContext}` : ''}`
  );
  const whatsAppRedirectUrl = `${BUSINESS_INFO.primaryWhatsApp}?text=${whatsAppText}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhoneDigits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp-enabled mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
    onSubmitted();
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#1A1A1F]/95 border border-white/15 p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214] mb-2">
              {trainerContext && !isServiceContext
                ? `Trial Session with ${trainerContext}`
                : 'P5 Fitness · Complimentary Guest Pass'}
            </p>
            <h2
              id="trial-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight pr-8"
            >
              Get Your FREE 1-Day Pass at P5 Fitness!
            </h2>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Choose your preferred service and branch location to claim your free trial pass.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trial-full-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="trial-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214]"
                  />
                </div>

                <div>
                  <label htmlFor="trial-mobile" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Mobile Number (WhatsApp)
                  </label>
                  <input
                    id="trial-mobile"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 92203 71767"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C69214] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trial-service" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Service
                  </label>
                  <select
                    id="trial-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C69214]"
                  >
                    {ALL_SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-location" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Location
                  </label>
                  <select
                    id="trial-location"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value as BranchName)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C69214]"
                  >
                    {BRANCHES.map((branch, idx) => (
                      <option key={branch.id} value={branch.name}>
                        {idx + 1}. {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Preferred Workout Time
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#0B0B0D] border border-white/10">
                    {(['Morning', 'Evening'] as WorkoutTime[]).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          preferredTime === slot
                            ? 'bg-[#C69214] text-[#0B0B0D]'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="trial-goal" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Training Goal
                  </label>
                  <select
                    id="trial-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as TrialGoal)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#0B0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C69214]"
                  >
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Zumba & Yoga">Zumba &amp; Yoga</option>
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#FF2E2E]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-[#C69214] text-[#0B0B0D] font-semibold text-sm tracking-wide hover:bg-[#D8A428] active:scale-[0.99] transition-all cursor-pointer shadow-[0_0_24px_rgba(198,146,20,0.25)]"
              >
                Claim Free Trial Now
              </button>
            </form>
          </div>
        ) : (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#C69214] mx-auto" aria-hidden="true" />
            <h2 id="trial-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
              Your 1-Day Pass Is Reserved!
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Thank you, <span className="text-white font-semibold">{fullName}</span>. Our{' '}
              <span className="text-[#C69214]">{selectedLocation}</span> desk has logged your{' '}
              <span className="text-[#C69214]">{preferredTime}</span>{' '}
              <span className="text-white font-medium">{selectedService}</span> trial pass.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsAppRedirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Confirm on WhatsApp (92203 71767)
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full sm:w-auto px-5 py-3 rounded-lg border border-white/15 text-sm font-medium text-zinc-200 hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to Site
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
