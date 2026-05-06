import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ActionBar from '../components/ActionBar';
import StepNav from '../components/StepNav';
import OptionCard from '../components/OptionCard';


type ConfigRole = 'admin_producer' | 'admin' | 'producer' | 'consumer';

export default function Setup() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<ConfigRole | null>('admin_producer');

  const handleNext = () => {
    if (selectedRole === 'admin') {
      navigate('/setup/admin');
    } else if (selectedRole === 'admin_producer') {
      navigate('/setup/admin-producer');
    } else if (selectedRole === 'producer') {
      navigate('/setup/producer');
    } else if (selectedRole === 'consumer') {
      navigate('/setup/consumer');
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full w-full bg-white relative">
      <ActionBar title="Setup Cloud Multicast" hideActions={true} />
      
      <div className="flex flex-row flex-1 overflow-hidden w-full h-[calc(100vh-100px)]">
        <StepNav hideStep5={selectedRole === 'admin'} isProducerOnly={selectedRole === 'producer'} isConsumerOnly={selectedRole === 'consumer'} />
        
        <div className="flex flex-col flex-1 relative bg-white">
          <div className="flex-1 overflow-y-auto px-16 py-12 mb-[64px]">
            <h1 className="text-[24px] font-normal tracking-wide text-[#202124] mb-8" data-node-id="3145:190756">
              Select configuration type
            </h1>
            
            <div className="grid grid-cols-2 gap-5 max-w-[840px]" data-node-id="3145:190218">
              <OptionCard 
                title="Multicast Admin & Producer"
                description="Control over network segments and source traffic. Best for central network teams."
                selected={selectedRole === 'admin_producer'}
                onClick={() => setSelectedRole('admin_producer')}
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"/>
                  </svg>
                }
              />
              <OptionCard 
                title="Multicast Admin"
                description="Control over IP ranges and domains without sourcing traffic."
                selected={selectedRole === 'admin'}
                onClick={() => setSelectedRole('admin')}
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 22h20L12 2zm1 16h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
                  </svg>
                }
              />
              <OptionCard 
                title="Multicast Producer"
                description="Strictly produce traffic to existing domains. Focus on feed delivery."
                selected={selectedRole === 'producer'}
                onClick={() => setSelectedRole('producer')}
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                  </svg>
                }
              />
              <OptionCard 
                title="Consumer"
                description="Consume multicast traffic feeds. Designed for client VPCs."
                selected={selectedRole === 'consumer'}
                onClick={() => setSelectedRole('consumer')}
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                }
              />
            </div>

            <div className="mt-8">
              <button 
                disabled={!selectedRole}
                onClick={handleNext} 
                className={`font-medium px-5 py-2.5 rounded text-[13px] shadow-sm transition-all ${
                  selectedRole 
                    ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' 
                    : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'
                }`}
              >
                Next: Infra & Access Setup
              </button>
            </div>
          </div>
          
          <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full relative shadow-md mt-auto">
            <button disabled className="font-medium px-5 py-2 rounded text-[13px] bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed uppercase">
              CREATE
            </button>
            <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate('/')}>CANCEL</span>
          </div>
        </div>
      </div>
    </div>
  );
}
