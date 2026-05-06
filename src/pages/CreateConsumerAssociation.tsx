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

export default function CreateConsumerAssociation() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  
  const [assocName, setAssocName] = useState('');
  const [description, setDescription] = useState('');
  const [connType, setConnType] = useState('Same VPC');
  const [domainActivationRef, setDomainActivationRef] = useState('');
  
  const [consumerVpc, setConsumerVpc] = useState('');
  const [nccSpoke, setNccSpoke] = useState('');
  const [nccHub, setNccHub] = useState('');

  const isFormValid = assocName.trim() !== '' && domainActivationRef !== '';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('created_consumer_association', JSON.stringify({
      name: assocName || 'consumer-association-1',
      connType: connType === 'Same VPC' ? 'Same VPC' : 'Different VPC',
      domainActivation: domainActivationRef,
      status: 'Active'
    }));
    navigate(fromPath || '/consumers');
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden bg-white relative">
      {/* Header */}
      <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full gap-4">
        <span onClick={() => navigate(fromPath || '/consumers')} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-xl font-medium pb-1 cursor-pointer" title="Back">
          ←
        </span>
        <div className="text-[18px] font-medium tracking-wide text-google-text">Create Consumer Association</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8 bg-white pb-20">
        <form onSubmit={handleCreate} className="flex flex-col gap-6 max-w-[600px]">
          
          <div>
            <TextInput 
              value={assocName} 
              onChange={setAssocName} 
              label="Consumer Association Name*" 
              placeholder="" 
              hasHelp
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              A name for the multicast consumer association.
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

          {/* Connection Type Radio choices */}
          <div className="flex flex-col gap-3 mt-1 max-w-[500px] text-sm">
            <span className="font-medium text-google-text text-[13px] mb-1">Connection Type</span>
            
            <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setConnType('Same VPC')}>
              <input type="radio" name="connectionType" checked={connType === 'Same VPC'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
              <div className="flex flex-col">
                <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Same VPC</span>
                <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">Source and receiver are in the same VPC. No additional NCC setup required.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setConnType('Different VPC')}>
              <input type="radio" name="connectionType" checked={connType === 'Different VPC'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
              <div className="flex flex-col">
                <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Different VPC</span>
                <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">Source and receiver are in different VPCs. Select the NCC Spoke associated with your producer network</span>
              </div>
            </label>
          </div>

          {connType === 'Different VPC' && (
            <div className="flex flex-col gap-5 mt-2 max-w-[500px]">
              <div>
                <TextInput value={consumerVpc} onChange={setConsumerVpc} label="Multicast Consumer Network*" dropdown placeholder="Select..." options={['consumer-vpc-1', 'consumer-vpc-2']} />
                <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The VPC network where your multicast consumers are hosted.</div>
              </div>
              <div>
                <TextInput value={nccSpoke} onChange={setNccSpoke} label="NCC Spoke Name*" dropdown placeholder="Select..." options={['ncc-spoke-1', 'ncc-spoke-us-east']} />
                <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The spoke that connects your consumer network to the Network Connectivity Center hub.</div>
              </div>
              <div>
                <TextInput value={nccHub} onChange={setNccHub} label="NCC Hub Name*" dropdown placeholder="Select..." options={['ncc-hub-global', 'ncc-hub-regional']} />
                <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The name of the NCC hub that was created by the multicast administrator.</div>
              </div>
            </div>
          )}

          <div>
            <TextInput 
              value={domainActivationRef} 
              onChange={setDomainActivationRef} 
              label="Domain Activation Name*" 
              dropdown 
              placeholder="Select..." 
              hasHelp
              options={['domain1-zone-activation (Zone: us-central)', 'domain2-zone-activation (Zone: us-east)']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              Select the specific activation instance within the admin project.
            </div>
          </div>

          {/* Labels */}
          <div className="flex flex-col mt-1">
            <div className="flex items-center gap-2 text-[13px] font-medium mb-2 text-google-text">
              Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] cursor-help font-bold font-sans">?</span>
            </div>
            <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
              + Add label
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
              Create Consumer Association
            </button>
          </div>
        </form>
      </div>

      {/* Global Footer */}
      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md">
        <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate(fromPath || '/consumers')}>CANCEL</span>
      </div>
    </div>
  );
}
