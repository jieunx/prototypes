import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import SideNav from './components/SideNav';
import Dashboard from './components/Dashboard';
import CreateDomain from './pages/CreateDomain';
import CreateActivation from './pages/CreateActivation';
import CreateDomainGroup from './pages/CreateDomainGroup';
import CreateGroupRange from './pages/CreateGroupRange';
import ActivateGroupRange from './pages/ActivateGroupRange';
import CreateProducerAssociation from './pages/CreateProducerAssociation';
import CreateGroupProducerActivation from './pages/CreateGroupProducerActivation';
import CreateConsumerAssociation from './pages/CreateConsumerAssociation';
import CreateGroupConsumerActivation from './pages/CreateGroupConsumerActivation';
import Setup from './pages/Setup';
import AdminProducerSetup from './pages/AdminProducerSetup';

import DomainDetails from './pages/DomainDetails';
import DomainActivationDetails from './pages/DomainActivationDetails';
import DomainGroupDetails from './pages/DomainGroupDetails';
import GroupRangeDetails from './pages/GroupRangeDetails';
import GroupRangeActivationDetails from './pages/GroupRangeActivationDetails';
import ProducerAssociationDetails from './pages/ProducerAssociationDetails';
import GroupProducerActivationDetails from './pages/GroupProducerActivationDetails';
import ConsumerAssociationDetails from './pages/ConsumerAssociationDetails';
import GroupConsumerActivationDetails from './pages/GroupConsumerActivationDetails';

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen w-full bg-white overflow-hidden text-sm text-google-text font-sans antialiased">
        <TopBar />
        <div className="flex flex-row flex-1 overflow-hidden">
          <SideNav />
          <div className="flex flex-col flex-1 overflow-hidden bg-white">
            <Routes>
              <Route path="/" element={<Dashboard defaultTab="domains" />} />
              <Route path="/domains" element={<Dashboard defaultTab="domains" />} />
              <Route path="/domains/:id" element={<DomainDetails />} />
              <Route path="/domain-activations/:id" element={<DomainActivationDetails />} />
              <Route path="/domain-groups/:id" element={<DomainGroupDetails />} />
              <Route path="/groups" element={<Dashboard defaultTab="groups" />} />
              <Route path="/producers" element={<Dashboard defaultTab="producers" />} />
              <Route path="/consumers" element={<Dashboard defaultTab="consumers" />} />
              <Route path="/create-domain" element={<CreateDomain />} />
              <Route path="/create-activation" element={<CreateActivation />} />
              <Route path="/create-domain-group" element={<CreateDomainGroup />} />
              <Route path="/group-ranges/:id" element={<GroupRangeDetails />} />
              <Route path="/group-range-activations/:id" element={<GroupRangeActivationDetails />} />
              <Route path="/producer-associations/:id" element={<ProducerAssociationDetails />} />
              <Route path="/group-producer-activations/:id" element={<GroupProducerActivationDetails />} />
              <Route path="/consumer-associations/:id" element={<ConsumerAssociationDetails />} />
              <Route path="/group-consumer-activations/:id" element={<GroupConsumerActivationDetails />} />
              <Route path="/create-group-range" element={<CreateGroupRange />} />
              <Route path="/activate-group-range" element={<ActivateGroupRange />} />
              <Route path="/create-producer-association" element={<CreateProducerAssociation />} />
              <Route path="/create-group-producer-activation" element={<CreateGroupProducerActivation />} />
              <Route path="/create-consumer-association" element={<CreateConsumerAssociation />} />
              <Route path="/create-group-consumer-activation" element={<CreateGroupConsumerActivation />} />
              <Route path="/setup" element={<Setup />} />
              <Route path="/setup/admin-producer" element={<AdminProducerSetup role="admin_producer" />} />
              <Route path="/setup/admin" element={<AdminProducerSetup role="admin" />} />
              <Route path="/setup/producer" element={<AdminProducerSetup role="producer" />} />
              <Route path="/setup/consumer" element={<AdminProducerSetup role="consumer" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  )
}

export default App;
