import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function DomainGroupDetails() {
  const { id } = useParams<{ id: string }>();
  
  const [showPopover, setShowPopover] = useState<number | null>(null);

  const createdDomainGroup = localStorage.getItem('created_domain_group');
  let domain1Name = 'domain-name-1';
  let domain2Name = 'domain-name-2';
  let adminNetwork = 'admin-network1';
  let descriptionText = '-';

  if (createdDomainGroup) {
    const item = JSON.parse(createdDomainGroup);
    if (item.name === id) {
      domain1Name = item.domain1 || 'domain-name-1';
      domain2Name = item.domain2 || 'domain-name-2';
      adminNetwork = 'multicast-admin-vpc';
      descriptionText = 'Custom high-availability multicast domain group';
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
          <span className="text-[16px] text-google-text font-medium shrink-0">Domain group details</span>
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
      
      {/* Details Area */}
      <div className="px-10 py-8 flex flex-col gap-8 w-full max-w-[1200px]">
        <h1 className="text-[22px] font-normal text-google-text mb-2">{id || 'domain-group-name1'}</h1>

        {/* Details Grid */}
        <div className="border-t border-b border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[150px_1fr] gap-y-2 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Scope</span>
            <span className="text-google-text">Global</span>

            <span className="text-[#5f6368] font-medium">Admin network</span>
            <span className="text-[#1a73e8] hover:underline cursor-pointer">{adminNetwork}</span>

            <span className="text-[#5f6368] font-medium">Description</span>
            <span className="text-google-text">{descriptionText}</span>

            <span className="text-[#5f6368] font-medium">Create time</span>
            <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

            <span className="text-[#5f6368] font-medium">Labels</span>
            <span className="text-[#5f6368]">-</span>
          </div>
        </div>

        {/* Sub-resource Table Section */}
        <div className="mt-6 flex flex-col relative">
          <h2 className="text-[16px] font-medium text-google-text mb-4">Resources for '{id || 'domain-group-name1'}'</h2>
          
          <div className="border border-[#e0e0e0] rounded bg-white">
            {/* Header row */}
            <div className="grid grid-cols-2 bg-gray-50 border-b border-[#e0e0e0] px-4 py-2.5 font-medium text-google-text select-none">
              <span>Domains</span>
              <span>Group Ranges</span>
            </div>

            {/* Rows */}
            <div className="flex flex-col divide-y divide-[#e0e0e0]">
              {/* Row 1 */}
              <div className="grid grid-cols-2 px-4 py-3 items-center relative group hover:bg-gray-50">
                <Link to={`/domains/${domain1Name}`} className="text-[#1a73e8] hover:underline cursor-pointer">{domain1Name}</Link>
                <div className="flex items-center justify-between w-full">
                  <span className="text-[#1a73e8] hover:underline cursor-pointer">group-range-1</span>
                  <span 
                    onClick={() => setShowPopover(showPopover === 1 ? null : 1)}
                    className="text-gray-400 font-bold text-[18px] cursor-pointer hover:text-black px-2 select-none leading-none"
                  >
                    ⋮
                  </span>
                </div>

                {/* Custom Action Popover */}
                {showPopover === 1 && (
                  <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[160px] z-20 flex flex-col text-left leading-normal select-none">
                    <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed font-medium">+ Add Domain</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer font-medium">+ Add Group Range</div>
                  </div>
                )}
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 px-4 py-3 items-center relative group hover:bg-gray-50">
                <Link to={`/domains/${domain2Name}`} className="text-[#1a73e8] hover:underline cursor-pointer">{domain2Name}</Link>
                <div className="flex items-center justify-between w-full">
                  <span className="text-[#1a73e8] hover:underline cursor-pointer">group-range-2</span>
                  <span 
                    onClick={() => setShowPopover(showPopover === 2 ? null : 2)}
                    className="text-gray-400 font-bold text-[18px] cursor-pointer hover:text-black px-2 select-none leading-none"
                  >
                    ⋮
                  </span>
                </div>

                {/* Custom Action Popover */}
                {showPopover === 2 && (
                  <div className="absolute right-6 top-10 border border-[#dadce0] rounded bg-white shadow-md py-2 w-[160px] z-20 flex flex-col text-left leading-normal select-none">
                    <div className="px-4 py-2 text-[#bdc1c6] cursor-not-allowed font-medium">+ Add Domain</div>
                    <div className="px-4 py-2 text-google-text hover:bg-gray-100 cursor-pointer font-medium">+ Add Group Range</div>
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
