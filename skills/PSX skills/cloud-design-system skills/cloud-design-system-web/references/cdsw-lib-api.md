<!-- THIS FILE IS AUTO-GENERATED. DO NOT EDIT DIRECTLY. -->

# Cloud Design System (CDS) Web Component Library Documentation

This document provides the technical specification for generating HTML using the CDS Web Components.

## General Usage Rules

1. **Boolean Attributes**: If an attribute is boolean (e.g., `disabled`, `primary`, `open`), its presence implies `true`. Do not set `primary="true"`.
2. **JSON Attributes**: Complex data (arrays, objects) must be passed as valid JSON strings into attributes (e.g., `items='[{"label":"Home"}]'`).
3. **Slots**: Content is projected using standard Web Component slots. If a slot is named, use `<div slot="name">`.

---

## Base Interfaces

### `IAccessibleElement`

Base interface for elements that need to handle ARIA attributes.

- **Properties**:
  - `aria-label` (string): Defines a string value that labels the current element.
  - `aria-labelledby` (string): Identifies the element (or elements) that labels the current element.
  - `aria-describedby` (string): Identifies the element (or elements) that describes the object.

### `IInteractiveElement`

Base interface for interactive elements, adding standard interaction states.

- **Extends**: `IAccessibleElement`
- **Properties**:
  - `taborder` (number): Specifies the tab order of an element (when the tab button is used for navigating).
  - `disabled` (boolean): Indicates whether the element is disabled.
  - `disabledTooltip` (IDisabledTooltip | string): Configuration for a tooltip to show when the element is disabled.
  - `ariaControls` (string): Identifies the element (or elements) whose contents or presence are controlled by the current element.
  - `ariaExpanded` (string): Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed.

### `IOverlayElement`

Base interface for overlay elements.

- **Properties**:
  - `triggerElementId` (string): Unique id for the element that triggers the overlay.
  - `position` (OverlayPosition): Position of the overlay.
  - `open` (boolean): Indicates whether the overlay is open.
  - `match-trigger-width` (boolean): Indicates whether the overlay should match the width of the trigger element.

## Component Reference

### `CdswActionBar`

A top-level page header containing a title, navigation button, and action buttons.

- **Interface**: `IActionBar`
- **Tag Name**: `<cdsw-action-bar>`
- **Attributes**:
  - `title` (string): The main page heading.
  - `badge` (BadgeType): Optional badge to display next to the title.
  - `show-close-button` (boolean): Whether to show the close button.
  - `show-navigation-button` (boolean): Whether to show the navigation button.
- **Slots**:
  - `middle-buttons` (IButton[]): Buttons to display in the middle section.
  - `right-buttons` (IButton[]): Buttons to display in the right section.
- **Events**:
  - `navigation-click` (Event): Emitted when the navigation button is clicked.
  - `close-click` (Event): Emitted when the close button is clicked.

### `CdswBadge`

Small status indicator.

- **Interface**: `IBadge`
- **Tag Name**: `<cdsw-badge>`
- **Attributes**:
  - `type` (BadgeType): The type of badge to display.

### `CdswBreadcrumbs`

Navigation trail containing individual breadcrumb items.

- **Interface**: `IBreadcrumbs`
- **Tag Name**: `<cdsw-breadcrumbs>`
- **Attributes**:
  - `items` (BreadcrumbItem[]): The list of breadcrumb items.

### `CdswButton`

Interactive button element.

- **Interface**: `IButton`
- **Tag Name**: `<cdsw-button>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `variant` (ButtonVariant): The visual style of the button.
  - `label` (string): The primary text displayed within the button.
  - `link` (string): The URL to navigate to when clicked.
  - `primary` (boolean): Applies primary color scheme.
  - `small` (boolean): Reduces the size of the button.
  - `selected` (boolean): Indicates if the button is in a selected state (e.g., in a toggle group).
  - `external` (boolean): Whether the link should open in a new tab.
  - `open` (boolean): Whether the optional menu is open.
  - `icon` (IIcon): An optional icon to display.
  - `icon-position` (ButtonIconPosition): Position of the icon relative to the label.
  - `menu` (IMenu): Optional menu to display on click.
  - `tooltip` (string | ITooltip | IRichTooltip): Optional tooltip to display on hover.

### `CdswCallout`

A floating popover dialog anchored to a target element.

- **Interface**: `ICallout`
- **Tag Name**: `<cdsw-callout>`
- **Attributes**:
  - `target` (string): The ID of the element this callout anchors to.
  - `heading` (string): Title text displayed at the top of the callout.
  - `position` (string): Position relative to the target element. ('top' | 'right' | 'bottom' | 'left')
  - `pointer-position` (string): Alignment of the beak pointer along the callout edge. ('start' | 'center' | 'end')
  - `edge-position` (string): Alignment of the callout edge relative to the target. ('start' | 'center' | 'end')
  - `open` (boolean): Visibility state of the callout.
- **Slots**:
  - `footer` (any[]): Footer content elements (usually buttons, and/or step pagination).
  - `content` (any[]): Main content elements.
- **Events**:
  - `closed` (CustomEvent): Emitted when the callout is closed. Details: none

### `CdswCalloutTour`

Orchestrates a multi-step tour using callouts.

- **Interface**: `ICalloutTour`
- **Tag Name**: `<cdsw-callout-tour>`
- **Attributes**:
  - `active` (boolean): Whether the tour is currently active.
  - `steps` (ICallout[]): Configuration objects for each step of the tour.
- **Events**:
  - `finished` (CustomEvent): Emitted when the tour is finished. Details: none

### `CdswCard`

Basic container for grouping related content.

- **Interface**: `ICard`
- **Tag Name**: `<cdsw-card>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `appearance` (ICardAppearance): Visual appearance style.
  - `title` (string): Header title text.
  - `subtitle` (string): Header subtitle text.
  - `link` (string): URL to navigate to when the entire card is clicked.
- **Slots**:
  - `media` (any[]): Image or media content to display at the top.
  - `actions` (IButton[]): Action buttons to display in the footer.
  - `content` (any[]): Main body content.

### `CdswCheckbox`

Selection control allowing multiple options.

- **Interface**: `ICheckbox`
- **Tag Name**: `<cdsw-checkbox>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `label` (string): Text label displayed next to the checkbox.
  - `hint` (string): Helper text displayed below the label.
  - `checked` (boolean): Whether the checkbox is checked.
  - `indeterminate` (boolean): Whether the checkbox is in an indeterminate state (mixed).
- **Events**:
  - `change` (CustomEvent): Emitted when the checkbox value changes. Detail: { checked: boolean }

### `CdswChecklist`

List of items with status icons indicating progress.

- **Interface**: `IChecklist`
- **Tag Name**: `<cdsw-checklist>`
- **Attributes**:
  - `items` (IChecklistItem[]): The list of checklist items.
  - `active-item-index` (number): The index of the currently active/highlighted item.
  - `title-heading-number` (number): The heading level for item titles (e.g., 3 for <h3>).
  - `type` (string): Whether the list is sequential (numbered) or non-sequential. ('sequential' | 'non-sequential')

### `CdswChip`

Compact element for input, attributes, or actions.

- **Interface**: `IChip`
- **Tag Name**: `<cdsw-chip>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `label` (string): Text label of the chip.
  - `removable` (boolean): Whether the chip shows a remove (x) button.
  - `selectable` (boolean): Whether the chip can be selected.
  - `editable` (boolean): Whether the chip label can be edited inline.
  - `selected` (boolean): Whether the chip is currently selected.
  - `suggestive` (boolean): Whether to use a pill shape (more rounded).
  - `input` (boolean): Whether this chip acts as an input element (e.g. in a text field).
- **Events**:
  - `removed` (CustomEvent): Emitted when the remove button is clicked. Detail: { label: string }
  - `selection-change` (CustomEvent): Emitted when the chip is selected. Detail: { selected: boolean, label: string }
  - `change` (CustomEvent): Emitted when the chip label is edited. Detail: { label: string }

### `CdswCmList`

A cloud matter style list component for items, links, or actions.

- **Interface**: `ICmList`
- **Tag Name**: `<cdsw-cm-list>`
- **Attributes**:
  - `items` (ICmListItem[]): The list of items to display.

### `CdswCodeSnippet`

Displays code snippets.

- **Interface**: `ICodeSnippet`
- **Tag Name**: `<cdsw-code-snippet>`
- **Attributes**:
  - `key-selector` (string): If present, displays as a masked API key selector with this value.
  - `key-selector-label` (string): Label for the key selector mode.
  - `code` (string): The code content to display.
  - `shell` (boolean): Whether to display a shell prompt ($).
  - `inline` (boolean): Whether to display inline.

### `CdswComparisonTable`

Compares products or features in a table format.

- **Interface**: `IComparisonTable`
- **Tag Name**: `<cdsw-comparison-table>`
- **Attributes**:
  - `rows` (IComparisonTableRow[]): Definitions for the table rows.
  - `products` (IComparisonTableProduct[]): Data for the products (columns).
  - `table-style` (IComparisonTableStyle): Visual style of the comparison table.

### `CdswConsoleNav`

Vertical navigation sidebar used in the console.

- **Interface**: `IConsoleNav`
- **Tag Name**: `<cdsw-console-nav>`
- **Attributes**:
  - `items` (IConsoleNavItemBase[]): The list of navigation items.

### `CdswDatePicker`

Date input field with calendar picker.

- **Interface**: `IDatePicker`
- **Tag Name**: `<cdsw-date-picker>`
- **Attributes**:
  - `value` (string): The selected date value (YYYY-MM-DD).
  - `label` (string): Label for the input field.
- **Events**:
  - `change` (CustomEvent): Emitted when the date value changes. Detail: { value: string | null }

### `CdswDefinitionList`

A list of terms and their definitions.

- **Interface**: `IDefinitionList`
- **Tag Name**: `<cdsw-definition-list>`
- **Attributes**:
  - `items` (IDefinitionListItem[]): The list of definitions.

### `CdswDetails`

Expandable disclosure widget.

- **Interface**: `IDetails`
- **Tag Name**: `<cdsw-details>`
- **Attributes**:
  - `label` (string): The summary text displayed when collapsed.
  - `open` (boolean): Whether the details are expanded.
- **Slots**:
  - `content` (any[]): The hidden content.

### `CdswDatavisEnvelope`

A wrapper for data visualizations that provides a consistent header and footer.  IMPORTANT: Native usage of this component requires `<script>` tags for `vega`, `vega-lite`, and `vega-embed` to be manually included in the `<head>` of your HTML document.

- **Interface**: `IDatavisEnvelope`
- **Tag Name**: `<cdsw-datavis-envelope>`
- **Attributes**:
  - `specification` (string): The Vega-Lite specification for the visualization.
  - `title` (string): The title of the visualization.
  - `description` (string): The description of the visualization.

### `CdswDialog`

Modal dialog for alerts or confirmations.

- **Interface**: `IDialog`
- **Tag Name**: `<cdsw-dialog>`
- **Extends**: `IOverlayElement`
- **Attributes**:
  - `heading` (string): Title of the dialog.
- **Slots**:
  - `actions` (IButton[]): Footer action buttons.
  - `content` (any[]): Body content.

### `CdswDivider`

Horizontal rule/divider.

- **Interface**: `IDivider`
- **Tag Name**: `<cdsw-divider>`
- **Attributes**:
  - `spacing` (string): CSS margin value (e.g., "0").
  - `inset` (boolean): Adds standard indentation.

### `CdswEasyCopy`

Wrapper to easily copy text to clipboard.

- **Interface**: `IEasyCopy`
- **Tag Name**: `<cdsw-easy-copy>`
- **Attributes**:
  - `icon-name` (string): Optional icon name override.
  - `copy-text` (string): The text to copy to clipboard.
  - `tooltip-text` (string): Tooltip text before copying.
  - `copied-tooltip-text` (string): Tooltip text after copying.
  - `always-show-copy-button` (boolean): Whether to always show the copy button (default is show on hover).
- **Slots**:
  - `content` (any[]): Content to display (which triggers the copy button visibility).

### `CdswEmptyState`

Placeholder display for empty data states.

- **Interface**: `IEmptyState`
- **Tag Name**: `<cdsw-empty-state>`
- **Attributes**:
  - `title` (string): Main title text.
  - `body` (string): Description body text.
  - `illustration-url` (string): URL for an illustration image.
- **Slots**:
  - `link` (IButton): Action button.

### `CdswExpandButton`

Inline text button that reveals content.

- **Interface**: `IExpandButton`
- **Tag Name**: `<cdsw-expand-button>`
- **Attributes**:
  - `label-collapsed` (string): Label when collapsed.
  - `label-expanded` (string): Label when expanded.
  - `expanded` (boolean): Whether the content is expanded.
- **Slots**:
  - `content` (any[]): The hidden content.

### `CdswExpandingRow`

Row component that expands to show details.

- **Interface**: `IExpandingRow`
- **Tag Name**: `<cdsw-expanding-row>`
- **Attributes**:
  - `header` (string): Visible header content.
- **Slots**:
  - `content` (any[]): Hidden detail content.

### `CdswFilter`

Filter input bar.

- **Interface**: `IFilter`
- **Tag Name**: `<cdsw-filter>`
- **Attributes**:
  - `value` (string): The current filter value.
  - `no-borders` (boolean): Whether to remove top/bottom borders.
  - `filter-auto-suggester` (boolean): Whether to show the help tooltip for filter syntax.
- **Events**:
  - `filter-input` (CustomEvent): Emitted when the filter input value changes. Detail: { value: string }

### `CdswFilterChips`

Container for selection chips.

- **Interface**: `IFilterChips`
- **Tag Name**: `<cdsw-filter-chips>`
- **Attributes**:
  - `selection` (string): Selection mode: 'single' or 'multiple'.
- **Slots**:
  - `chips` (IChip[]): The list of chip components. (default <slot>)
- **Events**:
  - `change` (CustomEvent): Emitted when the selection changes. Detail: { selected: string[] }

### `CdswFocusGroup`

Manages keyboard navigation (arrow keys) for its children.

- **Interface**: `IFocusGroup`
- **Tag Name**: `<cdsw-focus-group>`
- **Attributes**:
  - `show-outline` (boolean): Whether to show the group's focus outline.
- **Slots**:
  - `content` (any[]): The content elements to manage focus for.

### `CdswFormList`

Editable list of complex objects using a form template.

- **Interface**: `IFormList`
- **Tag Name**: `<cdsw-form-list>`
- **Attributes**:
  - `title` (string): Title of the list.
  - `title-field` (string): The property key to use as the item's display title.
  - `metadata-field` (string): The property key to use as secondary metadata.
  - `required` (boolean): Whether the list is required (shows label).
  - `items` (IFormListDataItem[]): The data items in the list.
  - `form-template` (IFormListItemField[]): The form fields definition for editing items.
- **Events**:
  - `change` (CustomEvent): Emitted when the list items change. Detail: { items: IFormListDataItem[] }

### `CdswHelpButton`

Icon button triggering a help tooltip.

- **Interface**: `IHelpButton`
- **Tag Name**: `<cdsw-help-button>`
- **Attributes**:
  - `position` (string): Position of the tooltip. ('top' | 'bottom' | 'left' | 'right')
- **Slots**:
  - `content` (any[]): Tooltip content.

### `CdswIcon`

Material Symbol icon.

- **Interface**: `IIcon`
- **Tag Name**: `<cdsw-icon>`
- **Attributes**:
  - `name` (string): Snake_case name of the material symbol (e.g. 'arrow_forward').
  - `large` (boolean): Whether to use the larger size (24px). Default is 18px.
  - `filled` (boolean): Whether to use the filled variant of the icon.

### `CdswIntervalPicker`

Selector for time duration intervals.

- **Interface**: `IIntervalPicker`
- **Tag Name**: `<cdsw-interval-picker>`
- **Attributes**:
  - `intervals` (IIntervalPickerInterval[]): List of predefined intervals.
  - `has-custom` (boolean): Whether to allow custom interval selection.
- **Events**:
  - `change` (CustomEvent): Emitted when the selected interval changes. Detail: { value: { startTime: string, endTime: string } }

### `CdswKeyValueList`

Vertical list of key-value pairs.

- **Interface**: `IKeyValueList`
- **Tag Name**: `<cdsw-key-value-list>`
- **Attributes**:
  - `items` (IKeyValueListItem[]): The list items.

### `CdswLink`

Text link component.

- **Interface**: `ILink`
- **Tag Name**: `<cdsw-link>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `text` (string): The link text.
  - `href` (string): The URL.
  - `icon` (IIcon): Optional icon to display.
  - `icon-position` (LinkIconPosition): Position of the icon.
  - `new-tab` (boolean): Whether to open in a new tab.

### `CdswList`

Simple vertical list.

- **Interface**: `IList`
- **Tag Name**: `<cdsw-list>`
- **Attributes**:
  - `variant` (ListType): List style variant.
  - `items` (IListItem[]): List items (strings).

### `CdswMenu`

Menu container of menu items.

- **Interface**: `IMenu`
- **Tag Name**: `<cdsw-menu>`
- **Attributes**:
  - `items` (IMenuSection[]): The menu sections containing menu items.

### `CdswMessage`

Status alert/banner message.

- **Interface**: `IMessage`
- **Tag Name**: `<cdsw-message>`
- **Attributes**:
  - `type` (IMessageType): The severity/type of the message.
  - `vertical-alignment` (boolean): Whether to vertically align content.
- **Slots**:
  - `actions` (IButton[]): Action buttons.
  - `content` (string): The message text (Primary slot).

### `CdswPlatformBar`

Global top navigation bar.

- **Interface**: `IPlatformBar`
- **Tag Name**: `<cdsw-platform-bar>`
- **Attributes**:
  - `project` (string): The current project name.
  - `console-nav-enabled` (boolean): Whether the console navigation hamburger menu is enabled.
- **Events**:
  - `menuclick` (CustomEvent): Emitted when the main menu button is clicked.

### `CdswProgressBar`

Linear progress indicator.

- **Interface**: `IProgressBar`
- **Tag Name**: `<cdsw-progress-bar>`
- **Attributes**:
  - `max` (number): Maximum value.
  - `value` (number): Current value (0-100). Omit for indeterminate state.

### `CdswProgressSpinner`

Circular progress spinner.

- **Interface**: `IProgressSpinner`
- **Tag Name**: `<cdsw-progress-spinner>`
- **Attributes**:
  - `value` (number): Current value (0-100). Omit for indeterminate.

### `CdswPromotionCard`

Marketing/Feature announcement card.

- **Interface**: `IPromotionCard`
- **Tag Name**: `<cdsw-promotion-card>`
- **Attributes**:
  - `title` (string): Title text.
  - `svg-icon` (string): SVG string for the icon.
  - `badge` (BadgeType): Optional badge type.
  - `dismissible` (boolean): Whether the card can be dismissed.
- **Events**:
  - `dismissed` (CustomEvent): Emitted when the card is dismissed. Details: none

### `CdswRadioGroup`

Radio button group.

- **Interface**: `IRadioGroup`
- **Tag Name**: `<cdsw-radio-group>`
- **Attributes**:
  - `name` (string): Name attribute for grouping.
  - `value` (string): Value of the selected radio button.
  - `label` (string): Label text.
  - `items` (IRadio[]): Array of radio items.
- **Events**:
  - `change` (CustomEvent): Emitted when the selected radio button changes. Detail: { value: this.value }

### `CdswRichCard`

Advanced card with icon and complex header.

- **Interface**: `IRichCard`
- **Tag Name**: `<cdsw-rich-card>`
- **Attributes**:
  - `appearance` (ICardAppearance): Visual appearance.
  - `title` (string): Header title.
  - `subtitle` (string): Header subtitle.
  - `icon-name` (string): Icon name for the header.
  - `link` (string): Link for the whole card.
- **Slots**:
  - `actions` (IButton[]): Footer actions.
  - `card-action` (IButton | ISlideToggle): Action element for the header (e.g. toggle or menu).
  - `title-actions` (any): Additional content in the title area (e.g. badges).
  - `content` (any[]): Main body content.

### `CdswRichTooltip`

Advanced tooltip with HTML content.

- **Interface**: `IRichTooltip`
- **Tag Name**: `<cdsw-rich-tooltip>`
- **Extends**: `IOverlayElement`
- **Attributes**:
  - `open-on-hover` (boolean): Whether to open on hover.
  - `show-close-button` (boolean): Whether to show the close button.
- **Slots**:
  - `trigger` (IIcon | IButton): The element that triggers the tooltip. (Default slot)
  - `content` (any[]): Main content for tooltip.
  - `actions` (IButton[]): Optional action buttons in tooltip footer.

### `CdswScorecardCell`

Cell in a scorecard.

- **Interface**: `IScorecardCell`
- **Tag Name**: `<cdsw-scorecard-cell>`
- **Attributes**:
  - `label` (string): Label text.
  - `value` (string): Value text.
- **Slots**:
  - `footnote` (any): Footnote content.

### `CdswScorecard`

Horizontal set of metrics.

- **Interface**: `IScorecard`
- **Tag Name**: `<cdsw-scorecard>`
- **Slots**:
  - `cells` (IScorecardCell[]): List of scorecard cells.

### `CdswSectionNav`

Sidebar navigation for specific sections.

- **Interface**: `ISectionNav`
- **Tag Name**: `<cdsw-section-nav>`
- **Attributes**:
  - `items` (AnySectionNavItem[]): Main navigation items.
  - `footer-items` (AnySectionNavItem[]): Footer navigation items.
  - `header` (ISectionNavHeader): Header configuration.
  - `collapsed` (boolean): Whether the nav is collapsed.
- **Events**:
  - `nav-click` (CustomEvent): Emitted when a navigation item is clicked. Detail: { groupLabel?: string, collapsed?: boolean, id?: string }. Note: The href property is for semantic purposes. You MUST attach a nav-click event listener to handle page transitions.

### `CdswSelect`

Dropdown select input.

- **Interface**: `ISelect`
- **Tag Name**: `<cdsw-select>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `options` (string[]): Array of option strings.
  - `label` (string): Label text.
  - `value` (string): Selected value.
  - `open` (boolean): Whether the dropdown is open.
- **Events**:
  - `change` (CustomEvent): Emitted when the selected value changes. Detail: { value: string | null }

### `CdswSelectionBar`

Floating bar for bulk actions.

- **Interface**: `ISelectionBar`
- **Tag Name**: `<cdsw-selection-bar>`
- **Attributes**:
  - `label` (string): Label text (e.g. "items selected").
  - `selected` (number): Number of items selected.
- **Slots**:
  - `actions` (IButton[]): Action buttons.
- **Events**:
  - `clear-click` (Event): Emitted when the clear button is clicked.

### `CdswSlider`

Range slider input.

- **Interface**: `ISlider`
- **Tag Name**: `<cdsw-slider>`
- **Attributes**:
  - `min` (number): Minimum value.
  - `max` (number): Maximum value.
  - `step` (number): Step increment.
  - `value` (number): Current value.
  - `disabled` (boolean): Whether disabled.
  - `ticks` (boolean): Whether to show tick marks.
  - `thumb-label` (boolean): Whether to show value label on thumb.
- **Events**:
  - `change` (CustomEvent): Emitted when the slider value changes. Detail: { value: number }

### `CdswSlideToggle`

Toggle switch input.

- **Interface**: `ISlideToggle`
- **Tag Name**: `<cdsw-slide-toggle>`
- **Attributes**:
  - `label` (string): Label text.
  - `hint` (string): Helper hint text.
  - `selected` (boolean): Whether checked/selected.
  - `disabled` (boolean): Whether disabled.

### `CdswSnackbar`

Toast notification.

- **Interface**: `ISnackbar`
- **Tag Name**: `<cdsw-snackbar>`
- **Attributes**:
  - `message` (string): Message text.
  - `duration` (number): Duration in ms before auto-hiding.
  - `open` (boolean): Whether open.
- **Slots**:
  - `action` (IButton): Action button. (Default slot)
- **Events**:
  - `closed` (CustomEvent): Emitted when the snackbar is closed. Details: none

### `CdswSplitButton`

Button with a dropdown menu arrow.

- **Interface**: `ISplitButton`
- **Tag Name**: `<cdsw-split-button>`
- **Attributes**:
  - `label` (string): The text label of the button.
  - `variant` (string): The visual style of the button, ButtonVariant.
  - `primary` (boolean): Applies primary color scheme.
  - `disabled` (boolean): Whether the button is disabled.
  - `open` (boolean): Whether menu is open.
  - `menu` (IMenu): Menu to open with the dropdown button.

### `CdswSubtask`

Slide-out panel for sub-tasks.

- **Interface**: `ISubtask`
- **Tag Name**: `<cdsw-subtask>`
- **Extends**: `IOverlayElement`
- **Attributes**:
  - `heading` (string): Heading text.
  - `no-padding` (boolean): Whether the subtask content has padding.
  - `show-close-button` (boolean): Whether to show the close button.
- **Slots**:
  - `actions` (IButton[]): Subtask footer actions.
  - `content` (any[]): Content elements. (Default slot)

### `CdswSummaryColumn`

Right-side summary panel.

- **Interface**: `ISummaryColumn`
- **Tag Name**: `<cdsw-summary-column>`
- **Attributes**:
  - `title` (string): Title text.
  - `badge` (BadgeType): Optional badge.
  - `floating` (boolean): Whether it stays fixed on scroll.
- **Slots**:
  - `content` (any[]): Content elements. (Default slot)

### `CdswTable`

@interface ITable  Data table.

- **Interface**: `ITable`
- **Tag Name**: `<cdsw-table>`
- **Attributes**:
  - `headers` (ITableHeader[]): Column headers definitions.
  - `rows` (ITableRow[]): Row data.
  - `title` (string): Table title.
  - `selection-mode` (TableSelectionMode): Selection mode.
  - `show-filter` (boolean): Whether to show filter input.
  - `show-columns-chooser` (boolean): Whether to show column chooser button.
  - `show-selection-controls` (boolean): Whether to show selection controls (checkboxes).
  - `expandable` (boolean): Whether rows are expandable.
  - `show-pagination` (boolean): Whether to show pagination controls.
- **Slots**:
  - `left-actions` (IButton[]): Actions on the left of the toolbar.
  - `right-actions` (IButton[]): Actions on the right of the toolbar.

### `CdswTabs`

Tab group container.

- **Interface**: `ITabs`
- **Tag Name**: `<cdsw-tabs>`
- **Slots**:
  - `tabs` (ITab[]): List of tabs. (Default slot)

### `CdswTab`

Individual tab and corresponding panel. Use only within a cdsw-tabs container.

- **Interface**: `ITab`
- **Tag Name**: `<cdsw-tab>`
- **Attributes**:
  - `label` (string): Tab label.
  - `active` (boolean): Whether active.
- **Slots**:
  - `content` (any[]): Tab content. (Default slot)
- **Events**:
  - `change` (CustomEvent): The tab changed. Detail: { index: number, label: string }

### `CdswTag`

Key-value display tag.

- **Interface**: `ITag`
- **Tag Name**: `<cdsw-tag>`
- **Attributes**:
  - `key-text` (string): Text for the key part.
  - `value-text` (string): Text for the value part.

### `CdswText`

Typography wrapper component.

- **Interface**: `IText`
- **Tag Name**: `<cdsw-text>`
- **Attributes**:
  - `type` (TextType): Text style type.
  - `size` (TextSize): Text size.
  - `prop` (Object): Optional data for the property of the containing component that this text node is attached to, used for bubbling up via cdsw-text-change event.
  - `plaintext` (boolean): Whether to force plaintext (no HTML interpretation).
  - `editable` (boolean): Whether the text is editable inline.
- **Slots**:
  - `text` (string): The text content.
- **Events**:
  - `cdsw-text-change` (CustomEvent): The updated text and associated property when user changes the text in editable state. Detail: { text: string, prop: Object }

### `CdswTextField`

Text input field.

- **Interface**: `ITextField`
- **Tag Name**: `<cdsw-text-field>`
- **Extends**: `IInteractiveElement`
- **Attributes**:
  - `label` (string): Label text.
  - `placeholder` (string): Placeholder text.
  - `value` (string): Current value.
  - `hint` (string): Helper hint text.
  - `chips` (string[]): List of chips (for chip input mode).
  - `rows` (number): Number of rows (for textarea).
  - `maxlength` (number): Max character length.
  - `readonly` (boolean): Whether readonly.
  - `textarea` (boolean): Whether to render as a textarea.
- **Slots**:
  - `prefix` (string | IButton | IIcon): Prefix content.
  - `suffix` (string | IButton | IIcon): Suffix content.
- **Events**:
  - `change` (CustomEvent): Emitted when the input value changes. Detail: { value: string }
  - `chips-change` (CustomEvent): Emitted when chips change. Detail: { value: string[], type: string }
  - `chip-update` (CustomEvent): Emitted when a chip is updated. Detail: { index: number, oldValue: string, newValue: string, chips: string[] }

### `CdswToggleButton`

Toggle button.

- **Interface**: `IToggleButton`
- **Tag Name**: `<cdsw-toggle-button>`
- **Attributes**:
  - `label` (string): Label text.
  - `variant` (string): Variant. ('flat' | 'filled')
  - `small` (boolean): Whether small.
  - `primary` (boolean): Whether primary.
  - `selected` (boolean): Whether selected.
  - `icon-selected` (string | IIcon): Icon for the selected state.
  - `icon-unselected` (string | IIcon): Icon for the un-selected state.
- **Events**:
  - `change` (CustomEvent): Emitted when the toggle button is clicked. Detail: { selected: boolean }

### `CdswToggleButtonGroup`

Segmented button group.

- **Interface**: `IToggleButtonGroup`
- **Tag Name**: `<cdsw-toggle-button-group>`
- **Attributes**:
  - `selection` (string): Selection mode. ('single' | 'multiple')
- **Slots**:
  - `buttons` (IButton[]): Child buttons. (Default slot)
- **Events**:
  - `change` (CustomEvent): Emitted when the selection changes. Detail: { value: number[] }

### `CdswTooltip`

Simple hover tooltip.

- **Interface**: `ITooltip`
- **Tag Name**: `<cdsw-tooltip>`
- **Attributes**:
  - `content` (string): Tooltip text content.
  - `position` (TooltipPosition): Position.
- **Slots**:
  - `trigger` (any): Trigger element.

### `CdswTree`

Hierarchical tree view.

- **Interface**: `ITree`
- **Tag Name**: `<cdsw-tree>`
- **Attributes**:
  - `nodes` (ITreeNode[]): Root nodes.
- **Events**:
  - `load-more` (CustomEvent): Emitted when a 'load-more' node is clicked. Detail: { nodeId: string }
  - `toggle` (CustomEvent): Emitted when a node is toggled (expanded/collapsed). Detail: { nodeId: string }
  - `select` (CustomEvent): Emitted when a node is selected. Detail: { nodeId: string }

### `CdswUnfold`

Section with preview text that expands to show more content.

- **Interface**: `IUnfold`
- **Tag Name**: `<cdsw-unfold>`
- **Attributes**:
  - `heading` (string): Heading text.
  - `preview-text` (string): Preview text displayed when collapsed.
  - `heading-level` (number): Heading level (e.g. 1-6).
  - `expanded` (boolean): Expanded state.
- **Slots**:
  - `content` (any[]): Hidden content.

### `CdswUniversalBreadcrumbBar`

Platform-level breadcrumb bar.

- **Interface**: `IUniversalBreadcrumbBar`
- **Tag Name**: `<cdsw-universal-breadcrumb-bar>`
- **Attributes**:
  - `items` (BreadcrumbItem[]): Breadcrumb items.

### `CdswPanel`

A flexible panel container for sidebars or modal content.

- **Interface**: `IPanel`
- **Tag Name**: `<cdsw-panel>`
- **Attributes**:
  - `header` (IActionBar): Configuration for the panel header.
  - `no-padding` (boolean): Whether to remove default padding from the content area.
  - `no-border` (boolean): Whether to remove the default border.
  - `sticky-footer` (boolean): Whether the footer should stick to the bottom.
- **Slots**:
  - `content` (any[]): Main content.
  - `footer` (any[]): Footer content.
  - `sub-header` (any[]): Sub-header content.

### `CdswGcaPanel`

A specialized sliding panel for the Gemini Cloud Assist experience.

- **Interface**: `IGcaPanel`
- **Tag Name**: `<cdsw-gca-panel>`
- **Attributes**:
  - `open` (boolean): Whether the panel is open/visible.
- **Slots**:
  - `content` (any[]): The main content of the panel.

## Enums

### `OverlayPosition`

Enum representing the position of an overlay element.

- **Values**:
  - `Top`: 'top'
  - `Right`: 'right'
  - `Bottom`: 'bottom'
  - `Left`: 'left'
  - `Center`: 'center'

### `BadgeType`

Available badge types.

- **Values**:
  - `Preview`: 'preview'
  - `New`: 'new'

### `ButtonVariant`

Available button styles.

- **Values**:
  - `Stroked`: 'stroked'
  - `Flat`: 'flat'
  - `Text`: 'text'

### `ButtonIconPosition`

Position of the icon relative to the button label.

- **Values**:
  - `Before`: 'before'
  - `After`: 'after'

### `ICardAppearance`

Visual appearance style for the card.

- **Values**:
  - `raised`
  - `outlined`

### `ChecklistItemState`

State of a checklist item.

- **Values**:
  - `completed`
  - `error`
  - `pending`

### `ConsoleNavItemType`

Types of navigation items in the console nav.

- **Values**:
  - `Default`: 'default'
  - `Group`: 'group'
  - `HorizontalRule`: 'horizontal-rule'

### `AnyConsoleNavItem`

Union type of all console navigation items.

- **Values**:
  - `IConsoleNavItem`
  - `IConsoleNavGroup`
  - `IConsoleNavHorizontalRule`

### `LinkIconPosition`

Icon position for links.

- **Values**:
  - `Before`: 'before'
  - `After`: 'after'

### `ListType`

Supported list variations.

- **Values**:
  - `Default`: 'default'
  - `Unordered`: 'unordered'
  - `Ordered`: 'ordered'

### `IMessageType`

Type of message.

- **Values**:
  - `informational`
  - `active-assist`
  - `success`
  - `warning`
  - `error`
  - `destructive`

### `SectionNavItemType`

Types of section navigation items.

- **Values**:
  - `Header`: 'header'
  - `Group`: 'group'
  - `Item`: 'item'

### `AnySectionNavItem`

Any section navigation item.

- **Values**:
  - `ISectionNavHeader`
  - `ISectionNavGroup`
  - `ISectionNavItem`

### `TableCellType`

Supported table cell content types.

- **Values**:
  - `Text`: 'text'
  - `Link`: 'link'
  - `Icon`: 'icon'
  - `StatusIcon`: 'status-icon'
  - `OverflowMenu`: 'overflow-menu'
  - `Meter`: 'meter'
  - `Tags`: 'tags'

### `TableSelectionMode`

Selection mode for the table.

- **Values**:
  - `selection-mode` ('multiple' | 'single' | 'none'): The selection mode.

### `TextType`

Supported text types.

- **Values**:
  - `Body`: 'body'
  - `Label`: 'label'
  - `Title`: 'title'
  - `Headline`: 'headline'
  - `Display`: 'display'

### `TextSize`

Supported text sizes.

- **Values**:
  - `Small`: 'small'
  - `Medium`: 'medium'
  - `Large`: 'large'

### `TooltipPosition`

Position of the tooltip.

- **Values**:
  - `top`
  - `bottom`
  - `left`
  - `right`

### `TreeNodeType`

Type of tree node.

- **Values**:
  - `node`
  - `load-more`

## Support Interfaces

### `IEditableElement`

Base interface for editable elements, which enables content editable internally on assigned text nodes.

- **Properties**:
  - `texteditable` (boolean): Indicates whether the element is in text edit mode.

### `IDisabledTooltip`

Configuration for disabled tooltip.

- **Properties**:
  - `text` (string): The text content of the tooltip.
  - `direction` (TooltipPosition): The position of the tooltip relative to the element.

### `BreadcrumbItem`

Individual breadcrumb item.

- **Properties**:
  - `label` (string): The display text for the item.
  - `href` (string): The URL to navigate to when clicked.
  - `icon` (IIcon): An optional icon to display.
  - `interactive` (boolean): Whether the item is interactive (clickable).

### `IChecklistItem`

Item in a checklist.

- **Properties**:
  - `state` (ChecklistItemState): The state of the checklist item.
  - `title` (string): The title of the checklist item.
  - `description` (string): The description of the checklist item.

### `ICmListItem`

Individual item within a cm list.

- **Properties**:
  - `title` (string): The title of the menu item.
  - `description` (string): A description to display below the title.
  - `href` (string): An optional URL to navigate to when the menu item is clicked.
  - `target` (string): An optional target for the URL.
  - `prefixIcon` (IIcon): An optional icon to display before the title.
  - `suffixIcon` (IIcon): An optional icon to display after the title.
  - `disabled` (boolean): Whether the menu item is disabled.
  - `action` (any): An optional action to perform when the menu item is clicked.

### `IComparisonTableProductAttributeValue`

Value of a product attribute in the comparison table.

- **Properties**:
  - `text` (string): The text to display.
  - `href` (string): The URL to navigate to when clicked.

### `IComparisonTableStyle`

Style of the comparison table.

- **Properties**:
  - `style` (string): The style of the comparison table.

### `IComparisonTableAction`

Action to perform when a comparison table product is clicked.

- **Properties**:
  - `type` (string): The type of action.
  - `label` (string): The label to display.
  - `icon` (string): The icon to display.

### `IComparisonTableProduct`

Product to display in the comparison table.

- **Properties**:
  - `name` (string): The name of the product.
  - `description` (string): A description of the product.
  - `learnMoreHref` (string): The URL to navigate to when the product is clicked.
  - `attributes` (Record<string, IComparisonTableProductAttributeValue | IComparisonTableProductAttributeValue[]>): The attributes of the product.
  - `highlighted` (boolean): Whether the product is highlighted.
  - `action` (IComparisonTableAction): The action to perform when the product is clicked.

### `IComparisonTableRow`

Row to display in the comparison table.

- **Properties**:
  - `key` (string): The key of the row.
  - `label` (string): The label of the row.

### `IConsoleNavItemBase`

Base interface for console navigation items.

- **Properties**:
  - `type` (ConsoleNavItemType): The type of navigation item.

### `IConsoleNavItem`

Default console navigation item.

- **Extends**: `IConsoleNavItemBase`
- **Properties**:
  - `type` (ConsoleNavItemType): The type of navigation item.
  - `label` (string): The label of the navigation item.
  - `badge` (string): The badge of the navigation item.
  - `icon` (IIcon): The icon of the navigation item.
  - `active` (boolean): Whether the navigation item is active.
  - `pinned` (boolean): Whether the navigation item is pinned.

### `IConsoleNavGroup`

Group console navigation item.

- **Extends**: `IConsoleNavItemBase`
- **Properties**:
  - `type` (ConsoleNavItemType): The type of navigation item.
  - `label` (string): The label of the navigation item.
  - `actionIcon` (string): The icon to display for the group action.
  - `items` (IConsoleNavItem[]): The items in the group.

### `IConsoleNavHorizontalRule`

Horizontal rule console navigation item.

- **Extends**: `IConsoleNavItemBase`
- **Properties**:
  - `type` (ConsoleNavItemType): The type of navigation item.

### `IDefinitionListItem`

Item in a definition list.

- **Properties**:
  - `title` (string): The title of the definition.
  - `definition` (string): The definition of the title.

### `IFormListItemField`

Field in a form list item.

- **Properties**:
  - `key` (string): The key of the field.
  - `field` (ITextField | ISelect): The field to display.

### `IFormListDataItem`

Data item in a form list.

- **Properties**:
  - `id` (string): The ID of the data item.
  - `data` (Record<string, any>): The data of the data item.

### `IIntervalPickerInterval`

Interval definition for interval picker.

- **Properties**:
  - `label` (string): Display label.
  - `duration` (number): Duration in milliseconds.

### `IKeyValueListItem`

Item in a key-value list.

- **Properties**:
  - `key` (string): The key of the item.
  - `value` (string | ITag[]): The value of the item.
  - `actions` (IButton[]): The actions of the item.

### `IListItem`

Item in a list.

- **Properties**:
  - `text` (string): The text of the list item.
  - `items` (IListItem[]): The nested list items.

### `IMenuItem`

Item within a menu.

- **Properties**:
  - `label` (string): Label text.
  - `note` (string): Optional additional text under label.
  - `support` (string): Optional suffix text to the right of label.
  - `internalLink` (string): Optional internal link URL.
  - `externalLink` (string): Optional external link URL.
  - `disabled` (boolean): Whether the item is disabled.
  - `indented` (boolean): Whether the item has left indentation.
  - `selected` (boolean): Whether the item is selected.
  - `icon` (IIcon): Optional icon to display.
  - `tooltip` (ITooltip): Optional tooltip content.

### `IMenuSection`

Section of menu items.

- **Properties**:
  - `items` (IMenuItem[]): The menu items.
  - `header` (string): Optional section header.
  - `hasSeparator` (boolean): Whether to show a separator above the section.

### `IRadio`

Radio button.

- **Properties**:
  - `label` (string): The label of the radio button.
  - `name` (string): The name of the radio button.
  - `value` (string): The value of the radio button.
  - `hint` (string): The hint of the radio button.
  - `checked` (boolean): Whether the radio button is checked.
  - `disabled` (boolean): Whether the radio button is disabled.
  - `disabledTooltip` (string): The tooltip of the radio button.

### `ISectionNavItemBase`

Base interface for section navigation items.

- **Properties**:
  - `type` (SectionNavItemType): The type of the section navigation item.

### `ISectionNavHeader`

Header section navigation item.

- **Extends**: `ISectionNavItemBase`
- **Properties**:
  - `type` (SectionNavItemType.Header): The type of the section navigation item.
  - `label` (string): The label of the section navigation item.
  - `href` (string): The href of the section navigation item.
  - `icon` (IIcon): The icon of the section navigation item.
  - `pinned` (boolean): Whether the section navigation item is pinned.

### `ISectionNavItem`

Item section navigation item.

- **Extends**: `ISectionNavItemBase`
- **Properties**:
  - `type` (SectionNavItemType.Item): The type of the section navigation item.
  - `id` (string): The id of the section navigation item.
  - `label` (string): The label of the section navigation item.
  - `href` (string): The href of the section navigation item.
  - `link` (string): The link of the section navigation item.
  - `icon` (IIcon): The icon of the section navigation item.
  - `active` (boolean): Whether the section navigation item is active.

### `ISectionNavGroup`

Group section navigation item.

- **Extends**: `ISectionNavItemBase`
- **Properties**:
  - `type` (SectionNavItemType.Group): The type of the section navigation item.
  - `label` (string): The label of the section navigation item.
  - `icon` (IIcon): The icon of the section navigation item.
  - `items` (ISectionNavItem[]): The nested list items.
  - `expanded` (boolean): Whether the section navigation item is expanded.

### `ITableCellBase`

Base interface for table cell content.

- **Properties**:
  - `type` (TableCellType): The type of the cell content.

### `ITableCellText`

Text cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (text).
  - `value` (string): The text value.

### `ITableCellLink`

Link cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (link).
  - `text` (string): The link text.
  - `href` (string): The link URL.
  - `external` (boolean): Whether the link should open in a new tab.

### `ITableCellIcon`

Icon cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (icon).
  - `name` (string): The icon name.

### `ITableCellStatusIcon`

Status icon cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (status-icon).
  - `name` (string): The icon name.
  - `status` (string): The status of the icon.

### `ITableCellOverflowMenu`

Overflow menu cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (overflow-menu).
  - `menu` (IMenu): The menu element.
  - `tooltip` (string): The tooltip text.

### `ITableCellMeter`

Meter cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (meter).
  - `value` (number): The meter value.
  - `text` (string): The meter text.

### `ITableCellTags`

Tags cell content.

- **Extends**: `ITableCellBase`
- **Properties**:
  - `type` (TableCellType): The type of the cell content (tags).
  - `items` (ITag[]): The tags items.

### `IAnyTableCell`

Any table cell content.

- **Properties**:
  - `any` (string | number | ITableCellText | ITableCellLink | ITableCellIcon | ITableCellStatusIcon | ITableCellButton | ITableCellMeter | ITableCellTags): The cell content.

### `ITableHeader`

Table header.

- **Properties**:
  - `key` (string): The key of the header.
  - `label` (string): The label of the header.
  - `sortable` (boolean): Whether the header is sortable.
  - `tooltip` (string): The tooltip of the header.
  - `sortDirection` ('asc' | 'desc' | 'none'): The sort direction of the header.
  - `align` ('left' | 'right' | 'center'): The alignment of the header.

### `ITableRow`

Table row.

- **Properties**:
  - `cells` (Record<string, IAnyTableCell>): The cells of the row.
  - `details` (string): The details of the row.
  - `selected` (boolean): Whether the row is selected.
  - `expanded` (boolean): Whether the row is expanded.

### `ITreeNode`

Tree node.

- **Properties**:
  - `type` (TreeNodeType): The type of the tree node.
  - `id` (string): The id of the tree node.
  - `label` (string): The label of the tree node.
  - `icon` (string): The icon of the tree node.
  - `count` (number): The count of the tree node, utilized for load-more nodes.
  - `children` (ITreeNode[]): The children of the tree node.
  - `expanded` (boolean): Whether the tree node is expanded.
  - `selected` (boolean): Whether the tree node is selected.
  - `alwaysShowActions` (boolean): Whether the tree node always shows actions.

