import { useId } from 'react';
import { MessageCircle } from 'lucide-react';
import { socials } from '../data/portfolio';

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
    </svg>
  );
}

function InstagramIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MessengerIcon({ size = 15 }) {
  return <MessageCircle size={size} strokeWidth={1.4} aria-hidden="true" />;
}

function Facebook3DIcon({ size = 28 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-base`} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f9eff" />
          <stop offset="48%" stopColor="#1877f2" />
          <stop offset="100%" stopColor="#0b3d91" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="12" y1="4" x2="36" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16 12) rotate(42) scale(22 14)">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="2" stdDeviation="1.4" floodColor="#051c47" floodOpacity="0.55" />
        </filter>
      </defs>
      <rect x="4" y="7" width="40" height="39" rx="12" fill="#072761" />
      <rect x="4" y="3" width="40" height="40" rx="12" fill={`url(#${id}-base)`} />
      <rect x="4.75" y="3.75" width="38.5" height="38.5" rx="11.25" stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
      <rect x="6" y="4.5" width="36" height="22" rx="10" fill={`url(#${id}-shine)`} />
      <path
        filter={`url(#${id}-shadow)`}
        d="M27.3 43V26.4h5.4l.85-6.3H27.3v-4.05c0-1.82.52-3.06 3.16-3.06h3.34V7.35c-.58-.08-2.56-.25-4.88-.25-4.82 0-8.12 2.94-8.12 8.35v4.65H15.4v6.3h5.4V43h6.5Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function Messenger3DIcon({ size = 28 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-base`} x1="8" y1="4" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff6b9d" />
          <stop offset="48%" stopColor="#a033ff" />
          <stop offset="100%" stopColor="#0084ff" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="10" y1="4" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(17 12) rotate(38) scale(20 12)">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="6" y="10" width="36" height="28" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.2" floodColor="#1c0842" floodOpacity="0.5" />
        </filter>
      </defs>
      <path d="M24 7C12.95 7 4 15.18 4 25.3c0 5.76 2.9 10.9 7.45 14.26V46l6.75-3.7c1.82.5 3.76.78 5.8.78 11.05 0 20-8.18 20-18.3S35.05 7 24 7Z" fill="#1e1359" />
      <path d="M24 4C12.95 4 4 12.18 4 22.3c0 5.76 2.9 10.9 7.45 14.26V43l6.75-3.7c1.82.5 3.76.78 5.8.78 11.05 0 20-8.18 20-18.3S35.05 4 24 4Z" fill={`url(#${id}-base)`} />
      <path d="M24 4.75C13.38 4.75 4.75 12.6 4.75 22.3c0 5.48 2.75 10.4 7.15 13.65l.3.22v5.56l5.8-3.18.27.08c1.76.49 3.64.75 5.73.75 10.62 0 19.25-7.85 19.25-17.55S34.62 4.75 24 4.75Z" stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
      <ellipse cx="22" cy="13.5" rx="14" ry="7.5" fill={`url(#${id}-shine)`} />
      <path
        filter={`url(#${id}-shadow)`}
        d="M12.8 27.6l6.75-10.65a3.35 3.35 0 0 1 4.82-.9l5.3 3.98a1.35 1.35 0 0 0 1.63 0l7.16-5.44c.95-.72 2.2.42 1.56 1.44l-6.75 10.65a3.35 3.35 0 0 1-4.82.9l-5.3-3.98a1.35 1.35 0 0 0-1.63 0l-7.16 5.44c-.95.72-2.2-.42-1.56-1.44Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function Instagram3DIcon({ size = 28 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-base`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12 42) rotate(-52) scale(52)">
          <stop offset="0%" stopColor="#ffd56b" />
          <stop offset="32%" stopColor="#ff543e" />
          <stop offset="68%" stopColor="#c837ab" />
          <stop offset="100%" stopColor="#4c5fd7" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="10" y1="4" x2="38" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16 11) rotate(40) scale(22 14)">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="8" y="8" width="32" height="32" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.2" floodColor="#3b0c2e" floodOpacity="0.5" />
        </filter>
      </defs>
      <rect x="4" y="7" width="40" height="39" rx="12" fill="#43103c" />
      <rect x="4" y="3" width="40" height="40" rx="12" fill={`url(#${id}-base)`} />
      <rect x="4.75" y="3.75" width="38.5" height="38.5" rx="11.25" stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
      <rect x="6" y="4.5" width="36" height="22" rx="10" fill={`url(#${id}-shine)`} />
      <g filter={`url(#${id}-shadow)`}>
        <rect x="12.5" y="11.5" width="23" height="23" rx="6.5" stroke="#ffffff" strokeWidth="2.6" />
        <circle cx="24" cy="23" r="5.5" stroke="#ffffff" strokeWidth="2.6" />
        <circle cx="30.8" cy="16.2" r="1.6" fill="#ffffff" />
      </g>
    </svg>
  );
}

const FLAT_ICONS = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  messenger: MessengerIcon,
};

const THREED_ICONS = {
  facebook: Facebook3DIcon,
  instagram: Instagram3DIcon,
  messenger: Messenger3DIcon,
};

export default function SocialLinks({ className = '', size, labelled = false, threeD = false }) {
  const iconSet = threeD ? THREED_ICONS : FLAT_ICONS;
  const resolvedSize = size ?? (threeD ? 28 : 15);

  const handleMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 26).toFixed(1)}deg`);
    el.style.setProperty('--ry', `${(x * 26).toFixed(1)}deg`);
  };

  const handleLeave = (event) => {
    event.currentTarget.style.removeProperty('--rx');
    event.currentTarget.style.removeProperty('--ry');
  };

  return (
    <div className={`socials ${className}`.trim()}>
      {socials.map((social) => {
        const Icon = iconSet[social.icon] || iconSet.messenger;
        return (
          <a
            key={social.label}
            href={social.href}
            className={`social-link ${threeD ? 'social-link--3d' : ''}`.trim()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} (opens in a new tab)`}
            title={social.label}
            onPointerMove={threeD ? handleMove : undefined}
            onPointerLeave={threeD ? handleLeave : undefined}
          >
            {threeD ? (
              <span className="social-link__3d">
                <Icon size={resolvedSize} />
              </span>
            ) : (
              <Icon size={resolvedSize} />
            )}
            {labelled ? <span className="sr-only">{social.label}</span> : null}
          </a>
        );
      })}
    </div>
  );
}
