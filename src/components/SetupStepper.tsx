

export default function SetupStepper({ currentStep }: { currentStep: number }) {
  const steps = [
    { title: "Create Domain Activation", description: "Provision isolated multicast domains to route traffic within your VPCs securely." },
    { title: "Create Group Range Activation", description: "Define group boundaries and allocate routing logic for multicast targets." },
    { title: "Group Producer Activation", description: "Map source streams to defined groups inside the active domain." }
  ];

  return (
    <div className="w-[320px] bg-white border-r border-google-border h-full flex flex-col shrink-0">
      <div className="h-[49px] border-b border-google-border flex items-center px-6 shrink-0">
        <span className="text-google-text font-medium text-[15px]">Setup checklist</span>
      </div>
      <div className="flex flex-col p-8 gap-0 overflow-y-auto w-full">
        {steps.map((step, index) => {
          const isActive = currentStep === index;
          const isCompleted = currentStep > index;
          return (
            <div key={index} className="flex gap-4 relative">
              {/* Line connector */}
              {index < steps.length - 1 && (
                <div className={`absolute left-[11px] top-8 bottom-[-16px] w-[2px] ${isCompleted ? 'bg-google-blue' : 'bg-gray-200'}`} />
              )}
              {/* Circle indicator */}
              <div className="flex flex-col items-center mt-1 z-10 shrink-0">
                {isCompleted ? (
                   <div className="w-[24px] h-[24px] rounded-full bg-google-blue flex items-center justify-center text-white text-[12px] font-bold">
                     ✓
                   </div>
                ) : (
                   <div className={`w-[24px] h-[24px] rounded-full border-2 flex items-center justify-center text-[12px] font-bold ${isActive ? 'border-google-blue text-google-blue' : 'border-gray-300 text-gray-400 bg-white'}`}>
                     {index + 1}
                   </div>
                )}
              </div>
              {/* Text content */}
              <div className="flex flex-col pb-10">
                <span className={`text-[14px] font-medium leading-[20px] mt-[1px] ${isActive ? 'text-google-blue' : isCompleted ? 'text-google-text' : 'text-gray-500'}`}>{step.title}</span>
                {isActive && (
                  <span className="text-[13px] text-google-text-secondary mt-1.5 leading-[20px]">{step.description}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
