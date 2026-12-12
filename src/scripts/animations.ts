import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSiteAnimations(): void {
  const mm = gsap.matchMedia();

  // Refresh ScrollTrigger positions whenever tabs/filters alter page height
  const refreshTriggers = () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  document
    .querySelectorAll('[data-eco-tab], [data-event-filter], [data-edition-tab], [data-sponsor-filter]')
    .forEach((btn) => btn.addEventListener('click', refreshTriggers));

  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(
      '[data-hero-line], [data-hero-meta], [data-hero-badge], [data-hero-sub], [data-hero-ctas], [data-hero-foot], [data-hero-media], [data-hero-inset], [data-reveal], [data-clip-reveal], [data-tier-card]',
      {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        yPercent: 0,
      }
    );
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .from('[data-hero-meta]', { opacity: 0, y: -12, duration: 0.55 })
      .from('[data-hero-badge]', { opacity: 0, y: 14, duration: 0.5 }, '-=0.35')
      .from('[data-hero-line]', { yPercent: 105, duration: 0.75, stagger: 0.12 }, '-=0.3')
      .from(
        '[data-hero-sub], [data-hero-ctas]',
        { opacity: 0, y: 18, duration: 0.55, stagger: 0.08 },
        '-=0.4'
      )
      .from('[data-hero-foot]', { opacity: 0, y: 14, duration: 0.5 }, '-=0.3')
      .from(
        '[data-hero-media]',
        { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0, duration: 0.85 },
        0.2
      )
      .from('[data-hero-inset]', { opacity: 0, y: 16, duration: 0.55 }, '-=0.4');

    // 2. Impact Strip Count-Up
    document.querySelectorAll<HTMLElement>('[data-count-target]').forEach((el) => {
      const target = Number(el.dataset.countTarget || '0');
      const suffix = el.dataset.countSuffix || '';
      const counter = { value: 0 };

      gsap.fromTo(
        counter,
        { value: 0 },
        {
          value: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value).toLocaleString('en-IN')}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
          },
        }
      );
    });

    // 3. Subtle Editorial Section Reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 20,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // 4. Sponsorship Tier Panels Staggered Entrance
    const tierCards = gsap.utils.toArray<HTMLElement>('[data-tier-card]');
    if (tierCards.length > 0) {
      gsap.from(tierCards, {
        opacity: 0,
        y: 24,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#sponsorship',
          start: 'top 78%',
          once: true,
        },
      });
    }

    // 5. Desktop-Only Restraint Motion (Clip-Path Image Wipes & Subtle Hero Drift)
    mm.add('(min-width: 1024px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-clip-reveal]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0% 0% 14% 0%)',
          opacity: 0.45,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.to('[data-hero-media]', {
        y: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  });
}
