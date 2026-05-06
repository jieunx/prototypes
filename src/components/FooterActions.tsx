export default function FooterActions({
  onNext,
  onCancel,
  disableNext,
}: {
  onNext: () => void;
  onCancel: () => void;
  disableNext?: boolean;
}) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[64px] border-t border-[#dadce0] bg-white flex items-center gap-4 px-12 shrink-0 shadow-[0_-2px_6px_rgba(0,0,0,0.04)] z-10 w-full transition-all">
      <button 
        onClick={onNext}
        disabled={disableNext}
        className={`font-medium tracking-wide text-[14px] px-6 py-[9px] rounded-[4px] transition-all duration-300 ${
          disableNext 
            ? 'bg-[#1a73e8] bg-opacity-[0.4] text-white shadow-none cursor-not-allowed' 
            : 'bg-[#1a73e8] hover:bg-blue-700 hover:shadow-md text-white shadow-sm cursor-pointer'
        }`}
      >
        Next: Infra & Access Setup
      </button>
      <button 
        onClick={onCancel}
        className="text-[#1a73e8] hover:bg-[#e8f0fe] font-medium text-[14px] tracking-wide px-4 py-[9px] rounded-[4px] transition-colors"
      >
        Cancel
      </button>
    </div>
  );
}
