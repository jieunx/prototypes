import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function TextInput({ label, placeholder, disabled, dropdown, value, onChange, hasHelp, options = [] }: any) {
  return (
    <div className="flex flex-col relative w-full pt-2 max-w-[500px]">
       <div className={`border rounded-[4px] px-3 py-[9px] relative flex items-center bg-white ${disabled ? 'border-dashed border-gray-300 bg-[#f8f9fa] opacity-60' : 'border-gray-400'}`}>
          <span className={`absolute -top-2.5 left-2 px-1 text-[12px] ${disabled ? 'bg-[#f8f9fa]' : 'bg-white'} text-[#5f6368] z-10`}>{label}</span>
          {dropdown ? (
             <select 
               className="w-full text-[14px] outline-none bg-transparent appearance-none cursor-pointer"
               value={value || ""}
               onChange={(e) => onChange && onChange(e.target.value)}
               disabled={disabled}
             >
               <option value="" disabled>{placeholder}</option>
               {options.map((opt: string, i: number) => (
                 <option key={i} value={opt}>{opt}</option>
               ))}
             </select>
          ) : (
             <input 
               type="text" 
               className="w-full text-[14px] outline-none bg-transparent" 
               placeholder={placeholder}
               value={value || ""}
               onChange={(e) => onChange && onChange(e.target.value)}
               disabled={disabled}
             />
          )}
          {hasHelp && <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] absolute right-3 cursor-help font-bold font-sans">?</span>}
          {dropdown && <span className="text-[#5f6368] absolute right-3 pointer-events-none">▾</span>}
       </div>
    </div>
  );
}

export default function CreateGroupProducerActivation() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  
  const [activationName, setActivationName] = useState('');
  const [description, setDescription] = useState('');
  const [producerAssoc, setProducerAssoc] = useState('');
  const [zone, setZone] = useState('');
  const [groupRangeRef, setGroupRangeRef] = useState('');

  const isFormValid = activationName.trim() !== '' && producerAssoc !== '' && zone.trim() !== '' && groupRangeRef !== '';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('created_group_producer_activation', JSON.stringify({
      name: activationName || 'group-producer-activation-1',
      producerAssoc: producerAssoc,
      groupRange: groupRangeRef,
      status: 'Active'
    }));
    navigate(fromPath || '/producers');
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden bg-white relative">
      {/* Header */}
      <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full gap-4">
        <span onClick={() => navigate(fromPath || '/producers')} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-xl font-medium pb-1 cursor-pointer" title="Back">
          ←
        </span>
        <div className="text-[18px] font-medium tracking-wide text-google-text">Create Group Producer Activation</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8 bg-white pb-20">
        <form onSubmit={handleCreate} className="flex flex-col gap-6 max-w-[600px]">
          
          <div>
            <TextInput 
              value={activationName} 
              onChange={setActivationName} 
              label="Group Producer Activation Name*" 
              placeholder="" 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              A name for the multicast group producer activation.
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col relative w-full pt-2 max-w-[500px]">
            <div className="border border-gray-400 rounded-[4px] px-3 py-2 relative flex items-center bg-white">
              <span className="absolute -top-2.5 left-2 px-1 bg-white text-[12px] text-[#5f6368] z-10">Description</span>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)}
                className="w-full text-[14px] outline-none bg-transparent min-h-[40px] resize-y py-1" 
                placeholder=""
              />
            </div>
          </div>

          <div>
            <TextInput 
              value={producerAssoc} 
              onChange={setProducerAssoc} 
              label="Producer Association Name*" 
              dropdown 
              placeholder="Select..." 
              options={['producer-association1', 'producer-assoc-01', 'producer-assoc-02']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              The name of the multicast producer association that you created previously
            </div>
          </div>

          <div>
            <TextInput 
              value={zone} 
              onChange={setZone} 
              label="Zone*" 
              placeholder="e.g. us-central1" 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              A zone in which to activate the multicast producer network. The corresponding multicast producer association and multicast group range activation must also exist in the zone.
            </div>
          </div>

          <div>
            <TextInput 
              value={groupRangeRef} 
              onChange={setGroupRangeRef} 
              label="Group Range Activation Name*" 
              dropdown 
              placeholder="Select..." 
              hasHelp
              options={['group-range-activation-1', 'group-range-activation-2']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              The specific multicast group range (IP block) to be enabled for this association.
            </div>
          </div>

          {/* Submit button */}
          <div className="mt-4">
            <button 
              type="submit"
              disabled={!isFormValid}
              className={`font-medium px-5 py-2 rounded text-[13px] shadow-sm transition-all ${
                isFormValid 
                  ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' 
                  : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'
              }`}
            >
              Create Group Producer Activation
            </button>
          </div>
        </form>
      </div>

      {/* Global Footer */}
      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md">
        <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate(fromPath || '/producers')}>CANCEL</span>
      </div>
    </div>
  );
}
