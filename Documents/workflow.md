Cloud Multicast UX/UI Design Workflow
Introduction

Cloud Multicast is a high performance, reliable, cloud-native multicast product that enables a single source to send data to multiple recipients at once. Multicast is commonly used for distributing a single data feed such as stock market data and video feeds simultaneously to many users.

This document aims to summarize the user journey workflows for customers who aim to set up Cloud multicast.
Key Definitions

Multicast: Multicast refers to a method of sending data from one source to multiple destinations simultaneously. Multicast is used in a variety of different applications such as message busses, clustering protocols, market data distribution and video feeds.

Cloud Multicast: A set of Cloud Networking capabilities integrated with VPC networking  replicating and delivering IP multicast from multicast traffic producers (sources) to multicast traffic consumers (listeners or receivers). A multicast application deployed  in a non-Cloud environment (e.g. a private data center) can transparently be moved as cloud multicast will not force any change to protocols used by the application. VPCs with multicast sources and listeners can be local to a zone, cross zone or even cross-region. Note: multicast sources and listeners can be inside and outside the cloud (using GCI).

Multicast Source (Sender/Producer/Publisher): A multicast source is a device or application that sends data (like a video stream or financial market data) to a group of receivers using multicast technology, instead of sending individual copies to each receiver (unicast) or to all devices on the network (broadcast). A source sends data packets to a specific multicast address, which is a special IP address used for group communication. A multicast source can also be referred to as a multicast sender, multicast producer or multicast publisher.

Multicast Receiver (Consumer/Listener/Subscriber): A multicast receiver is a device or application that is configured to listen for and receive data packets specifically addressed to one or multiple multicast groups, allowing efficient one-to-many communication on a network. A multicast receiver can also be referred to as a multicast subscriber, multicast consumer, or multicast listener. 

Multicast Group: A multicast group represents a ‘IP multicast group address’ which is a Class D IPv4 address between 224.0.0.0 and 239.255.255.255. The IP multicast group address is used to send traffic to a set of receivers that are registered to receive traffic sent to the specific multicast group IP address.

Landing Page
The Cloud Multicast landing page should be under one of the following hierarchies:
VPC Networks hierarchy
Network Services hierarchy

The landing page should help customer select a high level user journey based on a specific action that the customer can take:

Setup Cloud multicast 
Update/augment an existing multicast setup
Delete an existing cloud multicast setup

Setup Cloud multicast

Introduce cloud multicast by defining multicast: 

“Multicast refers to a method of sending data from one source to multiple destinations simultaneously. 

A multicast admin is an entity that controls the Multicast IP address management and activation in specific GCP zones

A multicast producer sends data to a group of receivers using multicast technology. A multicast source can also be referred to as a multicast sender, multicast source or multicast publisher. 

Net“

Please choose one of the following options to begin setup:
Note: Steps in blue font are expected to be under the new Cloud Multicast hierarchy under Network Services. Steps in black font are not expected to be under the new Cloud Multicast hierarchy

Admin & Producer (Setup includes steps required to create multicast sources that send traffic to a group of multicast receivers which may be located in a separate org/project/VPC) (Required when Admin and producer are same VPCs)
Enable required services (networkconnectivity.googleapis.com, networkservices.googleapis.com)
Enable IAM roles 
Configure network as multicast admin / multicast producer
Create firewall rules
Create producer VMs
Choice Step: Setup NCC star topology - setup admin/producer VPC as center group spoke (step required only if multicast receivers are located in a separate VPC from the multicast source)
Multicast admin setup:
Create (optional) multicast domain group
Create one or more multicast domains
Activate multicast domains in one or more zones
Create one or more multicast group ranges
Create multicast group range activations in selected zones
Multicast producer setup:
Create multicast producer association in selected zones
Activate multicast group range in selected zones

Admin only (Required when Admin and producer are different VPCs)
Enable required services (networkconnectivity.googleapis.com, networkservices.googleapis.com)
Enable IAM roles 
Configure multicast admin network
Choice Step: Setup NCC star topology - setup admin VPC as center group spoke (step required only if admin and producer VPCs are separate)
Multicast admin setup:
Create (optional) multicast domain group
Create one or more multicast domains
Activate multicast domains in one or more zones
Create one or more multicast group ranges
Create multicast group range activations in selected zones

Producer only (Required when Admin and producer are different VPCs)
Enable required services (networkconnectivity.googleapis.com, networkservices.googleapis.com)
Enable IAM roles 
Configure multicast producer network 
Create firewall rules
Create producer VMs
Choice Step: Setup NCC star topology - setup producer VPC as center group spoke
Multicast producer setup:
Create multicast producer association in selected zones
Activate multicast group range in selected zones

Consumer only (Setup includes steps required to create multicast receivers that receive packets addressed to one or more multicast groups. The multicast source/s may be located in a separate org/project/VPC)
Enable required services (networkconnectivity.googleapis.com, networkservices.googleapis.com)
Enable IAM roles
Configure multicast consumer network (step required only if multicast receivers are located in a separate VPC from the multicast source)
Create any required firewall rules
Create consumer VMs and enable IGMP query 
If multicast sources are located in a different VPC, setup consumer VPC as an edge group spoke of the Admin/producer NCC hub - handshake step
Create multicast consumer association in selected zones
Activate a multicast group range for consumers in selected zones
Set IGMP version v2 on consumer VMs

Admin, Producer & Consumer (Setup includes steps required to create both multicast sources and receivers)
Enable required services (networkconnectivity.googleapis.com, networkservices.googleapis.com)
Enable IAM roles 
Configure multicast admin network
Configure multicast producer network (step required only if the multicast producer VPC is a separate VPC from the multicast admin VPC)
Create producer firewall rules 
Create producer VMs
Configure multicast consumer network (step required only if multicast receivers are located in a separate VPC from the multicast source)
Create consumer firewall rules
Create consumer VMs and enable IGMP query 
If multicast sources and receivers are in different VPCs 
Setup NCC star topology - setup admin and producer VPCs as center group spokes 
Setup consumer VPC as an edge group spoke of the Admin/producer NCC hub
Multicast admin setup:
Create (optional) multicast domain group
Create one or more multicast domains
Activate multicast domains in one or more zones
Create one or more multicast group ranges
Create multicast group range activations in selected zones
Multicast producer setup:
Create multicast producer association in selected zones
Activate multicast group range in selected zones
Multicast consumer setup:
Create multicast consumer association in selected zones
Activate a multicast group range for consumers in selected zones
Set IGMP version v2 on consumer VMs


Update/augment an existing multicast setup

This includes a variety of different user journeys listed below, for which the customer can initiate workflows:

Augment existing multicast setup
Global Actions
Adding a new Multicast IP Range to an existing domain
Creating/Deleting MulticastGroupRange Resource
	Zonal Actions (Potentially in a new Region)
Activate/deactivate a multicast domain in a zone - Once you activate a multicast domain, the multicast gw infrastructure VMs are started and keep running until the domain is active.
Creating/Deleting MulticastDomainActivation Resource
Activate/deactivate multicast group ranges in specific zones
Creating/Deleting MulticastGroupRangeActivation Resource
Creating new multicast producer resources in selected zones
Creating/Deleting MulticastProducerAssociation Resource
Activating multicast group ranges for new producers in selected zones
Creating/Deleting MulticastGroupProducerResource Resource
Creating new multicast consumer resources in selected zones
Creating/Deleting MulticastConsumerAssociation Resource
Activating multicast group ranges for new consumers in selected zones
Creating/Deleting MulticastGroupConsumerResource Resource

Update existing multicast setup
	Global Actions
Creating/augmenting a project based allowlist that allows a list of consumer projects to subscribe to multicast IP addresses
Update consumer-accept-list & require-explicit-accept on MulticastGroupRange Resource
Revoking consumer VPC access through NCC spoke rejection
Multicast API doesn’t support this. It is delegated to NCC API
Enabling/disabling multicast membership logging
Update enable-logging on MulticastGroupRange
Zonal Actions (Only for already existing zones)
Enabling/disabling multicast membership logging
Update enable-logging on MulticastGroupRangeActivation
Update enable-logging on MulticastGroupConsumerActivation
Resizing a domain activation
Update aggr-egress-pps, aggr-ingress-pps, avg-packet-size, max-per-group-ingress-pps, max-per-group-subscribers on MulticastDomainActivation
Delete an existing multicast setup
Multicast consumer teardown:
Delete multicast group consumer activation
Delete multicast consumer association
Delete consumer VMs as required
Multicast producer teardown (can be done without consumer teardown, but consumers will stop receiving multicast traffic):
Delete multicast group producer activation
Delete multicast producer association\
Delete producer VMs as required
Multicast admin teardown (requires that multicast producer teardown be completed)
Delete multicast group range activation
Delete multicast domain activation
Delete multicast group range
Delete multicast domain
Delete multicast domain group (optional, if it exists)
Appendix:
Unorganized Update workflows.

Activate/deactivate a multicast domain in a zone - Once you activate a multicast domain, the multicast gw infrastructure VMs are started and keep running until the domain is active.
Activate/deactivate multicast group ranges in specific zones
Creating new multicast producer resources in selected zones
Activating multicast group ranges for new producers in selected zones
Creating new multicast consumer resources in selected zones
Activating multicast group ranges for new consumers in selected zones
Creating/augmenting a project based allowlist that allows a list of consumer projects to subscribe to multicast IP addresses
Revoking consumer VPC access through NCC spoke rejection
Enabling/disabling multicast membership logging
Enabling/disabling cross-zone multicast 
Adding new domain activations to existing domain
Adding new group ranges to existing domain
