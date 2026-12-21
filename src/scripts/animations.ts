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
    .querySelectorAll('[data-edition-tab], [data-sponsor-filter]')
    .forEach((btn) => btn.addEventListener('click', refreshTriggers));

  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(
      '[data-hero-line], [data-hero-meta], [data-hero-badge], [data-hero-sub], [data-hero-ctas], [data-hero-foot], [data-hero-media], [data-hero-inset], [data-reveal], [data-clip-reveal], [data-tier-card], [data-stat-card], [data-stat-bar], [data-stat-number], [data-count-target]',
      {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        yPercent: 0,
        scale: 1,
        scaleX: 1,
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

    // 2. Unified Analytics Reveal, Bar Sweep & Count-Up
    const parseStatValue = (el: HTMLElement) => {
      if (el.dataset.countTarget) {
        const target = Number(el.dataset.countTarget);
        if (!Number.isNaN(target)) {
          return {
            prefix: el.dataset.countPrefix || '',
            target,
            suffix: el.dataset.countSuffix || '',
          };
        }
      }
      const raw = (el.textContent || '').trim();
      const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!match) return null;
      const target = Number(match[2].replace(/,/g, ''));
      if (Number.isNaN(target)) return null;
      return {
        prefix: match[1] || '',
        target,
        suffix: match[3] || '',
      };
    };

    const animateNumber = (
      tl: gsap.core.Timeline,
      el: HTMLElement,
      startOffset: number
    ) => {
      const parsed = parseStatValue(el);
      if (!parsed) return;
      const { prefix, target, suffix } = parsed;
      const counter = { value: 0 };
      const duration = target <= 30 ? 0.95 : 1.45;
      el.textContent = `${prefix}0${suffix}`;

      tl.to(
        counter,
        {
          value: target,
          duration,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.value).toLocaleString('en-IN')}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${prefix}${target.toLocaleString('en-IN')}${suffix}`;
            gsap.fromTo(
              el,
              { scale: 1.07 },
              { scale: 1, duration: 0.35, ease: 'back.out(2)', clearProps: 'transform' }
            );
          },
        },
        startOffset
      );
    };

    const handledNumbers = new Set<HTMLElement>();

    document.querySelectorAll<HTMLElement>('[data-stat-group]').forEach((group) => {
      if (group.offsetParent === null) return;
      const cards = Array.from(group.querySelectorAll<HTMLElement>('[data-stat-card]')).filter(
        (el) => el.offsetParent !== null
      );
      const bars = Array.from(group.querySelectorAll<HTMLElement>('[data-stat-bar]')).filter(
        (el) => el.offsetParent !== null
      );
      const numbers = Array.from(
        group.querySelectorAll<HTMLElement>('[data-stat-number], [data-count-target]')
      ).filter((el) => el.offsetParent !== null);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true,
        },
      });

      if (cards.length > 0) {
        tl.from(
          cards,
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (bars.length > 0) {
        tl.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.08
        );
      }

      numbers.forEach((numEl, idx) => {
        handledNumbers.add(numEl);
        animateNumber(tl, numEl, idx * 0.08);
      });
    });

    document
      .querySelectorAll<HTMLElement>('[data-stat-number], [data-count-target]')
      .forEach((el) => {
        if (handledNumbers.has(el) || el.offsetParent === null) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
        animateNumber(tl, el, 0);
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
