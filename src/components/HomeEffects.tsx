"use client";

import { useEffect } from "react";

export default function HomeEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // Image error fallback
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("img"));
    imgs.forEach((img) => {
      if (img.complete && (img.naturalWidth === 0 || img.naturalHeight === 0)) {
        img.classList.add("img-failed");
        return;
      }
      const onError = () => {
        img.classList.add("img-failed");
        img.removeEventListener("error", onError);
      };
      img.addEventListener("error", onError);
      cleanups.push(() => img.removeEventListener("error", onError));
    });

    // Hero background slideshow (single responsive container; lazy slide hydration)
    const heroContainer = document.querySelector<HTMLElement>(
      ".hero-slides-unified, .hero-slides"
    );
    if (heroContainer) {
      const heroSlides = heroContainer.querySelectorAll<HTMLElement>(".hero-slide");
      if (heroSlides.length > 1) {
        const isMob = window.matchMedia("(max-width: 768px)").matches;
        let heroIdx = 0;
        const hydrateHeroSlide = (el: HTMLElement | undefined) => {
          if (!el || el.dataset.hydrated === "1") return;
          el.dataset.hydrated = "1";
          const nextSrc = isMob
            ? el.getAttribute("data-mob-src") || el.getAttribute("data-src")
            : el.getAttribute("data-src");
          if (nextSrc) el.setAttribute("src", nextSrc);
        };
        const heroTimer = window.setInterval(() => {
          if (!heroContainer.isConnected) {
            window.clearInterval(heroTimer);
            return;
          }
          const nextIdx = (heroIdx + 1) % heroSlides.length;
          hydrateHeroSlide(heroSlides[nextIdx]);
          heroSlides[heroIdx]?.classList.remove("active");
          heroIdx = nextIdx;
          heroSlides[heroIdx]?.classList.add("active");
        }, 4200);
        cleanups.push(() => window.clearInterval(heroTimer));
      }
    }

    // Why-frame reveal observer
    const frames = document.querySelectorAll<HTMLElement>(".why-frame");
    if (frames.length) {
      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: "250px 0px 250px 0px" }
        );
        frames.forEach((el) => obs.observe(el));
        cleanups.push(() => obs.disconnect());
      } else {
        frames.forEach((el) => el.classList.add("is-visible"));
      }
    }

    // General scroll reveal observer
    const reveals = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );
    if (reveals.length) {
      if ("IntersectionObserver" in window) {
        const revObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: "60px 0px 60px 0px" }
        );
        reveals.forEach((el) => revObs.observe(el));
        cleanups.push(() => revObs.disconnect());
      } else {
        reveals.forEach((el) => el.classList.add("visible"));
      }
    }

    // Split-editorial image slideshow (lazy per-slide hydration)
    const splitMedia = document.querySelector<HTMLElement>(".split-editorial-media");
    if (splitMedia) {
      const slides = splitMedia.querySelectorAll<HTMLElement>(".split-media-slide");
      const dots = splitMedia.querySelectorAll<HTMLButtonElement>(".split-dot");
      if (slides.length > 1) {
        let idx = 0;
        let timer: number | null = null;
        const hydrate = (el: HTMLElement | undefined) => {
          if (!el) return;
          const dSrc = el.getAttribute("data-src");
          if (dSrc && el.getAttribute("src") !== dSrc) {
            el.setAttribute("src", dSrc);
            el.removeAttribute("data-src");
          }
        };
        const goTo = (next: number) => {
          const nextIdx = (next + slides.length) % slides.length;
          hydrate(slides[nextIdx]);
          slides[idx]?.classList.remove("active");
          dots[idx]?.classList.remove("active");
          idx = nextIdx;
          slides[idx]?.classList.add("active");
          dots[idx]?.classList.add("active");
        };
        const stopTimer = () => {
          if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
          }
        };
        const startTimer = () => {
          stopTimer();
          timer = window.setInterval(() => {
            if (!splitMedia.isConnected) {
              stopTimer();
              return;
            }
            goTo(idx + 1);
          }, 3400);
        };
        dots.forEach((dot, i) => {
          const onDot = () => {
            goTo(i);
            startTimer();
          };
          dot.addEventListener("click", onDot);
          cleanups.push(() => dot.removeEventListener("click", onDot));
        });
        if ("IntersectionObserver" in window) {
          const obs = new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (e.isIntersecting) startTimer();
                else stopTimer();
              });
            },
            { rootMargin: "120px 0px" }
          );
          obs.observe(splitMedia);
          cleanups.push(() => obs.disconnect());
        } else {
          startTimer();
        }
        cleanups.push(stopTimer);
      }
    }

    // Materials slow-motion image switcher (lazy per-slide hydration)
    const stage = document.querySelector<HTMLElement>(".materials-stage");
    if (stage) {
      const slides = stage.querySelectorAll<HTMLElement>(".materials-slide");
      const dots = stage.querySelectorAll<HTMLButtonElement>(".materials-dot");
      const caption = document.getElementById("materialsCaption");
      if (slides.length > 1) {
        let idx = 0;
        let timer: number | null = null;
        const hydrate = (el: HTMLElement | undefined) => {
          if (!el) return;
          const img =
            el.tagName === "IMG" ? el : el.querySelector<HTMLElement>("img[data-src]");
          if (img) {
            const dSrc = img.getAttribute("data-src");
            if (dSrc && img.getAttribute("src") !== dSrc) {
              img.setAttribute("src", dSrc);
              img.removeAttribute("data-src");
            }
          }
        };
        const goTo = (next: number) => {
          const nextIdx = (next + slides.length) % slides.length;
          hydrate(slides[nextIdx]);
          slides[idx]?.classList.remove("active");
          dots[idx]?.classList.remove("active");
          idx = nextIdx;
          slides[idx]?.classList.add("active");
          dots[idx]?.classList.add("active");
          if (caption) caption.textContent = slides[idx]?.getAttribute("data-label") || "";
        };
        const stopTimer = () => {
          if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
          }
        };
        const startTimer = () => {
          stopTimer();
          timer = window.setInterval(() => {
            if (!stage.isConnected) {
              stopTimer();
              return;
            }
            goTo(idx + 1);
          }, 3600);
        };
        dots.forEach((dot, i) => {
          const onDot = () => {
            goTo(i);
            startTimer();
          };
          dot.addEventListener("click", onDot);
          cleanups.push(() => dot.removeEventListener("click", onDot));
        });
        if ("IntersectionObserver" in window) {
          const obs = new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (e.isIntersecting) startTimer();
                else stopTimer();
              });
            },
            { rootMargin: "120px 0px" }
          );
          obs.observe(stage);
          cleanups.push(() => obs.disconnect());
        } else {
          startTimer();
        }
        cleanups.push(stopTimer);
      }
    }

    // Client reviews carousel & hover/tap photo reveal (viewport-gated)
    const viewport = document.getElementById("reviewsViewport");
    if (viewport) {
      const prevBtn = document.getElementById("revPrevBtn");
      const nextBtn = document.getElementById("revNextBtn");
      const toggleBtn = document.getElementById("revToggleBtn");
      let isPlaying = true;
      let isHovered = false;
      let inView = false;
      const step = 464;

      const scrollByCard = (dir: number) => {
        if (dir > 0 && viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 20) {
          viewport.scrollTo({ left: 0, behavior: "smooth" });
        } else if (dir < 0 && viewport.scrollLeft <= 10) {
          viewport.scrollTo({ left: viewport.scrollWidth, behavior: "smooth" });
        } else {
          viewport.scrollBy({ left: dir * step, behavior: "smooth" });
        }
      };

      const onPrev = () => scrollByCard(-1);
      const onNext = () => scrollByCard(1);
      prevBtn?.addEventListener("click", onPrev);
      nextBtn?.addEventListener("click", onNext);
      if (prevBtn) cleanups.push(() => prevBtn.removeEventListener("click", onPrev));
      if (nextBtn) cleanups.push(() => nextBtn.removeEventListener("click", onNext));

      const onToggle = () => {
        isPlaying = !isPlaying;
        if (toggleBtn) {
          toggleBtn.innerHTML = isPlaying
            ? '<i class="fas fa-pause" aria-hidden="true"></i>'
            : '<i class="fas fa-play" aria-hidden="true"></i>';
          toggleBtn.setAttribute(
            "aria-label",
            isPlaying ? "Pause auto-scroll" : "Play auto-scroll"
          );
        }
      };
      toggleBtn?.addEventListener("click", onToggle);
      if (toggleBtn) cleanups.push(() => toggleBtn.removeEventListener("click", onToggle));

      const onEnter = () => {
        isHovered = true;
      };
      const onLeave = () => {
        isHovered = false;
      };
      viewport.addEventListener("mouseenter", onEnter);
      viewport.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        viewport.removeEventListener("mouseenter", onEnter);
        viewport.removeEventListener("mouseleave", onLeave);
      });

      viewport.querySelectorAll<HTMLElement>(".review-card").forEach((card) => {
        const onCardClick = () => card.classList.toggle("show-photo");
        card.addEventListener("click", onCardClick);
        cleanups.push(() => card.removeEventListener("click", onCardClick));
      });

      if ("IntersectionObserver" in window) {
        const revViewObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              inView = entry.isIntersecting;
            });
          },
          { rootMargin: "200px 0px" }
        );
        revViewObs.observe(viewport);
        cleanups.push(() => revViewObs.disconnect());
      } else {
        inView = true;
      }

      const revTimer = window.setInterval(() => {
        if (!viewport.isConnected) {
          window.clearInterval(revTimer);
          return;
        }
        if (inView && isPlaying && !isHovered) {
          scrollByCard(1);
        }
      }, 4500);
      cleanups.push(() => window.clearInterval(revTimer));
    }

    // Accessible FAQ Accordion (<h3><button aria-expanded aria-controls>)
    const faqTriggers = document.querySelectorAll<HTMLButtonElement>(
      "#faqs [data-faq-trigger]"
    );
    faqTriggers.forEach((btn) => {
      const onFaqToggle = () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const controlsId = btn.getAttribute("aria-controls");
        const panel = controlsId ? document.getElementById(controlsId) : null;
        const nextExpanded = !expanded;
        btn.setAttribute("aria-expanded", String(nextExpanded));
        if (panel) {
          if (nextExpanded) {
            panel.removeAttribute("hidden");
          } else {
            panel.setAttribute("hidden", "");
          }
        }
      };
      btn.addEventListener("click", onFaqToggle);
      cleanups.push(() => btn.removeEventListener("click", onFaqToggle));
    });

    // Magnetic hover on primary/secondary buttons
    document.querySelectorAll<HTMLElement>(".btn-primary, .btn-secondary").forEach((btn) => {
      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      };
      const onOut = () => {
        btn.style.transform = "";
      };
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onOut);
      cleanups.push(() => {
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onOut);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
