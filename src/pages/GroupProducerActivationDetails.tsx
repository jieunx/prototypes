import { useParams, Link, useNavigate } from 'react-router-dom';

export default function GroupProducerActivationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const createdActivation = localStorage.getItem('created_group_producer_activation');
  let activationName = id || 'producer-activation-1';
  let zone = 'us-central1-a';
  let rangeName = 'group-range-activation-xxx';
  let assocName = 'producer-association-xxx';
  let producerVpc = 'my-network-xxx';

  if (createdActivation) {
    const item = JSON.parse(createdActivation);
    if (item.name === id) {
      activationName = item.name;
      assocName = item.producerAssoc || 'producer-association-xxx';
      rangeName = item.groupRange || 'group-range-activation-xxx';
      producerVpc = 'my-network-xxx';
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
          <span className="text-[16px] text-google-text font-medium shrink-0">Group producer activation details</span>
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
      <div className="px-10 py-8 flex flex-col gap-6 w-full max-w-[1200px]">
        <h1 className="text-[22px] font-normal text-google-text mb-2">{activationName}</h1>

        {/* Parameters Grid */}
        <div className="border-t border-[#e0e0e0] py-3 max-w-[700px]">
          <div className="grid grid-cols-[250px_1fr] gap-y-2.5 leading-relaxed">
            <span className="text-[#5f6368] font-medium">Scope</span>
            <span className="text-google-text">Zonal</span>

            <span className="text-[#5f6368] font-medium">Activated zone</span>
            <span className="text-google-text">{zone}</span>

            <span className="text-[#5f6368] font-medium">Group range activation</span>
            <Link to={`/group-range-activations/${rangeName}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{rangeName}</Link>

            <span className="text-[#5f6368] font-medium">Producer association</span>
            <Link to={`/producer-associations/${assocName}`} className="text-[#1a73e8] hover:underline cursor-pointer w-max">{assocName}</Link>

            <span className="text-[#5f6368] font-medium">Producer VPC</span>
            <span className="text-[#1a73e8] hover:underline cursor-pointer">{producerVpc}</span>

            <span className="text-[#5f6368] font-medium">Description</span>
            <span className="text-google-text">-</span>

            <span className="text-[#5f6368] font-medium">Create time</span>
            <span className="text-[#5f6368]">Mar 5, 2026, 4:54:57 AM PST</span>

            <span className="text-[#5f6368] font-medium">Labels</span>
            <span className="text-[#5f6368]">-</span>
          </div>
        </div>
      </div>
    </div>
  );
}
