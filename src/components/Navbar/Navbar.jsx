import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";

const ranges = [
  { key: "recent", label: "Recent" },
  { key: "week", label: "Last 7 Days" },
  { key: "month", label: "Last 30 Days" },
];

export default function Navbar({ timeRange, setTimeRange }) {
  const isMobile = useIsMobile();

  return (
    <nav 
      className={`
        bg-linear-to-r from-[#171a21] to-[#222933] text-white 
        font-bold flex items-center justify-between
        shadow-[0_2px_18px_rgba(0,0,0,0.25)] border-b-[1.2px] border-[#232733]
        ${isMobile ? 
          'px-4 py-2 text-base flex-col gap-2' : 
          'px-8 py-4 text-xl flex-row'
        }
      `}
    >
      <span>Earthquake Visualizer</span>
      <div 
        className={`
          bg-[#181a21] p-1 rounded-lg flex flex-wrap gap-1
          ${isMobile ? 'w-full' : 'w-auto'}
        `}
      >
        {ranges.map((r) => (
          <button
            key={r.key}
            className={`
              rounded-lg font-medium cursor-pointer transition-all duration-170
              ${timeRange === r.key ? 
                'bg-[#262e40] text-white border-[1.6px] border-[#3b3f50] shadow-[0_2px_8px_rgba(35,39,48,0.19)]' : 
                'bg-transparent text-[#A2A7AF] border border-transparent'
              }
              ${isMobile ? 
                'px-2 py-1 text-sm min-w-[70px]' : 
                'px-4 py-1 text-base'
              }
            `}
            onClick={() => setTimeRange(r.key)}
          >
            {r.label}
          </button>
        ))}
      </div>
    </nav>
  );
}