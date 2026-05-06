export default function OptionCard({ 
  title, 
  description, 
  selected, 
  icon,
  onClick 
}: { 
  title: string; 
  description: string; 
  selected: boolean; 
  icon: React.ReactNode;
  onClick: () => void; 
}) {
  return (
    <div 
      onClick={onClick}
      className={`relative min-h-[150px] p-6 border rounded-[8px] cursor-pointer transition-all duration-200 group overflow-hidden flex flex-col justify-between
        ${selected 
          ? 'bg-[#f4f8fe] border-[#1a73e8] shadow-[0_0_0_1px_#1a73e8_inset]' 
          : 'bg-white border-[#dadce0] hover:border-google-blue hover:shadow-[0_1px_3px_0_rgba(60,64,67,0.15)]'
        }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-5 h-5 shrink-0 flex items-center justify-center ${selected ? 'text-[#1a73e8]' : 'text-[#5f6368]'}`}>
            {icon}
          </div>
          <h3 className={`text-[16px] font-medium tracking-wide ${selected ? 'text-[#1a73e8]' : 'text-google-text'}`}>
            {title}
          </h3>
        </div>
        <p className="text-[13px] text-[#5f6368] leading-relaxed pr-2">
          {description}
        </p>
      </div>
    </div>
  );
}
