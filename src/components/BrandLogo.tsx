import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-7 w-7' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/logo.webp"
        alt=""
        aria-hidden="true"
        onError={() => setImgFailed(true)}
        className={`${className} rounded-lg bg-[var(--bg)] object-contain`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M26 20C18.5 20 12.5 26.5 12.5 35.5C12.5 42.5 17 47 23 47C26 47 27.5 44.8 27.5 41V20H26Z"
        fill="currentColor"
      />
      <path
        d="M38 20C45.5 20 51.5 26.5 51.5 35.5C51.5 42.5 47 47 41 47C38 47 36.5 44.8 36.5 41V20H38Z"
        fill="currentColor"
      />
      <path
        d="M32 13V49"
        stroke="var(--accent)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="13" r="3.2" fill="var(--accent)" />
    </svg>
  );
}
