import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Scorecard from './Scorecard';
import AdminTable from './AdminTable';
import ActionBar from './ActionBar';

// Modal component for creation dialogs
function Modal({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg w-full max-w-md p-6 relative border border-google-border">
        <div className="flex justify-between items-center mb-4 border-b pb-2 border-google-border">
          <h3 className="text-lg font-medium text-google-text">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-black text-xl">&times;</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Dashboard({ defaultTab = 'domains' }: { defaultTab?: string }) {
  const navigate = useNavigate();
  const activeTab = defaultTab;

  const WarningIcon = () => (
    <span title="Setup incomplete. View details to see which resources are missing." className="inline-flex cursor-default ml-2">
      <svg className="w-[14px] h-[14px] text-[#E37400] inline" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm1 16h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
    </span>
  );

  const ActivateButton = () => (
    <button onClick={() => navigate('/setup')} className="text-[13px] font-medium text-google-text hover:text-google-blue">
      Activate
    </button>
  );

  // States for data
  const [domains, setDomains] = useState<any[][]>([
    [<Link to="/domains/md-czigmp-r1500-parthsawhney" className="text-google-blue hover:underline cursor-pointer">md-czigmp-r1500-parthsawhney</Link>, "Same VPC", "admin-prod-vpc", "domain-activation-name-xx", "mdg-rejoin-z2502", ""],
    [<Link to="/domains/mdg-rejoin-z2502" className="text-google-blue hover:underline cursor-pointer">mdg-rejoin-z2502</Link>, "Same VPC", "network-control-vpc", <span className="flex items-center gap-1">domain-activation-na...<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></span>, "mdg-rejoin-z2502", ""],
    [<Link to="/domains/mdg-rejoin-z2500" className="text-google-blue hover:underline cursor-pointer">mdg-rejoin-z2500</Link>, "Same VPC", "mgmt-core-vpc", "domain-activation-name-xx", "-", ""],
    [<span><Link to="/domains/mdg-rejoin-z2532" className="text-google-blue hover:underline cursor-pointer">mdg-rejoin-z2532</Link><WarningIcon /></span>, "Different VPC", "secure-admin-vpc", "-", "-", <ActivateButton />],
    [<Link to="/domains/md-rejoin-zxxx02" className="text-google-blue hover:underline cursor-pointer">md-rejoin-zxxx02</Link>, "Same VPC", "ops-central-vpc", "domain-activation-name-xx", "group-mdg-rejoin-z2500", ""],
    [<Link to="/domains/mdg-igmp-latency-z25..." className="text-google-blue hover:underline cursor-pointer">mdg-igmp-latency-z25...</Link>, "Same VPC", "ops-central-vpc", "domain-activation-name-xx", "domain-group-name-xx1", ""],
    [<Link to="/domains/mdg-igmp-latency-z2531" className="text-google-blue hover:underline cursor-pointer">mdg-igmp-latency-z2531</Link>, "Same VPC", "admin-prod-vpc", "domain-activation-name-xx", "mdg-dp-z2501-qsn", ""],
    [<Link to="/domains/mdg-igmp-latency-z2502" className="text-google-blue hover:underline cursor-pointer">mdg-igmp-latency-z2502</Link>, "Same VPC", "network-control-vpc", "domain-activation-name-xx", "-", ""],
    [<span><Link to="/domains/mdg-igmp-latency-z2500" className="text-google-blue hover:underline cursor-pointer">mdg-igmp-latency-z2500</Link><WarningIcon /></span>, "Same VPC", "secure-admin-vpc", "-", "group-mdg-rejoin-z2531", <ActivateButton />],
  ]);

  const [domainActivations, setDomainActivations] = useState<any[][]>([
    [<Link to="/domain-activations/mda1-czigmp-r1530" className="text-google-blue hover:underline cursor-pointer">mda1-czigmp-r1530</Link>, "us-east1", <Link to="/domains/md-czigmp-r1530" className="text-google-blue hover:underline cursor-pointer">md-czigmp-r1530</Link>, "Mar 5, 2026, 4:54:57 AM"],
    [<Link to="/domain-activations/a-mda-pp-z2532" className="text-google-blue hover:underline cursor-pointer">a-mda-pp-z2532</Link>, "us-east1", <Link to="/domains/a-md-pp-z2532" className="text-google-blue hover:underline cursor-pointer">a-md-pp-z2532</Link>, "Mar 5, 2026, 4:54:57 AM"],
    [<Link to="/domain-activations/mda-dp-z2532-gsn" className="text-google-blue hover:underline cursor-pointer">mda-dp-z2532-gsn</Link>, "us-east1", <Link to="/domains/md-dp-z2532-gsn" className="text-google-blue hover:underline cursor-pointer">md-dp-z2532-gsn</Link>, "Mar 5, 2026, 4:54:57 AM"],
  ]);

  const [domainGroups, setDomainGroups] = useState<any[][]>([
    [<Link to="/domain-groups/mdg-dp-z2501-gsn" className="text-google-blue hover:underline cursor-pointer">mdg-dp-z2501-gsn</Link>, <span><Link to="/domains/md-dp-z2501-gsn" className="text-google-blue hover:underline" >md-dp-z2501-gsn</Link>, <Link to="/domains/md-igmp-latency-z2532" className="text-google-blue hover:underline">md-igmp-latency-z2532</Link></span>, ""],
  ]);

  const [groupRanges, setGroupRanges] = useState<any[][]>([
    [<Link to="/group-ranges/gr-czigmp-r1500-01" className="text-google-blue hover:underline cursor-pointer">gr-czigmp-r1500-01</Link>, "239.1.1.0/24", <Link to="/domain-activations/mda1-czigmp-r1530" className="text-google-blue hover:underline">mda1-czigmp-r1530</Link>, "Active"],
    [<Link to="/group-ranges/gr-czigmp-r1500-02" className="text-google-blue hover:underline cursor-pointer">gr-czigmp-r1500-02</Link>, "239.1.2.0/24", <Link to="/domain-activations/mda-dp-z2532-gsn" className="text-google-blue hover:underline">mda-dp-z2532-gsn</Link>, "Active"],
  ]);

  const [groupRangeActivations, setGroupRangeActivations] = useState<any[][]>([
    [<Link to="/group-range-activations/gra-czigmp-r1500-01" className="text-google-blue hover:underline cursor-pointer">gra-czigmp-r1500-01</Link>, <Link to="/group-ranges/gr-czigmp-r1500-01" className="text-google-blue hover:underline">gr-czigmp-r1500-01</Link>, <Link to="/domain-activations/mda1-czigmp-r1530" className="text-google-blue hover:underline">mda1-czigmp-r1530</Link>, "Active"],
    [<Link to="/group-range-activations/gra-czigmp-r1500-02" className="text-google-blue hover:underline cursor-pointer">gra-czigmp-r1500-02</Link>, <Link to="/group-ranges/gr-czigmp-r1500-02" className="text-google-blue hover:underline">gr-czigmp-r1500-02</Link>, <Link to="/domain-activations/mda-dp-z2532-gsn" className="text-google-blue hover:underline">mda-dp-z2532-gsn</Link>, "Active"],
  ]);

  const [producers, setProducers] = useState<any[][]>([
    ["stream-prod-01", "10.1.2.3", "239.1.1.10", "Streaming"],
    ["stream-prod-02", "10.4.5.6", "239.1.2.44", "Active"],
  ]);

  const [producerAssociations, setProducerAssociations] = useState<any[][]>([
    [<Link to="/producer-associations/producer-name-xx" className="text-google-blue hover:underline cursor-pointer">producer-name-xx</Link>, "net-rejoin-z2532", <Link to="/domain-activations/domain-activation-xxxx" className="text-google-blue hover:underline">domain-activation-xxxx</Link>, "us-east1", <Link to="/group-producer-activations/producer-activation-12xx" className="text-google-blue hover:underline">producer-activation-12xx</Link>, ""],
    [<Link to="/producer-associations/mdg-rejoin-z2502" className="text-google-blue hover:underline cursor-pointer">mdg-rejoin-z2502</Link>, "net-igmp-latency-z2532", <Link to="/domain-activations/domain-activation-xxx" className="text-google-blue hover:underline">domain-activation-xxx</Link>, "us-east1", <Link to="/group-producer-activations/producer-activation-sdx" className="text-google-blue hover:underline">producer-activation-sdx</Link>, ""],
    [<Link to="/producer-associations/producer-name-xx" className="text-google-blue hover:underline cursor-pointer">producer-name-xx</Link>, "net-czigmp-r1530", <Link to="/domain-activations/domain-activation-xxx" className="text-google-blue hover:underline">domain-activation-xxx</Link>, "us-east1", <Link to="/group-producer-activations/producer-activation-242xx" className="text-google-blue hover:underline">producer-activation-242xx</Link>, ""],
  ]);

  const [groupProducerActivations, setGroupProducerActivations] = useState<any[][]>([
    [<Link to="/group-producer-activations/producer-activation-dfsd" className="text-google-blue hover:underline cursor-pointer">producer-activation-dfsd</Link>, <Link to="/producer-associations/producer-name-xx" className="text-google-blue hover:underline">producer-name-xx</Link>, "group-range-activation-xx", "us-east1", "Mar 5, 2026, 4:54..."],
    [<Link to="/group-producer-activations/producer-activation-qw4r" className="text-google-blue hover:underline cursor-pointer">producer-activation-qw4r</Link>, <Link to="/producer-associations/producer-name-xx" className="text-google-blue hover:underline">producer-name-xx</Link>, "group-range-activation-xx", "us-east1", "Mar 5, 2026, 4:54..."],
  ]);

  const [consumers, setConsumers] = useState<any[][]>([
    ["vm-consumer-east-01", "md-czigmp-r1500-parthsawhney", "us-east1-b", "Joined"],
    ["vm-consumer-east-02", "mdg-rejoin-z2502", "us-east1-c", "Joined"],
  ]);

  const [consumerAssociations, setConsumerAssociations] = useState<any[][]>([
    [<Link to="/consumer-associations/consumer-name-xx" className="text-google-blue hover:underline cursor-pointer">consumer-name-xx</Link>, "net-rejoin-z2532", <Link to="/domain-activations/domain-activation-xxxx" className="text-google-blue hover:underline">domain-activation-xxxx</Link>, "us-east1", <Link to="/group-consumer-activations/consumer-activation-12xx" className="text-google-blue hover:underline">consumer-activation-12xx</Link>, ""],
    [<Link to="/consumer-associations/mdg-rejoin-z2502" className="text-google-blue hover:underline cursor-pointer">mdg-rejoin-z2502</Link>, "net-igmp-latency-z2532", <Link to="/domain-activations/domain-activation-xxx" className="text-google-blue hover:underline">domain-activation-xxx</Link>, "us-east1", <Link to="/group-consumer-activations/consumer-activation-sdxx" className="text-google-blue hover:underline">consumer-activation-sdxx</Link>, ""],
  ]);

  const [groupConsumerActivations, setGroupConsumerActivations] = useState<any[][]>([
    [<Link to="/group-consumer-activations/consumer-activation-dfsd" className="text-google-blue hover:underline cursor-pointer">consumer-activation-dfsd</Link>, <Link to="/consumer-associations/consumer-name-xx" className="text-google-blue hover:underline">consumer-name-xx</Link>, "group-range-activation-xx", "us-east1", "2025-06-05T20:41..."],
    [<Link to="/group-consumer-activations/consumer-activation-qw4r" className="text-google-blue hover:underline cursor-pointer">consumer-activation-qw4r</Link>, <Link to="/consumer-associations/consumer-name-xx" className="text-google-blue hover:underline">consumer-name-xx</Link>, "group-range-activation-xx", "us-east1", "2025-06-05T20:41..."],
  ]);

  // States for Modals
  const [modalType, setModalType] = useState<string | null>(null);

  useEffect(() => {
    const createdDomain = localStorage.getItem('created_domain');
    const createdGroupRange = localStorage.getItem('created_group_range');
    const createdDomainActivation = localStorage.getItem('created_domain_activation');
    const createdDomainGroup = localStorage.getItem('created_domain_group');
    const createdGroupRangeActivation = localStorage.getItem('created_group_range_activation');

    if (createdDomain) {
      const item = JSON.parse(createdDomain);
      if (!domains.some(d => d[0] === item.name || (d[0].props && d[0].props.children === item.name))) {
        setDomains(prev => [
          [<Link to={`/domains/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, item.connType === 'same' ? 'Same VPC' : 'Different VPC', item.adminVpc || 'multicast-admin-vpc', 'domain-activation-name-xx', item.group || '-', ""],
          ...prev
        ]);
      }
    }

    if (createdDomainGroup) {
      const item = JSON.parse(createdDomainGroup);
      if (!domainGroups.some(dg => dg[0] === item.name || (dg[0].props && dg[0].props.children === item.name))) {
        setDomainGroups(prev => [
          [<Link to={`/domain-groups/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, <span><Link to={`/domains/${item.domain1}`} className="text-google-blue hover:underline">{item.domain1}</Link>, <Link to={`/domains/${item.domain2}`} className="text-google-blue hover:underline">{item.domain2}</Link></span>, ""],
          ...prev
        ]);
      }
    }

    if (createdDomainActivation) {
      const item = JSON.parse(createdDomainActivation);
      if (!domainActivations.some(da => da[0] === item.name || (da[0].props && da[0].props.children === item.name))) {
        setDomainActivations(prev => [
          [<Link to={`/domain-activations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, item.zone, <Link to={`/domains/${item.domain}`} className="text-google-blue hover:underline cursor-pointer">{item.domain}</Link>, item.creationTime],
          ...prev
        ]);
      }
    }

    if (createdGroupRange) {
      const item = JSON.parse(createdGroupRange);
      if (!groupRanges.some(gr => gr[0] === item.name || (gr[0].props && gr[0].props.children === item.name))) {
        setGroupRanges(prev => [
          [<Link to={`/group-ranges/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, item.ipRange || '224.0.1.0/24', <Link to={`/domain-activations/${item.domainActivation || 'mda1-czigmp-r1530'}`} className="text-google-blue hover:underline">{item.domainActivation || 'mda1-czigmp-r1530'}</Link>, 'Active'],
          ...prev
        ]);
      }
    }

    if (createdGroupRangeActivation) {
      const item = JSON.parse(createdGroupRangeActivation);
      if (!groupRangeActivations.some(gra => gra[0] === item.name || (gra[0].props && gra[0].props.children === item.name))) {
        setGroupRangeActivations(prev => [
          [<Link to={`/group-range-activations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, <Link to={`/group-ranges/${item.groupRange || 'reserved-range-1'}`} className="text-google-blue hover:underline">{item.groupRange || 'reserved-range-1'}</Link>, <Link to={`/domain-activations/${item.domainActivation || 'domain1-zone-activation'}`} className="text-google-blue hover:underline">{item.domainActivation || 'domain1-zone-activation'}</Link>, item.status || 'Active'],
          ...prev
        ]);
      }
    }

    const createdProducerAssoc = localStorage.getItem('created_producer_association');
    const createdGroupProducerAct = localStorage.getItem('created_group_producer_activation');

    if (createdProducerAssoc) {
      const item = JSON.parse(createdProducerAssoc);
      if (!producerAssociations.some(pa => pa[0] === item.name || (pa[0].props && pa[0].props.children === item.name))) {
        setProducerAssociations(prev => [
          [<Link to={`/producer-associations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, 'net-rejoin-z2532', <Link to={`/domain-activations/${item.domainActivation}`} className="text-google-blue hover:underline">{item.domainActivation}</Link>, 'us-central1', 'producer-activation-12xx', ''],
          ...prev
        ]);
      }
    }

    if (createdGroupProducerAct) {
      const item = JSON.parse(createdGroupProducerAct);
      if (!groupProducerActivations.some(gpa => gpa[0] === item.name || (gpa[0].props && gpa[0].props.children === item.name))) {
        setGroupProducerActivations(prev => [
          [<Link to={`/group-producer-activations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, <Link to={`/producer-associations/${item.producerAssoc}`} className="text-google-blue hover:underline">{item.producerAssoc}</Link>, 'group-range-activation-xx', 'us-central1', 'Mar 5, 2026, 4:54...'],
          ...prev
        ]);
      }
    }

    const createdConsumerAssoc = localStorage.getItem('created_consumer_association');
    const createdGroupConsumerAct = localStorage.getItem('created_group_consumer_activation');

    if (createdConsumerAssoc) {
      const item = JSON.parse(createdConsumerAssoc);
      if (!consumerAssociations.some(ca => ca[0] === item.name || (ca[0].props && ca[0].props.children === item.name))) {
        setConsumerAssociations(prev => [
          [<Link to={`/consumer-associations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, 'net-rejoin-z2532', <Link to={`/domain-activations/${item.domainActivation}`} className="text-google-blue hover:underline">{item.domainActivation}</Link>, 'us-central1', 'consumer-activation-12xx', ''],
          ...prev
        ]);
      }
    }

    if (createdGroupConsumerAct) {
      const item = JSON.parse(createdGroupConsumerAct);
      if (!groupConsumerActivations.some(gca => gca[0] === item.name || (gca[0].props && gca[0].props.children === item.name))) {
        setGroupConsumerActivations(prev => [
          [<Link to={`/group-consumer-activations/${item.name}`} className="text-google-blue hover:underline cursor-pointer">{item.name}</Link>, <Link to={`/consumer-associations/${item.producerAssoc}`} className="text-google-blue hover:underline">{item.producerAssoc}</Link>, 'group-range-activation-xx', 'us-central1', '2025-06-05T20:41...'],
          ...prev
        ]);
      }
    }
  }, []);

  // Modal input states
  const [inputName, setInputName] = useState('');
  const [inputField2, setInputField2] = useState('');
  const [inputField3, setInputField3] = useState('');
  const [inputField4, setInputField4] = useState('');

  const handleCloseModal = () => {
    setModalType(null);
    setInputName('');
    setInputField2('');
    setInputField3('');
    setInputField4('');
  };

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    setDomains([...domains, [
      <span className="text-google-blue cursor-pointer hover:underline">{inputName}</span>,
      inputField2 || "Same VPC",
      inputField3 || "admin-prod-vpc",
      inputField4 || "-",
      "-",
      ""
    ]]);
    handleCloseModal();
  };

  const handleAddActivation = (e: React.FormEvent) => {
    e.preventDefault();
    setDomainActivations([...domainActivations, [
      <Link to={`/domain-activations/${inputName}`} className="text-google-blue hover:underline cursor-pointer">{inputName}</Link>,
      inputField2 || "us-east1",
      <Link to={`/domains/${inputField3}`} className="text-google-blue hover:underline cursor-pointer">{inputField3 || "domain-1"}</Link>,
      new Date().toLocaleString()
    ]]);
    handleCloseModal();
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    setDomainGroups([...domainGroups, [
      <Link to={`/domain-groups/${inputName}`} className="text-google-blue hover:underline cursor-pointer">{inputName}</Link>,
      <span>{inputField2 || "domain-1"}</span>,
      ""
    ]]);
    handleCloseModal();
  };

  const handleAddGroupRange = (e: React.FormEvent) => {
    e.preventDefault();
    setGroupRanges([...groupRanges, [
      inputName,
      inputField2 || "239.1.1.0/24",
      inputField3 || "mda1-czigmp-r1530",
      "Active"
    ]]);
    handleCloseModal();
  };

  const handleAddProducer = (e: React.FormEvent) => {
    e.preventDefault();
    setProducers([...producers, [
      inputName,
      inputField2 || "10.1.1.1",
      inputField3 || "239.1.1.1",
      "Active"
    ]]);
    handleCloseModal();
  };

  const handleAddConsumer = (e: React.FormEvent) => {
    e.preventDefault();
    setConsumers([...consumers, [
      inputName,
      inputField2 || "domain-1",
      inputField3 || "us-east1-b",
      "Joined"
    ]]);
    handleCloseModal();
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-y-auto bg-white relative">
      <ActionBar />
      <div className="px-[24px] py-[24px] flex flex-col gap-[24px] w-full max-w-[1400px]">
        <p className="text-google-text text-[13px] leading-[18px] max-w-4xl tracking-wide">
          Cloud Multicast efficiently delivers data to multiple recipients simultaneously via a single transmission, reducing network overhead and latency. Ideal for real-time or high-volume data, it uses IGMP for dynamic group management, optimizing bandwidth and supporting scalability in complex distribution scenarios. <a href="#" className="text-google-blue hover:underline">Learn More</a>
        </p>
          
        <Scorecard />
        
        <div className="flex flex-col mt-2">
          {/* Tabs */}
          <div className="flex border-b border-google-border mb-[24px] gap-6">
            <Link to="/domains" className={`pb-3 border-b-2 cursor-pointer text-[14px] ${activeTab === 'domains' ? 'border-google-blue text-google-blue font-medium' : 'border-transparent text-google-text-secondary hover:text-google-text'}`}>Domains</Link>
            <Link to="/groups" className={`pb-3 border-b-2 cursor-pointer text-[14px] ${activeTab === 'groups' ? 'border-google-blue text-google-blue font-medium' : 'border-transparent text-google-text-secondary hover:text-google-text'}`}>Group range</Link>
            <Link to="/producers" className={`pb-3 border-b-2 cursor-pointer text-[14px] ${activeTab === 'producers' ? 'border-google-blue text-google-blue font-medium' : 'border-transparent text-google-text-secondary hover:text-google-text'}`}>Producers</Link>
            <Link to="/consumers" className={`pb-3 border-b-2 cursor-pointer text-[14px] ${activeTab === 'consumers' ? 'border-google-blue text-google-blue font-medium' : 'border-transparent text-google-text-secondary hover:text-google-text'}`}>Consumers</Link>
          </div>
          <p className="text-google-text-secondary text-[13px] leading-[18px] mb-[28px] max-w-4xl tracking-wide">
            View and manage your core multicast infrastructure, including reliability domains, high-
            availability domain groups, and their provisioned activations across specific zones.
          </p>

          {/* Tables Content switching */}
          {activeTab === 'domains' && (
            <>
              <AdminTable 
                title="Domains" 
                actionText="Create Domain"
                actionClick={() => navigate('/create-domain')}
                columns={["Name", "Connection Type", "Admin VPC", "Domain Activation", "Domain Group", "Actions"]} 
                data={domains} 
              />
              <AdminTable 
                title="Domain Activations" 
                actionText="Create Domain Activation"
                actionClick={() => navigate('/create-activation')}
                columns={["Name", "Zone", "Multicast Domain", "Creation Time"]} 
                data={domainActivations} 
              />
              <AdminTable 
                title="Domain Groups" 
                actionText="Create Domain Group"
                actionClick={() => navigate('/create-domain-group')}
                columns={["Name", "Multicast Domains", "Actions"]} 
                data={domainGroups} 
              />
            </>
          )}

          {activeTab === 'groups' && (
            <>
              <AdminTable 
                title="Group Ranges" 
                actionText="Create Group Range"
                actionClick={() => navigate('/create-group-range')}
                columns={["Name", "IP Range", "Domain Activation Reference", "Status"]} 
                data={groupRanges} 
              />
              <AdminTable 
                title="Group Range Activations" 
                actionText="Activate Group Range"
                actionClick={() => navigate('/activate-group-range')}
                columns={["Name", "Group Range Reference", "Domain Activation Reference", "Status"]} 
                data={groupRangeActivations} 
              />
            </>
          )}

          {activeTab === 'producers' && (
            <>
              <div className="text-[#5f6368] text-[13px] mt-[-16px] mb-[20px] leading-relaxed">
                Authorize and manage VPC networks and instances to distribute traffic as a source for configured multicast groups.
              </div>
              <AdminTable 
                title="Producer Associations" 
                actionText="Create Producer Association"
                actionClick={() => navigate('/create-producer-association')}
                columns={["Name", "Producer VPC", "Domain Activation", "Zone", "Producer Activations", "Actions"]} 
                data={producerAssociations} 
              />
              <AdminTable 
                title="Group Producer Activations" 
                actionText="Create Group Producer Activation"
                actionClick={() => navigate('/create-group-producer-activation')}
                columns={["Name", "Producer Association", "Group Range Activation", "Zone", "Creation Time"]} 
                data={groupProducerActivations} 
              />
            </>
          )}

          {activeTab === 'consumers' && (
            <>
              <div className="text-[#5f6368] text-[13px] mt-[-16px] mb-[20px] leading-relaxed">
                Enable and manage VPC networks and instances to dynamically subscribe to and receive synchronized multicast data feeds.
              </div>
              <AdminTable 
                title="Consumer Associations" 
                actionText="Create Consumer Association"
                actionClick={() => navigate('/create-consumer-association')}
                columns={["Name", "Consumer VPC", "Domain Activation", "Zone", "Group Consumer Activations", "Actions"]} 
                data={consumerAssociations} 
              />
              <AdminTable 
                title="Group Consumer Activations" 
                actionText="Create Group Consumer Activation"
                actionClick={() => navigate('/create-group-consumer-activation')}
                columns={["Name", "Consumer Association", "Group Range Activation", "Zone", "Creation Time"]} 
                data={groupConsumerActivations} 
              />
            </>
          )}
        </div>
      </div>

      {/* Modals for adding resources */}
      <Modal isOpen={modalType === 'domain'} onClose={handleCloseModal} title="Create Domain">
        <form onSubmit={handleAddDomain} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Domain Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. my-domain" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Connection Type</label>
            <select value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none">
              <option value="Same VPC">Same VPC</option>
              <option value="Different VPC">Different VPC</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Admin VPC</label>
            <input value={inputField3} onChange={e => setInputField3(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. admin-prod-vpc" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Domain Activation</label>
            <input value={inputField4} onChange={e => setInputField4(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. active-instance-a" />
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Create Domain</button>
        </form>
      </Modal>

      <Modal isOpen={modalType === 'activation'} onClose={handleCloseModal} title="Create Domain Activation">
        <form onSubmit={handleAddActivation} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Activation Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. mda-zone-a" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Zone</label>
            <select value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none">
              <option value="us-east1-b">us-east1-b</option>
              <option value="us-central1-a">us-central1-a</option>
              <option value="europe-west1-d">europe-west1-d</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Multicast Domain</label>
            <input value={inputField3} onChange={e => setInputField3(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. md-czigmp" />
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Create Activation</button>
        </form>
      </Modal>

      <Modal isOpen={modalType === 'group'} onClose={handleCloseModal} title="Create Domain Group">
        <form onSubmit={handleAddGroup} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Group Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. my-domain-group" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Multicast Domains*</label>
            <input required value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. domain-1, domain-2" />
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Create Domain Group</button>
        </form>
      </Modal>

      <Modal isOpen={modalType === 'groupRange'} onClose={handleCloseModal} title="Create Group Range">
        <form onSubmit={handleAddGroupRange} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Group Range Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. gr-czigmp" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">IP Range*</label>
            <input required value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. 239.1.1.0/24" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Domain Activation Reference*</label>
            <input required value={inputField3} onChange={e => setInputField3(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. mda1-czigmp-r1530" />
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Create Group Range</button>
        </form>
      </Modal>

      <Modal isOpen={modalType === 'producer'} onClose={handleCloseModal} title="Register Producer Stream">
        <form onSubmit={handleAddProducer} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Stream Setup Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. stream-prod" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Source IP*</label>
            <input required value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. 10.1.1.1" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Target Multicast IP*</label>
            <input required value={inputField3} onChange={e => setInputField3(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. 239.1.1.1" />
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Register Stream</button>
        </form>
      </Modal>

      <Modal isOpen={modalType === 'consumer'} onClose={handleCloseModal} title="Manage IGMP Endpoint">
        <form onSubmit={handleAddConsumer} className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Consumer Endpoint Name*</label>
            <input required value={inputName} onChange={e => setInputName(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. vm-consumer" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Joined Domain*</label>
            <input required value={inputField2} onChange={e => setInputField2(e.target.value)} className="border border-google-border p-2 rounded outline-none" placeholder="e.g. md-czigmp" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium text-google-text">Zone</label>
            <select value={inputField3} onChange={e => setInputField3(e.target.value)} className="border border-google-border p-2 rounded outline-none">
              <option value="us-east1-b">us-east1-b</option>
              <option value="us-east1-c">us-east1-c</option>
              <option value="us-central1-a">us-central1-a</option>
            </select>
          </div>
          <button type="submit" className="bg-google-blue text-white py-2 rounded mt-2 font-medium hover:bg-blue-600">Manage Endpoint</button>
        </form>
      </Modal>
    </div>
  );
}
