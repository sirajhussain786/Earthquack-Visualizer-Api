import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";

export default function MapTypeToggle({ mapType, setMapType }) {
  const isMobile = useIsMobile();

  return (
    <div 
      className={`
        absolute left-1/2 -translate-x-1/2 z-1400 flex bg-[#181a21] 
        rounded-xl shadow-[0_2px_7px_rgba(0,0,0,0.13)] overflow-hidden border border-[#232733]
        ${isMobile ? 'bottom-4' : 'bottom-6'}
      `}
    >
      <button
        className={`
          border-none font-bold cursor-pointer border-r border-[#24272f]
          ${mapType === "satellite" ? 
            'bg-[#232a36] text-white' : 
            'bg-transparent text-[#A2A7AF]'
          }
          ${isMobile ? 
            'px-3 py-1 text-[13px]' : 
            'px-4 py-1 text-[15px]'
          }
        `}
        onClick={() => setMapType("satellite")}
      >
        Satellite
      </button>
      <button
        className={`
          border-none font-bold cursor-pointer
          ${mapType === "map" ? 
            'bg-[#232a36] text-white' : 
            'bg-transparent text-[#A2A7AF]'
          }
          ${isMobile ? 
            'px-3 py-1 text-[13px]' : 
            'px-4 py-1 text-[15px]'
          }
        `}
        onClick={() => setMapType("map")}
      >
        Map
      </button>
    </div>
  );
}