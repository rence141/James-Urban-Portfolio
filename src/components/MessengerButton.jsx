import { ArrowUpRight } from 'lucide-react';
import { site, contact } from '../data/portfolio';
import Magnetic from './Magnetic';

/**
 * Single source of truth for every booking action on the site.
 */
export default function MessengerButton({
  variant = 'btn',
  label,
  className = '',
  magnetic = false,
  ...rest
}) {
  const href = site.messengerUrl;
  const classes = {
    btn: 'btn',
    text: 'btn btn--text',
    rail: 'rail-cta',
    dock: 'mobile-dock__link',
    circle: 'contact__cta',
  };

  let content;
  if (variant === 'rail') {
    content = (
      <span className="rail-cta__inner">
        <span className="rail-cta__label">
          Book
          <br />a cut
        </span>
        <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
      </span>
    );
  } else if (variant === 'dock') {
    content = (
      <>
        <span>{label || contact.messengerShort}</span>
        <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
      </>
    );
  } else if (variant === 'circle') {
    content = (
      <span className="contact__cta-inner">
        <span>
          Message
          <br />
          on Messenger
        </span>
        <span className="contact__cta-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
    );
  } else {
    content = (
      <>
        <span>{label || 'Book a cut'}</span>
        <span className="btn__arrow" aria-hidden="true">
          ↗
        </span>
      </>
    );
  }

  const anchor = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${classes[variant]} ${className}`.trim()}
      aria-label={
        variant === 'circle'
          ? 'Message James on Facebook Messenger to book'
          : `${label || contact.messengerShort} on Facebook Messenger`
      }
      data-cursor={variant === 'rail' ? 'link' : undefined}
      {...rest}
    >
      {content}
    </a>
  );

  if (magnetic) {
    return <Magnetic>{anchor}</Magnetic>;
  }

  return anchor;
}
