---
name: datavis-vitruvius
description: Instructs the agent on how to use Vitruvius, Google's internal data visualization framework on google3. Use this skill when modifying or building charts in Pantheon or other internal dashboards.
metadata:
  author: Cloud Data Visualization Team
  version: 0.1.0
---

# Vitruvius Data Visualization Library

Vitruvius is an extensible, customer-focused, innovative data visualization system for all of Cloud & Google, predominantly used in Pantheon (Google Cloud Console).

## Core Concepts & Code Location

- **Frontend/TypeScript Code:** `//visualization/vitruvius` (CodeSearch: `project:"Vitruvius visualizations"` or simply `project:pantheon` for integrations).
- **Java Sources:** `//java/com/google/visualization/vitruvius`
- **Java Tests:** `//javatests/com/google/visualization/vitruvius`

## Finding Internal Documentation

Because Vitruvius is an internal google3 library, it relies on internal documentation. Agents should proactively search for documentation using internal tools when asked to work with Vitruvius.

To find detailed technical instructions, search for `llm_index_v0.md` or `README.md` files within the `visualization/vitruvius` directory using the internal `csearch` tool:

```bash
# To find technical explanations and LLM-friendly indexes for specific components:
csearch -f 'visualization/vitruvius/.*\.md$' '.*' | head -n 30
```

For example, detailed information about the `EventTimeline` component is available at `//visualization/vitruvius/event_timeline/llm_index_v0.md`. Read these files using `cat` or internal file viewing tools to understand API surfaces, key interfaces (e.g., `TimelineEvent`, `EventTimelineEmbeddedViewState`), and test harnesses.

## Useful Resources

- **Shortlink:** [go/vitruvius](http://go/vitruvius)
- **Discussion/Support Group:** `g/vitruvius-users` (for announcements and questions).
- **Demo Document:** [go/vitruvius-demo-doc](http://go/vitruvius-demo-doc) - use this to understand how to start a local demo when fixing bugs or developing new features.
- **Onboarding Guide:** [go/conplat-datavis-onboard](http://go/conplat-datavis-onboard) (or `//cloud/console/g3doc/core/teams/ui_infrastructure/data_visualization/onboard.md`).

## Best Practices

1. **Locating Components**: When tasked with modifying a Vitruvius component (e.g., swimlanes, histograms, flow diagrams), first locate its markdown documentation in `google3/visualization/vitruvius/...` to read its specifications and testing strategies.
2. **Testing**: Vitruvius components are heavily tested using Angular Component Harnesses and screenshot-based regression tests. Update these tests concurrently with any UI changes.
