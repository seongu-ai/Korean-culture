import { useState } from 'react';

interface StorybookFrameProps {
  src: string;
  alt: string;
  caption?: string;
}

export function StorybookFrame({ src, alt, caption }: StorybookFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-2.5 shadow-sm">
      {/* Subtle traditional Korean corner fretwork accents */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 z-10 h-5 w-5 text-[#8B1E24]/45"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M2 14V2h12M6 10V6h4" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 z-10 h-5 w-5 text-[#8B1E24]/45"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 10v12H10M18 14v4h-4" />
      </svg>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2E6D5]">
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F9EAEA] via-[#FAF3E8] to-[#F2E6D5] p-6 text-center">
            <svg
              aria-hidden="true"
              className="h-12 w-12 text-[#8B1E24]"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="24" cy="24" r="18" />
              <rect x="19" y="19" width="10" height="10" />
            </svg>
            <p className="font-display text-sm font-semibold text-[#1C1917]">
              Traditional Gosa Illustration
            </p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {caption ? (
        <figcaption className="px-2 pt-2.5 pb-1 text-xs leading-relaxed text-[#57534E]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
