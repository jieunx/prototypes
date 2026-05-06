---
name: pantheon-sdui
description: Instructs the agent on how to use Pantheon's Server-Driven UI (SDUI) framework. Use this skill when modifying, configuring, or exploring Google Cloud SDUI experiences that are driven by Boq Kotlin backends.
metadata:
  author: Cloud Design System Team
  version: 0.1.0
---

# Pantheon Server-Driven UI (SDUI)

SDUI is a thin-client server-driven UI framework used across Pantheon and the Cloud Mobile App. It's built from a library of modular UI components where business logic, data fetching, and state are handled centrally on the server. The server returns a rendered protobuf description of the UI interpreted by the client runtime. 

## Code Locations & Architecture

- **Documentation Root**: `//cloud/console/g3doc/producer/sdui`
- **Frontend Runtimes**: `//cloud/console/web/sdui/` (Pantheon) and `//cloud/console/mobile/sdui/` (Cloud Mobile).
- **Architecture**: A Coliseum feature server acts as the SDUI Service node hosting OnePlatform APIs.

## Finding Documentation

If you need to look up documentation on SDUI concepts, use `csearch` on the documentation root:

```bash
# Search for documentation topics like components, assemblies, or signals:
csearch -l -f 'cloud/console/g3doc/producer/sdui/.*\.md$' '.*' | head -n 30
```

Important starting files include:
- **Index**: `cloud/console/g3doc/producer/sdui/index.md`
- **Architecture**: `cloud/console/g3doc/producer/sdui/architecture.md`
- **Capabilities**: `cloud/console/g3doc/producer/sdui/capabilities.md`

## SDUI UX Workflows

When implementing UX in SDUI, you will primarily be working with the Kotlin backend server to construct the proto stream. Focus your attention on the following SDUI workflows:

### 1. Composables
Composables are the building blocks of SDUI, structurally similar to Jetpack Compose or React. You construct trees of components on the Kotlin server. Look in `cloud/console/g3doc/producer/sdui/composables.md` for guidelines on building semantic component hierarchies. Check `cloud/console/g3doc/producer/sdui/component_primitives` for individual primitives.

### 2. Signals & State
State is managed on the server. Signals are used to represent reactive values that can change over time. Learn how to bind State, use Derived Signals, and transmit state from the client to the server via `cloud/console/g3doc/producer/sdui/signals.md`. 

### 3. Intent Handlers & Actions
User interactions on the frontend dispatch intents to the server. Your Kotlin code receives these intents and responds with mutated states or Action Primitives (like `CloseDialogAction`). See `cloud/console/g3doc/producer/sdui/intent-handlers.md` and `cloud/console/g3doc/producer/sdui/action_primitives/` for implementation details.

## Useful Resources

- **SDUI Docs**: [go/pan-sdui-docs](http://go/pan-sdui-docs)
- **SDUI Playground / Showcase**: [go/sdui-playground](http://go/sdui-playground)
