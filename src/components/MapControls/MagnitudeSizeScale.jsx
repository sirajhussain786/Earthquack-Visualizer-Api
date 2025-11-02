import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";

const circles = [
  { mag: 2, color: "#1a9850" },
  { mag: 3, color: "#91cf60" },
  { mag: 4, color: "#fee08b" },
  { mag: 5, color: "#fc8d59" },
  { mag: 6, color: "#d73027" },
  { mag: 7, color: "#7a0177" },
];

export default function MagnitudeSizeScale() {
  const isMobile = useIsMobile();

  return (
    <div 
      className={`
        absolute bottom-4 left-4 bg-[rgba(8,12,17,0.96)] rounded-lg 
        shadow-[0_0_14px_rgba(0,0,0,0.17)] z-[1000] flex flex-col items-center
        ${isMobile ? 
          'px-3 py-1 text-xs min-w-[110px]' : 
          'px-4 py-2 text-sm min-w-[138px]'
        }
      `}
    >
      <span className="mb-1 text-[#ddd]">
        <strong>Magnitude (Size)</strong>
      </span>
      <div className={`flex flex-row items-center ${isMobile ? 'gap-1' : 'gap-2'}`}>
        {circles.map(({ mag, color }) => (
          <div key={mag} className="flex flex-col items-center">
            <div 
              className="border-[1.2px] border-[#222] rounded-full mb-0.5"
              style={{
                width: `${mag * (isMobile ? 3 : 4)}px`,
                height: `${mag * (isMobile ? 3 : 4)}px`,
                backgroundColor: color,
              }}
            ></div>
            <span className={`text-[#bbb] ${isMobile ? 'text-[8px]' : 'text-xs'}`}>
              {mag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}