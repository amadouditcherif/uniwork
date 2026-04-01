import React from 'react';

const Logo = ({ size = 'md', variant = 'full' }) => {
  const sizes = {
    sm: { icon: 28, textLg: 16, textSm: 9 },
    md: { icon: 36, textLg: 20, textSm: 11 },
    lg: { icon: 52, textLg: 28, textSm: 14 },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: s.icon * 0.28 + 'px', textDecoration: 'none' }}>
      {/* Icon Mark */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background rounded square */}
        <rect width="40" height="40" rx="10" fill="url(#logoGrad)" />

        {/* Graduation cap + briefcase hybrid */}
        {/* Cap board (flat top) */}
        <polygon points="20,8 34,14 20,20 6,14" fill="white" opacity="0.95" />
        {/* Cap stem */}
        <rect x="19" y="20" width="2" height="6" rx="1" fill="white" opacity="0.8" />
        {/* Diploma/briefcase body */}
        <rect x="11" y="26" width="18" height="11" rx="3" fill="white" opacity="0.9" />
        {/* Handle on briefcase */}
        <path d="M16 26 Q16 23 20 23 Q24 23 24 26" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.85" />
        {/* Lines on diploma */}
        <rect x="14" y="29" width="12" height="1.5" rx="0.75" fill="#4F46E5" opacity="0.5" />
        <rect x="14" y="32" width="8" height="1.5" rx="0.75" fill="#4F46E5" opacity="0.35" />

        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
        </defs>
      </svg>

      {/* Wordmark */}
      {variant === 'full' && (
        <div style={{ lineHeight: 1, userSelect: 'none' }}>
          <div style={{
            fontFamily: "'Plus Jakarta Sans', 'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: s.textLg + 'px',
            color: 'white',
            letterSpacing: '-0.5px',
          }}>
            UniWork
          </div>
          <div style={{
            fontFamily: "'Plus Jakarta Sans', 'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: s.textSm + 'px',
            color: 'rgba(255,255,255,0.65)',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}>
            Career Portal
          </div>
        </div>
      )}
    </div>
  );
};

export default Logo;
