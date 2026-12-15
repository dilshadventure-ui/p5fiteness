import { useEffect, useState } from 'react';
import { Play, X, ChevronLeft, ChevronRight, Instagram, Maximize2, ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  GalleryPhoto,
  GalleryVideo,
} from '../data/p5Data';
import { ResilientImage } from '../components/ResilientImage';
import { TrialGoal } from '../components/FreeTrialModal';

interface GalleryPageProps {
  onOpenTrialModal: (goal?: TrialGoal) => void;
}

type MediaFilter = 'all' | 'photos' | 'videos';

export function GalleryPage({ onOpenTrialModal }: GalleryPageProps) {
  const [filter, setFilter] = useState<MediaFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<GalleryVideo | null>(null);

  const selectedPhoto: GalleryPhoto | null =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveVideo(null);
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const showPhotos = filter === 'all' || filter === 'photos';
  const showVideos = filter === 'all' || filter === 'videos';

  return (
    <div>
      {/* Hero Header + Filter Tabs */}
      <section className="py-16 sm:py-20 border-b border-white/10 bg-[#121216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
              P5 Fitness · Floor &amp; Studio Showcase
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white uppercase tracking-tight">
              Inside P5 Fitness.
            </h1>
            <p className="text-base text-zinc-300 leading-relaxed">
              Explore our power racks, cardio machines, Zumba &amp; Yoga studio, and daily training highlights. Every photograph and video reel below captures real training spaces and authentic coaching energy across P5 Fitness.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery Media Filter"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-[#0B0B0D] border border-white/10 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'photos', label: 'Photos' },
                { id: 'videos', label: 'Videos' },
              ] as Array<{ id: MediaFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#C69214] text-[#0B0B0D]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Photos Section */}
        {showPhotos && (
          <section aria-labelledby="photos-heading" className="space-y-8">
            <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2
                  id="photos-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide"
                >
                  Gym Floor &amp; Training Photos
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Click any photograph to open the full-screen lightbox view.
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums">
                {GALLERY_PHOTOS.length} Photos
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group text-left bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden flex flex-col hover:border-[#C69214]/60 transition-colors cursor-pointer ${
                    photo.aspect === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#121216] ${
                      photo.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={photo.title}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0B0D]/90 border border-white/15 text-xs font-semibold text-white">
                        <Maximize2 className="w-3.5 h-3.5 text-[#C69214]" aria-hidden="true" />
                        Expand Photo
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#C69214] font-medium">{photo.category}</p>
                    <h3 className="font-display text-xl font-bold text-white tracking-wide">
                      {photo.title}
                    </h3>
                    <p className="text-sm text-zinc-400 line-clamp-2">{photo.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Videos Section */}
        {showVideos && (
          <section aria-labelledby="videos-heading" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2
                  id="videos-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide"
                >
                  Workout Reels &amp; Walkthrough Videos
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Watch floor tours, technique breakdowns, and group class energy from {BUSINESS_INFO.instagramHandle}.
                </p>
              </div>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#C69214] hover:underline whitespace-nowrap shrink-0"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                Follow {BUSINESS_INFO.instagramHandle}
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GALLERY_VIDEOS.map((video) => (
                <article
                  key={video.id}
                  className="bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-white/25 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play ${video.title}`}
                    className="group relative aspect-[16/9] w-full overflow-hidden bg-[#121216] cursor-pointer"
                  >
                    <ResilientImage
                      src={video.poster}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={video.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-[#C69214] text-[#0B0B0D] flex items-center justify-center shadow-[0_0_32px_rgba(198,146,20,0.45)] group-hover:scale-105 transition-transform">
                        <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-mono tabular-nums">
                      <span>{video.category}</span>
                      <span>{video.duration}</span>
                    </div>
                  </button>

                  <div className="p-6 space-y-4">
                    <h3 className="font-display text-xl font-bold text-white tracking-wide">
                      {video.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{video.description}</p>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="text-sm font-semibold text-[#C69214] hover:underline cursor-pointer"
                      >
                        Preview Reel Details
                      </button>
                      <a
                        href={video.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
                      >
                        Watch on Instagram
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Gallery CTA */}
        <section className="bg-[#1A1A1F] border border-white/10 rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
              Want to Tour P5 Fitness in Person?
            </h2>
            <p className="text-sm text-zinc-300">
              Schedule a guided floor walkthrough or book your complimentary 1-day trial pass today.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTrialModal('Strength')}
            className="px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold hover:bg-[#D8A428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Free Trial
          </button>
        </section>
      </div>

      {/* Lightbox Modal for Photos */}
      {selectedPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative w-full max-w-5xl bg-[#1A1A1F] border border-white/15 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#0B0B0D]">
              <ResilientImage
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
                fallbackTitle={selectedPhoto.title}
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/15 text-white flex items-center justify-center hover:border-[#C69214] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/15 text-white flex items-center justify-center hover:border-[#C69214] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <p className="text-xs text-[#C69214] font-medium">{selectedPhoto.category}</p>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  {selectedPhoto.title}
                </h3>
                <p className="text-sm text-zinc-300 mt-1">{selectedPhoto.caption}</p>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
                {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Video Player / Reel Preview Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="relative w-full max-w-3xl bg-[#1A1A1F] border border-white/15 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video modal"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] bg-[#0B0B0D]">
              <ResilientImage
                src={activeVideo.poster}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-80"
                fallbackTitle={activeVideo.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-black/40 to-transparent flex flex-col items-center justify-center p-6 text-center space-y-4">
                <a
                  href={activeVideo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-lg bg-[#C69214] text-[#0B0B0D] text-sm font-semibold shadow-[0_0_28px_rgba(198,146,20,0.35)] hover:bg-[#D8A428] transition-colors"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                  Play Full Reel on Instagram ({BUSINESS_INFO.instagramHandle})
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <p className="text-xs text-zinc-300 font-mono tabular-nums">
                  {activeVideo.category} · Duration {activeVideo.duration}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                {activeVideo.title}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{activeVideo.description}</p>
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">
                  Featured in This Reel
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-200">
                  {activeVideo.highlights.map((h, i) => (
                    <span key={h}>
                      {i > 0 && <span className="text-zinc-500 mr-4">·</span>}
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
