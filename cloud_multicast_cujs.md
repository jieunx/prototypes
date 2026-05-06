# Cloud Multicast: Critical User Journeys (CUJs)

Since the original source notes were inaccessible, these Critical User Journeys (CUJs) are generated based on standard operations for setting up, managing, and consuming scalable Cloud Multicast networking services.

## Overview of Key User Roles
1. **Network Administrator (Admin/Orchestrator)**: Responsible for setting up the core multicast infrastructure, domain grouping, and overarching security/governance.
2. **Multicast Producer**: Responsible for provisioning the origin data streams and activating them within designated domains.
3. **Multicast Consumer**: Responsible for setting up endpoint infrastructure to subscribe to and receive multicast streams.
4. **Network Operator / Support Engineer**: Responsible for monitoring health, diagnosing latency or drops, and managing ongoing lifecycle events.

---

## Journey 1: Infrastructure Provisioning (Admin)

**Goal**: Establish the base multicast topology so that Producers and Consumers can communicate safely within specific VPCs.
- **Trigger**: The organization needs to distribute high-volume stock market ticker data across multiple internal applications.
- **Steps**:
  1. Admin navigates to the Cloud Multicast Dashboard.
  2. Clicks **Create Domain** to establish an isolated multicast boundary.
  3. Configures the exact VPCs and subnets that will participate in the domain.
  4. (Optional) Creates **Domain Groups** to establish high-availability configurations across multiple regions.
- **Success Criteria**: A Multicast Domain is successfully created, uniquely named, and actively routing IGMP protocols within the configured VPC network.

## Journey 2: Stream Activation (Producer)

**Goal**: Provision a multicast stream so that it is broadcasted into the established domain.
- **Trigger**: A new video feed or data stream is ready to be broadcast to consumer applications.
- **Steps**:
  1. Producer selects an active **Multicast Domain**.
  2. Clicks **Create Domain Activation** to define the specific Multicast IP range and source IP.
  3. Maps the stream's origin to the appropriate Zone or Region.
  4. Starts broadcasting the data to the provided Multicast Group IP.
- **Success Criteria**: The data begins flowing into the domain seamlessly, without dropping packets at the origin ingress.

## Journey 3: Group Subscription (Consumer)

**Goal**: Have an endpoint (e.g., a Compute Engine instance) dynamically join and receive the multicast stream.
- **Trigger**: A consumer application spins up and needs to process the live ticker data.
- **Steps**:
  1. The Consumer instance, located inside the authorized VPC, sends an IGMP Join request for the designated Multicast Group IP.
  2. The Cloud Multicast network dynamically roots the stream to the requesting subnet.
  3. The Consumer starts receiving UDP multicast packets and processes the data.
- **Success Criteria**: The compute instance successfully captures the multicast packets with minimal latency overhead.

## Journey 4: Monitoring and Operations (Operator)

**Goal**: Ensure network health, debug packet loss, and manage infrastructure capacity.
- **Trigger**: An alert fires indicating a potential drop in multicast packet delivery.
- **Steps**:
  1. Operator views the **Scorecard** on the Cloud Multicast Dashboard to check total "Active Activations" and "Network Health".
  2. Analyzes the domain listed in the **Admin Tables** and clicks into its specific analytics view.
  3. Assesses packet delivery success rates and checks traffic logs for the affected stream.
  4. Discovers a misconfigured VPC firewall rule blocking UDP traffic on the consumer side and resolves the issue.
- **Success Criteria**: The dashboard reflects a return to 99.9% successful packet delivery and the operator updates the associated domain status.
