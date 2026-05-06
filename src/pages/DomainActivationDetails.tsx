import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';



export default function DomainActivationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showPopover, setShowPopover] = useState(false);
  const [showNccHelp, setShowNccHelp] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const createdActivation = localStorage.getItem('created_domain_activation');
  let activationName = id || 'domain-activation-name-1';
  let zone = 'us-central1-a';
  let domain = 'domain-name-1';
  let disablePlacement = 'Off';
  let egressPPS = '1,000,000 (default)';
  let ingressPPS = '-';
  let packetSize = '-';
  let groupIngress = '-';
  let maxSubscribers = '-';

  if (createdActivation) {
    const item = JSON.parse(createdActivation);
    if (item.name === id) {
      activationName = item.name;
      zone = item.zone || 'us-central1-a';
      domain = item.domain || 'domain-name-1';
      disablePlacement = item.disablePlacementPolicy ? 'On' : 'Off';
      egressPPS = item.egress ? `${item.egress}` : '1,000,000 (default)';
      ingressPPS = item.ingress ? `${item.ingress}` : '-';
      packetSize = item.packetSize ? `${item.packetSize}` : '-';
      groupIngress = item.maxGroupIngress ? `${item.maxGroupIngress}` : '-';
      maxSubscribers = item.maxSubscribers ? `${item.maxSubscribers}` : '-';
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
          <span className="text-[16px] text-google-text font-medium shrink-0">Domain activation details</span>
          <div className="flex items-center gap-4 font-medium ml-4 text-[13px]">
            <span className="text-[#1a73e8] hover:underline cursor-pointer">Edit</span>
            <div className="flex items-center gap-1 text-[#9aa0a6] cursor-not-allowed opacity-60" title="Minimum of 1 domain activation is required.">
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

      {/* Details Area */}
      <div className="px-10 py-8 flex flex-col gap-6 w-full max-w-[1200px]">
        <h1 className="text-[22px] font-normal text-google-text mb-2">{activationName}</h1>

        {/* Parameters Grid */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Scope</span>
            <span className="text-google-text">Zonal</span>

            <span className="text-[#5f6368] font-medium">Activated zone</span>
            <span className="text-google-text">{zone}</span>

            <span className="text-[#5f6368] font-medium">Domain</span>
            <Link to={`/domains/${domain}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{domain}</Link>

            <span className="text-[#5f6368] font-medium">Description</span>
            <span className="text-google-text">-</span>

            <span className="text-[#5f6368] font-medium">Create time</span>
            <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

            <span className="text-[#5f6368] font-medium">Labels</span>
            <span className="text-[#5f6368]">-</span>
          </div>
        </div>

        {/* Advanced Parameters section */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Disable placement policy creation</span>
            <span className="text-google-text">{disablePlacement}</span>

            <span className="text-[#5f6368] font-medium">Aggregate egress PPS</span>
            <span className="text-google-text">{egressPPS}</span>

            <span className="text-[#5f6368] font-medium">Aggregated ingress PPS</span>
            <span className="text-google-text">{ingressPPS}</span>

            <span className="text-[#5f6368] font-medium">Average packet size</span>
            <span className="text-google-text">{packetSize}</span>

            <span className="text-[#5f6368] font-medium">Max per group ingress PPS</span>
            <span className="text-google-text">{groupIngress}</span>

            <span className="text-[#5f6368] font-medium">Max per group subscribers</span>
            <span className="text-google-text">{maxSubscribers}</span>
          </div>
        </div>

        {/* Sub-resource Section */}
        <div className="mt-6 flex flex-col relative">
          <h2 className="text-[16px] font-medium text-google-text mb-4">Resources for '{activationName}'</h2>

          <div className="border border-[#e0e0e0] rounded bg-white overflow-visible relative">
            {/* Header Row */}
            <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text select-none shrink-0 leading-none text-[12px] items-center">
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
              <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                <Link to="/groups" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">range-activation-01</Link>
                <span className="text-[#1a73e8] hover:underline cursor-pointer">Producer-assoc-vpc-a</span>
                
                {/* Button triggers */}
                <div className="relative pr-4">
                  <button 
                    className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-2 py-1 font-medium text-[11px] shadow-sm w-full truncate shrink-0 cursor-pointer text-center"
                    onClick={() => navigate('/create-group-producer-activation', { state: { from: window.location.pathname } })}
                  >
                    Activate Group Producer
                  </button>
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
                    onMouseEnter={() => setHoveredButton('gca')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="border border-gray-300 rounded bg-[#f8f9fa] text-[#9aa0a6] px-2 py-1 font-medium text-[11px] w-full truncate shrink-0 cursor-not-allowed text-center"
                  >
                    Activate Group Consumer
                  </button>
                  {hoveredButton === 'gca' && (
                    <div className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-google-text text-white text-[10px] rounded px-2 py-1 z-20 shrink-0 w-max shadow">
                      Consumer association required.
                    </div>
                  )}
                </div>

                <span 
                  onClick={() => setShowPopover(!showPopover)}
                  className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none text-center"
                >
                  ⋮
                </span>

                {/* Add Sub-resource Popover */}
                {showPopover && (
                  <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[220px] z-50 flex flex-col text-left font-medium select-none text-[13px]">
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/activate-group-range', { state: { from: window.location.pathname } })}>+ Add Group Range Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-producer-association', { state: { from: window.location.pathname } })}>+ Add Producer Associations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-producer-activation', { state: { from: window.location.pathname } })}>+ Add Group Producer Activations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-consumer-association', { state: { from: window.location.pathname } })}>+ Add Consumer Associations</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-consumer-activation', { state: { from: window.location.pathname } })}>+ Add Group Consumer Activations</div>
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
