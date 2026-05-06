import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function ConsumerAssociationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showPopover, setShowPopover] = useState(false);
  const [showNccHelp, setShowNccHelp] = useState(false);
  const [hasActivations] = useState(id === 'consumer-name-xx' || id === 'consumer-assoc-01');

  const createdAssoc = localStorage.getItem('created_consumer_association');
  let assocName = id || 'consumer-association-1';
  let zone = 'us-central1-a';
  let domainActivation = 'domain-activation-xxx';
  let consumerVpc = 'consumer-vpc-1';
  let description = '-';

  if (createdAssoc) {
    const item = JSON.parse(createdAssoc);
    if (item.name === id) {
      assocName = item.name;
      domainActivation = item.domainActivation || 'domain-activation-xxx';
      consumerVpc = item.consumerVpc || 'consumer-vpc-1';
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
          <span className="text-[16px] text-google-text font-medium shrink-0">Consumer association details</span>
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

      {/* Missing Activations Warning Banner (Screenshot 2) */}
      {!hasActivations && (
        <div className="px-8 pt-6 select-none">
          <div className="bg-[#f1f3f4] border border-[#e0e0e0] rounded p-4 flex gap-4 items-start max-w-[1200px] text-google-text leading-relaxed">
            <span className="text-black text-xs mt-1 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
            <div className="flex flex-col gap-3 w-full">
              <span>
                This consumer association is not yet active for any multicast groups. To enable IGMP joining and traffic reception in this network, you must activate one or more multicast group ranges in this zone.{' '}
                <span className="text-[#1a73e8] cursor-pointer hover:underline">Learn more ↗</span>
              </span>
              <button 
                className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-4 py-1.5 font-medium text-[11px] shadow-sm w-max"
                onClick={() => navigate('/create-group-consumer-activation', { state: { from: window.location.pathname } })}
              >
                Create Group Consumer Activation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Details Area */}
      <div className="px-10 py-8 flex flex-col gap-6 w-full max-w-[1200px]">
        <h1 className="text-[22px] font-normal text-google-text mb-2">{assocName}</h1>

        {/* Parameters Grid */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Scope</span>
            <span className="text-google-text">Zonal</span>

            <span className="text-[#5f6368] font-medium">Activated zone</span>
            <Link to="/domain-activations/domain-activation-name-1" className="text-[#1a73e8] hover:underline cursor-pointer w-max">{zone}</Link>

            <span className="text-[#5f6368] font-medium">Domain activation</span>
            <Link to={`/domain-activations/${domainActivation}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{domainActivation}</Link>

            <span className="text-[#5f6368] font-medium">Description</span>
            <span className="text-google-text">{description}</span>

            <span className="text-[#5f6368] font-medium">Create time</span>
            <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

            <span className="text-[#5f6368] font-medium">Consumer VPC</span>
            <span className="text-[#1a73e8] hover:underline cursor-pointer">{consumerVpc}</span>

            <span className="text-[#5f6368] font-medium">Labels</span>
            <span className="text-[#5f6368]">-</span>
          </div>
        </div>

        {/* Sub-resource Section */}
        <div className="mt-6 flex flex-col relative">
          <h2 className="text-[16px] font-medium text-google-text mb-4">Resources for '{assocName}'</h2>

          <div className="border border-[#e0e0e0] rounded bg-white relative max-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-[1.5fr_30px] bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text select-none shrink-0 leading-none text-[12px] items-center">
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
              {hasActivations ? (
                <>
                  <div className="grid grid-cols-[1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                    <Link to="/group-consumer-activations/consumer-activation-x" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">consumer-activation-x</Link>
                    <span 
                      onClick={() => setShowPopover(!showPopover)}
                      className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none text-center"
                    >
                      ⋮
                    </span>
                  </div>
                  <div className="grid grid-cols-[1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                    <Link to="/group-consumer-activations/consumer-activation-aaaa" className="text-[#1a73e8] hover:underline cursor-pointer font-medium">consumer-activation-aaaa</Link>
                    <span className="text-gray-400 font-bold text-[16px] cursor-not-allowed px-1 leading-none text-center">⋮</span>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-[1.5fr_30px] px-4 py-3 items-center hover:bg-gray-50 relative">
                  <div className="pr-4 relative w-max">
                    <button 
                      className="border border-gray-400 rounded bg-white hover:bg-gray-50 text-google-text px-4 py-1 font-medium text-[11px] shadow-sm cursor-pointer"
                      onClick={() => navigate('/create-group-consumer-activation', { state: { from: window.location.pathname } })}
                    >
                      Activate Group Consumer
                    </button>
                  </div>
                  <span 
                    onClick={() => setShowPopover(!showPopover)}
                    className="text-gray-400 font-bold text-[16px] cursor-pointer hover:text-black px-1 leading-none text-center"
                  >
                    ⋮
                  </span>
                </div>
              )}
            </div>

            {/* Add Sub-resource Popover */}
            {showPopover && (
              <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[220px] z-50 flex flex-col text-left font-medium select-none text-[13px]">
                <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/create-group-consumer-activation', { state: { from: window.location.pathname } })}>+ Add Group Consumer Activations</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
