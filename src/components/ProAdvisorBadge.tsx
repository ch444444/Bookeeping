import { CSSProperties } from "react";

/**
 * QuickBooks Certified ProAdvisor badge (white card, green logo, green ribbon).
 * Drawn at a 128px width; pass `scale` to shrink it. CSS zoom shrinks the
 * layout box too, unlike transform: scale.
 */
export default function ProAdvisorBadge({
  scale = 1,
  className = "",
}: {
  scale?: number;
  className?: string;
}) {
  const style: CSSProperties | undefined = scale === 1 ? undefined : { zoom: scale };

  return (
    <div className={`inline-block w-32 ${className}`} style={style}>
      <div className="bg-white rounded-t-lg px-3 pt-3 pb-2 text-center border border-border-soft">
        <div className="flex justify-center mb-1.5">
          <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="#2CA01C"/>
            <path d="M14 14h-2a4 4 0 000 8h2v4h-2a8 8 0 010-16h2v4zm12 12h2a4 4 0 000-8h-2v-4h2a8 8 0 010 16h-2v-4z" fill="white"/>
            <rect x="18" y="12" width="4" height="16" rx="2" fill="white"/>
          </svg>
        </div>
        <p className="text-[7px] text-gray-500 leading-tight">intuit</p>
        <p className="text-xs font-bold text-gray-800 leading-tight">quickbooks<span className="text-[7px] align-top">.</span></p>
        <div className="border-t border-border-soft mt-1.5 pt-1.5">
          <p className="text-[10px] font-semibold text-gray-800 leading-tight">Certified</p>
          <p className="text-[10px] font-semibold text-gray-800 leading-tight">ProAdvisor</p>
        </div>
      </div>
      <div className="relative">
        <div className="flex">
          <div className="w-1/2 h-6 bg-[#80C342]" style={{clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 60%)"}}></div>
          <div className="w-1/2 h-6 bg-[#2CA01C]" style={{clipPath: "polygon(0 0, 100% 0, 50% 60%, 0 100%)"}}></div>
        </div>
      </div>
    </div>
  );
}
