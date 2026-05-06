import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function DomainDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'details' | 'resource'>('details');
  const [activeSubTab, setActiveSubTab] = useState<'global' | 'zonal'>('zonal');
  
  const [showNccHelp, setShowNccHelp] = useState(false);
  const [selectedSubtask, setSelectedSubtask] = useState<{ title: string; columns: string[]; data: any[][] } | null>(null);
  const [showPopover, setShowPopover] = useState<number | null>(null);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const createdDomain = localStorage.getItem('created_domain');
  let domainName = id || 'domain-1';
  let connType = 'Different VPC';
  let adminVpc = 'my-admin-network';
  let internalRange = 'reserved-internal-range1';
  let nccSpoke = 'ncc-spoke-name';
  let nccHub = 'ncc-hub-name';
  let domainGroup = 'domain-group-name1';

  if (createdDomain) {
    const item = JSON.parse(createdDomain);
    if (item.name === id) {
      domainName = item.name;
      connType = item.connType === 'same' ? 'Same VPC' : 'Different VPC';
      adminVpc = item.adminVpc || 'my-admin-network';
      nccSpoke = item.nccSpoke || 'ncc-spoke-name';
      nccHub = item.nccHub || 'ncc-hub-name';
      domainGroup = item.group || '-';
    }
  }

  return (
    <div className="flex flex-col flex-1 h-full overflow-y-auto bg-white relative text-[13px]">
      {/* Sub-Header Action Bar */}
      <div className="flex flex-row items-center px-6 min-h-[48px] border-b border-google-border justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-[16px]">
          <Link to="/domains" className="text-[#5f6368] cursor-pointer hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition-colors" title="Back">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z" fill="currentColor"/>
            </svg>
          </Link>
          <span className="text-[16px] text-google-text font-medium shrink-0">Domain details</span>
          <div className="flex items-center gap-4 font-medium ml-4 text-[13px]">
            <span className="text-[#1a73e8] hover:underline cursor-pointer">Edit</span>
            <div className="flex items-center gap-1 text-[#1a73e8] hover:underline cursor-pointer">
              <span>Delete</span>
              <span className="text-[10px]">▼</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 font-medium">
          <div className="flex items-center gap-1 text-[#1a73e8] hover:underline cursor-pointer">
            <span className="text-[15px]">🎓</span>
            <span>Learn</span>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="px-8 pt-6">
        <div className="bg-[#f1f3f4] border border-[#e0e0e0] rounded p-3 flex gap-3 items-start max-w-[1200px] select-none text-google-text">
          <span className="text-black text-xs mt-0.5 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
          <span>
            There are missing resources for this multicast setup to be completed. See the resource table below and create the missing resources.{' '}
            <span className="text-[#1a73e8] cursor-pointer hover:underline">Learn more ↗</span>
          </span>
        </div>
      </div>

      {/* Title and Tabs Area */}
      <div className="px-8 pt-5 pb-20 flex flex-col gap-6 w-full max-w-[1300px]">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-[22px] font-normal text-google-text">{domainName}</h1>
          <span className="text-gray-400 cursor-pointer hover:text-black transition-colors text-[16px]" title="Copy name">📋</span>
        </div>

        {/* Sub Tabs */}
        <div className="flex gap-6 border-b border-google-border text-[14px] font-medium text-[#5f6368] select-none">
          <div 
            onClick={() => setActiveTab('details')}
            className={`pb-2.5 cursor-pointer border-b-2 px-1 ${activeTab === 'details' ? 'border-google-blue text-google-blue' : 'border-transparent hover:text-black'}`}
          >
            Details
          </div>
          <div 
            onClick={() => setActiveTab('resource')}
            className={`pb-2.5 cursor-pointer border-b-2 px-1 flex items-center gap-1.5 ${activeTab === 'resource' ? 'border-google-blue text-google-blue' : 'border-transparent hover:text-black'}`}
          >
            <span>Resource View</span>
            <span className="bg-[#1a73e8] text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide shrink-0 scale-90">New</span>
          </div>
        </div>

        {activeTab === 'details' && (
          <>
            {/* Details Grid */}
            <div className="border-b border-[#e0e0e0] pb-4 max-w-[700px]">
              <div className="grid grid-cols-[200px_1fr] gap-y-2.5 leading-relaxed">
                <span className="text-[#5f6368] font-medium">Scope</span>
                <span className="text-google-text">Global</span>

                {domainGroup !== '-' && (
                  <>
                    <span className="text-[#5f6368] font-medium">Domain group</span>
                    <Link to={`/domain-groups/${domainGroup}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{domainGroup}</Link>
                  </>
                )}

                <span className="text-[#5f6368] font-medium">Description</span>
                <span className="text-google-text">-</span>

                <span className="text-[#5f6368] font-medium">Create time</span>
                <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

                <span className="text-[#5f6368] font-medium">Labels</span>
                <span className="text-[#5f6368]">-</span>
              </div>
            </div>

            <div className="pb-4 max-w-[700px]">
              <div className="grid grid-cols-[200px_1fr] gap-y-2.5 leading-relaxed">
                <span className="text-[#5f6368] font-medium">Multicast admin network</span>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">{adminVpc}</span>

                <span className="text-[#5f6368] font-medium">Internal range(s)</span>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">{internalRange}</span>

                <span className="text-[#5f6368] font-medium">Connection type</span>
                <span className="text-google-text">{connType}</span>

                {connType === 'Different VPC' && (
                  <>
                    <span className="text-[#5f6368] pl-4 font-medium">NCC Spoke</span>
                    <span className="text-google-text">{nccSpoke}</span>

                    <span className="text-[#5f6368] pl-4 font-medium">NCC Hub</span>
                    <span className="text-google-text">{nccHub}</span>
                  </>
                )}
              </div>
            </div>

            {/* Resources Sub-resource section */}
            <div className="mt-6 flex flex-col relative">
              <h2 className="text-[16px] font-medium text-google-text mb-3">Resources for '{domainName}'</h2>

              {/* Stateful Sub-buttons switcher */}
              <div className="flex gap-2 mb-4">
                <div 
                  onClick={() => setActiveSubTab('global')}
                  className={`border rounded px-4 py-1.5 cursor-pointer font-medium transition-all ${activeSubTab === 'global' ? 'bg-[#f4f8fe] border-google-blue text-google-blue' : 'border-gray-300 text-google-text-secondary hover:bg-gray-50'}`}
                >
                  Global
                </div>
                <div 
                  onClick={() => setActiveSubTab('zonal')}
                  className={`border rounded px-4 py-1.5 cursor-pointer font-medium transition-all ${activeSubTab === 'zonal' ? 'bg-[#f4f8fe] border-google-blue text-google-blue' : 'border-gray-300 text-google-text-secondary hover:bg-gray-50'}`}
                >
                  Zonal
                </div>
              </div>

              {activeSubTab === 'global' && (
                <div className="border border-[#e0e0e0] rounded bg-white max-w-[600px]">
                  <div className="bg-gray-50 border-b border-[#e0e0e0] px-4 py-2 font-medium text-google-text select-none">
                    Group Range
                  </div>
                  <div className="px-4 py-3">
                    <Link to="/groups" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">Group Range 1</Link>
                  </div>
                </div>
              )}

              {activeSubTab === 'zonal' && (
                <div className="border border-[#e0e0e0] rounded bg-white relative">
                  {/* Header Row */}
                  <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text select-none shrink-0 leading-none text-[12px] items-center">
                    <span>Activated Zone</span>
                    <span>Domain Activation</span>
                    <span>Group Range Activation</span>
                    <span>Producer Association</span>
                    <span>Group Producer Activation</span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-black" onClick={() => setShowNccHelp(true)}>
                      Consumer Association <span className="text-gray-400 shrink-0">?</span>
                    </span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-black" onClick={() => setShowNccHelp(true)}>
                      Group Consumer Activation <span className="text-gray-400 shrink-0">?</span>
                    </span>
                    <span></span>
                  </div>

                  {/* Dynamic Help Warning Popover */}
                  {showNccHelp && (
                    <div className="absolute right-10 top-12 border border-[#dadce0] rounded bg-white shadow-lg p-4 w-[340px] z-30 flex flex-col leading-relaxed select-none text-[12px] text-google-text text-left">
                      <div className="flex justify-between items-start mb-2 border-b border-gray-100 pb-1">
                        <span className="font-bold text-black">NCC star topology scope</span>
                        <span className="text-gray-400 cursor-pointer hover:text-black font-bold text-[14px]" onClick={() => setShowNccHelp(false)}>✕</span>
                      </div>
                      <span>
                        For NCC star topologies, this list only includes consumer resources in the current project. Active resources in other projects or organizations are not displayed.{' '}
                        <span className="text-[#1a73e8] cursor-pointer hover:underline font-medium">Learn more ↗</span>
                      </span>
                    </div>
                  )}

                  {/* Table Rows */}
                  <div className="flex flex-col divide-y divide-[#e0e0e0] text-[12px] leading-none select-none">
                    {/* Row 1 */}
                    <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] px-4 py-3 items-center shrink-0 hover:bg-gray-50 relative">
                      <span className="text-google-text">us-central 1-a</span>
                      <div className="flex flex-col gap-1">
                        <Link to="/domain-activations/domain-activation-name-1" className="text-[#1a73e8] hover:underline cursor-pointer">domain-activation-name-1</Link>
                        <Link to="/domain-activations/domain-activation2" className="text-[#1a73e8] hover:underline cursor-pointer">domain-activation2</Link>
                      </div>
                      <span 
                        onClick={() => setSelectedSubtask({
                          title: `Group Range Activations`,
                          columns: ["Name"],
                          data: [
                            ["gra-czigmp-r1500-01"],
                            ["gra-czigmp-r1500-02"],
                            ["gra-czigmp-r1500-03"],
                          ]
                        })}
                        className="text-[#1a73e8] hover:underline cursor-pointer"
                      >
                        xxx activations
                      </span>
                      <span className="text-[#1a73e8] hover:underline cursor-pointer">Producer-name-x</span>
                      <span 
                        onClick={() => setSelectedSubtask({
                          title: `Group Producer Activations`,
                          columns: ["Name"],
                          data: [
                            ["gpa-czigmp-prod-01"],
                            ["gpa-czigmp-prod-02"],
                          ]
                        })}
                        className="text-[#1a73e8] hover:underline cursor-pointer"
                      >
                        xxx activations
                      </span>
                      <span 
                        onClick={() => setSelectedSubtask({
                          title: `Consumer Associations`,
                          columns: ["Name"],
                          data: [
                            ["consumer-assoc-01"],
                            ["consumer-assoc-02"],
                          ]
                        })}
                        className="text-[#1a73e8] hover:underline cursor-pointer"
                      >
                        # of resources
                      </span>
                      <span 
                        onClick={() => setSelectedSubtask({
                          title: `Group Consumer Activations`,
                          columns: ["Name"],
                          data: [
                            ["gca-czigmp-cons-01"],
                            ["gca-czigmp-cons-02"],
                          ]
                        })}
                        className="text-[#1a73e8] hover:underline cursor-pointer"
                      >
                        212 activations
                      </span>
                      <span 
                        onClick={() => setShowPopover(showPopover === 1 ? null : 1)}
                        className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none"
                      >
                        ⋮
                      </span>

                      {/* Action Popover Row 1 */}
                      {showPopover === 1 && (
                        <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[200px] z-20 flex flex-col text-left font-medium select-none text-[13px]">
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-activation', { state: { from: `/domains/${domainName}` } })}>+ Add Domain Activation</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/activate-group-range', { state: { from: `/domains/${domainName}` } })}>+ Add Group Ranges Activations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-producer-association', { state: { from: `/domains/${domainName}` } })}>+ Add Producer Associations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-producer-activation', { state: { from: `/domains/${domainName}` } })}>+ Add Group Producer Activations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-consumer-association', { state: { from: `/domains/${domainName}` } })}>+ Add Consumer Associations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-consumer-activation', { state: { from: `/domains/${domainName}` } })}>+ Add Group Consumer Activations</div>
                        </div>
                      )}
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] px-4 py-3 items-center shrink-0 hover:bg-gray-50 relative">
                      <span className="text-google-text">us-east1-a</span>
                      <Link to="/domain-activations/my-domain-activation" className="text-[#1a73e8] hover:underline cursor-pointer">my-domain-activation</Link>
                      
                      {/* Button triggers */}
                      <div className="relative pr-4">
                        <button 
                          onMouseEnter={() => setHoveredButton('gr')}
                          onMouseLeave={() => setHoveredButton(null)}
                          className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0"
                          onClick={() => navigate('/activate-group-range', { state: { from: `/domains/${domainName}` } })}
                        >
                          Activate Group Range
                        </button>
                      </div>

                      <div className="relative pr-4">
                        <button 
                          className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0"
                          onClick={() => navigate('/create-producer-association', { state: { from: `/domains/${domainName}` } })}
                        >
                          Create Association
                        </button>
                      </div>

                      <div className="relative pr-4">
                        <button 
                          disabled
                          onMouseEnter={() => setHoveredButton('gpa')}
                          onMouseLeave={() => setHoveredButton(null)}
                          className="border border-gray-300 rounded bg-[#f8f9fa] text-[#9aa0a6] px-2 py-1 font-medium text-[11px] w-full truncate shrink-0 cursor-not-allowed"
                        >
                          Activate Group Producer
                        </button>
                        {hoveredButton === 'gpa' && (
                          <div className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-google-text text-white text-[10px] rounded px-2 py-1 z-20 shrink-0 w-max shadow">
                            Domain activation required.
                          </div>
                        )}
                      </div>

                      <div className="relative pr-4">
                        <button 
                          className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0"
                          onClick={() => navigate('/create-consumer-association', { state: { from: `/domains/${domainName}` } })}
                        >
                          Create Association
                        </button>
                      </div>

                      <div className="relative pr-4">
                        <button 
                          disabled
                          className="border border-gray-300 rounded bg-[#f8f9fa] text-[#9aa0a6] px-2 py-1 font-medium text-[11px] w-full truncate shrink-0 cursor-not-allowed"
                        >
                          Activate Group Consumer
                        </button>
                      </div>

                      <span 
                        onClick={() => setShowPopover(showPopover === 2 ? null : 2)}
                        className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none"
                      >
                        ⋮
                      </span>

                      {/* Action Popover Row 2 */}
                      {showPopover === 2 && (
                        <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[200px] z-20 flex flex-col text-left font-medium select-none text-[13px]">
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-activation', { state: { from: `/domains/${domainName}` } })}>+ Add Domain Activation</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/activate-group-range', { state: { from: `/domains/${domainName}` } })}>+ Add Group Ranges Activations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-producer-association', { state: { from: `/domains/${domainName}` } })}>+ Add Producer Associations</div>
                          <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed" title="Domain activation required.">+ Add Group Producer Activations</div>
                          <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-consumer-association', { state: { from: `/domains/${domainName}` } })}>+ Add Consumer Associations</div>
                          <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed">+ Add Group Consumer Activations</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {selectedSubtask && (
                <>
                  {/* Backdrop overlay shadow */}
                  <div 
                    onClick={() => setSelectedSubtask(null)} 
                    className="fixed inset-0 bg-black/10 z-[990] transition-opacity cursor-pointer"
                  />
                  
                  {/* Right Sliding Drawer */}
                  <div className="fixed right-0 top-0 h-full w-[400px] bg-white border-l border-[#dadce0] shadow-2xl z-[999] flex flex-col justify-between select-none text-[13px]">
                    {/* Drawer Body Wrapper */}
                    <div className="flex flex-col flex-1 overflow-y-auto p-6 pb-24">
                      {/* Subtask Title & Dismiss button */}
                      <div className="flex justify-between items-center mb-5 border-b border-[#e0e0e0] pb-4">
                        <span className="text-[16px] text-black font-medium leading-none">All {selectedSubtask.title} to delete</span>
                        <span 
                          onClick={() => setSelectedSubtask(null)} 
                          className="text-google-blue cursor-pointer font-normal text-[20px] leading-none"
                          title="Close drawer"
                        >
                          ✕
                        </span>
                      </div>

                      <div className="text-[13px] font-bold text-black mb-3 select-none">60 activations</div>

                      {/* Filter table bar */}
                      <div className="border border-gray-300 rounded px-3 py-2 flex items-center justify-between mb-4 bg-white">
                        <div className="flex items-center gap-2 text-[#5f6368] w-full">
                          <span className="font-bold text-[14px]">☰</span>
                          <input disabled className="outline-none bg-transparent text-[13px] w-full placeholder-gray-400 select-none cursor-not-allowed" placeholder="Filter table" />
                        </div>
                        <div className="flex items-center gap-3 text-[#5f6368] text-[14px]">
                          <span className="cursor-not-allowed">✕</span>
                          <span className="text-gray-300">|</span>
                          <span className="cursor-not-allowed">?</span>
                          <span className="cursor-not-allowed font-bold">|||</span>
                        </div>
                      </div>

                      {/* Zonal list Table */}
                      <div className="border border-[#e0e0e0] rounded bg-white overflow-y-auto flex-1 max-h-[calc(100vh-320px)]">
                        {/* Header */}
                        <div className="bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text leading-none shrink-0 text-[12px]">
                          Name ↑
                        </div>

                        {/* Rows */}
                        <div className="flex flex-col divide-y divide-[#e0e0e0] text-[13px] leading-none shrink-0">
                          {selectedSubtask.data.map((row, idx) => (
                            <div key={idx} className="px-4 py-3 hover:bg-[#f4f8fe] cursor-pointer transition-colors">
                              <span className="text-google-blue hover:underline">{row[0]}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pagination Bar */}
                      <div className="flex justify-end items-center gap-4 text-[#5f6368] text-[11px] mt-5 font-medium leading-none shrink-0">
                        <div className="flex items-center gap-1">
                          <span>Rows per page:</span>
                          <span className="cursor-pointer hover:text-black">20 ▾</span>
                        </div>
                        <span>1–20 of 60</span>
                        <div className="flex gap-3 font-bold text-[13px] tracking-wide leading-none">
                          <span className="cursor-pointer hover:text-black text-gray-300">|&lt;</span>
                          <span className="cursor-pointer hover:text-black text-gray-300">&lt;</span>
                          <span className="cursor-pointer hover:text-black">&gt;</span>
                          <span className="cursor-pointer hover:text-black">&gt;|</span>
                        </div>
                      </div>
                    </div>

                    {/* Fixed Bottom Footer */}
                    <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full absolute bottom-0 shadow-md select-none">
                      <button className="font-medium px-5 py-2 rounded text-[13px] bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer uppercase" onClick={() => setSelectedSubtask(null)}>
                        Save
                      </button>
                      <span className="text-google-text text-[13px] font-medium cursor-pointer hover:underline" onClick={() => setSelectedSubtask(null)}>Cancel</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
