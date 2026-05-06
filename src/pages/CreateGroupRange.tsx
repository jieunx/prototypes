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

export default function CreateGroupRange() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  
  const [groupRangeName, setGroupRangeName] = useState('');
  const [description, setDescription] = useState('');
  const [domainName, setDomainName] = useState('');
  const [internalRange, setInternalRange] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [accessPolicy, setAccessPolicy] = useState('Allow all');
  const [distScope, setDistScope] = useState('Regional');
  const [groupLogging, setGroupLogging] = useState(false);
  const [consumerAcceptList, setConsumerAcceptList] = useState('project123');
  const [sampleRate, setSampleRate] = useState('1');

  const isFormValid = groupRangeName.trim() !== '' && domainName !== '' && internalRange !== '';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('created_group_range', JSON.stringify({
      name: groupRangeName || 'reserved-range1',
      domain: domainName,
      ipRange: '224.0.1.0/24',
      domainActivation: 'domain1-zone-activation'
    }));
    navigate(fromPath || '/groups');
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden bg-white relative">
      {/* Header */}
      <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full gap-4">
        <span onClick={() => navigate(fromPath || '/groups')} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-xl font-medium pb-1 cursor-pointer" title="Back">
          ←
        </span>
        <div className="text-[18px] font-medium tracking-wide text-google-text">Create Group Range</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8 bg-white pb-20">
        <form onSubmit={handleCreate} className="flex flex-col gap-6 max-w-[600px]">
          
          <TextInput 
            value={groupRangeName} 
            onChange={setGroupRangeName} 
            label="Group Range Name*" 
            placeholder="" 
          />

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
              dropdown 
              placeholder="Select..." 
              options={['md-czigmp-r1500-parthsawhney', 'mdg-rejoin-z2502', 'mdg-rejoin-z2500']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              Select from the multicast domain(s) that you created previously
            </div>
          </div>

          <div>
            <TextInput 
              value={internalRange} 
              onChange={setInternalRange} 
              label="Internal Range Name*" 
              dropdown 
              placeholder="Select..." 
              options={['reserved-internal-range1', 'reserved-internal-range2']} 
            />
            <div className="text-[12px] text-[#5f6368] mt-1 leading-normal max-w-[500px]">
              The reserved internal range for this multicast group. This must be one of the ranges defined in the Infrastructure & Access step.
            </div>
          </div>

          {/* Advanced link */}
          <div 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 mt-2 w-max hover:underline select-none"
          >
            <span>{showAdvanced ? '▴' : '▾'}</span> {showAdvanced ? 'Hide' : 'Show'} advanced options
          </div>

          {showAdvanced && (
            <div className="flex flex-col gap-6 mt-2 border-t border-[#e0e0e0] pt-5 max-w-[500px] text-sm">
              {/* Project access policy */}
              <div className="flex flex-col gap-3">
                <h4 className="font-medium text-google-text text-[13px]">Project access policy</h4>
                <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setAccessPolicy('Allow all')}>
                  <input type="radio" checked={accessPolicy === 'Allow all'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
                  <div className="flex flex-col">
                    <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Allow all projects</span>
                    <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">All projects with access to the multicast domain can use this range. In NCC star topologies, access is granted via the hub.</span>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setAccessPolicy('Require explicit')}>
                  <input type="radio" checked={accessPolicy === 'Require explicit'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
                  <div className="flex flex-col">
                    <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Require explicit accept</span>
                    <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">Restricts access to a multicast group range so that only projects explicitly authorized in a consumer accept list can activate consumer VPC networks for that range. The current project is added as a default.</span>
                  </div>
                </label>

                {accessPolicy === 'Require explicit' && (
                  <div className="flex flex-col relative w-full pt-2 pl-7 max-w-[500px]">
                    <div className="border border-gray-400 rounded-[4px] px-3 py-2 relative flex items-center bg-white">
                      <span className="absolute -top-2.5 left-2 px-1 bg-white text-[12px] text-[#5f6368] z-10">Consumer accept list *</span>
                      <textarea 
                        value={consumerAcceptList} 
                        onChange={e => setConsumerAcceptList(e.target.value)}
                        className="w-full text-[14px] outline-none bg-transparent min-h-[50px] resize-none py-1 text-google-text leading-relaxed" 
                        placeholder=""
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#5f6368] mt-1 ml-1 leading-tight gap-6">
                      <span>Enter list of multicast consumer projects that can use this multicast group range. You can specify up to 100 projects by the project ID or name.</span>
                      <span className="shrink-0 font-medium">0/200</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Distribution scope */}
              <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
                <h4 className="font-medium text-google-text text-[13px]">Distribution scope</h4>
                
                <div className="bg-[#edeff3] border border-[#e0e0e0] rounded p-3 flex gap-3 items-start w-full">
                  <span className="text-black text-xs mt-0.5 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
                  <span className="text-[12px] text-[#5f6368] leading-relaxed">
                    This setting determines the physical location scope of multicast traffic and cannot be changed after the group range is created.
                  </span>
                </div>

                <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDistScope('Regional')}>
                  <input type="radio" checked={distScope === 'Regional'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
                  <div className="flex flex-col">
                    <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Regional</span>
                    <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">Multicast traffic can flow across all availability zones within the same region.</span>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDistScope('Single zone')}>
                  <input type="radio" checked={distScope === 'Single zone'} readOnly className="mt-1 w-4 h-4 text-google-blue border-gray-400 cursor-pointer accent-[#1a73e8]" />
                  <div className="flex flex-col">
                    <span className="text-[14px] text-google-text group-hover:text-black font-medium leading-tight">Single zone</span>
                    <span className="text-[12px] text-[#5f6368] mt-1 leading-relaxed">Restricts all multicast traffic to a single specific availability zone.</span>
                  </div>
                </label>
              </div>

              {/* Group membership logging */}
              <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                <h4 className="font-medium text-google-text text-[13px]">Group membership logging</h4>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" checked={groupLogging} onChange={e => setGroupLogging(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                  <span className="text-[14px] text-google-text">Enabled logging</span>
                </label>

                {groupLogging && (
                  <div className="pl-7 mt-2">
                    <TextInput 
                      value={sampleRate} 
                      onChange={setSampleRate} 
                      label="Sample rate *" 
                      placeholder="" 
                    />
                  </div>
                )}
              </div>

              {/* Labels */}
              <div className="flex flex-col mt-1 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 text-[13px] font-medium mb-2 text-google-text">
                  Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] cursor-help font-bold">?</span>
                </div>
                <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                  + Add label
                </div>
              </div>
            </div>
          )}

          {/* Content Submit button */}
          <div className="mt-2">
            <button 
              type="submit"
              disabled={!isFormValid}
              className={`font-medium px-5 py-2 rounded text-[13px] shadow-sm transition-all ${
                isFormValid 
                  ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' 
                  : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'
              }`}
            >
              Create Group Range(s)
            </button>
          </div>
        </form>
      </div>

      {/* Global Footer */}
      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md">
        <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate(fromPath || '/groups')}>CANCEL</span>
      </div>
    </div>
  );
}
