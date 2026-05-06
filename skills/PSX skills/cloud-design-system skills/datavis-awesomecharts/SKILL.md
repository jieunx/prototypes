---
name: datavis-awesomecharts
description: Instructs the agent on how to use AwesomeCharts (aka Cola), Google's internal composable layers data visualization framework on google3 used heavily in Cloud Monitoring. Use this skill when modifying or building dense and rich data charts in Pantheon.
metadata:
  author: Cloud Data Visualization Team
  version: 0.1.0
---

# AwesomeCharts (Cola) Visualization Library

AwesomeCharts (internally known as Cola - "Composable Layers") provides a modular and scalable visualization framework for representing dense and rich data in Google Cloud domains. It is widely used in Cloud Stackdriver Monitoring and other Cloud Platform applications.

## Core Concepts & Code Location

- **Frontend/TypeScript Code:** `//visualization/awesomecharts` 
- **CodeSearch Hint:** Searching `project:pantheon` along with `AwesomeCharts` is useful to find usages in Cloud Console.

AwesomeCharts heavily utilizes a Redux-like state management pattern. Incoming telemetry and UI signals are processed by reducers to update a centralized state tree. You will often encounter domains like `analytics_event_generator` which handle monitoring events declaratively.

## Finding Internal Documentation

Because AwesomeCharts is an internal google3 library, it relies on internal documentation. Agents should proactively search for documentation using internal tools when asked to work with it.

To find detailed technical instructions, search for `llm_index_v0.md` or `README.md` files within the `visualization/awesomecharts` directory using the internal `csearch` tool:

```bash
# To find technical explanations and LLM-friendly indexes for specific components:
csearch -f 'visualization/awesomecharts/.*\.md$' '.*' | head -n 30
```

For example, detailed architectural information about the analytics generator can be found in `//visualization/awesomecharts/contributions/monitoring/analytics_event_generator/llm_index_v0.md`. This details the Redux-like state management pattern, signal sequence matching, and pure reducer mutations.

## Useful Resources

- **Shortlink:** [go/awesomecharts](http://go/awesomecharts)
- **Contribution Model:** [go/composable-layers](http://go/composable-layers)
- **Discussion/Support Group:** `stackdriver-viz-team@google.com`
- **YAQS Tag:** `#awesomecharts`

## Best Practices

1. **Locating Components**: When tasked with modifying an AwesomeCharts component (e.g., layers, charts, reducers), first locate its markdown documentation in `google3/visualization/awesomecharts/...` to read its specifications and test guidelines.
2. **State Mutations**: Always use pure functions when adding or mutating the state tree through reducers. Ensure tests are updated (`[name]_test.ts`) whenever reducer mutations are modified.
