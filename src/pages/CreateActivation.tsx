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
          {hasHelp && <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] absolute right-3 cursor-help font-bold">?</span>}
          {dropdown && <span className="text-[#5f6368] absolute right-3 pointer-events-none">▾</span>}
       </div>
    </div>
  );
}

export default function CreateActivation() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  
  // Form States
  const [activationZone, setActivationZone] = useState('');
  const [activationName, setActivationName] = useState('');
  const [description, setDescription] = useState('');
  const [domainName, setDomainName] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Advanced states
  const [egress, setEgress] = useState('1,000,000');
  const [ingress, setIngress] = useState('');
  const [packetSize, setPacketSize] = useState('');
  const [maxGroupIngress, setMaxGroupIngress] = useState('');
  const [maxSubscribers, setMaxSubscribers] = useState('');

  const [isActivating, setIsActivating] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const isFormValid = activationName.trim() !== '' && activationZone !== '' && domainName.trim() !== '';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      setIsCreated(true);
      localStorage.setItem('created_domain_activation', JSON.stringify({
        name: activationName || 'my-activation-zone-a',
        zone: activationZone,
        domain: domainName,
        creationTime: new Date().toLocaleString()
      }));
      navigate(fromPath || '/');
    }, 2500);
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden bg-white relative">
      {/* Header */}
      <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full gap-4">
        <span onClick={() => navigate(fromPath || '/')} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-xl font-medium pb-1 cursor-pointer" title="Back">
          ←
        </span>
        <div className="text-[18px] font-medium tracking-wide text-google-text">Create Domain Activation</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8 bg-white pb-20">
        <form onSubmit={handleCreate} className="flex flex-col gap-6 max-w-[600px]">
          
          <div>
            <TextInput 
              value={activationZone} 
              onChange={setActivationZone} 
              label="Zone*" 
              placeholder="Select the zone..." 
              dropdown 
              options={['us-central1-a', 'us-east1-b', 'europe-west1-d']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              Select the zone within the chosen region. This determines the specific location for this activation and where it will interact with zonal resources.
            </div>
          </div>

          <div>
            <TextInput 
              value={activationName} 
              onChange={setActivationName} 
              label="Domain Activation Name*" 
              placeholder="Enter a unique name... e.g., my-activation-zone-a" 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              Enter a unique name for this activation (e.g., my-activation-zone-a)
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
              value={domainName} 
              onChange={setDomainName} 
              label="Domain Name*" 
              placeholder="e.g. domain 1" 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              The name of the domain to activate.
            </div>
          </div>

          {/* Advanced Options Link */}
          <div 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 mt-2 w-max hover:underline select-none"
          >
            <span>{showAdvanced ? '▴' : '▾'}</span> {showAdvanced ? 'Hide' : 'Show'} advanced options
          </div>

          {showAdvanced && (
            <div className="flex flex-col gap-5 mt-2 border-t border-[#e0e0e0] pt-4">
              <div>
                <TextInput value={egress} onChange={setEgress} label="Aggregate Egress Packets Per Second" placeholder="1,000,000" hasHelp />
                <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
                  Enter a value from 0 to 500,000,000 (500 million). The default value is 1000000 (1 million). This controls outbound multicast traffic capacity for the zone.
                </div>
              </div>
              <div>
                <TextInput value={ingress} onChange={setIngress} label="Aggregate Ingress Packets Per Second" placeholder="e.g. 2,000,000" hasHelp />
                <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
                  Enter a value from 0 to 2000000 (2 million). This sets the total inbound multicast traffic limit across all producers in the activation.
                </div>
              </div>
              <div>
                <TextInput value={packetSize} onChange={setPacketSize} label="Average Packet Size" placeholder="e.g. 1500" hasHelp />
                <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
                  Average packet size in bytes (64 to 1500). Used to optimize internal buffer allocation and resource scaling.
                </div>
              </div>
              <div>
                <TextInput value={maxGroupIngress} onChange={setMaxGroupIngress} label="Max Per Group Ingress Packets Per Second" placeholder="e.g. 100,000" hasHelp />
                <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
                  Specify the highest expected traffic rate for any single multicast group to help provision appropriate zonal bandwidth.
                </div>
              </div>
              <div>
                <TextInput value={maxSubscribers} onChange={setMaxSubscribers} label="Max Per Group Subscribers" placeholder="e.g. 250" hasHelp />
                <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
                  Expected maximum number of client subscriptions for any single group (1 to 500). Helps determine the scale of multicast replication infrastructure.
                </div>
              </div>
            </div>
          )}

          {/* Warning message block */}
          <div className="bg-[#edeff3] border border-[#e0e0e0] rounded p-4 flex gap-3 items-start max-w-[500px] mt-2">
            <span className="text-black text-sm mt-0.5 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
            <div className="flex flex-col gap-1 text-[13px] text-google-text leading-relaxed">
              <strong>Activation can take 10~40 minutes.</strong>
              <span>
                This process must complete before you can proceed. Do not refresh or navigate away from this page once you click "Create," as it will interrupt the setup sequence. While you wait, learn more about <a href="#" className="text-[#0c67df] hover:underline font-medium inline-flex items-center gap-0.5">Group Range Activation ↗</a>
              </span>
            </div>
          </div>

          {/* Create Action Button */}
          <div className="mt-2">
            <button 
              type="submit"
              disabled={!isFormValid || isActivating || isCreated}
              className={`font-medium px-5 py-2.5 rounded text-[13px] shadow-sm transition-all flex items-center justify-center gap-2 ${
                isCreated 
                  ? 'bg-green-600 text-white' 
                  : isFormValid && !isActivating 
                    ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' 
                    : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'
              }`}
            >
              {isActivating ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-gray-500 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Activating...
                </>
              ) : isCreated ? 'Domain Activation Created ✓' : 'Create Domain Activation'}
            </button>
          </div>
        </form>
      </div>

      {/* Global Footer */}
      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md">
        <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate(fromPath || '/')}>CANCEL</span>
      </div>
    </div>
  );
}
