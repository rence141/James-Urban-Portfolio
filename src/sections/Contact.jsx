import { useLayoutEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { contact, site, socials } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';
import { scrollToTop } from '../lib/scroll';
import SocialLinks from '../components/SocialLinks';

export default function Contact() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const context = gsap.context(() => {
      gsap.from('.contact__head > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.contact__head', start: 'top 82%' },
      });

      gsap.from('.contact__title .line-inner', {
        yPercent: 112,
        duration: 1.15,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.contact__head', start: 'top 80%' },
      });

      gsap.from('.contact__body > *', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact__body', start: 'top 88%' },
      });

    }, rootRef);

    return () => context.revert();
  }, [reduced]);

  return (
    <section className="contact" id="contact" ref={rootRef} aria-labelledby="contact-title">
      <span className="contact__word" aria-hidden="true">
        {contact.closing}
      </span>

      <div className="contact__inner">
        <div className="contact__head">
          <p className="eyebrow">05 — Contact</p>
          <h2 className="contact__title" id="contact-title">
            <span className="line-mask">
              <span className="line-inner">{contact.titleTop}</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <em>{contact.titleBottom}</em>
              </span>
            </span>
          </h2>
        </div>

        <div className="contact__body">
          <div className="contact__cta-wrap">
            <div className="contact__cta-aside">
              <p className="contact__cta-note">
                {contact.intro} No forms, no accounts — straight to my Messenger.
              </p>
              <div className="contact__qrs" aria-label="Scan QR codes">
                <figure className="contact__qr">
                  <div className="contact__qr-frame">
                    <img
                      src="/images/qrcode_www.facebook.com.png"
                      alt="Facebook QR code — scan to message James for appointments"
                      width={120}
                      height={120}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="contact__info-label">Facebook</figcaption>
                </figure>
                <figure className="contact__qr">
                  <div className="contact__qr-frame">
                    <img
                      src="/images/qrcode-insta.svg"
                      alt="Instagram QR code — scan to view James’s Instagram"
                      width={120}
                      height={120}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="contact__info-label">Instagram</figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div className="contact__info">
            <div className="contact__info-block">
              <span className="contact__info-label">{contact.locationLabel}</span>
              <p className="contact__info-value">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {site.shop}
                </a>
                <span>
                  {site.city}, {site.province}
                </span>
              </p>
            </div>

            <div className="contact__info-block">
              <span className="contact__info-label">Booking</span>
              <p className="contact__info-value">
                {contact.availability}
                <span>Rates confirmed on inquiry</span>
              </p>
            </div>

            <div className="contact__info-block">
              <span className="contact__info-label">{contact.hoursLabel}</span>
              <p className="contact__info-value">
                <a href={site.messengerUrl} target="_blank" rel="noopener noreferrer">
                  Message for availability
                </a>
                <span>{contact.hoursNote}</span>
              </p>
            </div>

            <div className="contact__info-block">
              <span className="contact__info-label">{contact.socialLabel}</span>
              <p className="contact__info-value">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginRight: '1rem' }}
                  >
                    {social.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </p>
              <a
                className="contact__booking-link"
                href={site.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  Message me for <b>BOOKING</b>
                </span>
                <span className="contact__booking-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact__bottom">
          <footer className="contact__foot">
            <div className="contact__foot-left">
              <span className="contact__monogram">{site.monogram}</span>
              <span>
                © {year} {site.firstName} — {site.shop}
              </span>
              <span>
                {site.city}, {site.province}
              </span>
            </div>

            <div className="contact__foot-right">
              <SocialLinks size={26} threeD />
              <button type="button" className="contact__back" onClick={scrollToTop}>
                {contact.backToTop} <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </footer>
          <p className="contact__credit">Developed by Rence Fernandez Prepotente</p>
        </div>
      </div>
    </section>
  );
}
