export default function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={`flex flex-col leading-none select-none ${className}`}>
      <span 
        className="font-sans italic font-black text-[#2ab34a] text-2xl tracking-tighter"
        style={{ transform: 'skewX(-8deg)' }}
      >
        INDOKOEI
      </span>
      <span className={`font-sans font-bold text-[10px] tracking-[0.22em] mt-0.5 ${light ? "text-off-white" : "text-darkest"}`}>
        INTERNATIONAL
      </span>
    </div>
  );
}
