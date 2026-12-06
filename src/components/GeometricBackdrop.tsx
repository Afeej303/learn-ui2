import React from 'react';

interface GeometricBackdropProps {
  variant?: 'default' | 'test' | 'celebration';
}

export const GeometricBackdrop: React.FC<GeometricBackdropProps> = ({ variant = 'default' }) => {
  if (variant === 'test') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg className="absolute top-24 left-10 w-16 h-16 text-accent-sun opacity-70" viewBox="0 0 64 64" fill="currentColor">
          <path d="M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25 Z" />
        </svg>
        <svg className="absolute top-40 right-12 w-20 h-20 text-light-secondary-container opacity-25" viewBox="0 0 64 64" fill="currentColor">
          <circle cx="32" cy="32" r="24" />
        </svg>
        <svg className="absolute bottom-28 left-16 w-14 h-14 text-light-primary-container opacity-20" viewBox="0 0 64 64" fill="currentColor">
          <rect x="12" y="12" width="40" height="40" rx="12" transform="rotate(18 32 32)" />
        </svg>
        <svg className="absolute bottom-36 right-20 w-12 h-12 text-success opacity-25" viewBox="0 0 64 64" fill="currentColor">
          <polygon points="32,8 58,52 6,52" />
        </svg>
      </div>
    );
  }

  if (variant === 'celebration') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg className="absolute top-24 left-12 w-16 h-16 text-accent-sun opacity-80" viewBox="0 0 64 64" fill="currentColor">
          <path d="M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25 Z" />
        </svg>
        <svg className="absolute top-36 right-14 w-20 h-20 text-light-secondary-container opacity-25" viewBox="0 0 64 64" fill="currentColor">
          <circle cx="32" cy="32" r="24" />
        </svg>
        <svg className="absolute bottom-24 left-20 w-14 h-14 text-success opacity-25" viewBox="0 0 64 64" fill="currentColor">
          <rect x="12" y="12" width="40" height="40" rx="12" transform="rotate(18 32 32)" />
        </svg>
        <svg className="absolute bottom-32 right-20 w-12 h-12 text-light-primary-container opacity-25" viewBox="0 0 64 64" fill="currentColor">
          <polygon points="32,8 58,52 6,52" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute top-28 right-12 w-16 h-16 text-accent-sun opacity-70" viewBox="0 0 64 64" fill="currentColor">
        <path d="M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25 Z" />
      </svg>
      <svg className="absolute bottom-24 left-12 w-16 h-16 text-light-secondary-container opacity-25" viewBox="0 0 64 64" fill="currentColor">
        <circle cx="32" cy="32" r="24" />
      </svg>
    </div>
  );
};
