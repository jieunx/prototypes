---
name: cds-web
description: Constructs and edits application UIs and page layouts using the Cloud Design System (CDS) web components library. Use when building HTML pages, creating cdsw- component layouts, or applying standard typography and color tokens. Don't use for creating Cloud Compose JSON definitions without the cereal skill.
metadata:
  author: Cloud Design System Team
  version: 0.2.1
---

# Cloud Design System (CDS) Web Components

This skill enables the agent to autonomously build and modify user interfaces using the internal Cloud Design System web components library.

## Context Files

Before starting any UI work, you MUST read the following technical documentation and specifications to understand the available components, their properties, and the core design principles:

1.  **Component API Documentation**: [cdsw-lib-api.md](./references/cdsw-lib-api.md)
2.  **Custom Agent Instructions**: [instructions.md](./references/instructions.md)
3.  **Design Specifications**: [spec.md](./references/spec.md)
4.  **CSS Typography and Color Tokens**: [tokens.json](./references/tokens.json)

## Core Usage Rules

- **Component Library**: ONLY use components defined in the [API documentation](./references/cdsw-lib-api.md). Do not use external UI libraries (like Angular Material) unless explicitly requested.
- **Naming Convention**: All CDS components use the `cdsw-` prefix (e.g., `<cdsw-button>`, `<cdsw-card>`).
- **Design Consistency**: Strictly adhere to the design patterns established in [instructions.md](./references/instructions.md).
- **Icons**: Use only valid Material Symbol IDs in `snake_case`. Refer to the [instructions.md](./references/instructions.md#L27-L35) for a list of common icons.
- **Visual Hierarchy**: Maintain consistent spacing, typography scales, and color tokens as defined in the [spec.md](./references/spec.md) and [tokens.json](./references/tokens.json).
- **Standalone Artifacts**: When creating standalone HTML files, ALWAYS setup a local web server (e.g. `python3 -m http.server`) to serve the pages. ALWAYS use relative path links directly targeting `./assets/` inside the HTML (e.g., `<link rel="stylesheet" href="./assets/styles.css">`). NEVER use absolute local file paths or `file:///` URIs.
- **Symlinking Assets**: ALWAYS symlink the `cds-web/assets` directory into your active working directory, ensuring the local HTML file can correctly resolve the `./assets/*` paths over the local web server.
- **Cloud Compose JSON Conversion**: If you are provided with a Cloud Compose JSON definition and need to generate an HTML page, use the `html-generator.js` script from the `cds-cereal` skill (if that skill is available in your workspace). For example: `node ../cds-cereal/scripts/html-generator.js <input.json> <output.html>`.

## Troubleshooting

- **Components Not Rendering**: 
    - Ensure `assets/components-compiled.min.js` and `assets/styles.css` are correctly linked with relative paths (`./assets/...`).
    - Verify that the page is being served over HTTP (e.g., `localhost:8000`) and NOT via `file://` protocol, as custom elements and some asset loads are blocked by CORS in file mode.
    - Check the browser console for "net::ERR_CONNECTION_REFUSED" or "net::ERR_EMPTY_RESPONSE" which indicates the local server is down.
- **Missing Styles**: Ensure the `<link rel="stylesheet" href="./assets/styles.css">` is in the `<head>`.
## Component Assemblies and Assets

These files are required for the web components to function and style correctly in a browser environment:

- **JS Assembly**: [components-compiled.min.js](./assets/components-compiled.min.js) - The bundled web component logic.
- **Compiled Styles**: [styles.css](./assets/styles.css) - Consolidated styles including tokens, resets, and base styles. Automatically imports Material Symbols and required typography fonts.
- **System Logo**: [cm_logo.svg](./assets/cm_logo.svg).

## Page Assembly Templates

For common high-level layout patterns, refer to these complete HTML assembly examples:

- **Platform Home**: [platform-home.html](./examples/platform-home.html) - Global platform landing page.
- **Resource Page**: [resource-page.html](./examples/resource-page.html) - Product-specific resource views with sidebar navigation.
- **Details Page**: [details-page.html](./examples/details-page.html) - Standard resource detail views.
- **Resource List Page**: [resource-list-page.html](./examples/resource-list-page.html) - Data-heavy resource listings.
- **Data Visualization**: [datavis.html](./examples/datavis.html) - Dashboards and charts using Vega-lite.

## Examples

### HTML Headers Boilerplate

When generating an HTML document, include the following tags in the `<head>` for fonts, icons, styles, and the component library bundle:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your App</title>
  
  <!-- Preconnect for Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  
  <!-- Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&family=Roboto+Mono:wght@400&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
  
  <!-- Material Symbols -->
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
  
  <!-- CDS Web Components and Styles -->
  <link rel="stylesheet" href="./assets/styles.css">
  <script type="module" src="./assets/components-compiled.min.js"></script>
</head>
<body>
  ...
</body>
</html>
```

### Datavis External Dependencies

If you are rendering data visualizations (like `cdsw-data-vis-envelope` or a D3 chart), you must also include the following script tags in your `<head>`:

```html
<!-- Vega and Vega-Lite for declarative charting -->
<script src="https://www.gstatic.com/external_hosted/vega/vega.js"></script>
<script src="https://www.gstatic.com/external_hosted/vega_lite/vega-lite.js"></script>
<script src="https://www.gstatic.com/external_hosted/vega_embed/vega-embed.js"></script>
```

### Creating a Simple Action Button

```html
<cdsw-button
  variant="action"
  primary
  label="Deploy Resource"
  icon='{"name": "cloud_upload"}'
></cdsw-button>
```

### Creating a Layout Card

```html
<cdsw-card title="Resource Status" subtitle="Current health check results" appearance="outlined">
  <div>
    <cdsw-text type="body">All systems are operational.</cdsw-text>
  </div>
  <cdsw-button slot="actions" label="View Details"></cdsw-button>
</cdsw-card>

### Creating a Data Visualization

```html
<cdsw-data-vis-envelope
  title="CPU Usage"
  description="Average vCPU usage across all clusters."
  specification='{
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "data": {
      "values": [{"a": "A", "b": 28}, {"a": "B", "b": 55}, {"a": "C", "b": 43}]
    },
    "mark": "bar",
    "encoding": {
      "x": {"field": "a", "type": "nominal"},
      "y": {"field": "b", "type": "quantitative"}
    },
    "width": "container"
  }'
></cdsw-data-vis-envelope>
```
```
