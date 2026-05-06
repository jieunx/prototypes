# Cloud Multicast Prototype Testing Report

## Phase 1: CUJ Extraction
The core **"Setup Cloud Multicast"** journey for the **"Admin & Producer"** flow was extracted from the prototype and PRD documentation. 

**Extracted Actionable Steps:**
1. **Configuration Type:** Select "Multicast Admin & Producer". 
2. **Infrastructure & Access Setup:** Designate the VPC network to manage IP ranges and choose the reserved internal range.
3. **Define Domains & Ranges:** Define the naming and type (single or group) for Multicast Domains. Set up Group Ranges across instances.
4. **Activate Services:** Provision regional domain activations within specific zones. Link group range activations to domain activations.
5. **Producer Setup:** Configure producer associations (in the same or different VPCs) and define NCC Spoke & Hub mappings if required.
6. **VMs & Security:** Provide target network tags and deploy necessary ingress/egress firewall rules for the network.
7. **Complete:** The wizard finishes processing configurations and safely redirects back to the main Cloud Multicast dashboard list.

## Phase 2 & 3: Testing & Analysis

A live test was conducted on the React/TypeScript prototype at `http://localhost:5173/setup` using the Chrome DevTools MCP.

| Step | Action Performed | Status | Notes |
|---|---|---|---|
| 1 | **Select Configuration Type** | ✅ Pass | Clicked "Multicast Admin & Producer" and advanced step. |
| 2 | **Infrastructure Setup** | ✅ Pass | Successfully populated Multicast Admin Network and Internal Range select boxes. |
| 3 | **Define Domains** | ✅ Pass | Filled out "Domain group name" and validated transition to Domain Creation sub-step. |
| 4 | **Activate Services** | ✅ Pass | Input Domain Activation details (Zone, ID) and Group Range properties. |
| 5 | **Producer Setup** | ✅ Pass | Selected target VPC, Spoke, Hub, and Domain instances for Network Association. |
| 6 | **VMs & Security** | ✅ Pass | Checked "Automatically create default ingress and egress firewall rules" checkbox. Clicked "Complete Setup". |
| 7 | **Redirection & Completion** | ✅ Pass | Form successfully executed logic and pushed history to `http://localhost:5173/` (Dashboard). |

### Screenshot Evidence
![Completed Flow Redirection](./setup_success.png)

## Lighthouse Accessibility Audit Results

A snapshot component audit was rendered against the initial setup page form elements.

- **Accessibility:** 87/100
- **Best Practices:** 100/100
- **SEO:** 67/100  

**Identified Issues (Failures):**
1. **Contrast:** Background and foreground colors do not have a sufficient contrast ratio in certain informative tooltips and disabled button states.
2. **Headings:** Heading elements (`<h1>`, `<h2>`, etc.) are not in a sequentially-descending order throughout the sidebars and form panes.
3. **Semantics:** The document lacks a dedicated `<main>` landmark.
4. **SEO:** The document is missing a comprehensive `<meta name="description">` element.

**Recommendations:**
- Enhance color tokens around tooltips to adhere to WCAG Contrast minimums.
- Wrap the core form component in a `<main>` container for screen reader focus tracking.
- Align page components to properly use `<h1>` through `<h3>` without skipping tiers.
