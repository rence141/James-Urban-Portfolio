import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { services, servicesNote, site } from '../data/portfolio';
import useReducedMotion from '../hooks/useReducedMotion';
import MessengerButton from '../components/MessengerButton';

export default function Services() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const context = gsap.context(() => {
      gsap.from('.services__head > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.services__head', start: 'top 82%' },
      });

      gsap.from('.service', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services__list', start: 'top 82%' },
      });
    }, rootRef);

    return () => context.revert();
  }, [reduced]);

  return (
    <section className="services" id="services" ref={rootRef} aria-labelledby="services-title">
      <div className="services__head">
        <div>
          <div className="section-head__top">
            <span className="eyebrow eyebrow--plain">Services — The Menu</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <h2 id="services-title">
            SERVICES<em>.</em>
          </h2>
        </div>
        <div className="services__head-aside">
          <p>
            A short, considered menu — cut, fade, style, beard. Every appointment begins with a
            conversation, not a checklist.
          </p>
          <span className="mono">Bookings via Facebook Messenger</span>
        </div>
      </div>

      <div className="services__list">
        {services.map((service) => (
          <a
            key={service.index}
            className="service"
            href={site.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${service.name} with James on Facebook Messenger`}
          >
            <span className="service__num">{service.index}</span>
            <h3 className="service__name">{service.name}</h3>
            <p className="service__desc">{service.description}</p>
            <span className="service__price">{service.price}</span>
            <span className="service__arrow" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </span>
          </a>
        ))}
      </div>

      <div className="services__foot">
        <p className="services__note">{servicesNote}</p>
        <div className="services__cta">
          <MessengerButton variant="btn" label="Ask about a service" />
        </div>
      </div>
    </section>
  );
}
