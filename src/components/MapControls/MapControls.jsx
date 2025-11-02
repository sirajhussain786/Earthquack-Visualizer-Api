import React, { useState } from "react";
import { useMap } from "react-leaflet";
import { useIsMobile } from "../../hooks/useIsMobile";
import CompassIcon from "../Icons/CompassIcon";
import MagnitudeSizeScale from "./MagnitudeSizeScale";
import MapTypeToggle from "./MapTypeToggle";

const Arrow = ({ dir, isMobile }) => {
  const rotations = { up: 0, right: 90, down: 180, left: 270 };
  return (
    <svg 
      width={isMobile ? 16 : 22} 
      height={isMobile ? 16 : 22} 
      style={{ transform: `rotate(${rotations[dir]}deg)` }}
    >
      <polyline points="7,14 12,9 17,14" fill="none" stroke="#eee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Plus = ({ isMobile }) => (
  <svg width={isMobile ? 12 : 18} height={isMobile ? 12 : 18}>
    <line x1="9" y1="4" x2="9" y2="14" stroke="#eee" strokeWidth="2" />
    <line x1="4" y1="9" x2="14" y2="9" stroke="#eee" strokeWidth="2" />
  </svg>
);

const Minus = ({ isMobile }) => (
  <svg width={isMobile ? 12 : 18} height={isMobile ? 12 : 18}>
    <line x1="4" y1="9" x2="14" y2="9" stroke="#eee" strokeWidth="2" />
  </svg>
);

export default function MapControls({ mapType, setMapType }) {
  const [open, setOpen] = useState(false);
  const map = useMap();
  const isMobile = useIsMobile();
  const ZOOM_STEP = 1;

  return (
    <>
      <MapTypeToggle mapType={mapType} setMapType={setMapType} />
      <MagnitudeSizeScale />
      
      <button 
        className={`
          absolute z-[1401] border-none bg-[#232733] rounded-full 
          shadow-[0_2px_12px_rgba(0,0,0,0.18)] cursor-pointer flex items-center justify-center
          transition-all duration-150 hover:shadow-[0_4px_16px_rgba(0,0,0,0.25)]
          ${isMobile ? 
            'w-10 h-10 bottom-16 right-4' : 
            'w-14 h-14 bottom-8 right-8'
          }
        `}
        title="Map Controls" 
        aria-label="Show map controls" 
        onClick={() => setOpen((v) => !v)}
      >
        <CompassIcon size={isMobile ? 22 : 29} />
      </button>
      
      {open && (
        <div 
          className={`
            absolute z-[1402] bg-[rgba(32,35,42,0.95)] rounded-[22px] 
            shadow-[0_4px_22px_rgba(0,0,0,0.38)] border-[1.2px] border-[#323854] 
            p-3 flex flex-col items-center backdrop-blur-sm
            ${isMobile ? 
              'bottom-[120px] right-4' : 
              'bottom-[102px] right-12'
            }
          `}
        >
          <button 
            className={`
              bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
              m-1 font-bold cursor-pointer flex items-center justify-center outline-none
              ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
            `}
            onClick={() => map.panBy([0, -50])}
          >
            <Arrow dir="up" isMobile={isMobile} />
          </button>
          <div>
            <button 
              className={`
                bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
                m-1 font-bold cursor-pointer flex items-center justify-center outline-none
                ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
              `}
              onClick={() => map.panBy([-50, 0])}
            >
              <Arrow dir="left" isMobile={isMobile} />
            </button>
            <button 
              className={`
                bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
                m-1 font-bold cursor-pointer flex items-center justify-center outline-none
                ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
              `}
              onClick={() => map.panBy([50, 0])}
            >
              <Arrow dir="right" isMobile={isMobile} />
            </button>
          </div>
          <button 
            className={`
              bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
              m-1 font-bold cursor-pointer flex items-center justify-center outline-none
              ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
            `}
            onClick={() => map.panBy([0, 50])}
          >
            <Arrow dir="down" isMobile={isMobile} />
          </button>
          <div className="flex mt-2">
            <button 
              className={`
                bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
                m-1 font-bold cursor-pointer flex items-center justify-center outline-none
                ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
              `}
              onClick={() => map.setZoom(map.getZoom() + ZOOM_STEP)}
            >
              <Plus isMobile={isMobile} />
            </button>
            <button 
              className={`
                bg-[#212631] text-white border-[1.2px] border-[#353C47] rounded-full 
                m-1 font-bold cursor-pointer flex items-center justify-center outline-none
                ${isMobile ? 'w-7 h-7' : 'w-10 h-10'}
              `}
              onClick={() => map.setZoom(map.getZoom() - ZOOM_STEP)}
            >
              <Minus isMobile={isMobile} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}