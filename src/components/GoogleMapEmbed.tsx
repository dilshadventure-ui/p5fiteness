import { BUSINESS_INFO } from '../data/p5Data';

interface GoogleMapEmbedProps {
  heightClass?: string;
  embedUrl?: string;
  title?: string;
}

export function GoogleMapEmbed({
  heightClass = 'h-[360px] md:h-[420px]',
  embedUrl = BUSINESS_INFO.googleMapsEmbedUrl,
  title = 'P5 Fitness Location Map',
}: GoogleMapEmbedProps) {
  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1F] ${heightClass}`}>
      <iframe
        title={title}
        src={embedUrl}
        className="w-full h-full border-0 grayscale-[20%] contrast-[1.06]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
