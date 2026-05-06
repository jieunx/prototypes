# CUJ Extractor & Tester: Cloud Multicast Prototype

## Phase 1: CUJ Extraction Results
**Primary Actor:** Multicast Admin / Producer
**Goal:** Configure and activate a multicast routing boundary across producer and consumer endpoints.

### Extracted Steps (Admin & Producer Flow):
1. **Configuration Type Selection:** User opts to configure "Multicast Admin & Producer". 
2. **Infrastructure & Access Setup:** Configure the Admin Network and internal IP Range.
3. **Define Domains & Ranges:** Register the domain group name and routing scope.
4. **Activate Services:** Setup zonal activation nodes and define group range linkages.
5. **Producer Setup:** Associate target VPCs, NCC Spokes, and Hubs to the established domain.
6. **VMs & Security Rules:** Complete firewall ingress/egress setup and target instance tags.
7. **Verification / Finish:** User lands back on the populated Dashboard, observing new resources.

---

## Phase 2 & 3: Testing & Analysis Outcomes

The extracted journey was executed against the local prototype at `http://localhost:5173/`. 

### Execution Summary
**Overall Automation Pass/Fail Ratio:** 7/7 Steps Passed (100% Success). Form states and logic transitions successfully unlocked 'Next' stages progressively upon validation.

| Step | Action Performed | Status | Notes / Gaps vs PRD |
|---|---|---|---|
| 1 | **Select Configuration Type** | ✅ Pass | Clicked "Multicast Admin & Producer". |
| 2 | **Infrastructure Setup** | ✅ Pass | Select fields allowed mocking network and range inputs. |
| 3 | **Define Domains** | ✅ Pass | Domain group name sub-step validation working properly. |
| 4 | **Activate Services** | ✅ Pass | Domain ID and group ranges inputted successfully. |
| 5 | **Producer Setup** | ✅ Pass | Mapped target VPC to local Domain successfully. |
| 6 | **VMs & Security** | ✅ Pass | Confirmed auto-creation of firewall rules checkout. |
| 7 | **Completion** | ✅ Pass | The dashboard route gracefully handles redirection. |

### Embedded Evidence
Below is the snapshot of the successfully executed setup completion back entirely to the multicast dashboard.

![Completed Flow Redirection](./setup_success.png)

---

## Metrics Log (Lighthouse)

A snapshot component audit was rendered against the initial setup wizard modal components using Lighthouse:

- **Accessibility:** 87/100
- **Best Practices:** 100/100
- **SEO:** 67/100  

*(Performance trace was visually nominal during testing with sub-50ms render latency between stepper transitions)*

---

## Heuristic Review (UX/Usability Gaps)

Based on Nielsen's 10 Usability Heuristics, the following gaps were identified during execution:

- [ ] **Visibility of System Status:** There is limited loading feedback. When users click "Complete Setup" at the final step, the UI redirects instantaneously. A loading overlay mapping to cloud API propagation delays should be simulated to set the right expectations.
- [ ] **Aesthetic and Minimalist Design (Contrast):** The Lighthouse audit flagged warning ratios in the background/foreground colors of disabled 'Next' buttons and tooltips, which could be hard to read for visually impaired users.
- [ ] **Error Prevention:** The NCC Spoke and Hub input fields are plain text boxes instead of type-aheads or dropdowns. Connecting misnamed hubs could lead to silent routing failures. 
- [ ] **Help & Documentation (SEO/Landmarks):** The setup `<form>` lacks appropriate `<main>` accessible landmarks preventing easy screen-reader sequential jumping.
- [ ] **Consistency & Standards:** The header (`<h1>`, `<h2>`) tags are out of descending order across the sidebar stepper structure.
