import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function initSiteAnimations(): void {
  const mm = gsap.matchMedia();

  // Refresh ScrollTrigger positions whenever tabs/filters, details accordions, or images alter page height
  const refreshTriggers = () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  document
    .querySelectorAll('[data-edition-tab], [data-sponsor-filter]')
    .forEach((btn) => btn.addEventListener('click', refreshTriggers));
  document
    .querySelectorAll('details')
    .forEach((det) => det.addEventListener('toggle', refreshTriggers));
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(
      '[data-hero-shell], [data-hero-tilt], [data-hero-line], [data-hero-meta], [data-hero-badge], [data-hero-sub], [data-hero-ctas], [data-hero-foot], [data-hero-media], [data-hero-depth-1], [data-hero-depth-2], [data-hero-inset], [data-magnetic], [data-reveal], [data-clip-reveal], [data-tier-card], [data-stat-card], [data-stat-bar], [data-stat-number], [data-count-target]',
      {
        clearProps: 'all',
        opacity: 1,
        x: 0,
        y: 0,
        yPercent: 0,
        scale: 1,
        scaleX: 1,
      }
    );
    document.querySelectorAll<HTMLElement>('[data-hero-scramble]').forEach((el) => {
      if (el.dataset.heroScramble) {
        el.textContent = el.dataset.heroScramble;
      }
    });
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Out-of-the-Box Kinetic Hero Entrance + Cyber-Editorial Scramble Decode
    const scrambleGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';
    const runScrambleDecode = (el: HTMLElement, durationMs: number, delayMs: number) => {
      const targetText = el.dataset.heroScramble || el.textContent || '';
      if (!targetText) return;
      let startTs = 0;

      const tick = (now: number) => {
        if (!startTs) startTs = now + delayMs;
        if (now < startTs) {
          requestAnimationFrame(tick);
          return;
        }
        const progress = Math.min(1, (now - startTs) / durationMs);
        const lockedCount = Math.floor(progress * targetText.length);
        let out = '';
        for (let i = 0; i < targetText.length; i++) {
          const ch = targetText[i];
          if (i < lockedCount || ch === ' ' || ch === '-' || ch === '’') {
            out += ch;
          } else {
            out += scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
          }
        }
        el.textContent = out;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = targetText;
        }
      };
      requestAnimationFrame(tick);
    };

    if (window.innerWidth >= 640) {
      document.querySelectorAll<HTMLElement>('[data-hero-scramble]').forEach((el, idx) => {
        runScrambleDecode(el, 780, 120 + idx * 180);
      });
    }

    const isDesktop = window.innerWidth >= 1024;
    const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

    heroTl
      .from('[data-hero-meta]', {
        opacity: 0,
        y: -14,
        duration: 0.55,
        clearProps: 'transform,opacity',
      })
      .from(
        '[data-hero-badge]',
        {
          opacity: 0,
          x: isDesktop ? -22 : 0,
          y: isDesktop ? 0 : 12,
          scale: 0.96,
          duration: 0.5,
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      )
      .from(
        '[data-hero-line]',
        {
          yPercent: 108,
          skewY: isDesktop ? 3 : 0,
          duration: 0.8,
          stagger: 0.12,
          clearProps: 'transform',
        },
        '-=0.3'
      )
      .from(
        '[data-hero-sub], [data-hero-ctas]',
        {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        '-=0.4'
      )
      .from(
        '[data-hero-foot]',
        {
          opacity: 0,
          y: 14,
          duration: 0.5,
          clearProps: 'transform,opacity',
        },
        '-=0.32'
      );

    if (isDesktop) {
      heroTl
        .from(
          '[data-hero-depth-2], [data-hero-depth-1]',
          {
            opacity: 0,
            y: 26,
            scale: 0.94,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.15
        )
        .from(
          '[data-hero-media]',
          {
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
            scale: 1.06,
            duration: 0.95,
            clearProps: 'transform,clipPath',
          },
          0.22
        );
    } else {
      heroTl.from(
        '[data-hero-media]',
        {
          opacity: 0,
          y: 20,
          duration: 0.65,
          clearProps: 'transform,opacity',
        },
        0.18
      );
    }

    heroTl.from(
      '[data-hero-inset]',
      {
        opacity: 0,
        y: 18,
        duration: 0.55,
        clearProps: 'transform,opacity',
      },
      '-=0.35'
    );

    // 1B. Interactive Kinetic Constellation Canvas in Hero Background
    const heroCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
    const heroSection = document.getElementById('top');
    if (heroCanvas && heroSection) {
      const ctx = heroCanvas.getContext('2d');
      if (ctx) {
        interface Node {
          x: number;
          y: number;
          vx: number;
          vy: number;
          r: number;
          accent: boolean;
        }
        let width = 0;
        let height = 0;
        let dpr = 1;
        let nodes: Node[] = [];
        let rafId = 0;
        let isVisible = true;
        const pointer = { x: -9999, y: -9999, active: false };

        const initCanvas = () => {
          const rect = heroSection.getBoundingClientRect();
          if (width > 0 && Math.abs(rect.width - width) < 2) return;
          width = rect.width;
          height = rect.height;
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          heroCanvas.width = Math.max(1, Math.floor(width * dpr));
          heroCanvas.height = Math.max(1, Math.floor(height * dpr));
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          const count = width < 768 ? 26 : 48;
          nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            r: i % 5 === 0 ? 2.2 : 1.3,
            accent: i % 4 === 0,
          }));
        };

        const render = () => {
          if (!isVisible) {
            rafId = 0;
            return;
          }
          ctx.clearRect(0, 0, width, height);
          const connectDist = width < 768 ? 110 : 145;

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (pointer.active) {
              const dx = n.x - pointer.x;
              const dy = n.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist > 0 && dist < 130) {
                const force = (130 - dist) / 130;
                n.vx += (dx / dist) * force * 0.08;
                n.vy += (dy / dist) * force * 0.08;
              }
            }

            n.vx *= 0.992;
            n.vy *= 0.992;
            const speed = Math.hypot(n.vx, n.vy);
            if (speed < 0.14) {
              n.vx += (Math.random() - 0.5) * 0.04;
              n.vy += (Math.random() - 0.5) * 0.04;
            }

            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0 || n.x > width) {
              n.vx *= -1;
              n.x = Math.max(0, Math.min(width, n.x));
            }
            if (n.y < 0 || n.y > height) {
              n.vy *= -1;
              n.y = Math.max(0, Math.min(height, n.y));
            }

            for (let j = i + 1; j < nodes.length; j++) {
              const m = nodes[j];
              const dx = n.x - m.x;
              const dy = n.y - m.y;
              const d = Math.hypot(dx, dy);
              if (d < connectDist) {
                const alpha = (1 - d / connectDist) * 0.22;
                ctx.strokeStyle = n.accent || m.accent
                  ? `rgba(241, 119, 33, ${alpha * 1.15})`
                  : `rgba(247, 246, 242, ${alpha * 0.7})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(m.x, m.y);
                ctx.stroke();
              }
            }

            if (pointer.active) {
              const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
              if (pd < 180) {
                const alpha = (1 - pd / 180) * 0.42;
                ctx.strokeStyle = `rgba(241, 119, 33, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.stroke();
              }
            }

            ctx.fillStyle = n.accent ? 'rgba(241, 119, 33, 0.85)' : 'rgba(247, 246, 242, 0.5)';
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fill();
          }

          rafId = requestAnimationFrame(render);
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const rect = heroSection.getBoundingClientRect();
          pointer.x = e.clientX - rect.left;
          pointer.y = e.clientY - rect.top;
          pointer.active = true;
        };
        const onPointerLeave = () => {
          pointer.active = false;
        };

        heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
        heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
        window.addEventListener('resize', initCanvas, { passive: true });

        initCanvas();

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? false;
            if (isVisible && !rafId) {
              rafId = requestAnimationFrame(render);
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(heroSection);
        rafId = requestAnimationFrame(render);
      }
    }

    // 1C. Interactive 4-Slide Morphing Stage Deck Controller
    const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-slide]'));
    const dots = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-dot]'));
    const dotFills = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-dot-fill]'));
    const counterEl = document.querySelector<HTMLElement>('[data-hero-counter]');
    const stageBox = document.querySelector<HTMLElement>('[data-hero-stage-box]');

    if (slides.length > 1) {
      let currentSlide = 0;
      let slideTimer: number | null = null;
      let isDeckPaused = false;
      const SLIDE_MS = 4600;

      const goToSlide = (nextIdx: number) => {
        if (nextIdx === currentSlide) return;
        const prev = slides[currentSlide];
        const next = slides[nextIdx];
        if (!prev || !next) return;

        currentSlide = nextIdx;

        dots.forEach((d, idx) => {
          d.setAttribute('aria-pressed', idx === nextIdx ? 'true' : 'false');
        });
        dotFills.forEach((fill, idx) => {
          gsap.to(fill, {
            scaleX: idx === nextIdx ? 1 : 0,
            duration: 0.35,
            ease: 'power2.out',
          });
        });
        if (counterEl) {
          counterEl.textContent = `0${nextIdx + 1} / 0${slides.length}`;
        }

        if (window.innerWidth >= 1024) {
          gsap.set(next, {
            zIndex: 12,
            opacity: 1,
            pointerEvents: 'auto',
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            scale: 1.06,
          });
          gsap.set(prev, { zIndex: 10 });

          gsap.to(next, {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            scale: 1,
            duration: 0.85,
            ease: 'expo.inOut',
            onComplete: () => {
              gsap.set(prev, { zIndex: 0, opacity: 0, pointerEvents: 'none', clearProps: 'clipPath,scale' });
              gsap.set(next, { zIndex: 10, clearProps: 'clipPath,scale' });
            },
          });
        } else {
          gsap.set(next, { zIndex: 12, opacity: 0, scale: 1.03, pointerEvents: 'auto' });
          gsap.set(prev, { zIndex: 10 });

          gsap.to(next, {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: 'power2.out',
            onComplete: () => {
              gsap.set(prev, { zIndex: 0, opacity: 0, pointerEvents: 'none', clearProps: 'scale,opacity' });
              gsap.set(next, { zIndex: 10, clearProps: 'scale' });
            },
          });
        }
      };

      const startCycle = () => {
        if (slideTimer) window.clearInterval(slideTimer);
        slideTimer = window.setInterval(() => {
          if (!isDeckPaused && document.visibilityState === 'visible') {
            goToSlide((currentSlide + 1) % slides.length);
          }
        }, SLIDE_MS);
      };

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          goToSlide(idx);
          startCycle();
        });
      });

      if (stageBox) {
        stageBox.addEventListener('mouseenter', () => {
          isDeckPaused = true;
        });
        stageBox.addEventListener('mouseleave', () => {
          isDeckPaused = false;
        });
      }

      startCycle();
    }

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
      const match = raw.match(/^([^\d]*)([\d,]+)([^\d]*)$/);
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

      tl.to(
        counter,
        {
          value: target,
          duration,
          ease: 'power3.out',
          onStart: () => {
            el.textContent = `${prefix}0${suffix}`;
          },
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
          start: 'top 94%',
          once: true,
        },
      });

      if (cards.length > 0) {
        tl.from(
          cards,
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            stagger: 0.06,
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
            duration: 0.65,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.06
        );
      }

      numbers.forEach((numEl, idx) => {
        handledNumbers.add(numEl);
        animateNumber(tl, numEl, idx * 0.06);
      });
    });

    document
      .querySelectorAll<HTMLElement>('[data-stat-number], [data-count-target]')
      .forEach((el) => {
        if (handledNumbers.has(el) || el.offsetParent === null) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        });
        animateNumber(tl, el, 0);
      });

    // 3. Subtle Editorial Section Reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.offsetParent === null) return;
      gsap.from(el, {
        opacity: 0,
        y: 18,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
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

    // 5. Desktop-Only Restraint Motion (3D Stage Tilt, Magnetic CTAs & Scroll Parallax)
    mm.add('(min-width: 1024px)', () => {
      // Magnetic pull on hero CTA buttons
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
        btn.addEventListener('pointermove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          xTo(dx * 0.22);
          yTo(dy * 0.22);
        });
        btn.addEventListener('pointerleave', () => {
          xTo(0);
          yTo(0);
        });
      });

      // 3D Stage Deck perspective tilt + depth parallax
      const tiltTarget = document.querySelector<HTMLElement>('[data-hero-tilt]');
      const depth1 = document.querySelector<HTMLElement>('[data-hero-depth-1]');
      const depth2 = document.querySelector<HTMLElement>('[data-hero-depth-2]');
      if (tiltTarget) {
        const rotX = gsap.quickTo(tiltTarget, 'rotationX', { duration: 0.5, ease: 'power3.out' });
        const rotY = gsap.quickTo(tiltTarget, 'rotationY', { duration: 0.5, ease: 'power3.out' });
        const d1X = depth1 ? gsap.quickTo(depth1, 'x', { duration: 0.5, ease: 'power3.out' }) : null;
        const d1Y = depth1 ? gsap.quickTo(depth1, 'y', { duration: 0.5, ease: 'power3.out' }) : null;
        const d2X = depth2 ? gsap.quickTo(depth2, 'x', { duration: 0.5, ease: 'power3.out' }) : null;
        const d2Y = depth2 ? gsap.quickTo(depth2, 'y', { duration: 0.5, ease: 'power3.out' }) : null;

        tiltTarget.addEventListener('pointermove', (e) => {
          const rect = tiltTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(nx * 8);
          rotX(-ny * 8);
          d1X?.(-nx * 10);
          d1Y?.(-ny * 10);
          d2X?.(-nx * 18);
          d2Y?.(-ny * 18);
        });

        tiltTarget.addEventListener('pointerleave', () => {
          rotX(0);
          rotY(0);
          d1X?.(0);
          d1Y?.(0);
          d2X?.(0);
          d2Y?.(0);
        });
      }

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

      gsap.to('[data-hero-shell]', {
        scale: 0.96,
        opacity: 0.55,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-hero-media]', {
        y: 26,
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
