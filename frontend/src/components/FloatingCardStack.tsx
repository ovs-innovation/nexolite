"use client";

import React, { useEffect, useRef } from "react";

const APPROACH_CARDS = [
  {
    step: "01",
    tag: "Identification",
    title: "Locate Certified Part Numbers",
    desc: "Browse NEXOLITE's inventory of turbine engine spares, landing gear brakes, hydraulic actuators, fasteners, and avionics rotables.",
    surface: "bg-white border-black/[0.06] text-[#111317]",
    muted: "text-[#5E6470]",
    badge: "bg-[#F2F2F4] text-[#111317]",
    finalX: -18,
    finalY: -10,
    finalRotate: -1.4,
    startRotate: -5,
  },
  {
    step: "02",
    tag: "Traceability",
    title: "Verify FAA / EASA Docs",
    desc: "Confirm FAA 8130-3, EASA Form 1, alloy specifications, aircraft fleet fitment, and factory-new or overhauled condition status.",
    surface: "bg-[#E4E6EB] border-black/[0.06] text-[#111317]",
    muted: "text-[#4E535E]",
    badge: "bg-white text-[#111317]",
    finalX: -6,
    finalY: 8,
    finalRotate: 1.1,
    startRotate: 4,
  },
  {
    step: "03",
    tag: "Requisition",
    title: "Submit RFQ or AOG Alert",
    desc: "Share your required part numbers (P/N), aircraft tail/model, and urgency level directly with our 24/7 NEXOLITE aviation desk.",
    surface: "bg-white border-black/[0.06] text-[#111317]",
    muted: "text-[#5E6470]",
    badge: "bg-[#EA580C] text-white",
    finalX: 6,
    finalY: 26,
    finalRotate: -1.1,
    startRotate: -4,
  },
  {
    step: "04",
    tag: "Air-Freight",
    title: "Priority Hangar Dispatch",
    desc: "Receive formal commercial pricing, dual-release airworthiness certificates, and rapid air-cargo fulfillment directly to your MRO.",
    surface: "bg-[#FFF7F2] border-[#EA580C]/20 text-[#111317]",
    muted: "text-[#5E6470]",
    badge: "bg-[#EA580C] text-white",
    finalX: 18,
    finalY: 44,
    finalRotate: 0.9,
    startRotate: 3.5,
  },
];

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function FloatingCardStack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const c = APPROACH_CARDS[i];
        el.style.opacity = "1";
        el.style.transform = `translate3d(0px, 0px, 0) rotate(${c.finalRotate}deg)`;
      });
      return;
    }

    let rafId = 0;

    const updateCards = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      const progress =
        totalScrollable > 0 ? clamp(-rect.top / totalScrollable, 0, 1) : 1;

      const isMobile = window.innerWidth < 768;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const card = APPROACH_CARDS[i];
        const start = i * 0.16;
        const end = start + 0.36;
        const localProgress = easeOutCubic(
          clamp((progress - start) / (end - start), 0, 1)
        );

        const yOffset = (1 - localProgress) * (isMobile ? 100 : 190);
        const settleY = isMobile ? i * 6 : card.finalY * localProgress;
        const settleX = isMobile ? 0 : card.finalX * localProgress;
        const rotate =
          card.startRotate +
          (card.finalRotate - card.startRotate) * localProgress;
        const opacity = clamp(localProgress * 1.4, 0, 1);

        el.style.opacity = String(opacity);
        el.style.transform = `translate3d(${settleX}px, ${
          yOffset + settleY
        }px, 0) rotate(${rotate}deg)`;
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateCards();
        rafId = 0;
      });
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-white border-y border-[#E2E4E9] min-h-[190vh] overflow-x-clip"
    >
      <div className="sticky top-[78px] min-h-[82vh] flex flex-col justify-center py-12 lg:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F4] px-3.5 py-1.5 font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4E535E]">
              06 &mdash; Our Process
            </span>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#111317]">
              From part request to flight line.
            </h2>
            <p className="mt-3 text-sm text-[#5E6470]">
              Scroll to see how NEXOLITE delivers certified aircraft parts from
              requisition to hangar floor.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 items-start">
            {APPROACH_CARDS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ zIndex: idx + 1 }}
                className={`rounded-[26px] border ${item.surface} p-6 shadow-[0_20px_45px_-18px_rgba(17,19,23,0.14)] will-change-transform`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-tech text-xs font-semibold ${item.badge}`}
                  >
                    {item.step}
                  </span>
                  <span className="font-tech text-[10px] uppercase tracking-[0.18em] opacity-60">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed ${item.muted}`}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
