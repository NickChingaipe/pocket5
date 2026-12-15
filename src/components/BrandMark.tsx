import React from 'react';

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  tone?: 'dark' | 'light';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  showWordmark = true,
  tone = 'dark',
}) => {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#111816]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Pocket silhouette */}
        <path
          d="M5 7.5C5 6.11929 6.11929 5 7.5 5H24.5C25.8807 5 27 6.11929 27 7.5V19.2C27 21.15 25.95 22.95 24.25 23.92L17.25 27.9C16.48 28.34 15.52 28.34 14.75 27.9L7.75 23.92C6.05 22.95 5 21.15 5 19.2V7.5Z"
          fill="#0D5C46"
        />
        {/* Subtle fold stitch */}
        <path
          d="M8.5 9.25H23.5"
          stroke="#A7E3CE"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        {/* Crisp geometric '5' representing 5 goals & keeping small amounts */}
        <path
          d="M19.5 12.25H13.6L13.15 16.05C13.85 15.65 14.7 15.45 15.65 15.45C17.85 15.45 19.45 16.78 19.45 18.8C19.45 20.95 17.75 22.35 15.45 22.35C13.85 22.35 12.6 21.68 11.95 20.65"
          stroke="#FFFFFF"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-xl font-bold tracking-tight ${textColor}`}
        >
          Pocket5
        </span>
      )}
    </span>
  );
};
