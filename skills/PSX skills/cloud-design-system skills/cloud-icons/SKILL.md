---
name: cds-icons
description: Accesses, discovers, and embeds the official Google Cloud SVG icon library. Use when searching for standard UI icons, product logos, or material symbols for component design. Don't use for generating new images or non-standard graphical assets.
metadata:
  author: Cloud Design System Team
  version: 0.1.0
---

# Cloud Design System (CDS) Icons

This skill provides access to the complete Google Cloud icon library from google3. These icons should be used when building UI components to ensure visual consistency across the platform.

## Icon Organization

Icons in this skill are stored in the `./icons/` directory. They are organized generally by the following categories/directories:

1.  `common/`: Standard UI icons (e.g., `add.svg`, `delete.svg`, `settings.svg`, `search.svg`, arrows).
2.  `logos/`: Product and service logos (e.g., `compute_engine.svg`, `cloud_storage.svg`).
3.  `logs_greys/`: Grayscale versions of product logos.
4.  `shell/`: Icons specific to the Google Cloud Console shell/navigation.
5.  `shellgm2/`: Updated Google Material 2 era shell icons.
6.  `workspace_logos/`: Google Workspace product logos.

Many icons are also available in specific sizes like `18px/` or `24px/` subdirectories.

## Finding Icons

To find the correct icon, you should primarily **Search** the `./icons/` directory using file name patterns matching the requested action or object.

For example, to find an icon for a "database":
`find ./icons -type f -iname "*database*.svg"`

To find standard material-style actions, primarily look in `common/24px/` or `common/18px/`.

## Usage in Components

When building UI components using CDS (such as with the `cds-web` skill), you typically specify the icon by its Material Symbol ID rather than the SVG content. For example: `<cdsw-button icon='{"name": "cloud_upload"}'></cdsw-button>`. You should cross-reference the filenames here to guess the correct material symbol name (often identical but without the `.svg` extension).

If you must explicitly embed an SVG or the user asks for the Raw SVG content for a specific icon, you should read the contents of the `.svg` file from this skill's `icons` directory and inline it into the HTML/UI.

Example:
```html
<!-- Inlining a custom SVG logo -->
<div class="logo-container">
  <svg xmlns="http://www.w3.org/2000/svg" ...>
    <!-- Embedded content from ./icons/logos/compute_engine.svg -->
  </svg>
</div>
```

## Design Guidelines

- **Size Consistency**: When explicitly embedding icons, ensure they are uniformly sized (typically 18px or 24px) using CSS `width` and `height`, and remove hardcoded `width`/`height` attributes from the root `<svg>` tag if they conflict with your CSS.
- **Coloring**: If an icon should inherit the text color, make sure its primary paths use `fill="currentColor"`. Note that many Product Logos are multi-colored and should retain their original colors.
