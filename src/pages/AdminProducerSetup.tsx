import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// Force HMR

const checkIcon = (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.793 10.612L1.387 7.206L0 8.593L4.793 13.386L14 4.179L12.613 2.793L4.793 10.612Z" fill="white" />
  </svg>
);

export default function AdminProducerSetup({ role = 'admin_producer' }: { role?: 'admin_producer' | 'admin' | 'producer' | 'consumer' }) {
  const [activeNav, setActiveNav] = useState<'infra' | 'domains' | 'activate' | 'producer'>((role === 'producer' || role === 'consumer') ? 'producer' : 'infra');
  
  // Track vertical steps
  const [activeSubStep, setActiveSubStep] = useState(0);       // for 'activate'
  const [activeProducerStep, setActiveProducerStep] = useState(0); // for 'producer'

  const prefix = role === 'consumer' ? 'Consumer' : 'Producer';
  const prefixLower = role === 'consumer' ? 'consumer' : 'producer';
  const userRole: any = role;

  // --- FORM STATES ---
  // 1. Infra
  const [adminNetwork, setAdminNetwork] = useState('');
  const [internalRange, setInternalRange] = useState('');
  const isInfraValid = adminNetwork !== '' && internalRange !== '';

  // 2. Domains
  const [activeDomainSubStep, setActiveDomainSubStep] = useState(0);
  const [domainType, setDomainType] = useState('single');
  const [domainGroupName, setDomainGroupName] = useState('');
  const [domainName, setDomainName] = useState('');
  const [domainDescription, setDomainDescription] = useState('');
  const [domainConnType, setDomainConnType] = useState('same');
  const [domainNccSpoke, setDomainNccSpoke] = useState('');
  const [domainNccHub, setDomainNccHub] = useState('');
  const [domainCreated, setDomainCreated] = useState(false);
  const [domain2Name, setDomain2Name] = useState('');
  const [domain2Description, setDomain2Description] = useState('');
  const [domain2ConnType, setDomain2ConnType] = useState('same');
  const [domain2NccSpoke, setDomain2NccSpoke] = useState('');
  const [domain2NccHub, setDomain2NccHub] = useState('');
  const [syncConnectivity, setSyncConnectivity] = useState(true);

  // Group Range states
  const [groupRangeName, setGroupRangeName] = useState('');
  const [groupRangeDescription, setGroupRangeDescription] = useState('');
  const [projectAccessPolicy, setProjectAccessPolicy] = useState('allow');
  const [consumerAcceptList, setConsumerAcceptList] = useState('project123');
  const [distributionScope, setDistributionScope] = useState('regional');
  const [groupLoggingEnabled, setGroupLoggingEnabled] = useState(false);
  const [groupSampleRate, setGroupSampleRate] = useState('1');
  const [groupRangeCreated, setGroupRangeCreated] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [groupRange2Name, setGroupRange2Name] = useState('');
  const [groupRange2Description, setGroupRange2Description] = useState('');
  const [projectAccessPolicy2, setProjectAccessPolicy2] = useState('allow');
  const [consumerAcceptList2, setConsumerAcceptList2] = useState('project123');
  const [distributionScope2, setDistributionScope2] = useState('regional');
  const [groupLoggingEnabled2, setGroupLoggingEnabled2] = useState(false);
  const [groupSampleRate2, setGroupSampleRate2] = useState('1');
  const [syncGroupRangeSettings, setSyncGroupRangeSettings] = useState(true);
  const [showAdvancedOptions2, setShowAdvancedOptions2] = useState(false);
  const [selectedGroupRangeDomain1, setSelectedGroupRangeDomain1] = useState('');
  const [selectedGroupRangeDomain2, setSelectedGroupRangeDomain2] = useState('');
  const isDomainGroupValid = domainType === 'single' || (domainType === 'group' && domainGroupName !== '');
  const isDomain1Valid = domainName.trim() !== '' && 
    (domainConnType === 'same' || (domainNccSpoke !== '' && domainNccHub !== ''));
  const isDomain2Valid = domain2Name.trim() !== '' && 
    (syncConnectivity || domain2ConnType === 'same' || (domain2NccSpoke !== '' && domain2NccHub !== ''));
  const isDomainNameValid = domainType === 'single' ? isDomain1Valid : (isDomain1Valid && isDomain2Valid);
  const isGroupRange1Valid = groupRangeName.trim() !== '' && selectedGroupRangeDomain1 !== '' &&
    (projectAccessPolicy === 'allow' || consumerAcceptList.trim() !== '') &&
    (!groupLoggingEnabled || groupSampleRate.trim() !== '');
  const isGroupRange2Valid = groupRange2Name.trim() !== '' && selectedGroupRangeDomain2 !== '' &&
    (projectAccessPolicy2 === 'allow' || consumerAcceptList2.trim() !== '') &&
    (syncGroupRangeSettings || !groupLoggingEnabled2 || groupSampleRate2.trim() !== '');
  const isGroupRangeValid = domainType === 'single' ? isGroupRange1Valid : (isGroupRange1Valid && isGroupRange2Valid);

  // 3. Activate
  const [domainActivationName, setDomainActivationName] = useState('');
  const [domainActivationZone, setDomainActivationZone] = useState('');
  const [domainActivationDescription, setDomainActivationDescription] = useState('');
  const [showActivationAdvanced, setShowActivationAdvanced] = useState(false);
  const [activationEgress, setActivationEgress] = useState('1,000,000');
  const [activationIngress, setActivationIngress] = useState('');
  const [activationPacketSize, setActivationPacketSize] = useState('');
  const [activationMaxGroupIngress, setActivationMaxGroupIngress] = useState('');
  const [activationMaxSubscribers, setActivationMaxSubscribers] = useState('');
  const [domainActivation2Name, setDomainActivation2Name] = useState('');
  const [domainActivation2Description, setDomainActivation2Description] = useState('');
  const [activation2Egress, setActivation2Egress] = useState('1,000,000');
  const [activation2Ingress, setActivation2Ingress] = useState('');
  const [activation2PacketSize, setActivation2PacketSize] = useState('');
  const [activation2MaxGroupIngress, setActivation2MaxGroupIngress] = useState('');
  const [activation2MaxSubscribers, setActivation2MaxSubscribers] = useState('');
  const [syncActivationSettings, setSyncActivationSettings] = useState(true);
  const [showActivationAdvanced2, setShowActivationAdvanced2] = useState(false);
  const [disablePlacementPolicy, setDisablePlacementPolicy] = useState(false);
  const [disablePlacementPolicy2, setDisablePlacementPolicy2] = useState(false);
  const isDomainActivation1Valid = domainActivationName.trim() !== '' && domainActivationZone !== '';
  const isDomainActivation2Valid = domainActivation2Name.trim() !== '' && domainActivationZone !== '';
  const isDomainActivationValid = domainType === 'single' ? isDomainActivation1Valid : (isDomainActivation1Valid && isDomainActivation2Valid);
  
  const [groupRangeActivationName, setGroupRangeActivationName] = useState('');
  const [groupRangeLogging, setGroupRangeLogging] = useState(false);
  const [groupRangeActivation2Name, setGroupRangeActivation2Name] = useState('');
  const [groupRange2Logging, setGroupRange2Logging] = useState(false);
  const [selectedDomainAct1, setSelectedDomainAct1] = useState('');
  const [selectedGroupRange1, setSelectedGroupRange1] = useState('');
  const [selectedDomainAct2, setSelectedDomainAct2] = useState('');
  const [selectedGroupRange2, setSelectedGroupRange2] = useState('');
  const isGroupRangeActivation1Valid = domainType === 'single'
    ? (groupRangeActivationName.trim() !== '')
    : (groupRangeActivationName.trim() !== '' && selectedDomainAct1 !== '' && selectedGroupRange1 !== '');
  const isGroupRangeActivation2Valid = groupRangeActivation2Name.trim() !== '' && selectedDomainAct2 !== '' && selectedGroupRange2 !== '';
  const isGroupRangeActivationValid = domainType === 'single' ? isGroupRangeActivation1Valid : (isGroupRangeActivation1Valid && isGroupRangeActivation2Valid);

  // 4. Producer
  const [producerAssocName, setProducerAssocName] = useState('');
  const [assocDomainActivationRef, setAssocDomainActivationRef] = useState('');
  const [producerVpc, setProducerVpc] = useState('');
  const [nccSpoke, setNccSpoke] = useState('');
  const [nccHub, setNccHub] = useState('');
  const [connType, setConnType] = useState('same');
  const isProducerAssocValid = producerAssocName.trim() !== '' && assocDomainActivationRef !== '' && 
    (connType === 'same' || (producerVpc !== '' && nccSpoke !== '' && nccHub !== ''));

  const [groupProducerActName, setGroupProducerActName] = useState('');
  const [groupProducerActDescription, setGroupProducerActDescription] = useState('');
  const [groupProducerRange, setGroupProducerRange] = useState('');
  const isGroupProducerValid = groupProducerActName.trim() !== '' && groupProducerRange !== '';

  // --- BUTTON CREATION STATES ---
  const [domainGroupCreated, setDomainGroupCreated] = useState(false);
  const [domainActivationCreated, setDomainActivationCreated] = useState(false);
  const [domainActivationActivating, setDomainActivationActivating] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let interval: any;
    if (domainActivationActivating) {
      setElapsedTime(0);
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [domainActivationActivating]);

  useEffect(() => {
    if (domainName) setSelectedGroupRangeDomain1(domainName);
  }, [domainName]);

  useEffect(() => {
    if (domain2Name) setSelectedGroupRangeDomain2(domain2Name);
  }, [domain2Name]);
  const [groupRangesCreated, setGroupRangesCreated] = useState(false);
  const [producerAssocCreated, setProducerAssocCreated] = useState(false);
  const [groupProducerCreated, setGroupProducerCreated] = useState(false);

  // --- NAVIGATION VALIDATION ---
  // A step is complete if the user finished the sub-steps in it
  const infraComplete = isInfraValid;
  const domainsComplete = infraComplete && domainCreated && groupRangeCreated;
  const activateComplete = domainsComplete && domainActivationCreated && groupRangesCreated;

  const isCreateEnabled = role === 'admin' 
    ? (activeNav === 'activate' && activeSubStep === 1 && groupRangesCreated)
    : (activeNav === 'producer' && activeProducerStep === 2);

  const navigate = useNavigate();

  const handleCreateActivation = () => {
    setDomainActivationActivating(true);
    setTimeout(() => {
      setDomainActivationActivating(false);
      setDomainActivationCreated(true);
      if (domainType === 'single') {
        localStorage.setItem('created_domain_activation', JSON.stringify({
          name: domainActivationName || 'domain1-zone-activation',
          zone: domainActivationZone || 'us-central1-a',
          domain: domainName || 'domain1',
          creationTime: new Date().toLocaleString()
        }));
      } else {
        localStorage.setItem('created_domain_activation_1', JSON.stringify({
          name: domainActivationName || 'domain1-zone-activation',
          zone: domainActivationZone || 'us-central1-a',
          domain: domainName || 'domain1',
          disablePlacementPolicy,
          egress: activationEgress,
          ingress: activationIngress,
          packetSize: activationPacketSize,
          maxGroupIngress: activationMaxGroupIngress,
          maxSubscribers: activationMaxSubscribers
        }));
        localStorage.setItem('created_domain_activation_2', JSON.stringify({
          name: domainActivation2Name || 'domain2-zone-activation',
          zone: domainActivationZone || 'us-central1-a',
          domain: domain2Name || 'domain2',
          disablePlacementPolicy: syncActivationSettings ? disablePlacementPolicy : disablePlacementPolicy2,
          egress: syncActivationSettings ? activationEgress : activation2Egress,
          ingress: syncActivationSettings ? activationIngress : activation2Ingress,
          packetSize: syncActivationSettings ? activationPacketSize : activation2PacketSize,
          maxGroupIngress: syncActivationSettings ? activationMaxGroupIngress : activation2MaxGroupIngress,
          maxSubscribers: syncActivationSettings ? activationMaxSubscribers : activation2MaxSubscribers
        }));
        localStorage.setItem('created_domain_activations', 'true');
      }
    }, 2500);
  };

  const handleCreateDomain = () => {
    setDomainCreated(true);
    if (domainType === 'single') {
      localStorage.setItem('created_domain', JSON.stringify({
        name: domainName || 'domain1',
        connType: domainConnType,
        adminVpc: adminNetwork || 'multicast-admin-vpc',
        group: '-'
      }));
    } else {
      localStorage.setItem('created_domain_1', JSON.stringify({
        name: domainName || 'domain1',
        connType: domainConnType,
        adminVpc: adminNetwork || 'multicast-admin-vpc',
        group: domainGroupName || 'domain-group-1'
      }));
      localStorage.setItem('created_domain_2', JSON.stringify({
        name: domain2Name || 'domain2',
        connType: syncConnectivity ? domainConnType : domain2ConnType,
        adminVpc: adminNetwork || 'multicast-admin-vpc',
        group: domainGroupName || 'domain-group-1'
      }));
      localStorage.setItem('created_domain_group', JSON.stringify({
        name: domainGroupName || 'domain-group-1',
        domain1: domainName || 'domain1',
        domain2: domain2Name || 'domain2'
      }));
    }
  };

  const handleCreateGroupRange = () => {
    setGroupRangeCreated(true);
    if (domainType === 'single') {
      localStorage.setItem('created_group_range', JSON.stringify({
        name: groupRangeName || 'reserved-range1',
        domain: selectedGroupRangeDomain1 || domainName || 'domain1',
        ipRange: '224.0.1.0/24',
        domainActivation: domainActivationName || 'domain1-zone-activation'
      }));
    } else {
      localStorage.setItem('created_group_range_1', JSON.stringify({
        name: groupRangeName || 'reserved-range1',
        domain: selectedGroupRangeDomain1 || domainName || 'domain1',
        ipRange: '224.0.1.0/24',
        projectAccessPolicy,
        consumerAcceptList,
        distributionScope,
        groupLoggingEnabled,
        groupSampleRate
      }));
      localStorage.setItem('created_group_range_2', JSON.stringify({
        name: groupRange2Name || 'reserved-range2',
        domain: selectedGroupRangeDomain2 || domain2Name || 'domain2',
        ipRange: '224.0.1.0/24',
        projectAccessPolicy: projectAccessPolicy2,
        consumerAcceptList: consumerAcceptList2,
        distributionScope: syncGroupRangeSettings ? distributionScope : distributionScope2,
        groupLoggingEnabled: syncGroupRangeSettings ? groupLoggingEnabled : groupLoggingEnabled2,
        groupSampleRate: syncGroupRangeSettings ? groupSampleRate : groupSampleRate2
      }));
      localStorage.setItem('created_group_ranges', 'true');
    }
  };

  const handleActivateGroupRanges = () => {
    setGroupRangesCreated(true);
    if (domainType === 'single') {
      localStorage.setItem('created_group_range_activation', JSON.stringify({
        name: groupRangeActivationName || 'group-range-activation-1',
        groupRange: groupRangeName || 'reserved-range-1',
        domainActivation: domainActivationName || 'domain1-zone-activation',
        status: 'Active'
      }));
    } else {
      localStorage.setItem('created_group_range_activation_1', JSON.stringify({
        name: groupRangeActivationName || 'group-range-activation-1',
        groupRange: selectedGroupRange1 || 'reserved-range-1',
        domainActivation: selectedDomainAct1 || 'domain1-zone-activation',
        logging: groupRangeLogging,
        status: 'Active'
      }));
      localStorage.setItem('created_group_range_activation_2', JSON.stringify({
        name: groupRangeActivation2Name || 'group-range-activation-2',
        groupRange: selectedGroupRange2 || 'reserved-range-2',
        domainActivation: selectedDomainAct2 || 'domain2-zone-activation',
        logging: groupRange2Logging,
        status: 'Active'
      }));
      localStorage.setItem('created_group_range_activations', 'true');
    }
  };

  const handleCreateProducerAssoc = () => {
    setProducerAssocCreated(true);
    const item = {
      name: producerAssocName || `${prefixLower}-association-1`,
      connType: connType === 'same' ? 'Same VPC' : 'Different VPC',
      domainActivation: assocDomainActivationRef || 'domain1-zone-activation',
      status: 'Active'
    };
    if (role === 'consumer') {
      localStorage.setItem('created_consumer_association', JSON.stringify(item));
    } else {
      localStorage.setItem('created_producer_association', JSON.stringify(item));
    }
  };

  const handleCreateGroupProducerAct = () => {
    setGroupProducerCreated(true);
    const item = {
      name: groupProducerActName || `group-${prefixLower}-activation-1`,
      producerAssoc: producerAssocName || `${prefixLower}-association-1`,
      groupRange: groupProducerRange || 'group-range-activation-1',
      status: 'Active'
    };
    if (role === 'consumer') {
      localStorage.setItem('created_group_consumer_activation', JSON.stringify(item));
    } else {
      localStorage.setItem('created_group_producer_activation', JSON.stringify(item));
    }
  };

  const handleNavClick = (index: number) => {
    if (role === 'producer' || role === 'consumer') {
      setActiveNav('producer');
      return;
    }
    if (index === 0) setActiveNav('infra');
    if (index === 1 && infraComplete) setActiveNav('domains');
    if (index === 2 && domainsComplete) setActiveNav('activate');
    if (index === 3 && activateComplete && role === 'admin_producer') setActiveNav('producer');
  };

  const handleNextGroupRange = () => {
    setActiveSubStep(1);
  };
  const handleGoToProducer = () => {
    setActiveNav('producer');
    setActiveProducerStep(0);
  };
  const handleNextGroupProducer = () => {
    setActiveProducerStep(1);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white text-[14px]">
      <div className="flex items-center px-4 h-[49px] border-b border-google-border shrink-0 w-full gap-4">
        <Link to="/" className="text-[#3b78e7] text-xl font-medium pb-1" title="Back">←</Link>
        <div className="text-[18px] tracking-wide text-google-text">Setup Cloud Multicast</div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[256px] bg-white border-r border-[#e0e0e0] h-full flex flex-col shrink-0 pt-4">
          <NavItem done={true} text="Configuration Type" onClick={() => navigate('/setup')} />
          {role === 'producer' || role === 'consumer' ? (
            <NavItem active={activeNav === 'producer'} disabled={false} done={groupProducerCreated} number="2" text={`${prefix} Setup`} onClick={() => handleNavClick(3)} />
          ) : (
            <>
              <NavItem active={activeNav === 'infra'} disabled={false} done={infraComplete} number="2" text="Infrastructure & Access Setup" onClick={() => handleNavClick(0)} />
              <NavItem active={activeNav === 'domains'} disabled={!infraComplete} done={domainsComplete} number="3" text="Define Domains & Ranges" onClick={() => handleNavClick(1)} />
              <NavItem active={activeNav === 'activate'} disabled={!domainsComplete} done={activateComplete} activating={domainActivationActivating} number="4" text="Activate Services" onClick={() => handleNavClick(2)} />
              {role === 'admin_producer' && (
                <NavItem active={activeNav === 'producer'} disabled={!activateComplete} done={groupProducerCreated} number="5" text="Producer Setup" onClick={() => handleNavClick(3)} />
              )}
            </>
          )}
        </div>

        <div className="flex-1 overflow-y-auto bg-white p-8">
          <div className="max-w-[700px]">

            {(userRole !== 'producer' && userRole !== 'consumer') && (
              <>
                {/* STEP 1: INFRA */}
                {activeNav === 'infra' && (
              <div className="flex flex-col relative pl-8 pb-10 pt-2">
                <h2 className="text-[20px] text-google-text font-medium mb-[4px]">Network Configuration</h2>
                <div className="flex flex-col gap-6">
                   <p className="text-[13px] text-google-text-secondary leading-relaxed max-w-[600px]">
                     Designate the VPC network to manage your multicast group IP address space and reserve an internal range within it. <a href="#" className="text-[#3b78e7] hover:underline">Learn More ↗</a>
                   </p>
                   
                   <div className="flex flex-col gap-6 max-w-[500px]">
                     <div>
                       <TextInput value={adminNetwork} onChange={setAdminNetwork} label="Multicast Admin Network*" dropdown hasHelp placeholder="Select..." options={['default', 'multicast-admin-vpc']} />
                       <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-snug">
                         A name of the admin network that manages the multicast group IP address space.<br/>
                         <a href="#" className="text-[#3b78e7] hover:underline">Click to configure VPC</a>.
                       </div>
                     </div>
                     <div>
                       <TextInput value={internalRange} onChange={setInternalRange} label="Internal Range *" dropdown hasHelp placeholder="Select..." options={['10.0.0.0/8', '172.16.0.0/12', '192.168.1.0/24']} />
                       <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-snug">
                         Choose the internal ranges that will define the IP space for your multicast groups.<br/>
                         <a href="#" className="text-[#3b78e7] hover:underline">Click to configure internal ranges.</a>
                       </div>
                     </div>
                   </div>

                   <div className="mt-8">
                     <h2 className="text-[20px] text-google-text font-medium mb-[4px]">Network Connectivity Center Setup <span className="text-[#5f6368] font-normal">(optional)</span></h2>
                     <p className="text-[13px] text-google-text-secondary leading-relaxed mb-4">
                       Extend multicast across multiple VPCs using NCC hubs and spokes. <a href="#" className="text-[#3b78e7] hover:underline">Learn More ↗</a>
                     </p>
                     <button className="bg-white border border-[#dadce0] text-[#1a73e8] font-medium px-4 py-[6px] rounded max-w-[max-content] hover:bg-gray-50 flex items-center justify-center text-[13px]">
                       Configure NCC Hub
                     </button>
                   </div>

                   <div className="mt-8 pt-4">
                     <button 
                       disabled={!isInfraValid}
                       onClick={() => setActiveNav('domains')} 
                       className={`font-medium px-5 py-2 rounded max-w-[max-content] transition-colors text-[13px] ${isInfraValid ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                     >
                       Next: Define Resources
                     </button>
                   </div>
                </div>
              </div>
            )}
            
            {/* STEP 2: DOMAINS */}
            {activeNav === 'domains' && (
              <div className="flex flex-col relative pl-8 pb-10 pt-2">
                <div className="absolute left-[9px] top-6 bottom-0 w-[2px] bg-[#e0e0e0] -z-10" />

                {/* Sub-step 1: Select a Domain Type */}
                <div className="relative mb-8">
                  <StepMarker number={1} done={activeDomainSubStep > 0 || domainGroupCreated} />
                  <h2 
                    onClick={() => (activeDomainSubStep > 0 || domainGroupName !== '') && setActiveDomainSubStep(0)}
                    className={`text-[20px] text-google-text font-medium mb-6 mt-[-4px] ${(activeDomainSubStep > 0 || domainGroupName !== '') ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Choose between single domain vs. domain group
                  </h2>
                  
                  {activeDomainSubStep === 0 && (
                    <div className="flex flex-col gap-4 pl-1">
                      <label className="flex items-start gap-3 cursor-pointer" onClick={() => setDomainType('single')}>
                        <input type="radio" checked={domainType === 'single'} name="domainType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                        <div className="flex flex-col">
                          <span className="text-[14px] text-google-text">Single multicast domain</span>
                          <span className="text-[13px] text-[#5f6368]">Select if you only want to create a single multicast domain...</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer" onClick={() => setDomainType('group')}>
                        <input type="radio" checked={domainType === 'group'} name="domainType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                        <div className="flex flex-col">
                          <span className="text-[14px] text-google-text">Domain group</span>
                          <span className="text-[13px] text-[#5f6368]">Select if you want to create a domain group with 2 domains</span>
                        </div>
                      </label>
                      
                      {domainType === 'group' && (
                      <div className="ml-7 mt-2 mb-2 flex flex-col gap-5 max-w-[500px]">
                        <div className="flex flex-col gap-1">
                          <h3 className="text-[14px] font-bold text-google-text">Create a Domain Group</h3>
                          <p className="text-[13px] text-[#5f6368] leading-snug">
                            If you want to create a domain group, then you must complete this step before creating a domain. You can't add existing domains to a domain group later.
                          </p>
                        </div>
                        <TextInput value={domainGroupName} onChange={setDomainGroupName} label="Domain group name*" hasHelp />
                        <TextInput label="Description" />
                        
                        <div className="flex flex-col mt-2">
                          <div className="flex items-center gap-2 text-[14px] text-google-text mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                          <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                            + Add label
                          </div>
                        </div>

                        <div className="mt-1">
                          <button 
                             disabled={!isDomainGroupValid || domainGroupCreated}
                             onClick={() => setDomainGroupCreated(true)} 
                             className={`font-medium px-4 py-2 rounded text-[13px] ${isDomainGroupValid && !domainGroupCreated ? 'bg-[#1a73e8] text-white shadow-sm hover:shadow' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                          >
                            {domainGroupCreated ? 'Domain Group Created ✓' : 'Create Domain Group'}
                          </button>
                        </div>
                      </div>
                      )}

                      <div className="mt-2 text-[14px]">
                        <button 
                          disabled={!(domainType === 'single' || domainGroupCreated)}
                          onClick={() => setActiveDomainSubStep(1)} 
                          className={`font-medium px-5 py-[8px] rounded flex items-center justify-center transition-colors ${domainType === 'single' || domainGroupCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          Next: Create Domain
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sub-step 2: Create a Multicast Domain (Figma design node 3629:121044) */}
                <div className="relative mb-8">
                  <StepMarker number={2} done={domainCreated || activeDomainSubStep > 1} inactive={activeDomainSubStep < 1} />
                  <h2 
                    onClick={() => (activeDomainSubStep > 1 || domainCreated) && setActiveDomainSubStep(1)}
                    className={`text-[20px] font-medium mt-[-4px] ${activeDomainSubStep < 1 ? 'text-[#5f6368]' : 'text-google-text'} ${(activeDomainSubStep > 1 || domainCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Create Multicast Domain(s)
                  </h2>
                  
                  {activeDomainSubStep === 1 && (
                    <div className="flex flex-col gap-5 mt-4 max-w-[500px] pl-1">
                      <p className="text-[12px] text-[rgba(0,0,0,0.66)] leading-normal">
                        Multicast domain groups can have 2 domains. To configure only one, select the single domain option in the previous step.
                      </p>
                      
                      {domainType === 'single' ? (
                        <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                          <h3 className="text-[16px] font-medium text-google-text">New Domain</h3>
                          <TextInput value={domainName} onChange={setDomainName} label="Domain Name*" placeholder="Enter a unique domain name... e.g., my-domain" />
                          <TextInput value={domainDescription} onChange={setDomainDescription} label="Description" placeholder="Optional description" />
                          
                          <TextInput 
                            label="Multicast Admin Network*" 
                            value={adminNetwork || 'multicast-admin-vpc'} 
                            disabled 
                            hasHelp
                          />
                          <div className="text-[12px] text-[#5f6368] mt-[-12px] leading-snug">
                            The name of the multicast domain that you created previously
                          </div>

                          <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                            <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                            <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                              + Add label
                            </div>
                          </div>

                          <div className="flex flex-col gap-4 pt-2">
                            <h4 className="text-[14px] font-medium text-google-text">Connection Type</h4>
                            
                            <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setDomainConnType('same')}>
                              <input type="radio" checked={domainConnType === 'same'} name="domainConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                              <div className="flex flex-col">
                                <span className="text-[14px] text-google-text">Same VPC</span>
                                <span className="text-[12px] text-[#5f6368] leading-relaxed">Select if the source and receiver are located in the same Virtual Private Cloud (VPC).</span>
                              </div>
                            </label>

                            <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDomainConnType('different')}>
                              <input type="radio" checked={domainConnType === 'different'} name="domainConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                              <div className="flex flex-col w-full">
                                <span className="text-[14px] text-google-text">Different VPC</span>
                                <span className="text-[12px] text-[#5f6368] mb-4 leading-relaxed">Select if the source and receiver are located in on different Virtual Private Cloud (VPC). This setup is only available through Network Connectivity Center (NCC)</span>
                                
                                {domainConnType === 'different' && (
                                  <div className="flex flex-col gap-5 w-full">
                                    <div>
                                      <TextInput value={domainNccSpoke} onChange={setDomainNccSpoke} label="NCC Spoke Name*" placeholder="Select..." dropdown hasHelp options={['ncc-spoke-1', 'ncc-spoke-us-east']} />
                                      <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">A Name for the Spoke</div>
                                    </div>
                                    <div>
                                      <TextInput value={domainNccHub} onChange={setDomainNccHub} label="NCC Hub Name*" placeholder="Select..." dropdown hasHelp options={['ncc-hub-global', 'ncc-hub-regional']} />
                                      <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">Choose the region where this Multicast Domain Activation will be deployed.</div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </label>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-6 w-full">
                          {/* Domain 1 Form */}
                          <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                            <h3 className="text-[16px] font-medium text-google-text">Domain 1</h3>
                            <TextInput value={domainName} onChange={setDomainName} label="Domain Name*" placeholder="Enter a unique domain name... e.g., my-domain-1" />
                            <TextInput value={domainDescription} onChange={setDomainDescription} label="Description" placeholder="Optional description" />
                            
                            <TextInput 
                              label="Multicast Admin Network*" 
                              value={adminNetwork || 'multicast-admin-vpc'} 
                              disabled 
                              hasHelp
                            />
                            <div className="text-[12px] text-[#5f6368] mt-[-12px] leading-snug">
                              The name of the multicast domain that you created previously
                            </div>

                            <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                + Add label
                              </div>
                            </div>

                            <div className="flex flex-col gap-4 pt-2">
                              <h4 className="text-[14px] font-medium text-google-text">Connection Type</h4>
                              
                              <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setDomainConnType('same')}>
                                <input type="radio" checked={domainConnType === 'same'} name="domainConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                <div className="flex flex-col">
                                  <span className="text-[14px] text-google-text">Same VPC</span>
                                  <span className="text-[12px] text-[#5f6368] leading-relaxed">Select if the source and receiver are located in the same Virtual Private Cloud (VPC).</span>
                                </div>
                              </label>

                              <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDomainConnType('different')}>
                                <input type="radio" checked={domainConnType === 'different'} name="domainConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                <div className="flex flex-col w-full">
                                  <span className="text-[14px] text-google-text">Different VPC</span>
                                  <span className="text-[12px] text-[#5f6368] mb-4 leading-relaxed">Select if the source and receiver are located in on different Virtual Private Cloud (VPC). This setup is only available through Network Connectivity Center (NCC)</span>
                                  
                                  {domainConnType === 'different' && (
                                    <div className="flex flex-col gap-5 w-full">
                                      <div>
                                        <TextInput value={domainNccSpoke} onChange={setDomainNccSpoke} label="NCC Spoke Name*" placeholder="Select..." dropdown hasHelp options={['ncc-spoke-1', 'ncc-spoke-us-east']} />
                                        <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">A Name for the Spoke</div>
                                      </div>
                                      <div>
                                        <TextInput value={domainNccHub} onChange={setDomainNccHub} label="NCC Hub Name*" placeholder="Select..." dropdown hasHelp options={['ncc-hub-global', 'ncc-hub-regional']} />
                                        <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">Choose the region where this Multicast Domain Activation will be deployed.</div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </label>
                            </div>
                          </div>

                          {/* Domain 2 Form */}
                          <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                            <h3 className="text-[16px] font-medium text-google-text">Domain 2</h3>
                            <TextInput value={domain2Name} onChange={setDomain2Name} label="Domain Name*" placeholder="Enter a unique domain name... e.g., my-domain-2" />
                            <TextInput value={domain2Description} onChange={setDomain2Description} label="Description" placeholder="Optional description" />
                            
                            <TextInput 
                              label="Multicast Admin Network*" 
                              value={adminNetwork || 'multicast-admin-vpc'} 
                              disabled 
                              hasHelp
                            />
                            <div className="text-[12px] text-[#5f6368] mt-[-12px] leading-snug">
                              The name of the multicast domain that you created previously
                            </div>

                            <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                + Add label
                              </div>
                            </div>

                            {/* Sync connectivity checkbox */}
                            <div className="flex flex-col gap-2 mt-2">
                              <label className="flex items-start gap-3 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={syncConnectivity} 
                                  onChange={e => setSyncConnectivity(e.target.checked)} 
                                  className="mt-1 w-[18px] h-[18px] accent-[#1a73e8] border-gray-400 rounded-sm" 
                                />
                                <div className="flex flex-col">
                                  <span className="text-[14px] text-google-text font-medium">Sync connectivity settings</span>
                                  <span className="text-[12px] text-[#5f6368] leading-normal">If checked, connectivity settings for Domain 1 will be applied here.</span>
                                </div>
                              </label>
                            </div>

                            <div className={`flex flex-col gap-4 pt-2 relative ${syncConnectivity ? 'opacity-50' : ''}`}>
                              {syncConnectivity && (
                                <div className="absolute inset-0 z-10 cursor-not-allowed" title="Synced with Domain 1. Uncheck 'Sync connectivity settings' to edit." />
                              )}
                              <h4 className="text-[14px] font-medium text-google-text">Connection Type</h4>
                              
                              <label className="flex items-start gap-3 cursor-pointer group" onClick={() => !syncConnectivity && setDomain2ConnType('same')}>
                                <input type="radio" checked={syncConnectivity ? domainConnType === 'same' : domain2ConnType === 'same'} disabled={syncConnectivity} name="domain2ConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                <div className="flex flex-col">
                                  <span className="text-[14px] text-google-text">Same VPC</span>
                                  <span className="text-[12px] text-[#5f6368] leading-relaxed">Select if the source and receiver are located in the same Virtual Private Cloud (VPC).</span>
                                </div>
                              </label>

                              <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => !syncConnectivity && setDomain2ConnType('different')}>
                                <input type="radio" checked={syncConnectivity ? domainConnType === 'different' : domain2ConnType === 'different'} disabled={syncConnectivity} name="domain2ConnType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                <div className="flex flex-col w-full">
                                  <span className="text-[14px] text-google-text">Different VPC</span>
                                  <span className="text-[12px] text-[#5f6368] mb-4 leading-relaxed">Select if the source and receiver are located in on different Virtual Private Cloud (VPC). This setup is only available through Network Connectivity Center (NCC)</span>
                                  
                                  {((syncConnectivity ? domainConnType : domain2ConnType) === 'different') && (
                                    <div className="flex flex-col gap-5 w-full">
                                      <div>
                                        <TextInput value={syncConnectivity ? domainNccSpoke : domain2NccSpoke} onChange={setDomain2NccSpoke} disabled={syncConnectivity} label="NCC Spoke Name*" placeholder="Select..." dropdown hasHelp options={['ncc-spoke-1', 'ncc-spoke-us-east']} />
                                        <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">A Name for the Spoke</div>
                                      </div>
                                      <div>
                                        <TextInput value={syncConnectivity ? domainNccHub : domain2NccHub} onChange={setDomain2NccHub} disabled={syncConnectivity} label="NCC Hub Name*" placeholder="Select..." dropdown hasHelp options={['ncc-hub-global', 'ncc-hub-regional']} />
                                        <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">Choose the region where this Multicast Domain Activation will be deployed.</div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col gap-3 mt-2">
                        <button 
                           disabled={!isDomainNameValid || domainCreated}
                           onClick={handleCreateDomain} 
                           className={`font-medium px-5 py-2 rounded text-[13px] max-w-[200px] ${isDomainNameValid && !domainCreated ? 'bg-[#1a73e8] text-white shadow-sm hover:bg-blue-600' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          {domainCreated ? 'Domain Created ✓' : 'Create Domain'}
                        </button>
                        <button 
                           disabled={!domainCreated}
                           onClick={() => setActiveDomainSubStep(2)} 
                           className={`font-medium px-5 py-2.5 rounded text-[13px] max-w-[240px] flex justify-center items-center ${domainCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          Next : Create Group Range
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sub-step 3: Create Group Ranges */}
                <div className="relative">
                  <StepMarker number={3} done={groupRangeCreated || activeDomainSubStep > 2} inactive={activeDomainSubStep < 2} />
                  <h2 
                    onClick={() => (activeDomainSubStep > 2 || groupRangeCreated) && setActiveDomainSubStep(2)}
                    className={`text-[20px] font-medium mt-[-4px] ${activeDomainSubStep < 2 ? 'text-[#5f6368]' : 'text-google-text'} ${(activeDomainSubStep > 2 || groupRangeCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Create Group Range(s)
                  </h2>
                  
                  {activeDomainSubStep === 2 && (
                    <div className="flex flex-col gap-5 mt-4 max-w-[500px] pl-1">
                      {domainType === 'single' ? (
                        <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                          <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                            <span className="font-medium text-[15px]">New group range</span>
                            <span className="text-[18px] transform rotate-0 cursor-pointer">▴</span>
                          </div>
                          
                          <TextInput value={groupRangeName} onChange={setGroupRangeName} label="Group Range Name*" placeholder="A name for the multicast group range" />
                          <TextInput value={groupRangeDescription} onChange={setGroupRangeDescription} label="Description" placeholder="Optional description" />
                          
                          <TextInput 
                            label="Domain Name*" 
                            value={selectedGroupRangeDomain1} 
                            onChange={setSelectedGroupRangeDomain1}
                            dropdown
                            options={[domainName || 'domain1']}
                          />
                          <div className="text-[12px] text-[#5f6368] mt-[-12px]">
                            Select from the multicast domain(s) that you created previously
                          </div>

                          <TextInput 
                            label="Internal Range Name*" 
                            value={internalRange || 'reserved-internal-range1'} 
                            disabled 
                          />
                          <div className="text-[12px] text-[#5f6368] mt-[-12px]">
                            The reserved internal range for this multicast group. This must be one of the ranges defined in the Infrastructure & Access step.
                          </div>

                          <div 
                            onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                            className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 w-max hover:underline"
                          >
                            <span>{showAdvancedOptions ? '▴' : '▾'}</span> {showAdvancedOptions ? 'Hide' : 'Show'} advanced options
                          </div>

                          {showAdvancedOptions && (
                            <>
                              {/* Project access policy */}
                              <div className="flex flex-col gap-3 border-t border-[#dadce0] pt-4">
                                <h4 className="text-[14px] font-medium text-google-text">Project access policy</h4>
                                
                                <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setProjectAccessPolicy('allow')}>
                                  <input type="radio" checked={projectAccessPolicy === 'allow'} name="projectAccessPolicy" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                  <div className="flex flex-col">
                                    <span className="text-[14px] text-google-text">Allow all projects</span>
                                    <span className="text-[12px] text-[#5f6368] leading-normal">All projects with access to the multicast domain can use this range. In NCC star topologies, access is granted via the hub.</span>
                                  </div>
                                </label>

                                <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setProjectAccessPolicy('explicit')}>
                                  <input type="radio" checked={projectAccessPolicy === 'explicit'} name="projectAccessPolicy" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                  <div className="flex flex-col">
                                    <span className="text-[14px] text-google-text">Require explicit accept</span>
                                    <span className="text-[12px] text-[#5f6368] leading-normal">Restricts access to a multicast group range so that only projects explicitly authorized in a consumer accept list can activate consumer VPC networks for that range. The current project is added as a default.</span>
                                  </div>
                                </label>
                                
                                {projectAccessPolicy === 'explicit' && (
                                  <div className="pl-6 mt-2 flex flex-col gap-2">
                                    <TextInput value={consumerAcceptList} onChange={setConsumerAcceptList} label="Consumer accept list*" placeholder="project123" hasHelp />
                                    <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                      Enter list of multicast consumer projects that can use this multicast group range. You can specify up to 100 projects by the project ID or name.
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Distribution scope */}
                              <div className="flex flex-col gap-3 border-t border-[#dadce0] pt-4">
                                <h4 className="text-[14px] font-medium text-google-text">Distribution scope</h4>
                                <div className="bg-[#f8f9fa] border border-[#e0e0e0] rounded p-3 flex gap-2 items-start">
                                  <span className="text-black text-xs mt-0.5 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
                                  <div className="text-[12px] text-google-text leading-normal">
                                    This setting determines the physical location scope of multicast traffic and cannot be changed after the group range is created.
                                  </div>
                                </div>

                                <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setDistributionScope('regional')}>
                                  <input type="radio" checked={distributionScope === 'regional'} name="distributionScope" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                  <div className="flex flex-col">
                                    <span className="text-[14px] text-google-text">Regional</span>
                                    <span className="text-[12px] text-[#5f6368]">Multicast traffic can flow across all availability zones within the same region.</span>
                                  </div>
                                </label>

                                <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDistributionScope('single')}>
                                  <input type="radio" checked={distributionScope === 'single'} name="distributionScope" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                  <div className="flex flex-col">
                                    <span className="text-[14px] text-google-text">Single zone</span>
                                    <span className="text-[12px] text-[#5f6368]">Restricts all multicast traffic to a single specific availability zone.</span>
                                  </div>
                                </label>
                              </div>

                              {/* Group membership logging */}
                              <div className="flex flex-col gap-2 border-t border-[#dadce0] pt-4">
                                <h4 className="text-[14px] font-medium text-google-text">Group membership logging</h4>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input type="checkbox" checked={groupLoggingEnabled} onChange={e => setGroupLoggingEnabled(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                  <span className="text-[14px] text-google-text">Enabled logging</span>
                                </label>
                                
                                {groupLoggingEnabled && (
                                  <div className="pl-6 mt-2 flex flex-col gap-2 max-w-[200px]">
                                    <TextInput value={groupSampleRate} onChange={setGroupSampleRate} label="Sample rate*" placeholder="1" />
                                  </div>
                                )}
                              </div>
                            </>
                          )}

                          {/* Labels */}
                          <div className="flex flex-col mt-2 border-t border-[#dadce0] pt-4">
                            <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                            <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                              + Add label
                            </div>
                          </div>

                          <div className="flex justify-end mt-2 gap-4 text-[13px] font-medium">
                            <span className="text-[#1a73e8] cursor-pointer hover:underline">Cancel</span>
                            <span className="text-[#1a73e8] cursor-pointer hover:underline">Done</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-6 w-full">
                          {/* Group Range 1 Form */}
                          <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                            <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                              <span className="font-medium text-[15px]">New group range (Domain 1)</span>
                              <span className="text-[18px] transform rotate-0 cursor-pointer">▴</span>
                            </div>
                            
                            <TextInput value={groupRangeName} onChange={setGroupRangeName} label="Group Range Name*" placeholder="A name for the multicast group range" />
                            <TextInput value={groupRangeDescription} onChange={setGroupRangeDescription} label="Description" placeholder="Optional description" />
                            
                            <TextInput 
                              label="Domain Name*" 
                              value={selectedGroupRangeDomain1} 
                              onChange={setSelectedGroupRangeDomain1}
                              dropdown
                              options={[domainName || 'domain1', domain2Name || 'domain2']}
                            />

                            <TextInput 
                              label="Internal Range Name*" 
                              value={internalRange || 'reserved-internal-range1'} 
                              disabled 
                            />

                            <div 
                              onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                              className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 w-max hover:underline"
                            >
                              <span>{showAdvancedOptions ? '▴' : '▾'}</span> {showAdvancedOptions ? 'Hide' : 'Show'} advanced options
                            </div>

                            {showAdvancedOptions && (
                              <>
                                <div className="flex flex-col gap-3 border-t border-[#dadce0] pt-4">
                                  <h4 className="text-[14px] font-medium text-google-text">Project access policy</h4>
                                  <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setProjectAccessPolicy('allow')}>
                                    <input type="radio" checked={projectAccessPolicy === 'allow'} name="projectAccessPolicy" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Allow all projects</span>
                                      <span className="text-[12px] text-[#5f6368] leading-normal">All projects with access to the multicast domain can use this range.</span>
                                    </div>
                                  </label>
                                  <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setProjectAccessPolicy('explicit')}>
                                    <input type="radio" checked={projectAccessPolicy === 'explicit'} name="projectAccessPolicy" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Require explicit accept</span>
                                    </div>
                                  </label>
                                  {projectAccessPolicy === 'explicit' && (
                                    <div className="pl-6 mt-2 flex flex-col gap-2">
                                      <TextInput value={consumerAcceptList} onChange={setConsumerAcceptList} label="Consumer accept list*" placeholder="project123" hasHelp />
                                    </div>
                                  )}
                                </div>

                                <div className="flex flex-col gap-3 border-t border-[#dadce0] pt-4">
                                  <h4 className="text-[14px] font-medium text-google-text">Distribution scope</h4>
                                  <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setDistributionScope('regional')}>
                                    <input type="radio" checked={distributionScope === 'regional'} name="distributionScope" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Regional</span>
                                    </div>
                                  </label>
                                  <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setDistributionScope('single')}>
                                    <input type="radio" checked={distributionScope === 'single'} name="distributionScope" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Single zone</span>
                                    </div>
                                  </label>
                                </div>

                                <div className="flex flex-col gap-2 border-t border-[#dadce0] pt-4">
                                  <h4 className="text-[14px] font-medium text-google-text">Group membership logging</h4>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" checked={groupLoggingEnabled} onChange={e => setGroupLoggingEnabled(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                    <span className="text-[14px] text-google-text">Enabled logging</span>
                                  </label>
                                  {groupLoggingEnabled && (
                                    <div className="pl-6 mt-2 flex flex-col gap-2 max-w-[200px]">
                                      <TextInput value={groupSampleRate} onChange={setGroupSampleRate} label="Sample rate*" placeholder="1" />
                                    </div>
                                  )}
                                </div>
                              </>
                            )}

                            <div className="flex flex-col mt-2 border-t border-[#dadce0] pt-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                + Add label
                              </div>
                            </div>
                          </div>

                          {/* Group Range 2 Form */}
                          <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                            <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                              <span className="font-medium text-[15px]">New group range (Domain 2)</span>
                              <span className="text-[18px] transform rotate-0 cursor-pointer">▴</span>
                            </div>
                            
                            <TextInput value={groupRange2Name} onChange={setGroupRange2Name} label="Group Range Name*" placeholder="A name for the multicast group range" />
                            <TextInput value={groupRange2Description} onChange={setGroupRange2Description} label="Description" placeholder="Optional description" />
                            
                            <TextInput 
                              label="Domain Name*" 
                              value={selectedGroupRangeDomain2} 
                              onChange={setSelectedGroupRangeDomain2}
                              dropdown
                              options={[domainName || 'domain1', domain2Name || 'domain2']}
                            />

                            <TextInput 
                              label="Internal Range Name*" 
                              value={internalRange || 'reserved-internal-range1'} 
                              disabled 
                            />

                            <div 
                              onClick={() => setShowAdvancedOptions2(!showAdvancedOptions2)}
                              className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 w-max hover:underline"
                            >
                              <span>{showAdvancedOptions2 ? '▴' : '▾'}</span> {showAdvancedOptions2 ? 'Hide' : 'Show'} advanced options
                            </div>

                            {showAdvancedOptions2 && (
                              <>
                                {/* Project access policy (independent) */}
                                <div className="flex flex-col gap-3 border-t border-[#dadce0] pt-4">
                                  <h4 className="text-[14px] font-medium text-google-text">Project access policy</h4>
                                  <label className="flex items-start gap-3 cursor-pointer group" onClick={() => setProjectAccessPolicy2('allow')}>
                                    <input type="radio" checked={projectAccessPolicy2 === 'allow'} name="projectAccessPolicy2" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Allow all projects</span>
                                    </div>
                                  </label>
                                  <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => setProjectAccessPolicy2('explicit')}>
                                    <input type="radio" checked={projectAccessPolicy2 === 'explicit'} name="projectAccessPolicy2" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Require explicit accept</span>
                                    </div>
                                  </label>
                                  {projectAccessPolicy2 === 'explicit' && (
                                    <div className="pl-6 mt-2 flex flex-col gap-2">
                                      <TextInput value={consumerAcceptList2} onChange={setConsumerAcceptList2} label="Consumer accept list*" placeholder="project123" hasHelp />
                                    </div>
                                  )}
                                </div>

                                {/* Sync Settings checkbox */}
                                <div className="flex flex-col gap-2 border-t border-[#dadce0] pt-4">
                                  <label className="flex items-start gap-3 cursor-pointer">
                                    <input 
                                      type="checkbox" 
                                      checked={syncGroupRangeSettings} 
                                      onChange={e => setSyncGroupRangeSettings(e.target.checked)} 
                                      className="mt-1 w-[18px] h-[18px] accent-[#1a73e8] border-gray-400 rounded-sm" 
                                    />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text font-medium">Sync settings</span>
                                      <span className="text-[12px] text-[#5f6368] leading-normal">If checked, distribution scope, group membership settings for the first group range will be applied to this group range.</span>
                                    </div>
                                  </label>
                                </div>

                                {/* Distribution scope (conditional sync) */}
                                <div className={`flex flex-col gap-3 border-t border-[#dadce0] pt-4 relative ${syncGroupRangeSettings ? 'opacity-50' : ''}`}>
                                  {syncGroupRangeSettings && (
                                    <div className="absolute inset-0 z-10 cursor-not-allowed" title="Synced with Group Range 1. Uncheck 'Sync settings' to edit." />
                                  )}
                                  <h4 className="text-[14px] font-medium text-google-text">Distribution scope</h4>
                                  <label className="flex items-start gap-3 cursor-pointer group" onClick={() => !syncGroupRangeSettings && setDistributionScope2('regional')}>
                                    <input type="radio" checked={syncGroupRangeSettings ? distributionScope === 'regional' : distributionScope2 === 'regional'} disabled={syncGroupRangeSettings} name="distributionScope2" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Regional</span>
                                    </div>
                                  </label>
                                  <label className="flex items-start gap-3 cursor-pointer group mt-1" onClick={() => !syncGroupRangeSettings && setDistributionScope2('single')}>
                                    <input type="radio" checked={syncGroupRangeSettings ? distributionScope === 'single' : distributionScope2 === 'single'} disabled={syncGroupRangeSettings} name="distributionScope2" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                                    <div className="flex flex-col">
                                      <span className="text-[14px] text-google-text">Single zone</span>
                                    </div>
                                  </label>
                                </div>

                                {/* Group membership logging (conditional sync) */}
                                <div className={`flex flex-col gap-2 border-t border-[#dadce0] pt-4 relative ${syncGroupRangeSettings ? 'opacity-50' : ''}`}>
                                  {syncGroupRangeSettings && (
                                    <div className="absolute inset-0 z-10 cursor-not-allowed" title="Synced with Group Range 1. Uncheck 'Sync settings' to edit." />
                                  )}
                                  <h4 className="text-[14px] font-medium text-google-text">Group membership logging</h4>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" checked={syncGroupRangeSettings ? groupLoggingEnabled : groupLoggingEnabled2} disabled={syncGroupRangeSettings} onChange={e => !syncGroupRangeSettings && setGroupLoggingEnabled2(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                    <span className="text-[14px] text-google-text">Enabled logging</span>
                                  </label>
                                  {((syncGroupRangeSettings ? groupLoggingEnabled : groupLoggingEnabled2)) && (
                                    <div className="pl-6 mt-2 flex flex-col gap-2 max-w-[200px]">
                                      <TextInput value={syncGroupRangeSettings ? groupSampleRate : groupSampleRate2} onChange={setGroupSampleRate2} disabled={syncGroupRangeSettings} label="Sample rate*" placeholder="1" />
                                    </div>
                                  )}
                                </div>
                              </>
                            )}

                            <div className="flex flex-col mt-2 border-t border-[#dadce0] pt-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                + Add label
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col gap-3 mt-2">
                        <button 
                           disabled={!isGroupRangeValid || groupRangeCreated}
                           onClick={handleCreateGroupRange} 
                           className={`font-medium px-5 py-2.5 rounded text-[13px] max-w-[220px] ${isGroupRangeValid && !groupRangeCreated ? 'bg-[#1a73e8] text-white shadow-sm hover:bg-blue-600' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          {groupRangeCreated ? 'Group Range Created ✓' : 'Create Group Range(s)'}
                        </button>
                        <button 
                           disabled={!groupRangeCreated}
                           onClick={() => setActiveNav('activate')} 
                           className={`font-medium px-5 py-2.5 rounded text-[13px] max-w-[220px] flex justify-center items-center ${groupRangeCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          Next : Activate Services
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: ACTIVATE */}
            {activeNav === 'activate' && (
              <div className="flex flex-col relative pl-8 pb-10 pt-2">
                <div className="absolute left-[9px] top-6 bottom-0 w-[2px] bg-[#e0e0e0] -z-10" />

                <div className="relative mb-10">
                  <StepMarker number={1} done={activeSubStep > 0 || domainActivationCreated} />
                  <h2 
                    onClick={() => (activeSubStep > 0 || domainActivationCreated) && setActiveSubStep(0)}
                    className={`text-[18px] text-google-text font-medium mb-6 mt-[-3px] ${(activeSubStep > 0 || domainActivationCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Create Domain Activation
                  </h2>
                   {activeSubStep === 0 && domainType === 'single' && (
                     <div className="border border-[#e0e0e0] rounded-md bg-white">
                       <div className="px-4 py-3 flex items-center justify-between border-b border-[#e0e0e0]">
                         <div className="flex items-center gap-2">
                            <span className="text-[18px] transform -rotate-0">▾</span>
                            <span className="font-medium text-[15px]">New domain activations</span>
                         </div>
                         <span title="Minimum of 1 domain activation is required." className="text-[#9aa0a6] text-lg cursor-not-allowed">🗑</span>
                       </div>
                       
                       <div className="p-4 flex flex-col gap-6">
                         <div>
                           <TextInput value={domainActivationZone} onChange={setDomainActivationZone} label="Zone*" placeholder="Select the zone..." dropdown options={['us-central1-a', 'us-east1-b', 'europe-west1-d']} />
                           <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                             Select the zone within the chosen region. This determines the specific location for this activation and where it will interact with zonal resources.
                           </div>
                         </div>

                         <div>
                           <TextInput value={domainActivationName} onChange={setDomainActivationName} label="Domain Activation Name*" placeholder="Enter a unique name... e.g., my-activation-zone-a" />
                           <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                             Enter a unique name for this activation (e.g., my-activation-zone-a)
                           </div>
                         </div>

                         <TextInput value={domainActivationDescription} onChange={setDomainActivationDescription} label="Description" placeholder="" />

                         <div>
                           <TextInput label="Domain Name*" disabled value={domainName || 'domain 1'} />
                           <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                             The name of the domain to activate.
                           </div>
                         </div>

                         <div 
                           onClick={() => setShowActivationAdvanced(!showActivationAdvanced)}
                           className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 mt-2 w-max hover:underline"
                         >
                           <span>{showActivationAdvanced ? '▴' : '▾'}</span> {showActivationAdvanced ? 'Hide' : 'Show'} advanced options
                         </div>

                         {showActivationAdvanced && (
                           <div className="flex flex-col gap-5 mt-2 border-t border-[#e0e0e0] pt-4">
                             <div>
                               <TextInput value={activationEgress} onChange={setActivationEgress} label="Aggregate Egress Packets Per Second" placeholder="1,000,000" hasHelp />
                               <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                 Enter a value from 0 to 500,000,000 (500 million). The default value is 1000000 (1 million). This controls outbound multicast traffic capacity for the zone.
                               </div>
                             </div>
                             <div>
                               <TextInput value={activationIngress} onChange={setActivationIngress} label="Aggregate Ingress Packets Per Second" placeholder="e.g. 2,000,000" hasHelp />
                               <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                 Enter a value from 0 to 2000000 (2 million). This sets the total inbound multicast traffic limit across all producers in the activation.
                               </div>
                             </div>
                             <div>
                               <TextInput value={activationPacketSize} onChange={setActivationPacketSize} label="Average Packet Size" placeholder="e.g. 1500" hasHelp />
                               <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                 Average packet size in bytes (64 to 1500). Used to optimize internal buffer allocation and resource scaling.
                               </div>
                             </div>
                             <div>
                               <TextInput value={activationMaxGroupIngress} onChange={setActivationMaxGroupIngress} label="Max Per Group Ingress Packets Per Second" placeholder="e.g. 100,000" hasHelp />
                               <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                 Specify the highest expected traffic rate for any single multicast group to help provision appropriate zonal bandwidth.
                               </div>
                             </div>
                             <div>
                               <TextInput value={activationMaxSubscribers} onChange={setActivationMaxSubscribers} label="Max Per Group Subscribers" placeholder="e.g. 250" hasHelp />
                               <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                                 Expected maximum number of client subscriptions for any single group (1 to 500). Helps determine the scale of multicast replication infrastructure.
                               </div>
                             </div>

                             <div className="flex flex-col mt-2">
                               <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                               <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                 + Add label
                               </div>
                             </div>
                           </div>
                         )}

                         <div className="flex justify-end mt-4 text-[13px] font-medium">
                           <span className="text-[#1a73e8] cursor-pointer hover:underline">Done</span>
                         </div>
                       </div>
                     </div>
                   )}

                   {activeSubStep === 0 && domainType === 'group' && (
                     <div className="flex flex-col gap-6 w-full">
                       <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                         {/* Shared Zone at the top */}
                         <div className="mb-2">
                           <TextInput value={domainActivationZone} onChange={setDomainActivationZone} label="Zone*" placeholder="Select the zone..." dropdown options={['us-central1-a', 'us-east1-b', 'europe-west1-d']} />
                           <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">
                             Select the zone within the chosen region. This determines the specific location for this activation and where it will interact with zonal resources.
                           </div>
                         </div>

                         {/* Domain 1 Activation Form */}
                         <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                           <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                             <span className="font-medium text-[15px]">Domain Activation 1</span>
                           </div>
                           
                           <div className="flex flex-col gap-6">
                             <div>
                               <TextInput value={domainActivationName} onChange={setDomainActivationName} label="Domain Activation Name*" placeholder="Enter a unique name... e.g., my-activation-zone-a" />
                             </div>
                             <TextInput value={domainActivationDescription} onChange={setDomainActivationDescription} label="Description" />
                             <div>
                               <TextInput label="Domain Name*" disabled value={domainName || 'domain1'} />
                             </div>

                             <div 
                               onClick={() => setShowActivationAdvanced(!showActivationAdvanced)}
                               className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 mt-2 w-max hover:underline"
                             >
                               <span>{showActivationAdvanced ? '▴' : '▾'}</span> {showActivationAdvanced ? 'Hide' : 'Show'} advanced options
                             </div>

                             {showActivationAdvanced && (
                               <div className="flex flex-col gap-5 mt-2 border-t border-[#dadce0] pt-4">
                                 {/* Disable placement policy checkbox */}
                                 <label className="flex items-start gap-3 cursor-pointer">
                                   <input 
                                     type="checkbox" 
                                     checked={disablePlacementPolicy} 
                                     onChange={e => setDisablePlacementPolicy(e.target.checked)} 
                                     className="mt-1 w-[18px] h-[18px] accent-[#1a73e8] border-gray-400 rounded-sm" 
                                   />
                                   <div className="flex flex-col">
                                     <span className="text-[14px] text-google-text font-medium">Disable placement policy creation</span>
                                     <span className="text-[12px] text-[#5f6368] leading-normal">Google Cloud automatically creates compact placement policies to reduce latency. Check if you want to bypass automatic creation.</span>
                                   </div>
                                 </label>

                                 <TextInput value={activationEgress} onChange={setActivationEgress} label="Aggregate Egress Packets Per Second" placeholder="1,000,000" hasHelp />
                                 <TextInput value={activationIngress} onChange={setActivationIngress} label="Aggregate Ingress Packets Per Second" placeholder="e.g. 2,000,000" hasHelp />
                                 <TextInput value={activationPacketSize} onChange={setActivationPacketSize} label="Average Packet Size" placeholder="e.g. 1500" hasHelp />
                                 <TextInput value={activationMaxGroupIngress} onChange={setActivationMaxGroupIngress} label="Max Per Group Ingress Packets Per Second" placeholder="e.g. 100,000" hasHelp />
                                 <TextInput value={activationMaxSubscribers} onChange={setActivationMaxSubscribers} label="Max Per Group Subscribers" placeholder="e.g. 250" hasHelp />
                                 
                                 <div className="flex flex-col mt-2 border-t border-[#dadce0] pt-4">
                                   <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                                   <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                     + Add label
                                   </div>
                                 </div>
                               </div>
                             )}
                           </div>
                         </div>

                         {/* Domain 2 Activation Form */}
                         <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                           <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                             <span className="font-medium text-[15px]">Domain Activation 2</span>
                           </div>
                           
                           <div className="flex flex-col gap-6">
                             <div>
                               <TextInput value={domainActivation2Name} onChange={setDomainActivation2Name} label="Domain Activation Name*" placeholder="Enter a unique name... e.g., my-activation-zone-b" />
                             </div>
                             <TextInput value={domainActivation2Description} onChange={setDomainActivation2Description} label="Description" />
                             <div>
                               <TextInput label="Domain Name*" disabled value={domain2Name || 'domain2'} />
                             </div>

                             <div 
                               onClick={() => setShowActivationAdvanced2(!showActivationAdvanced2)}
                               className="text-[#1a73e8] text-[13px] font-medium cursor-pointer flex items-center gap-1 mt-2 w-max hover:underline"
                             >
                               <span>{showActivationAdvanced2 ? '▴' : '▾'}</span> {showActivationAdvanced2 ? 'Hide' : 'Show'} advanced options
                             </div>

                             {showActivationAdvanced2 && (
                               <div className="flex flex-col gap-5 mt-2 border-t border-[#dadce0] pt-4">
                                 {/* Sync Settings (Moved inside advanced options) */}
                                 <div className="flex flex-col gap-2 mb-2">
                                   <label className="flex items-start gap-3 cursor-pointer">
                                     <input 
                                       type="checkbox" 
                                       checked={syncActivationSettings} 
                                       onChange={e => setSyncActivationSettings(e.target.checked)} 
                                       className="mt-1 w-[18px] h-[18px] accent-[#1a73e8] border-gray-400 rounded-sm" 
                                     />
                                     <div className="flex flex-col">
                                       <span className="text-[14px] text-google-text font-medium">Sync advanced settings</span>
                                       <span className="text-[12px] text-[#5f6368] leading-normal">Sync advanced settings with Domain Activation 1</span>
                                     </div>
                                   </label>
                                 </div>

                                 <div className={"flex flex-col gap-5 relative w-full " + (syncActivationSettings ? "opacity-50" : "")}>
                                   {syncActivationSettings && (
                                     <div className="absolute inset-0 z-10 cursor-not-allowed" title="Synced with Domain Activation 1. Uncheck 'Sync advanced settings' to edit." />
                                   )}
                                   {/* Disable placement policy checkbox for Domain 2 */}
                                   <label className="flex items-start gap-3 cursor-pointer">
                                     <input 
                                       type="checkbox" 
                                       checked={syncActivationSettings ? disablePlacementPolicy : disablePlacementPolicy2} 
                                       disabled={syncActivationSettings}
                                       onChange={e => !syncActivationSettings && setDisablePlacementPolicy2(e.target.checked)} 
                                       className="mt-1 w-[18px] h-[18px] accent-[#1a73e8] border-gray-400 rounded-sm" 
                                     />
                                     <div className="flex flex-col">
                                       <span className="text-[14px] text-google-text font-medium">Disable placement policy creation</span>
                                       <span className="text-[12px] text-[#5f6368] leading-normal">Google Cloud automatically creates compact placement policies to reduce latency.</span>
                                     </div>
                                   </label>

                                   <TextInput value={syncActivationSettings ? activationEgress : activation2Egress} onChange={setActivation2Egress} disabled={syncActivationSettings} label="Aggregate Egress Packets Per Second" placeholder="1,000,000" hasHelp />
                                   <TextInput value={syncActivationSettings ? activationIngress : activation2Ingress} onChange={setActivation2Ingress} disabled={syncActivationSettings} label="Aggregate Ingress Packets Per Second" placeholder="e.g. 2,000,000" hasHelp />
                                   <TextInput value={syncActivationSettings ? activationPacketSize : activation2PacketSize} onChange={setActivation2PacketSize} disabled={syncActivationSettings} label="Average Packet Size" placeholder="e.g. 1500" hasHelp />
                                   <TextInput value={syncActivationSettings ? activationMaxGroupIngress : activation2MaxGroupIngress} onChange={setActivation2MaxGroupIngress} disabled={syncActivationSettings} label="Max Per Group Ingress Packets Per Second" placeholder="e.g. 100,000" hasHelp />
                                   <TextInput value={syncActivationSettings ? activationMaxSubscribers : activation2MaxSubscribers} onChange={setActivation2MaxSubscribers} disabled={syncActivationSettings} label="Max Per Group Subscribers" placeholder="e.g. 250" hasHelp />
                                   
                                   <div className="flex flex-col mt-2 border-t border-[#dadce0] pt-4">
                                     <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                                     <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                       + Add label
                                     </div>
                                   </div>
                                 </div>
                               </div>
                             )}
                           </div>
                         </div>
                       </div>
                     </div>
                   )}


                  {activeSubStep === 0 && (
                    <div className="mt-4 flex flex-col gap-6">
                      <div className="border border-[#e0e0e0] rounded px-4 py-3 text-[#3b78e7] font-medium cursor-pointer hover:bg-blue-50/50">
                        Add Domain Activation
                      </div>

                      <div className="bg-[#edeff3] border border-[#e0e0e0] rounded p-4 flex gap-3 items-start">
                        <span className="text-black text-sm mt-0.5 font-bold bg-[#e0e0e0] rounded-full w-4 h-4 flex items-center justify-center shrink-0">i</span>
                        <div className="flex flex-col gap-1 text-[13px] text-google-text leading-relaxed">
                          <strong>Activation can take 10~40 minutes.</strong>
                          <span>
                            This process must complete before you can proceed. Do not refresh or navigate away from this page once you click "Create," as it will interrupt the setup sequence. While you wait, learn more about <a href="#" className="text-[#0c67df] hover:underline font-medium inline-flex items-center gap-0.5">Group Range Activation ↗</a>
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 mt-2">
                        {domainActivationActivating ? (
                          <div className="flex items-center gap-3 text-[14px] text-google-text my-2">
                            <svg className="animate-spin h-5 w-5 text-blue-600 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Activating... (elapsed time: {elapsedTime} sec)</span>
                          </div>
                        ) : !domainActivationCreated ? (
                          <button 
                             disabled={!isDomainActivationValid}
                             onClick={handleCreateActivation} 
                             className={`font-medium px-5 py-2 rounded max-w-[260px] flex items-center justify-center gap-2 transition-all ${isDomainActivationValid ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                          >
                            Create Domain Activation
                          </button>
                        ) : (
                          <div className="text-green-600 font-medium my-2">
                            Domain Activation Created ✓
                          </div>
                        )}
                        <button 
                          disabled={!domainActivationCreated || domainActivationActivating}
                          onClick={handleNextGroupRange} 
                          className={`font-medium px-5 py-2.5 rounded max-w-[240px] flex items-center justify-center ${domainActivationCreated && !domainActivationActivating ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          Next : Group Range Activation
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative">
                  <StepMarker number={2} done={false} inactive={activeSubStep === 0} />
                  <h2 
                    onClick={() => (activeSubStep > 1 || groupRangesCreated) && setActiveSubStep(1)}
                    className={`text-[18px] font-medium mb-6 mt-[-3px] ${activeSubStep === 0 ? 'text-[#5f6368]' : 'text-google-text'} ${(activeSubStep > 1 || groupRangesCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Create Group Range Activation
                  </h2>
                  
                  {activeSubStep === 1 && (
                    <div className="flex flex-col gap-6">
                      {domainType === 'single' ? (
                      <div className="border border-[#e0e0e0] rounded-md bg-white p-4">
                        <div className="flex items-center justify-between mb-6 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <span className="text-[18px] transform -rotate-0">▾</span>
                            <span className="font-medium text-[15px]">New group range activation</span>
                          </div>
                          <span title="Minimum of 1 group range activation is required." className="text-[#9aa0a6] text-lg cursor-not-allowed">🗑</span>
                        </div>

                        <div className="flex flex-col gap-5">
                           <TextInput value={groupRangeActivationName} onChange={setGroupRangeActivationName} label="Group Range Activation Name*" placeholder="A name for the multicast group range activation." hasHelp />
                           <TextInput label="Description" placeholder="" />
                           
                           <TextInput value={domainActivationName || 'activation-zone-a'} disabled label="Domain Activation Name*" />
                           <div className="text-[12px] text-[#5f6368] mt-[-12px]">Select the domain activation that you created previously.</div>
                           
                           <TextInput value={groupRangeName || 'group-range-1'} disabled label="Group Range*" />
                           <div className="text-[12px] text-[#5f6368] mt-[-12px]">Select the multicast group range you created previously.</div>
                           
                           <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                             <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                             <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                               + Add label
                             </div>
                           </div>

                           {/* Logging */}
                           <div className="flex flex-col gap-2 mt-2">
                             <h4 className="text-[14px] font-medium text-google-text">Logging</h4>
                             <label className="flex items-center gap-2 cursor-pointer">
                               <input type="checkbox" checked={groupRangeLogging} onChange={e => setGroupRangeLogging(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                               <span className="text-[14px] text-google-text">Enable group membership event logging</span>
                             </label>
                           </div>

                           <div className="flex justify-end mt-4 gap-4 text-[13px] font-medium">
                             <span className="text-[#1a73e8] cursor-pointer hover:underline">Cancel</span>
                             <span className="text-[#1a73e8] cursor-pointer hover:underline">Done</span>
                           </div>
                        </div>
                      </div>
                     ) : (
                      <div className="flex flex-col gap-6 w-full">
                        {/* Group Range 1 Activation Form */}
                        <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                          <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                            <span className="font-medium text-[15px]">Group Range 1 Activation</span>
                          </div>
                          
                          <div className="flex flex-col gap-5">
                            <TextInput value={groupRangeActivationName} onChange={setGroupRangeActivationName} label="Group Range Activation Name*" placeholder="A name for the multicast group range activation." hasHelp />
                            <TextInput label="Description" />
                            
                            <div>
                              <TextInput 
                                value={selectedDomainAct1} 
                                onChange={setSelectedDomainAct1} 
                                label="Domain Activation Name*" 
                                placeholder="Select domain activation..." 
                                dropdown 
                                options={[domainActivationName || 'domain1-zone-activation', domainActivation2Name || 'domain2-zone-activation']} 
                              />
                              <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">Select the domain activation that you created previously.</div>
                            </div>
                            
                            <div>
                              <TextInput 
                                value={selectedGroupRange1} 
                                onChange={setSelectedGroupRange1} 
                                label="Group Range*" 
                                placeholder="Select group range..." 
                                dropdown 
                                options={[groupRangeName || 'group-range-1', groupRange2Name || 'group-range-2']} 
                              />
                              <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">Select the multicast group range you created previously.</div>
                            </div>
                            
                            <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                  + Add label
                              </div>
                            </div>

                            <div className="flex flex-col gap-2 mt-2">
                              <h4 className="text-[14px] font-medium text-google-text">Logging</h4>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={groupRangeLogging} onChange={e => setGroupRangeLogging(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                <span className="text-[14px] text-google-text">Enable group membership event logging</span>
                              </label>
                            </div>
                          </div>
                        </div>

                        {/* Group Range 2 Activation Form */}
                        <div className="border border-[#dadce0] rounded-lg p-5 flex flex-col gap-5 bg-white">
                          <div className="flex items-center justify-between mb-2 border-b border-[#dadce0] pb-2">
                            <span className="font-medium text-[15px]">Group Range 2 Activation</span>
                          </div>
                          
                          <div className="flex flex-col gap-5">
                            <TextInput value={groupRangeActivation2Name} onChange={setGroupRangeActivation2Name} label="Group Range Activation Name*" placeholder="A name for the multicast group range activation." hasHelp />
                            <TextInput label="Description" />
                            
                            <div>
                              <TextInput 
                                value={selectedDomainAct2} 
                                onChange={setSelectedDomainAct2} 
                                label="Domain Activation Name*" 
                                placeholder="Select domain activation..." 
                                dropdown 
                                options={[domainActivationName || 'domain1-zone-activation', domainActivation2Name || 'domain2-zone-activation']} 
                              />
                              <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">Select the domain activation that you created previously.</div>
                            </div>
                            
                            <div>
                              <TextInput 
                                value={selectedGroupRange2} 
                                onChange={setSelectedGroupRange2} 
                                label="Group Range*" 
                                placeholder="Select group range..." 
                                dropdown 
                                options={[groupRangeName || 'group-range-1', groupRange2Name || 'group-range-2']} 
                              />
                              <div className="text-[12px] text-[#5f6368] mt-1 leading-normal">Select the multicast group range you created previously.</div>
                            </div>
                            
                            <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                              <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                              <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                                  + Add label
                              </div>
                            </div>

                            {/* Logging (Independent, no sync settings) */}
                            <div className="flex flex-col gap-2 mt-2">
                              <h4 className="text-[14px] font-medium text-google-text">Logging</h4>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={groupRange2Logging} onChange={e => setGroupRange2Logging(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                <span className="text-[14px] text-google-text">Enable group membership event logging</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                     )}

                      <div className="border border-[#e0e0e0] rounded px-4 py-3 text-[#3b78e7] font-medium cursor-pointer hover:bg-blue-50/50">
                        Add Group Range Activation
                      </div>
                      
                      <div className="flex flex-col gap-4 mt-2 mb-10">
                        <button 
                           disabled={!isGroupRangeActivationValid || groupRangesCreated}
                           onClick={handleActivateGroupRanges} 
                           className={`font-medium px-5 py-2 rounded max-w-[220px] hover:shadow ${isGroupRangeActivationValid && !groupRangesCreated ? 'bg-[#1a73e8] text-white shadow-sm' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          {groupRangesCreated ? 'Group Ranges Activated ✓' : 'Activate Group Ranges'}
                        </button>
                        {role === 'admin_producer' && (
                          <button 
                             disabled={!groupRangesCreated}
                             onClick={handleGoToProducer}
                             className={`font-medium px-5 py-2.5 rounded max-w-[220px] flex items-center justify-center ${groupRangesCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                          >
                            Next: Producer setup
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

              </>
            )}

            {/* STEP 4: PRODUCER */}
            {(userRole === 'admin_producer' || userRole === 'producer' || userRole === 'consumer') && activeNav === 'producer' && (
              <div className="flex flex-col relative pl-8 pb-10 pt-2">
                <div className="absolute left-[9px] top-6 bottom-0 w-[2px] bg-[#e0e0e0] -z-10" />

                <div className="relative mb-10">
                  <StepMarker number={1} done={producerAssocCreated || activeProducerStep > 0} />
                  <h2 
                    onClick={() => (activeProducerStep > 0 || producerAssocCreated) && setActiveProducerStep(0)}
                    className={`text-[18px] text-google-text font-medium mb-6 mt-[-3px] ${(activeProducerStep > 0 || producerAssocCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    {prefix} Network Association
                  </h2>

                  {activeProducerStep === 0 && (
                  <div className="flex flex-col gap-6">
                    <div className="border border-[#e0e0e0] rounded-md bg-white p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-[18px] transform -rotate-0">▾</span>
                          <span className="font-medium text-[15px]">New {prefixLower} network association</span>
                        </div>
                        <span title={`Minimum of 1 ${prefixLower} network association is required.`} className="text-[#9aa0a6] text-lg cursor-not-allowed">🗑</span>
                      </div>

                      <div className="flex flex-col gap-5">
                         <TextInput value={producerAssocName} onChange={setProducerAssocName} label={`${prefix} Association Name*`} hasHelp />
                         <TextInput label="Description" />

                         <div className="flex flex-col gap-2 mt-2">
                            <span className="text-[14px] font-medium">Connection Type</span>
                            <label className="flex items-start gap-3 cursor-pointer" onClick={() => setConnType('same')}>
                              <input type="radio" checked={connType==='same'} name="connType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                              <div className="flex flex-col">
                                <span className="text-[14px] text-google-text">Same VPC</span>
                                <span className="text-[13px] text-[#5f6368]">Source and receiver are in the same VPC. No additional NCC setup required.</span>
                              </div>
                            </label>

                            <label className="flex items-start gap-3 cursor-pointer mt-2" onClick={() => setConnType('different')}>
                              <input type="radio" checked={connType==='different'} name="connType" className="mt-1 w-[18px] h-[18px] accent-[#1a73e8]" readOnly />
                              <div className="flex flex-col w-full">
                                <span className="text-[14px] text-google-text">Different VPC</span>
                                <span className="text-[13px] text-[#5f6368] mb-4">Source and receiver are in different VPCs. Select the NCC Spoke associated with your producer network</span>
                                
                                {connType === 'different' && (
                                <div className="flex flex-col gap-5 max-w-[500px]">
                                  <div>
                                    <TextInput value={producerVpc} onChange={setProducerVpc} label="Multicast Producer Network*" dropdown hasHelp placeholder="Select..." options={['producer-vpc-1', 'producer-vpc-2']} />
                                    <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The VPC network where your multicast producers are hosted.</div>
                                  </div>
                                  <div>
                                    <TextInput value={nccSpoke} onChange={setNccSpoke} label="NCC Spoke Name*" dropdown hasHelp placeholder="Select..." options={['ncc-spoke-1', 'ncc-spoke-us-east']} />
                                    <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The spoke that connects your producer network to the Network Connectivity Center hub.</div>
                                  </div>
                                  <div>
                                    <TextInput value={nccHub} onChange={setNccHub} label="NCC Hub Name*" dropdown hasHelp placeholder="Select..." options={['ncc-hub-global', 'ncc-hub-regional']} />
                                    <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">The name of the NCC hub that was created by the multicast administrator.</div>
                                  </div>
                                </div>
                                )}
                              </div>
                            </label>
                         </div>

                         <div className="mt-2 max-w-[500px]">
                           <TextInput value={assocDomainActivationRef} onChange={setAssocDomainActivationRef} label="Domain Activation Name*" dropdown hasHelp placeholder="Select..." options={['domain1-zone-activation (Zone: us-central)', 'domain2-zone-activation (Zone: us-east)']} />
                           <div className="text-[12px] text-[#5f6368] mt-1 ml-1 leading-tight">Select the specific activation instance within the admin project.</div>
                         </div>
                         
                         <div className="flex justify-end mt-2 gap-4">
                           <span className="text-[#1a73e8] font-medium cursor-pointer">Cancel</span>
                           <span className="text-[#1a73e8] font-medium cursor-pointer">Done</span>
                         </div>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-col gap-6">
                      <div className="border border-[#e0e0e0] rounded px-4 py-3 text-[#1a73e8] font-medium cursor-pointer hover:bg-blue-50/50">
                        Add {prefix} Association
                      </div>

                      <div className="flex flex-col gap-4 mt-2 mb-8">
                        <button 
                           disabled={!isProducerAssocValid || producerAssocCreated}
                           onClick={handleCreateProducerAssoc} 
                           className={`font-medium px-5 py-2 rounded max-w-[280px] shadow-sm ${isProducerAssocValid && !producerAssocCreated ? 'bg-[#1a73e8] text-white hover:shadow' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          {producerAssocCreated ? `${prefix} Association Created ✓` : `Create ${prefix} Association`}
                        </button>
                        <button 
                           disabled={!producerAssocCreated}
                           onClick={handleNextGroupProducer}
                           className={`font-medium px-5 py-2.5 rounded max-w-[280px] flex justify-center items-center text-[14px] ${producerAssocCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                        >
                          Next: Group {prefix} Activation
                        </button>
                      </div>
                    </div>
                  </div>
                  )}
                </div>

                <div className="relative mb-10">
                  <StepMarker number={2} done={groupProducerCreated || activeProducerStep > 1} inactive={activeProducerStep === 0} />
                  <h2 
                    onClick={() => (activeProducerStep > 1 || groupProducerCreated) && setActiveProducerStep(1)}
                    className={`text-[18px] font-medium mb-6 mt-[-3px] ${activeProducerStep === 0 ? 'text-[#5f6368]' : 'text-google-text'} ${(activeProducerStep > 1 || groupProducerCreated) ? 'cursor-pointer hover:underline text-google-blue' : ''}`}
                  >
                    Group {prefix} Activation
                  </h2>
                  
                  {activeProducerStep === 1 && (
                    <div className="flex flex-col gap-6">
                      <div className="border border-[#e0e0e0] rounded-md bg-white p-4">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-2">
                            <span className="text-[18px] transform -rotate-0">▾</span>
                            <span className="font-medium text-[15px]">New Group {prefix} Activation</span>
                          </div>
                          <span title={`Minimum of 1 group ${prefixLower} activation is required.`} className="text-[#9aa0a6] text-lg cursor-not-allowed">🗑</span>
                        </div>

                        <div className="flex flex-col gap-5">
                           <TextInput value={groupProducerActName} onChange={setGroupProducerActName} label={`Group ${prefix} Activation Name*`} placeholder={`A name for the multicast group ${prefixLower} activation.`} />
                           <TextInput value={groupProducerActDescription} onChange={setGroupProducerActDescription} label="Description" />
                           
                           <TextInput label={`${prefix} Association Name*`} disabled value={producerAssocName || 'producer-association1'} />
                           <div className="text-[12px] text-[#5f6368] mt-[-12px]">The name of the multicast {prefixLower} association that you created previously</div>
                           
                           <TextInput label="Zone*" disabled value={domainActivationZone || 'us-central1-a'} />
                           <div className="text-[12px] text-[#5f6368] mt-[-12px]">A zone in which to activate the multicast {prefixLower} network. The corresponding multicast {prefixLower} association and multicast group range activation must also exist in the zone.</div>
                           
                           <TextInput value={groupProducerRange} onChange={setGroupProducerRange} label="Group Range Activation Name*" placeholder="Select..." dropdown hasHelp options={['group-range-activation-1', 'group-range-activation-2']} />
                           <div className="text-[12px] text-[#5f6368] mt-[-12px]">The specific multicast group range (IP block) to be enabled for this association.</div>

                           <div className="flex flex-col mt-2 border-b border-[#dadce0] pb-4">
                             <div className="flex items-center gap-2 text-[14px] font-medium mb-3">Labels <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px]">?</span></div>
                             <div className="border border-[#dadce0] rounded px-3 py-1.5 w-max text-[#1a73e8] font-medium text-[13px] hover:bg-blue-50 cursor-pointer text-center bg-white">
                               + Add label
                             </div>
                           </div>

                           {userRole === 'consumer' && (
                             <div className="flex flex-col gap-2 mt-2">
                               <h4 className="text-[14px] font-medium text-google-text">Logging</h4>
                               <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="checkbox" checked={groupRangeLogging} onChange={e => setGroupRangeLogging(e.target.checked)} className="w-[18px] h-[18px] border-gray-400 rounded-sm accent-[#1a73e8]" />
                                 <span className="text-[14px] text-google-text">Enable group membership event logging</span>
                               </label>
                             </div>
                           )}

                           <div className="flex justify-end mt-4 gap-4">
                             <span className="text-[#3b78e7] font-medium cursor-pointer">Cancel</span>
                             <span className="text-[#3b78e7] font-medium cursor-pointer">Done</span>
                           </div>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-col gap-6">
                        <div className="border border-[#e0e0e0] rounded px-4 py-3 text-[#3b78e7] font-medium cursor-pointer hover:bg-blue-50/50">
                          Add Group {prefix} Activation
                        </div>

                        <div className="flex flex-col gap-4 mt-2">
                          <button 
                             disabled={!isGroupProducerValid || groupProducerCreated}
                             onClick={handleCreateGroupProducerAct} 
                             className={`font-medium px-5 py-2 rounded max-w-[280px] shadow-sm ${isGroupProducerValid && !groupProducerCreated ? 'bg-[#1a73e8] text-white hover:shadow' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                          >
                            {groupProducerCreated ? `Group ${prefix} Created ✓` : `Create Group ${prefix} Activation`}
                          </button>
                          <button 
                             disabled={!groupProducerCreated}
                             onClick={() => setActiveProducerStep(2)} 
                             className={`font-medium px-5 py-2.5 rounded max-w-[280px] flex justify-center items-center text-[14px] ${groupProducerCreated ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'}`}
                          >
                            Next: VMs & Security
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="relative">
                  <StepMarker number={3} done={false} inactive={activeProducerStep < 2} />
                  <h2 className={`text-[18px] font-medium mt-[-3px] ${activeProducerStep < 2 ? 'text-[#5f6368]' : 'text-google-text'}`}>
                    VMs & Security
                  </h2>

                  {activeProducerStep === 2 && (
                    <div className="flex flex-col gap-8 mt-6 pb-12 pl-1">
                      {/* Consumer / Producer VMs */}
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[16px] font-medium text-google-text">{prefix} VMs</h3>
                        <p className="text-[13px] text-[#5f6368] leading-relaxed max-w-[600px]">
                          {userRole === 'consumer' ? (
                            <>
                              Consumer VMs are standard Compute Engine instances that subscribe to and receive your multicast streams. Ensure they have IGMP query enabled on their network interface, are configured to use IGMPv2 in the guest OS, and have firewall rules allowing ingress traffic for both the multicast stream and IGMP queries. <a href="#" className="text-[#1a73e8] hover:underline">Learn More ↗</a>
                            </>
                          ) : (
                            <>
                              Producer VMs are standard GCE instances that send your multicast streams. Ensure they are in a multicast-enabled VPC/subnet and have egress firewall rules allowing the stream. <a href="#" className="text-[#1a73e8] hover:underline">Learn More ↗</a>
                            </>
                          )}
                        </p>
                        <button className="bg-white border border-[#dadce0] text-[#1a73e8] font-medium px-4 py-2 rounded max-w-[max-content] hover:bg-gray-50 text-[13px] transition-colors mt-1 shadow-sm">
                          Configure VMs
                        </button>
                      </div>

                      {/* Firewall Rules */}
                      <div className="flex flex-col gap-3 mt-2">
                        <h3 className="text-[16px] font-medium text-google-text">Firewall Rules</h3>
                        <p className="text-[13px] text-[#5f6368] leading-relaxed max-w-[600px]">
                          Firewall rules control incoming or outgoing traffic to an instance. By default incoming traffic from outside your network is blocked. <a href="#" className="text-[#1a73e8] hover:underline">Learn More ↗</a>
                        </p>
                        <button className="bg-white border border-[#dadce0] text-[#1a73e8] font-medium px-4 py-2 rounded max-w-[max-content] hover:bg-gray-50 text-[13px] transition-colors mt-1 shadow-sm">
                          Configure Firewall Rules
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="h-[64px] border-t border-[#e0e0e0] flex items-center px-6 gap-5 bg-white shrink-0 z-10 w-full relative shadow-md">
        <button 
          onClick={() => isCreateEnabled && navigate('/')}
          disabled={!isCreateEnabled}
          className={`font-medium px-5 py-2 rounded text-[13px] transition-all ${
            isCreateEnabled 
              ? 'bg-[#1a73e8] text-white hover:bg-blue-600 shadow-sm cursor-pointer' 
              : 'bg-[#e0e0e0] text-[#5f6368] cursor-not-allowed'
          }`}
        >
          CREATE
        </button>
        <span className="text-[#1a73e8] text-[13px] font-medium cursor-pointer hover:underline" onClick={() => navigate('/')}>CANCEL</span>
      </div>
    </div>
  );
}

function NavItem({ active, disabled, done, activating, number, text, onClick }: any) {
  return (
    <div 
      onClick={disabled ? undefined : onClick}
      className={`px-4 py-3 flex items-center gap-3 transition-colors border-l-[3px] 
      ${disabled ? 'opacity-60 cursor-not-allowed border-transparent text-[#202124]' : 'cursor-pointer'}
      ${active && !disabled ? 'border-[#3b78e7] bg-[#e8f0fe] text-[#3b78e7] font-medium' : !disabled ? 'border-transparent text-[#202124] hover:bg-gray-50' : ''}`}
    >
      {activating ? (
        <div className="w-[18px] h-[18px] shrink-0 flex items-center justify-center">
          <svg className="animate-spin h-4 w-4 text-[#1a73e8]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : done ? (
        <div className="w-[18px] h-[18px] rounded-full bg-[#1a73e8] flex items-center justify-center shrink-0">
          {checkIcon}
        </div>
      ) : (
        <div className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${(active && !disabled) ? 'bg-[#1a73e8] text-white' : 'bg-[#5f6368] text-white'}`}>
          {number}
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-[14px] leading-tight">{text}</span>
        {activating && <span className="text-[11px] text-[#5f6368] italic mt-0.5">Activating...</span>}
      </div>
    </div>
  );
}

function StepMarker({ number, done, inactive }: any) {
  return (
    <div className={`absolute -left-[30px] top-0 w-[20px] h-[20px] rounded-full flex items-center justify-center text-[12px] font-bold z-10
      ${done ? 'bg-[#1a73e8]' : inactive ? 'bg-[#dadce0] text-gray-500' : 'bg-[#1a73e8] text-white'}`}>
      {done ? checkIcon : number}
    </div>
  );
}

function TextInput({ label, placeholder, disabled, dropdown, value, onChange, hasHelp, options = [] }: any) {
  return (
    <div className="flex flex-col relative w-full pt-2">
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
          {hasHelp && <span className="text-[#5f6368] border border-gray-400 rounded-full w-[14px] h-[14px] flex items-center justify-center text-[10px] absolute right-[32px] cursor-help">?</span>}
          {dropdown && <span className="text-[#5f6368] absolute right-3 pointer-events-none">▾</span>}
       </div>
    </div>
  );
}
