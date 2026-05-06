const checkIcon = (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.793 10.612L1.387 7.206L0 8.593L4.793 13.386L14 4.179L12.613 2.793L4.793 10.612Z" fill="white" />
  </svg>
);

function NavItem({ active, done, number, text, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className={`px-4 py-3 flex items-center gap-3 cursor-pointer select-none transition-colors border-l-[3px] 
      ${active ? 'border-[#3b78e7] bg-[#e8f0fe] text-[#3b78e7] font-medium' : 'border-transparent text-[#202124] hover:bg-gray-50'}`}
    >
      {done ? (
        <div className="w-[18px] h-[18px] rounded-full bg-[#1a73e8] flex items-center justify-center shrink-0">
          {checkIcon}
        </div>
      ) : (
        <div className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${active ? 'bg-[#1a73e8] text-white' : 'bg-[#5f6368] text-white'}`}>
          {number}
        </div>
      )}
      <span className="text-[14px] leading-tight">{text}</span>
    </div>
  );
}

export default function StepNav({ hideStep5 = false, isProducerOnly = false, isConsumerOnly = false }: { hideStep5?: boolean; isProducerOnly?: boolean; isConsumerOnly?: boolean }) {
  return (
    <div className="w-[256px] bg-white border-r border-[#e0e0e0] h-full flex flex-col shrink-0 pt-4">
      <NavItem active={true} done={false} number="1" text="Configuration Type" />
      {isProducerOnly ? (
        <NavItem active={false} done={false} number="2" text="Producer Setup" />
      ) : isConsumerOnly ? (
        <NavItem active={false} done={false} number="2" text="Consumer Setup" />
      ) : (
        <>
          <NavItem active={false} done={false} number="2" text="Infrastructure & Access Setup" />
          <NavItem active={false} done={false} number="3" text="Define Domains & Ranges" />
          <NavItem active={false} done={false} number="4" text="Activate Services" />
          {!hideStep5 && <NavItem active={false} done={false} number="5" text="Producer Setup" />}
        </>
      )}
    </div>
  );
}
