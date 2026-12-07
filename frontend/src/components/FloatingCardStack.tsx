"use client";

import React, { useEffect, useRef } from "react";
import { ClipboardList, Compass, Send, Users } from "lucide-react";

const APPROACH_CARDS = [
  {
    step: "01",
    icon: Compass,
    title: "Explore Products",
    desc: "Browse our aviation, automotive, and NEXOLITE branded consumables.",
    bg: "bg-white",
    text: "text-[#1F2937]",
    muted: "text-[#4B5563]",
    badge: "bg-[#E50914] text-white",
    finalX: -24,
    finalY: -12,
    finalRotate: -2,
    startRotate: -6,
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "Find Your Requirements",
    desc: "Review technical specs, pack sizes, and minimum order quantities.",
    bg: "bg-[#F8FAFC]",
    text: "text-[#1F2937]",
    muted: "text-[#4B5563]",
    badge: "bg-[#1F2937] text-white",
    finalX: -8,
    finalY: 8,
    finalRotate: 1.5,
    startRotate: 5,
  },
  {
    step: "03",
    icon: Send,
    title: "Submit an Enquiry",
    desc: "Send your required SKUs and quantities through our quick enquiry form.",
    bg: "bg-white",
    text: "text-[#1F2937]",
    muted: "text-[#4B5563]",
    badge: "bg-[#E50914] text-white",
    finalX: 8,
    finalY: 28,
    finalRotate: -1.5,
    startRotate: -5,
  },
  {
    step: "04",
    icon: Users,
    title: "Connect With Our Team",
    desc: "Receive tailored pricing, availability, and delivery timelines.",
    bg: "bg-[#1F2937]",
    text: "text-white",
    muted: "text-[#E5E7EB]",
    badge: "bg-[#E50914] text-white",
    finalX: 24,
    finalY: 48,
    finalRotate: 1,
    startRotate: 4,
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

        const yOffset = (1 - localProgress) * (isMobile ? 120 : 220);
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
      className="relative bg-[#F8FAFC] border-b border-[#E5E7EB] min-h-[210vh] overflow-x-clip"
    >
      <div className="sticky top-20 min-h-[82vh] flex flex-col justify-center py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Background Heading (stays visible behind cards) */}
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-14">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
              Our Approach
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1F2937]">
              Simple, Transparent B2B Enquiry Process
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
              Scroll to see how we take your requirement from discovery to
              delivery.
            </p>
          </div>

          {/* Overlapping Floating Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 items-start">
            {APPROACH_CARDS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ zIndex: idx + 1 }}
                className={`rounded-2xl border border-[#E5E7EB] ${item.bg} p-6 shadow-xl shadow-black/5 will-change-transform`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${item.badge}`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-bold opacity-20">
                    {item.step}
                  </span>
                </div>
                <h3 className={`text-lg font-semibold ${item.text}`}>
                  {item.title}
                </h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${item.muted}`}>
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
