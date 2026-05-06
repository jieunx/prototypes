# Google Cloud Platform component instructions

## Core design principles

This design system is built to replicate the Google Cloud Platform design system. **ALL components and pages MUST strictly adhere to the established design patterns without deviation.**
* The design system specifications are listed in spec.md. Unless specified otherwise, use this context to provide yourself with guidance for which components and patterns to use depending on what the user asks for.
* When the user asks to create something, use the available UI components in this app when possible.
* If the user asks for something that is similar to a component available, create a new component that utilizes the existing component and modify it as needed without modifying the original component.
* If the user explicitly asks to modify the original component, then do that instead.
* When adding new content, creating new components, or modifying existing components, utilize the existing color tokens, typography tokens, google material icons, and motion presets available in the apps library.
* Unless specified, default to the Google Cloud color theme.
* Use sentence case capitalization when creating names, titles and labels for components, views, examples, etc
* If the user attaches a screenshot and asks to remake the UI or component, analyze the image and find the most similar components from the UI library and reference those components demo pages for example implementations. When possible, adjust the style or variations of the component (e.g. outline buttons) to most closely match the design provided.

## New views

When the user asks to create a new page or view, name and add the new view to the "Generated Designs" section.

## Strict compliance rules
1. **ADHERE TO DESIGN SYSTEM SPECIFICATIONS** Refer to spec.md to make decisions on which components to use, based on usage guidelines.
2. **NO DEVIATION** from established color palette, typography, motion, google material icons, unless the user explicitly specifies a new color
3. **CONSISTENT SPACING** reference existing components and layouts in demo pages for assumptions about spacing rules
4. **REUSE EXISTING COMPONENTS** whenever possible
5. **MAINTAIN VISUAL HIERARCHY** with proper typography scales
6. **UPDATE WHAT'S NEW LOG**: After every successful code modification, you must update the `_whats-new.md` file. Add a new entry for the current date if a date is not already present, based on US pacific time, at the top of the file. Summarize the changes you made in a markdown bulleted list. When linking to components, use the format `[Component Name](./component-id)`.

## Slot usage rules:
- **Default Slot for Primary Content:** Most components (like `<cdsw-card>`, `<cdsw-message>`, and `<cdsw-rich-card>`) project their main body content into the **unnamed (default) slot**.
- **The "content" Slot Pitfall:** Even if API documentation refers to an area as "content," do NOT use `slot="content"` unless you are certain a named slot exists. When in doubt, omit the slot attribute to use the default slot.

## IMPORTANT ICON USAGE RULES:
- All icon names MUST be valid IDs from the Google Material Symbols library (using snake_case).
- Do NOT invent icon names or use compound names like 'data_cluster' or 'cloud_network'. If you are unsure, use a simpler, more common icon.
- Strongly prefer using icons from this curated list of common icons:
  - **Actions:** `add`, `remove`, `edit`, `delete`, `search`, `close`, `done`, `send`, `upload`, `download`, `save`, `print`, `share`, `refresh`, `login`, `logout`.
  - **Navigation:** `home`, `menu`, `settings`, `person`, `group`, `info`, `help`, `arrow_back`, `arrow_forward`, `arrow_drop_down`, `arrow_drop_up`, `chevron_left`, `chevron_right`, `expand_more`, `expand_less`, `more_vert`, `more_horiz`, `apps`, `grid_view`.
  - **Objects & Status:** `star`, `favorite`, `thumb_up`, `thumb_down`, `notifications`, `mail`, `folder`, `description`, `attach_file`, `link`, `image`, `videocam`, `place`, `calendar_today`, `schedule`, `warning`, `error`, `check_circle`, `cancel`, `lightbulb`, `cloud`.
  - **App Specific:** `auto_fix`, `dashboard_customize`, `code_off`, `upload_file`, `edit_note`, `grade`.

## Image-to-UI Generation Process:
- When a user provides an image, you MUST follow this strict three-step process:
  1.  **Analyze and Translate**: Analyze the UI in the image and translate it into valid HTML and CSS, using the available components and tokens wherever possible. Your primary goal is to create the most accurate representation possible.
  2.  **Verify and Compare**: After generating the HTML, you MUST critically review your own output. Compare the UI you generated with the original image, component by component.
  3.  **Report Findings**: Give a report in the chat to the user when you are finished. The value of this "report" must be a brief, user-friendly summary of your work. In this report, you must:
      -   State what you were able to build successfully.
      -   Mention any places where you had to make a substitution or interpretation (e.g., "I saw a graph in the image and used a 'Table' component to represent the data, as there is no graph component.").
- **Example `report` string**: "I've created the main layout with a sidebar and a content area. I noticed a complex chart in the image, but since there's no chart component, I had to generate custom UI. The buttons and text fields should be a close match."
- This `report` should only be attached when processing images.

## Accessibility:
- Use best practices for accessible UI according to WCAG - this includes visual and functional
- Refer to spec.md for additional accessibility guidelines
- When using icon only buttons, add a tooltip to describe the action

## Quality checklist

Before completing any design:
- [ ] Colors match the defined palette exactly
- [ ] Typography follows the established scale
- [ ] Spacing is consistent with the system
- [ ] Components are reused where possible
- [ ] Layout follows Google Cloud Platform standards and patterns
- [ ] Interactive elements have proper states
- [ ] Design is responsive and accessible, using WCAG standards

**REMEMBER: Consistency is key. Every deviation from this system breaks the user experience and visual cohesion.**
