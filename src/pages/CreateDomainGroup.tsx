import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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
          {hasHelp && <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] absolute right-3 cursor-help font-bold">?</span>}
          {dropdown && <span className="text-[#5f6368] absolute right-3 pointer-events-none">▾</span>}
       </div>
    </div>
  );
}

export default function CreateDomainGroup() {
  const navigate = useNavigate();
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');

  const isFormValid = groupName.trim() !== '';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('created_domain_group', JSON.stringify({
      name: groupName || 'my-domain-group',
      domain1: 'md-dp-z2501-gsn',
      domain2: 'md-igmp-latency-z2532'
    }));
    navigate('/');
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden bg-white relative">
      {/* Header */}
      <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full gap-4">
        <Link to="/" className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-xl font-medium pb-1" title="Back">
          ←
        </Link>
        <div className="text-[18px] font-medium tracking-wide text-google-text">Create Domain Group</div>
      </div>

      {/* Main Content area */}
      <div className="flex-1 overflow-y-auto p-8 bg-white pb-20">
        <form onSubmit={handleCreate} className="flex flex-col gap-6 max-w-[600px]">
          
          <div className="flex flex-col gap-2">
            <h2 className="text-[24px] font-normal tracking-wide text-google-text">Create a Domain Group</h2>
            <p className="text-google-text-secondary text-[13px] leading-relaxed max-w-[560px]">
              If you want to create a domain group, then you must complete this step before creating a domain. You can't add existing domains to a domain group later.
            </p>
          </div>

          <TextInput 
            value={groupName} 
            onChange={setGroupName} 
            label="Domain group name*" 
            placeholder="" 
            hasHelp
          />

          {/* Description text area */}
          <div className="flex flex-col relative w-full pt-2 max-w-[500px]">
            <div className="border border-gray-400 rounded-[4px] px-3 py-2 relative flex items-center bg-white">
              <span className="absolute -top-2.5 left-2 px-1 bg-white text-[12px] text-[#5f6368] z-10">Description</span>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)}
                className="w-full text-[14px] outline-none bg-transparent min-h-[50px] resize-y py-1" 
                placeholder=""
              />
            </div>
          </div>

          {/* Labels */}
          <div className="flex flex-col mt-1">
            <div className="flex items-center gap-2 text-[13px] font-medium mb-2 text-google-text">
              Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] cursor-help font-bold">?</span>
            </div>
            <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
              + Add label
            </div>
          </div>

          {/* Submit Button */}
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
              Create Domain Group
            </button>
          </div>
        </form>
      </div>

      {/* Global Footer */}
      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md">
        <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate('/')}>CANCEL</span>
      </div>
    </div>
  );
}
