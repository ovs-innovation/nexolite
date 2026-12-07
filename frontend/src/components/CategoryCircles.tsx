"use client";

import React from "react";

interface CategoryCircleItem {
  id: string;
  label: string;
  filterKey: string;
}

const ITEMS: CategoryCircleItem[] = [
  { id: "all", label: "All Parts", filterKey: "All" },
  { id: "engine", label: "Engine", filterKey: "Engine & Propulsion Parts" },
  {
    id: "landing-gear",
    label: "Landing Gear",
    filterKey: "Landing Gear & Hydraulics",
  },
  {
    id: "hydraulics",
    label: "Hydraulics",
    filterKey: "Landing Gear & Hydraulics",
  },
  { id: "airframe", label: "Airframe", filterKey: "Airframe & Fasteners" },
  { id: "avionics", label: "Avionics", filterKey: "Avionics & Rotables" },
];

function PartArtwork({ id, active }: { id: string; active: boolean }) {
  const accent = active ? "#EA580C" : "#EA580C";
  const ink = "#111317";
  const soft = "#D8DDE6";

  switch (id) {
    case "all":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          <path
            d="M32 10L36.5 26.5L53 33.5V38L36.5 34.5L35.5 47.5L42 52V55L32 52.5L22 55V52L28.5 47.5L27.5 34.5L11 38V33.5L27.5 26.5L32 10Z"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="29" r="2.2" fill={accent} />
        </svg>
      );

    case "engine":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          <circle
            cx="32"
            cy="32"
            r="20"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          <circle
            cx="32"
            cy="32"
            r="15"
            fill="white"
            stroke={ink}
            strokeWidth="1.35"
          />
          {/* Turbofan Blades */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M32 32C34 25 36.5 21 39 18.5"
              stroke={ink}
              strokeWidth="1.6"
              strokeLinecap="round"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="5" fill={ink} />
          <circle cx="32" cy="32" r="2" fill={accent} />
        </svg>
      );

    case "landing-gear":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          {/* Strut */}
          <rect
            x="29"
            y="10"
            width="6"
            height="19"
            rx="2"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          <path
            d="M32 29V42M24 42H40"
            stroke={ink}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Dual Wheels + Brake Rotor */}
          <rect
            x="16"
            y="32"
            width="9"
            height="20"
            rx="4.5"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          <rect
            x="39"
            y="32"
            width="9"
            height="20"
            rx="4.5"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          <circle cx="32" cy="42" r="3.2" fill={accent} />
        </svg>
      );

    case "hydraulics":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          {/* Cylinder Body */}
          <rect
            x="12"
            y="24"
            width="24"
            height="16"
            rx="3.5"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          {/* Piston Rod */}
          <rect
            x="36"
            y="29"
            width="14"
            height="6"
            rx="1.5"
            fill="white"
            stroke={ink}
            strokeWidth="1.75"
          />
          {/* End Mounts */}
          <circle
            cx="52.5"
            cy="32"
            r="3.5"
            fill="white"
            stroke={ink}
            strokeWidth="1.75"
          />
          <circle cx="52.5" cy="32" r="1.4" fill={accent} />
          {/* Pressure Ports */}
          <path
            d="M18 24V19H22M30 24V19H26"
            stroke={ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="32" r="2.2" fill={accent} />
        </svg>
      );

    case "airframe":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          {/* Hex Bolt Head */}
          <polygon
            points="32,12 44,19 44,31 32,38 20,31 20,19"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle
            cx="32"
            cy="25"
            r="5.5"
            fill="white"
            stroke={ink}
            strokeWidth="1.5"
          />
          <circle cx="32" cy="25" r="2" fill={accent} />
          {/* Threaded Shank */}
          <rect
            x="27.5"
            y="38"
            width="9"
            height="15"
            rx="2"
            fill="white"
            stroke={ink}
            strokeWidth="1.75"
          />
          <path
            d="M28 43H36M28 47.5H36"
            stroke={ink}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "avionics":
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
          {/* Flight Display / Radar Frame */}
          <rect
            x="13"
            y="15"
            width="38"
            height="34"
            rx="6"
            fill={soft}
            stroke={ink}
            strokeWidth="1.75"
          />
          <rect
            x="18"
            y="20"
            width="28"
            height="20"
            rx="3"
            fill="white"
            stroke={ink}
            strokeWidth="1.35"
          />
          {/* Artificial Horizon Line */}
          <path
            d="M22 30H28L32 26L36 30H42"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bezel Controls */}
          <circle cx="22" cy="44.5" r="1.4" fill={ink} />
          <circle cx="32" cy="44.5" r="1.4" fill={ink} />
          <circle cx="42" cy="44.5" r="1.4" fill={accent} />
        </svg>
      );
  }
}

interface CategoryCirclesProps {
  activeId: string;
  onSelect: (id: string, filterKey: string) => void;
}

export function CategoryCircles({ activeId, onSelect }: CategoryCirclesProps) {
  return (
    <section id="systems" className="py-10 lg:py-14 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-5 sm:gap-6 lg:gap-8">
          {ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id, item.filterKey)}
                className="group flex flex-col items-center focus:outline-none cursor-pointer"
              >
                <div
                  className={`relative h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "bg-white ring-2 ring-[#EA580C] shadow-[0_14px_30px_-14px_rgba(234,88,12,0.35)] -translate-y-0.5"
                      : "bg-[#F3F4F7] group-hover:bg-[#EAECEF] group-hover:-translate-y-1"
                  }`}
                >
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <PartArtwork id={item.id} active={isActive} />
                  </div>
                </div>

                <span
                  className={`mt-3 font-display text-xs sm:text-[13.5px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "text-[#111317] font-semibold"
                      : "text-[#525866] group-hover:text-[#111317]"
                  }`}
                >
                  {item.label}
                </span>

                <span
                  className={`mt-1.5 h-1 w-1 rounded-full transition-opacity ${
                    isActive ? "bg-[#EA580C] opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
