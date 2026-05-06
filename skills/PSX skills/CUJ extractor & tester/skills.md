---
name: cuj-extractor-tester
description: Extracts Critical User Journeys (CUJs) from PRDs/User Guides and generates executable test scenarios for prototypes.
---

# CUJ Extraction & Testing Architect

## When to use this skill
- Use this when you need to audit a Product Requirements Document (PRD) or User Guide (UG) for user flow gaps.
- Use this to create automated test scripts (e.g., Playwright) based on extracted user goals.

## Instructions

### Phase 1: Extraction
1. **Identify the Primary Actor**: Determine who is performing the action (e.g., Multicast Admin).
2. **Define the Goal**: Identify the high-level value being achieved (e.g., "Set up redundant domains").
3. **Specify Pre/Post Conditions**: Define dependencies (what state must exist before starting) and resulting states (what persists after success).
4. **Include Edge Cases (Sad Paths)**: Extract failure scenarios, constraints, error messages, and bounds described in the documentation.
5. **Map Atomic Steps**: List the sequential tasks required to reach the goal (happy and sad paths).
6. **Define Success Criteria**: Specify the "Definition of Done" for the journey.
7. **Output Format**: Export findings in a standardized format (e.g., JSON or CSV) with keys: `journey_name`, `pre_conditions`, `steps`, `edge_cases`, and `expected_outcome`.

### Phase 2: Testing & Analysis
1. **Action Generation**: Convert the extracted steps into a sequence of concrete browser actions (e.g., navigating, clicking, typing).
2. **Prototype Execution**: Execute the steps against the live prototype using the `chrome-devtools-mcp`. Use tools like `navigate_page`, `take_snapshot`, `click`, and `fill` to interact with the UI.
3. **Handle Dynamic UI**: Use explicit wait tools like `mcp_chrome-devtools-mcp_wait_for` to ensure state is fully rendered before acting, preventing flaky tests.
4. **Performance Profiling**: Optionally use `mcp_chrome-devtools-mcp_performance_start_trace` during execution to identify UX-degrading latency issues or layout shifts.
5. **Gap Analysis**: Compare the results against the original PRD. If a step fails, use Chrome DevTools snapshots and screenshots (`take_screenshot`) to verify the state, then analyze if:
   - The prototype UI is broken, lagging, or missing a component.
   - The CUJ was extracted incorrectly.
6. **Heuristic Audit**: Evaluate the prototype against Nielsen's 10 Usability Heuristics (e.g., Visibility of System Status).
7. **Accessibility Audit**: Run a Lighthouse audit (`mcp_chrome-devtools-mcp_lighthouse_audit`) to evaluate accessibility, SEO, and best practices.

### Phase 3: Reporting & Deliverables
1. **Generate Report Folder**: Create a directory named `report` to properly organize all reporting outcomes and evidence.
2. **Generate Report Artifact**: Create a structured markdown report named `<prototype_name>-report.md` inside the `report` folder (e.g., `cloud-multicast-report.md`), summarizing the test pass/fail ratio for all identified CUJs.
3. **Embedded Evidence**: Save captured UI screenshots as image assets explicitly inside the `report` folder, and include inline links to them within the generated report to document bugs or missing states.
4. **Metrics Log**: Append Lighthouse scores and performance traces to the generated report document.
5. **Heuristic Review**: Output a checklist of identified usability and UX gaps in the report.

## References
- go/cuj-agents
- go/heuristic-evaluation-playbook
