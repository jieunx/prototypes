import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function GroupRangeDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showNccHelp, setShowNccHelp] = useState(false);
  const [showPopover, setShowPopover] = useState<number | null>(null);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const createdGroupRange = localStorage.getItem('created_group_range');
  let rangeName = id || 'group-range-name-1';
  let domainName = 'my-domain';
  let ipCIDR = '224.0.1.0/24';
  let internalRange = 'reserved-internal-range1';
  let domainGroup = 'domain-group-name1';
  let accessPolicy = 'Allowlist your projects';
  let acceptList = 'multicast-consumer-01, multicast-consumer-02';
  let distScope = 'Regional';

  if (createdGroupRange) {
    const item = JSON.parse(createdGroupRange);
    if (item.name === id) {
      rangeName = item.name;
      domainName = item.domain || 'my-domain';
      ipCIDR = item.ipRange || '224.0.1.0/24';
      internalRange = item.internalRange || 'reserved-internal-range1';
      domainGroup = 'domain-group-name1';
    }
  }

  return (
    <div className="flex flex-col flex-1 h-full overflow-y-auto bg-white relative text-[13px]">
      {/* Sub-Header Action Bar */}
      <div className="flex flex-row items-center px-6 min-h-[48px] border-b border-google-border justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-[16px]">
          <span onClick={() => navigate(-1)} className="text-[#5f6368] cursor-pointer hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition-colors" title="Back">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z" fill="currentColor"/>
            </svg>
          </span>
          <span className="text-[16px] text-google-text font-medium shrink-0">Group range details</span>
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

      {/* Main Details Area */}
      <div className="px-10 py-8 flex flex-col gap-6 w-full max-w-[1300px]">
        <h1 className="text-[22px] font-normal text-google-text mb-2">{rangeName}</h1>

        {/* Parameters Grid */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Scope</span>
            <span className="text-google-text">Global</span>

            <span className="text-[#5f6368] font-medium">Domain group</span>
            <Link to={`/domain-groups/${domainGroup}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{domainGroup}</Link>

            <span className="text-[#5f6368] font-medium">Domain</span>
            <Link to={`/domains/${domainName}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{domainName}</Link>

            <span className="text-[#5f6368] font-medium">Internal range(s)</span>
            <span className="text-[#1a73e8] hover:underline cursor-pointer">{internalRange}</span>

            <span className="text-[#5f6368] font-medium">IP CIDR range</span>
            <span className="text-google-text">{ipCIDR}</span>

            <span className="text-[#5f6368] font-medium">Description</span>
            <span className="text-google-text">-</span>

            <span className="text-[#5f6368] font-medium">Create time</span>
            <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

            <span className="text-[#5f6368] font-medium">Labels</span>
            <span className="text-[#5f6368]">-</span>
          </div>
        </div>

        {/* Access control parameters */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Project access policy</span>
            <span className="text-google-text">{accessPolicy}</span>

            <span className="text-[#5f6368] pl-4 font-medium">Accept list</span>
            <span className="text-google-text">{acceptList}</span>

            <span className="text-[#5f6368] font-medium">Distribution scope</span>
            <span className="text-google-text">{distScope}</span>

            <span className="text-[#5f6368] font-medium">Group membership logging</span>
            <span className="text-google-text">-</span>
          </div>
        </div>

        {/* Resources Sub-resource section */}
        <div className="mt-6 flex flex-col relative">
          <h2 className="text-[16px] font-medium text-google-text mb-4">Resources for '{rangeName}'</h2>

          <div className="border border-[#e0e0e0] rounded bg-white relative">
            {/* Header Row */}
            <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text select-none shrink-0 leading-none text-[12px] items-center">
              <span>Activated Zone</span>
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

            {/* NCC topology Help Popover */}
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
              <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                <span className="text-google-text">us-central 1-a</span>
                <Link to="/group-range-activations/Group-range-name-xx1" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">Group-range-name-xx1</Link>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">Producer-name-x</span>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">producer-activation-x</span>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">consumer-1, consumer-2...</span>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">consumer-activation-x...</span>
                <span 
                  onClick={() => setShowPopover(showPopover === 1 ? null : 1)}
                  className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none text-center animate-pulse"
                >
                  ⋮
                </span>

                {/* Popover 1 */}
                {showPopover === 1 && (
                  <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[220px] z-50 flex flex-col text-left font-medium select-none text-[13px]">
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/activate-group-range', { state: { from: window.location.pathname } })}>+ Add Group Range Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-producer-association', { state: { from: window.location.pathname } })}>+ Add Producer Associations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-producer-activation', { state: { from: window.location.pathname } })}>+ Add Group Producer Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-consumer-association', { state: { from: window.location.pathname } })}>+ Add Consumer Associations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-consumer-activation', { state: { from: window.location.pathname } })}>+ Add Group Consumer Activations</div>
                  </div>
                )}
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-[120px_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                <span className="text-google-text">us-east1-a</span>
                <Link to="/group-range-activations/Group-range-name-xx2" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">Group-range-name-xx2</Link>
                
                {/* Button triggers */}
                <div className="relative pr-4">
                  <button 
                    className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0 cursor-pointer text-center"
                    onClick={() => navigate('/create-producer-association', { state: { from: window.location.pathname } })}
                  >
                    Create Association
                  </button>
                </div>

                <div className="relative pr-4">
                  <button 
                    disabled
                    onMouseEnter={() => setHoveredButton('gpa')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="border border-gray-300 rounded bg-[#f8f9fa] text-[#9aa0a6] px-2 py-1 font-medium text-[11px] w-full truncate shrink-0 cursor-not-allowed text-center"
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
                    className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0 cursor-pointer text-center"
                    onClick={() => navigate('/create-consumer-association', { state: { from: window.location.pathname } })}
                  >
                    Create Association
                  </button>
                </div>

                <div className="relative pr-4">
                  <button 
                    disabled
                    className="border border-gray-300 rounded bg-[#f8f9fa] text-[#9aa0a6] px-2 py-1 font-medium text-[11px] w-full truncate shrink-0 cursor-not-allowed text-center"
                  >
                    Activate Group Consumer
                  </button>
                </div>

                <span 
                  onClick={() => setShowPopover(showPopover === 2 ? null : 2)}
                  className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none text-center"
                >
                  ⋮
                </span>

                {/* Popover 2 */}
                {showPopover === 2 && (
                  <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[220px] z-50 flex flex-col text-left font-medium select-none text-[13px]">
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/activate-group-range', { state: { from: window.location.pathname } })}>+ Add Group Range Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-producer-association', { state: { from: window.location.pathname } })}>+ Add Producer Associations</div>
                    <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed" title="Domain activation required.">+ Add Group Producer Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-consumer-association', { state: { from: window.location.pathname } })}>+ Add Consumer Associations</div>
                    <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed">+ Add Group Consumer Activations</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
