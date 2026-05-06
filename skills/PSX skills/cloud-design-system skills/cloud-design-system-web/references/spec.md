# Action Bar

The action bar provides orientation, identification, and actions associated with specific scopes.

### Guidelines

#### Description

* Contains a content title (page- or panel-level) and contextually appropriate actions




#### When it's used

* To identify the main actions or subject of the page
* To provide actions relevant to the page-level scope
* To identify the main action in top, bottom, left, or right panels


#### When it's not used

* For grouping or identifying in-page content (only one action bar per panel)
* For surfacing contextually inappropriate actions (e.g., save form)
* For creating a horizontally-aligned layout within a page or panel


- To show actions only available on a specific tab

- For task completion buttons (e.g., zero-state actions, form submission) 

- For content other than buttons

#### Requirements

###### Actions

- Actions must be applicable to the scope identified by the title text
- Only text primary button types are supported
- Use collapsible buttons for responsive behavior; otherwise, use supported accessible alternatives

###### Main pages

- A main page title is required
- Navigation and actions can be included as needed

###### Top or bottom panels

- A panel title and an expand/collapse toggle button are required
- Actions can be included as needed

###### Left or right panels

- A panel title and an expand/collapse toggle button are required
- Actions can be included as needed

#### Configurations

###### Navigation

- A back button is provided for root pages (pages not in left navigation)
- The back button navigates back in browser history
- Developers must specify a parent page if browser history is unavailable
- An override is available to specify an alternative page if navigating back would lead to a create or edit page
- The Back button's tooltip text must match its accessibility label and state the destination page



###### Page refresh

- An optional button to trigger a page refresh excluding the platform UI (one bar and core navigation)

- On hover or long-press, shows time elapsed since last refresh or page load
- Tooltip and ARIA label state "Refresh Updated [X minutes/hours/days] ago"

- When selected, page content empties and a spinner displays

#### UI Writing

- **Main page title:** 
  - Refer to UI text guidance for [empty states](/components/empty-state#UlNDXq21Fz4g7UYZ7KlV), [resource lists](/components/resource-list#UmbOBzxllCJQLPJr1Mfr), [resource details](/components/details-page#UmbTjM0OM7I5vCrBHN0N), and [form pages](/guides/form-launcher#Uly7MVZcOaEUrN4CyqTU) for formatting
- **Buttons:**
  - Use VERB+NOUN or VERB if the noun is clear from context
  - If buttons relate to the same object, the noun can be dropped after the first button

### Accessibility

# Active Assist Recommendations

Active Assist is a portfolio of features and services that fuse the ‘magic’ of Google Cloud (data, ML, intelligence) with best practices to simplify cloud management.
These proactive services simplify cloud operations through cost optimization, security, reliability, performance, and sustainability.

### Guidelines

#### Description

- Active Assist recommenders are services on Google Cloud that provide optimization recommendations for Google Cloud products and resources 
  - <a href="https://sites.google.com/corp/google.com/active-assist/about?authuser=0" target="_blank">Learn more</a>
  - [List of recommenders](https://cloud.google.com/recommender/docs/recommenders)
- Recommenders provide recommendations based on your resource usage by using machine learning or heuristics. This helps users manage the complexity of their cloud infrastructure to keep it running smoothly and efficiently.
- In the cloud console, users can discover, learn about, and apply recommendations
- If you're interested in creating a recommender for a Google Cloud product, please start with the guide at [go/active-assist-onboarding](https://sites.google.com/corp/google.com/active-assist/onboarding?authuser=0) 
- If your product already has its own recommender, or users could benefit by seeing recommendations from an existing recommender within your product's context, then this spec is for you

#### User experience

In the Cloud Console we show recommendations in two different environments:
1. Recommendation hub
2. “In-context” of a Cloud product the recommendation acts on


###### Recommendation hub

###### All recommendations and category page

- Recommendations will appear in tables in these pages. The recommendation table has high level information that is sortable and filterable

###### Recommendation subtask / detail page

- The recommendation subtask shows all details about the insight that lead to the recommendation, and the recommendation itself. Here users can apply, dismiss, or share the recommendation

###### In-product context

###### Resource list

- Recommendations are shown in a column in the resource list when a recommendation for that resource is present

##### **Resource detail**
- Recommendations should also be shown within a resource’s detail page

###### Recommendation subtask

- The recommendation subtask shows all details about the insight that lead to the recommendation, and the recommendation itself
- Here users can apply, dismiss, or share the recommendation

#### Integration

- In the Cloud Console we show recommendations in two different environments:
  1. Recommendation hub
  2. “In-context” of a Cloud product the recommendation acts on
  3. To display the details of the recommendation, both environments use:

###### Recommendation Hub

- All recommendations and recommendation category pages
- The All recommendations and category pages display recommendations in a sortable and filterable table

##### **Recommendations table**
- Most of the content in the recommendations table is automatically populated via the API, with two exceptions

1. **Recommendation column**
  - The recommended action the user takes. This should be action based (ex. Remove a VM) and unique to the recommendation type for filtration.
  - Exclude the outcome in the recommendation name.
  - Try not to duplicate information included in other columns
2. **Benefit column**
  - Word count: 4 - 9 words
  - The Recommendation column answers, “what should I do?” and the Benefit column addresses “why I should do it.”
  - Quantify the benefit, if possible.
  - If you can’t quantify, be as specific as you can. The benefit column should include more details than the category column. Here are some examples:
    - Instead of “improve security” say prevent unauthorized access
    - Instead of “improve performance” say prevent packet loss
    - Be specific about which resources are impacted (e.g. VMs).
  - The Benefit column can be written as a benefit:
    - Remove X excess permissions and improve security
    - Improve visibility into your VMs
  - The Benefit column can also be written as a preventative:
    - Prevent this instance from going offline
  - Cost savings should be written as “Save up to $$$/month”


###### In-context

##### **Resource list**
- Message bar
- Recommendation table column
- Multiple recommendations button
- Single recommendation button

##### **Message bar**
- The message component summarizes the recommendations, draws attention to their presence, and may allow the user to filter the table by recommendations
  - Message content: Summarize the benefits to be gained by applying recommendations. Include a “learn more” link to documentation about the recommendations shown on this page.
  - Action button (optional): You can include a “view in table” button that will automatically filter the table to show resources with recommendations present.
- Use the <a href="/components/message" target="_blank">cfc-message component</a> "informational" type

###### Recommendation table column

- Add a “Recommendations” column to your table

##### **Single recommendation**
- If a given resource has an associated recommendation, use a <a href="https://pantheon.corp.google.com/demo2/components/active-assist-split-button/demos?mods=pan_ng2&e=13802955&inv=1&invt=Abyyrw" target="_blank">cfc-active-assist-split-button</a> to show the recommendation

##### **Multiple recommendations**
- If there are multiple recommendations on a single resource, [cfc-active-assist-split-button](https://pantheon.corp.google.com/demo2/components/active-assist-split-button/demos?mods=pan_ng2&e=13802955&inv=1&invt=Abyyrw) becomes a menu dropdown that allows the user to see a list of the recommendations before making a selection.
- Button text should be action-oriented and concise. Remember that button and menu text are shared with the subtask title, and recommendation name in the rec hub.
- Once the user presses a recommendation button, the recommendation detail subtask appears

###### Resource detail

- Recommendations should be shown in the detail page of a resource
- This is an opportunity to see more details about the recommendations, before diving into the full detail subtask
- Our guidance about showing recommendations in resource detail pages is WIP, but in general recommendations should follow the patterns described in the <a href="/components/details-page" target="_blank">resource detail</a> spec 

###### Recommendation detail subtask

- Use the <a href="https://pantheon.corp.google.com/demo2/components/active-assist-subtask/demos?mods=pan_ng2&e=13802955&inv=1&invt=AbyytQ" target="_blank">cfc-active-assist-subtask</a> component

##### Subtask header
- The header area is controlled by the Active Assist subtask component, but you are able to set the title
- Recommendation title
  - The recommendation title should align with the button name in the recommendation table columns in-context and in the Rec Hub

##### Body content
- The body content is fully customizable for your needs. If you do choose to customize beyond the basic experience shown above, please adhere to the basic structure of content described here: 
  - Insight summary
  - Insight details
  - Recommendation summary
  - Recommendation details

##### Subtask footer
- CTA
- Direct apply – best experience for the user. CTA text should be “Apply”
- View documentation” – A common fallback when we aren’t able to use direct apply, or multiple steps are involved to complete the recommendation
- Link to a page to complete the action – e.g. “View disk details” for when the user needs to take an action available on another page

### Accessibility

# Area Chart

Area charts are used to visualize the value of a numeric variable in relation to another variable, which imposes an ordering over it (for example, time).

### Guidelines

#### Description

- Displays quantitative values over a continuous interval or time period
- Frequently used to show trends and analyze data changes over time
- Stacked area charts can display part-to-whole relationships over time


#### When it’s used

- To show changes over time
- To show continuous data
- To show part-to-whole relationships over time
- To show a correlation of metrics over time

###### Stacked area chart

- To use when when working with multiple time series
- To visualize part-to-whole relationships and category contribution to the total 

###### Single time series area chart

- To show variation from a baseline

###### Area sparkchart

- To highlight the general shape of a trend in a compact form
- Fit neatly into scorecards and tables cells 

#### When it’s not used

- For showing data that is not continuous (e.g., an open funnel where users move between groups)
- To display more than 8 time series on a stacked area chart
- When working with multiple time series that overlap on the horizontal axis


#### Requirements

###### Single time series area chart

- The Y-axis of a single time series area chart must not be truncated
- Unlike a line chart, a single time series area chart must have a zero baseline because the filled area displays the total value

###### Multiple time series area chart

- Don’t overlap the time series on the horizontal axis. When the time series intersect, there’s no way to assure full visibility 
- Instead, use a stacked area chart to show part-to-whole relationships 

###### Stacked area charts

- Stacked area charts should feature no more than 8 time series with categorical colors
- The bottom, most fill on the chart can be a darker shade of color to draw focus

###### Brushing

- When brushing, a hover card must appear indicating the current values of each category

- Brushing synchronized in grouped charts to improve readability and highlight comparisons across multiple charts

###### Keyboard navigation

- The line chart is built with keyboard navigation in mind
- The arrow keys can be used to navigate and explore the data within the charts

#### Configurations

##### 1. Y-Axis 
Represents the measure of the metric being tracked over time. Can be placed on the left or right

##### 2. X-Axis
Represents time intervals through a series of major and minor ticks

##### 3. Areas
Datapoints are plotted and connected by a line(s), with the area beneath the line filled

##### 4. Legend
Can be used to delineate categories of information plotted


### Accessibility

# Badge

A badge is a visual indication that provides supplemental information about a feature or product. In Cloud, badges are used to indicate a feature or product's launch stage.

### Guidelines

#### Description

A badge is a visual indicator providing supplemental information about a feature or product. In Cloud, badges indicate a feature or product's launch stage. There are two types:
- **Preview badge:** Informs users of a feature or product's "Preview" launch stage for legal or product requirements and to set user expectations
- **New badge:** Highlights entry points to new features or products to drive feature discovery and improve engagement


#### When it’s used

###### Preview badge

- To inform users that a feature or product is in the "Preview" stage
- To communicate that a feature or product is in active development, setting expectations for future changes

###### New badge

- To highlight entry points to a new feature or product
- It’s anchored to navigational UI such as console navigation, section navigation or tabs

#### When it’s not used

- For any statuses or callouts other than product release states, as it leads to visual clutter. Use text directly in the title with parentheses or brackets instead

###### Preview badge

- Don't place preview badges on entry points or navigational UI

- Don't place a preview badge in or next to a button

- Don't place preview badges inside text fields

###### New badge

- New badges should only be used to denote navigational entry points to new features and products
- Badges don't provide enough information to explain the benefits of the feature. To provide additional context for a feature, use a callout instead

- Don't attach new badges to checkboxes, radio selections, page headings, or other non-navigational UI

- Don't mix "New" badges and "Preview" badges on the same feature

- Avoid using multiple badges at once. If there are multiple new features, prioritize which ones would benefit users most

#### Where it’s used

###### Preview badge

- To the right of the product name in the section navigation (for an entire product in Preview)

- To the right of a feature or product name within a page canvas, such as page titles or headings


- To the right of a section heading in-page

- To the right of a heading or label in a form

- In a select dropdown to indicate the state of a software or API option

- Next to form section headings

###### New badge

- Next to new product entry points in the Pantheon left navigation

- Inside flyout menus from the Pantheon left navigation

- In the product section navigation to denote new items

- Inside tabs to indicate the entire tab section is new
- **It's not used to denote new items within the tab**

#### Requirements

- Use of badges is restricted to product release states
##### **Preview badge**
- If you have a product or legal requirement for launch stage badge text that is different than “preview,” please contact the <a href="/support" target="_blank">Cloud Design System</a> team with details about your requirement.
##### **New badges**
- Require integration with [Tropos](https://pantheon.corp.google.com/demo2/services/targeting?e=PanGm2themeLaunch::PanGm2themeEnabled,PanGm2themeDarkLaunch::PanGm2themeDarkEnabled&mods=pan_ng2&inv=1&invt=Abyo9Q), a global throttling mechanism that will control end-user exposure to badges across the console
- Disappear after user engagement with the product/feature, after an expiration date if no engagement, or after being shown a certain number of times


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Badges have passed all accessibility tests to be compliant with WCAG 2.1.

We test components in isolation. You need to test the Badge component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Badge.

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.

###### Visual Design Tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Color alone is not used to convey meaning.**: When viewing a badge, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color (included)
- **Badge content meets color contrast requirements.**: The contrast between the text and background color is at least 4.5:1.1.4.3 Contrast (Minimum)
 (included)
- **Badge meets color contrast requirements against the content background..**: The contrast between the badge and surrounding background is at least 3:1.1.4.3 Contrast (Minimum) (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes

- **Badges are visible and functional when the screen is magnified. **: When you zoom the screen to 400%, you can use badges with no loss of information. 1.4.10 Reflow (included)

# Bar Chart

Bar charts are used to show discrete, numerical comparisons across categories. One axis of the chart shows the specific categories being compared and the other axis represents a discrete value scale.

### Guidelines

#### Description

- Used to display discrete, numerical comparisons across categories
- One axis shows the categories, and the other shows a discrete value scale 


#### When it’s used

###### Standard bar chart

- Compare things between groups or track changes over time 
- Working with discrete data such as events
- Working with categorical data such as states 
- Can include an overlay and highlights




###### Stacked bar chart

- For comparing change over time and distribution in multiple time series
- Recommended for fewer than 4 time series

###### Grouped bar chart

- For comparing categorical data

###### Bar sparkchart

- When working with discrete data, such as events or errors
- Can be embedded in sentences, tables, and scorecards
- Can have a threshold, highlights and an overlay
- Can show negative values
- A binary sparkbar can efficiently display binary data such as presence/absence, occurrence/non-occurrence, and win/loss

#### Requirements

- The Y-axis must not be truncated; the baseline must always start at zero. Truncating the axis breaks the relationship between the size of the rectangle and the data value
- The Y-axis scale for standard bar charts should be chosen so that the height of the time series occupies approximately 80% of the chart area
- When a user hovers on a bar chart: the data value must update to the hovered value, and all bars (except the hovered ones) must reduce opacity to 50%
- Synchronized hover behavior is recommended for charts with a shared time range

### Accessibility

# Breadcrumbs

Breadcrumbs are a flattened representation of the application's hierarchical tree. They provide navigational context and often offer links back to parent pages.

### Guidelines

#### Description

- Acts as a navigational aid, not a summary

#### When it’s used

- When users need navigational context within a hierarchical structure
- When users need to easily navigate back to parent pages 


#### When it’s not used

- When a navigation path is not hierarchical
- When there are minimal differences in resource types or views that would create unhelpful redundancy and visual noise


#### Requirements

- Breadcrumbs must use links styled as a text primary button to link to parent pages 
- Breadcrumbs are links, not buttons, due to their primary use case of navigating the user
- The final label in the breadcrumb should not be hyperlinked when it represents the current location

#### Configurations

###### Non-interactive breadcrumbs

- Use plain text when there is no destination URL or the user lacks permission to view the parent page

###### Breadcrumbs with leading icons

- Use leading icons to express traversal of different resources

###### Breadcrumb with eyebrows

- This configuration can be used if the user is traversing different resource types and needs to easily reference those types as they drill down
- This configuration should only be used if the user needs an added layer of hierarchy


###### Truncation

- When the breadcrumb is wider than the available area, breadcrumb items will truncate
- Truncation should preserve as many breadcrumb items as possible and be responsive to screen resizing

###### Default truncation

- Truncation begins with the second breadcrumb item. The leftmost item is the second to last item to truncate. 
- If all items are truncated except the last breadcrumb item and the breadcrumb is still wider than the space available, the last item will be shortened to fit the space with an ellipsis added to the end. 
- Clicking on the ellipsis icon button opens a menu listing all the hidden paths in the breadcrumb, ordered from first breadcrumb item (top) to last breadcrumb item (bottom)

###### Custom truncation

- Developers can specify a custom location for truncation to start
- For example, a developer could identify that truncation start at the third breadcrumb item, followed by all items to the right, but excluding the last breadcrumb item

#### UI Writing

- Match the label with the landing location as closely as possible 
- Do not hyperlink the carats that separate labels
- Use sentence case for each label, except when using proper nouns


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Breadcrumbs has passed all accessibility tests to be compliant with WCAG 2.2 with the addition of three producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Breadcrumbs component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Breadcrumbs.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Breadcrumb links appear in the same location and order on every page. **: When you navigate to different pages on the website, the breadcrumb links are always in the same order and in the same place.3.2.3 Consistent navigation.  (requires-config)
- **Breadcrumb links provide location within a set of pages.**: When navigating through different pages, the breadcrumb provides clarity on your location on the site. 2.4.8 Location  (requires-config)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes

- **Breadcrumb text and links can wrap when magnified more than 200%.**: When you zoom in to 400%, longer breadcrumb link text may wrap, but is still readable and legible and properly sized. 1.4.10 Reflow (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Breadcrumb text and background meet color contrast requirements.**: The contrast between the breadcrumb background and text is at least 4.5:1.1.4.3 Contrast (Minimum) (included)
- **Breadcrumb separators (arrow) meet color contrast requirements.**: The contrast between the breadcrumb arrow and background is at least 4.5:1.1.4.11 Non-text contrast (included)
- **Color is not the only method used to convey the breadcrumb link states.**: When navigating through the breadcrumb links, you can read text to understand what page you are on. There may also be underlining missing to indicate you are on the current page. 1.4.1 Use of color (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes

- **Breadcrumb text and links are visible and functional when the screen is magnified.**: When you zoom in to 200%, breadcrumb link text is still readable and legible and properly sized. 1.4.4 Resize text (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes

- **Keyboard can access all links in the breadcrumb.**: When you navigate through the breadcrumb navigation with a keyboard, you can interact with every link inside it. 2.1.1 Keyboard (included)
- **Focus follows logical content order.**: When you tab through the breadcrumb with a keyboard, the focus on the links stays in logical order in relation to the other links in the breadcrumb. 2.4.3 Focus order (included)
- **Focus indicator is clearly visible in the breadcrumb**: When you use a keyboard to tab into the breadcrumb, the links have a visible underline, bold style or other clear indication that links are interactive. 2.4.7 Focus visible
 (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader

- **Screen reader announces breadcrumb navigation region and items. **: When using a screen reader to access the breadcrumb navigation, you hear “breadcrumb navigation” and the list of items in the navigation. 1.3.1 Info and relationships (included)
- **Screen reader announces breadcrumb navigation in hierarchical order. **: When you use a screen reader and reach the breadcrumb navigation, items will be announced in the order that reflects order of the pages on the site. 1.3.2 Meaningful sequence
 (included)
- **Screen reader announces breadcrumb link titles and state of each link.**: When using a screen reader and you tab through the breadcrumb links, you hear the link title and if it has been visited or not. You will also hear “current” for the final breadcrumb item. 4.1.2 Name, role, value (included)
- **Screen reader provides direct description of links. **: When you navigate to the breadcrumb with a screen reader, link titles are read aloud, and match the text seen on screen. 2.4.4 Link purpose (in context) (included)

# Button

The Button enables users to initiate action and is the most frequently used button in the console.

### Guidelines

#### Description

* The Button is the most frequently used button in the Console
* The Button includes numerous variations that change its appearance for different scenarios


#### When it's used

* For discrete actions
* When triggering menus or overflow menus
* To indicate a loading state for actions under five seconds


#### When it's not used

* When a UI would be cluttered with too many buttons; consider overflow menus or Icon buttons for lower-priority actions
* For page CTAs that are meant to be disabled; instead, the primary CTA should display input validation errors when clicked


#### Requirements

###### Disabled State

- If a button is disabled, provide an on-hover tooltip explaining how to enable it
- Page CTAs should never be disabled

###### Icon Button

- Icon Buttons are required to have a tooltip describing the action they represent

###### Button pairings and grouping

###### Page level CTA

- Pair a Flat (Primary) button with a Text (Neutral) button for the main CTA of the core user journey.
  - Two actions: primary and secondary
  - Three actions: primary, secondary, and tertiary
   - Three+ actions: use a <a href="/components/split-button" target="_blank">Split button</a>

###### Task level CTA

- Pair Text Buttons (Primary with nonPrimary) for the main CTA of secondary and tertiary tasks
- Commonly used in dialogs, messages, subtasks, containers, and footers

###### Task level CTA - same hierarchy

- Pair Text Buttons (Primary) when actions have equal hierarchy
- Group of actions on the same level
- Commonly used in action bars 

###### Pairings to avoid

- Two Flat (Primary) Buttons: Confuses the user on the most important action
- Two Text Buttons (nonPrimary): Text Primary is used for actions at the task level

#### Configurations

###### Sizes

- Standard size (32px) for main page CTAs and CTA groupings (e.g., 'Create' and 'Cancel')
- Denser size for nested buttons within forms or inline Icon buttons

###### Positioning

- Form submission CTAs are left-aligned
- Dialog acknowledgment CTAs are right-aligned

###### Variations

###### Flat Button

- Used for primary calls to action that complete a flow
- Only used in Primary (blue)
- Effective with text alone; use icons sparingly

###### Stroked Buttons 

- Used for medium-emphasis contexts
- Can be set to Primary or nonPrimary
- Often used as a standalone option for secondary or tertiary actions
- Commonly nested within forms (e.g., Form Stack) using the denser size
- Commonly used when there is already a primary action
- Commonly used on colored backgrounds (e.g., Messages)

###### Text Buttons 

- Used for medium to low emphasis actions
- Can be set to Primary or nonPrimary

##### **Primary Text Button**: 
- Used for complementary actions that represent a core action; also used as the primary action in container components (e.g., dialogs, menus, upload drawer, tooltips)  
- Consider using an icon to signal interactivity

##### **nonPrimary Text Button**: 
- Most commonly used in tables, cancel, or close actions  
- Should only be used if the text is clearly actionable  
- Consider using an icon to signal interactivity

###### Icon Button

- Behaves like Text Buttons with round borders
- Can be set to Primary or nonPrimary
- Used to display actions in a compact layout  
- Ensure the icon's meaning is unambiguous or include a tooltip

###### Trigger a menu (Menu button)

- Buttons can trigger menus
- If a Text Button, include a dropdown arrow icon (on the right) matching the text color
- Action-menu buttons are for action-based menus; use a select dropdown for data-bound selections
- Configured using the `[cfcMenuButton]` directive


###### Trigger an overflow menu (Icon-only Menu Button)

- Used for secondary and tertiary actions, never primary
- Requires at least two menu items in the dropdown
- Commonly positioned in the top right of the bounding box
- Can contain cross-product actions
- Configured using the `[cfcMenuButton]` directive

###### Show a loading state (Progress Button)

- Applied to any Button type for actions taking five seconds or less
- Button width is retained during the loading state
- If text is needed, use a short, present-tense verb with an ellipsis (…)
- Configured using the `cfc-progress-button` component

#### UI Writing

##### Button Label
- **Flat or Text Buttons**: 1–2 words generally, sometimes 3 words for clarity
  - Use VERB (e.g., "Create")
  - Use VERB + SINGULAR OBJECT (e.g., "Create bucket")
  - Use OBJECT (e.g., "Options") if a verb is not necessary for clarity and space is limited
- **Overflow menu button (vertical 3-dot icon) menu items**: 1–2 words generally for each menu item
  - VERB (e.g., "Deploy")
  - VERB + SINGULAR OBJECT (e.g., "Purge data")
  - OBJECT (e.g., "Network settings")
- **Button with menu**: 1–2 words generally for the button  
  Menu items can be longer and follow menu text guidelines

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. **Button** has passed all accessibility tests to be compliant with **WCAG 2.2** with the addition of **two producer checklist items** found in the A11y action items section below.

We test components in isolation. You need to test the Button component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Button.

#### Accessibility action items

These are the accessibility tests **you’re** responsible for. These items can only be tested in your implementation of the component.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Button text conveys its meaning**: When you view the button on a page and determine the button’s purpose, the text (not color alone) conveys the button’s meaning. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#use-of-color">1.4.1 Use of color</a> (requires-config)

###### Screenreader tests

Check for the functionality and usability of your UI using a screen reader

- **Screen reader announces buttons in the same order that they appear on the page.**: When you use a screen reader and navigate from button to button on a page (using the B shortcut key or tab key), you hear the buttons announced in the same order that they appear on the page. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#meaningful-sequence">1.3.2 Meaningful sequence</a>. (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.

###### Visual design tests

Ensure your UI is perceivable, understandable, and readable through color, size and text

- **Buttons meet color contrast requirements**: The contrast between the button background and text is at least 4.5:1. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#contrast-minimum">1.4.3 Contrast (Minimum)</a> (included)
- **Buttons are at least 44 pixels wide.**: When you right click on the button and select “inspect element” to review the button’s computed value, the width of the button is at least 44 px. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#target-size">2.5.5 Target size</a>. (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes

- **Buttons are visible and functional when the screen is magnified**: When you zoom the screen to 400%, you can scroll through buttons with no loss of information. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#reflow">1.4.10 Reflow</a>. (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes

- **Buttons do not trap focus.**: When you use a keyboard to tab into a button and click tab again, you don’t get stuck in the button. 2.1.2 No keyboard trap (included)
- **Focus indicators are clearly visible.**: When you use a keyboard to tab into a button, the button has a visible outline or other clear indication of focus. 2.4.7 Focus visible (included)
- **Focus indicators have proper size, perimeter, and contrast.**: When you use a keyboard to tab into a button, the focus indicator has proper size, perimeter and contrast. 2.4.13 Focus appearance (WCAG 2.2) (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader

- **Screen reader announces the button role.**: When you use a screen reader and navigate from button to button on a page (using the B shortcut key or tab key), you hear the role “button”. 4.1.2 Name, role, value (included)

# Callout

Callout informs, educates, and assists users in the context of their workflow. They point to features that help make users more successful in their task. Callouts are also known as "coachmark", "call-out" and "call out".

### Guidelines

#### Description

- Temporarily highlights a specific and interactive  UI element, like a link or button
- Always dismissible
- Not required for users to complete a task
- Not a substitute for poor usability
- Uses actionable and specific language


#### When it’s used

- To introduce contextually relevant new features or functionality that users have not yet interacted with
- To help users find and understand available features and tools (feature discovery)
- To surface features or functionality to users in contextually relevant moments (user engagement)
- To teach users how to interact with the UI
- To highlight features that will help users with a task
- To highlight available next steps after a user action


#### When it’s not used

- To cover up poor usability
- To solely provide descriptions or summary information
- To navigate users away from their current task
- To provide redundant information
- To explain features that are self-explanatory


#### Requirements

- Callouts are non-modal; page elements remain interactive when callouts are visible
- Callouts are system-initiated, with triggers based on Tropos logic
- Callouts are anchored to an interactive UI element which serves as the primary CTA
- All callouts must have a dismiss affordance
- Once dismissed, a callout will not reappear
  - However, callouts that point to other features may appear in other sessions
- Only one callout may appear on screen at once
- Users should be able to complete tasks without relying on callouts
- Callouts are relevant to a user's workflow. Maintain the user's current context when showing callouts


###### Requires privacy and legal review

Callouts and Callout Tours require privacy and legal review following <a href="https://goto.google.com/cloud-privacy-launch-process" target="_blank">go/cloud-privacy-launch-process</a>. Low risk use cases covered by the umbrella PDD (<a href="https://goto.google.com/tropos-umbrella-pdd" target="_blank">go/tropos-umbrella-pdd</a>) including product tours introducing new functionality and one off callouts to bring the user's attention to new UX elements may use the Launch Filer Certification (<a href="https://goto.google.com/lfc" target="_blank">go/lfc</a>) to self-certify. 

Please note, the PDD does not cover marketing/sales-type uses of Callouts such as cross-selling or upselling (definitions <a href="https://g3doc.corp.google.com/company/teams/cloud-privacy/upselling-cross-selling.md?cl=head#definitions" target="_blank">here</a>).


###### Requires integration with Tropos

Requires integration with <a href="https://pantheon.corp.google.com/demo2/services/targeting?e=PanGm2themeLaunch::PanGm2themeEnabled,PanGm2themeDarkLaunch::PanGm2themeDarkEnabled&mods=pan_ng2&inv=1&invt=Abynlw" target="_blank">Tropos</a>, a global throttling mechanism that controls end-user exposure to callouts

#### Configurations

- **Primary CTA** – The interactive UI element that it points to
- **Header (optional):** Introduces the user benefit
- **Body text:** Focused on user value and what users can expect; should be kept to three lines for clarity
- **Secondary CTA (optional):** Only used to present supplementary actions, such as linking to relevant documentation
  - Don't include multiple CTAs inside the callout because they could deter users from their task
- **Pointer:** Points to the primary CTA and can adjust position based on content or screen edges
- **Dismiss button:** All callouts require a dismiss button
- **Container:** Has a minimum width of 304px and a 4px border radius


#### Callout tour

- A modal that highlights multiple UI elements on a single page
- Used to orient users to new or redesigned pages 
- Useful when UI elements on the page have moved or when new users are learning the product
- Point to an actionable element on the last step and use the "Try it" button to help drive engagement
- Do not include more than 5 steps in the tour



### Accessibility

# Card

Card is a generic container used to group related information and actions.

### Guidelines

#### Description

- Serves a wide variety of scenarios
- May contain many different types of content


#### When it’s used

- To display content and actions on a single topic

#### When it’s not used

- Purely as an organizational layout to partition page content
- Purely as decoration
- As a way to center content on a page
- As a panel, tooltip, or dialog
- For excessive content that would cause multiple scrollbars
- Within another card or within a dialog


#### Configurations

###### Required

- **Title** 
- **ARIA roles:** An appropriate ARIA role (e.g., `role="group"`, `role="region"`, or a landmark role) must be applied to communicate its semantic meaning

###### Optional

- **Outlined (default):** Styles the card with a hairline instead of elevation
- **Subtitle**
- **Header icon:** An image used as an avatar within the header
- **Content:** Primary card content, intended for blocks of text
- **Delete icon button:** Can be configured in the top right corner of the card
- **Image:** Stretches the image to the container width
- **Action:** Container for buttons at the bottom of the card
- **Footer:** Section anchored to the bottom of the card, usually includes actions

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. cards has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of five producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the cards component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using  cards.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color alone is not used to convey meaning.**: When viewing the elements in a card, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color (requires-config)
- **Links provide direct location description.**: You can read the text of any link in a card to understand where the link will take you. 2.4.4 Link purpose (in context) (requires-config)
- **Headings are clear and descriptive. **: When you view a card, the heading is clear and concise. 2.4.6 Headings and labels
 (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces groups of cards as an unordered list.**: When you use a screen reader to navigate through a card component, you hear each card in a group announced as a list item. 1.3.1 Info and relationships (requires-config)
- **Screen reader announces card content.**: When you use a screen reader to navigate through a card component, you hear the hierarchy of headings and interactive elements as they are presented on the page. 1.3.1 Info and relationships (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Card content meets color contrast requirements.**: When you look at a card and use a color contrast analyzer, the contrast between the text and background color is at least 4:5:1.  1.4.3 Contrast (Minimum)
 (included)
- **Touch target size for all clickable elements meets height and width requirements.**: When you use the browser inspect tool, the size and spacing of the touch target are at least 24px wide and 24px tall. 2.5.8 Target Size (WCAG 2.2) (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes


- **Using zoom does not obstruct the card elements.**: When you zoom in at 400%, you can see the card content and scroll up and down. It does not overlap with other page content and there is no loss of information. 1.4.10 Reflow (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **Content is accessible through the keyboard alone.**: When you use only a keyboard, all links and buttons in the card are accessible. 2.1.1 Keyboard
 (included)
- **Keyboard actions will not trap focus.**: When you use a keyboard, you can tab into and out of each card, and you can easily move in and out of content. 2.1.2 No keyboard trap (included)
- **Focus follows a logical content order.**: When you navigate through the card with a keyboard, the focus follows a logical order in relation to other card content. 2.4.3 Focus order (included)
- **Focus indicator is clearly visible around card interactive elements. **: When you use a keyboard to tab into the card’s interactive elements, there is a visible outline or other clear indication of focus. 2.4.7 Focus visible (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Card content is announced in the same order it appears on the page. **: When you navigate through card content with a screen reader, the announced content matches the visual presentation. 1.3.2 Meaningful sequence (included)
- **Screen reader announces roles and states of links.**:  When you use a screen reader and tab through the card’s interactive elements, you hear each element’s role announced. If there are links, you will hear if the link has been visited or not.4.1.2 Name, role, value (included)

# Checkbox

A Checkbox is a selection control that lets the user select one or more items from a group, or activate a single item.

### Guidelines

#### Description

* A selection control that allows users to select one or more items from a group or activate a single item

#### When it's used

* When there are 1 to 8 options, with more than one choice allowed
* In form contexts
* To select from a list of related items within a group


#### When it's not used

* When an immediate action is initiated upon selection
* When only one choice is allowed from 2 to 8 options (use radio buttons)
* When supporting two states (on/off, show/hide) and the change becomes effective immediately (use a switch or button toggle)
* When displaying an icon or thumbnail (use a button toggle)
* When the change navigates to a location outside of the product or app (use a link)


#### Requirements

* Selecting a checkbox does not initiate an immediate action

#### Configurations

* <b>Paragraph text:</b> Sits below the label and describes the checkbox group
* <b>Helper text: </b>Sits below each option and describes only that item

#### UI Writing

* Use sentence case, with no ending punctuation for labels
* Use parallel labels, but avoid beginning all labels with the same word
* Lead-in text (optional): Use "Select" or "Clear" when referring to the user action. If more than one sentence, use ending punctuation

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. <b>Checkbox</b> has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of <b>two</b> producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Checkbox component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using <b>Checkbox</b>.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Checkbox labels are descriptive, brief and clear. **: When you view or interact with the checkbox component on your page, all labels have short descriptions that are easy to understand and act on. 2.4.6 Headings and labels 
 (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces all labels.**: When you use a screen reader and navigate to a checkbox you hear every label or title associated with that check box. 1.3.1 Info and relationships  (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Visible instructions explain checkbox requirements. **: The checkbox has a visible label above it to indicate its purpose. For example, “Select your state.” 3.3.2 Labels or instructions (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **Focus indicator on the checkbox is clearly visible. **: When you use a keyboard to focus on a checkbox group, you will see a visible outline or other clear indication of focus. 2.4.7 Focus visible (included)
- **Checkbox focus follows logical content order.**: When you tab through the checkbox with a keyboard, the focus stays in order of the content as intended. 2.4.3 Focus order (included)
- **Users can access and select checkbox items using only a keyboard. **: When you use a keyboard to navigate to the checkbox, you are able to move focus using tab and can select options with the spacebar. 2.1.1 Keyboard (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces the checkbox group label and then announces each checkbox.**: When listening to the checkbox button using a screen reader, you hear the question related to the checkbox read first. Then you will hear the checkbox group and labels within the checkbox and their checked state. 4.1.2 Name, role, value (included)
- **Screen reader values for checkbox buttons match screen display. **: When using a screen reader, you can hear the same value for the checkbox button that is shown on the screen.2.5.3 Label in name (included)

# Checklist

The Checklist Panel and Checklist Page make multi-step forms easier for users to navigate by consolidating steps into a list, which link to associated form content.

### Guidelines

#### Description

- Provides a list of steps that need to be completed in different areas of a product or across products
- Displays a set of steps along with action buttons
- Action buttons take users to other parts of the console to complete a step
- Can be embedded among other content in the main content area


#### When it’s used

- When there are various discrete tasks or forms a user must complete to accomplish a goal
- While this is not built into the component,  you may use the checklist to save progress across sessions and give multiple users visibility into progress towards the overall goal. Clicking on a step’s action can:
  - Take the user to a different page in the same product (opens new tab)
  - Take the user to a page in a different product (opens new tab)
  - Open a side panel or a sub-task
  - Open a dialog 
  - Completing an action should return the user to the checklist


#### Configurations

###### Non-sequential

- Steps can be completed in any order; users can navigate between steps by selecting a step heading

###### Sequential (Default)

- Future steps depend on information from preceding steps and are disabled until the current step is completed

###### Step descriptions

- Text that describes pending or completed actions, or introduces new products

###### Disabled steps

- For sequential checklists, later steps are disabled until the current step is complete
- For non-sequential checklists, steps can be disabled if user action is required elsewhere before permission is granted to complete that step

###### Leading icon

- The default icon (number, dot, or status indicator) can be exchanged for a different contextual icon to the product use case

#### UI Writing

- **Title (for individual steps):**
  - Max 30 characters (including spaces)
  - Clearly describes the primary goal
  - Suggested format: imperative verb + object
  - Use parentheses to flag optional steps (e.g., "Title (Optional)")
  - _Examples:_ Set permissions, Configure firewall, Review (Optional)
  - _Avoid:_ Firewall
- **Description (optional):**
  - Max 2 lines on a standard desktop
  - Provides context related to the title; do not simply repeat title information
  - Frame text in a positive, active way if space allows (e.g., "You must configure your backend" instead of "You haven’t configured your backend")
  - **For completed actions:** Describe hard-to-remember info (e.g., resource name or storage class). Use a noun or compound noun and a past-tense verb  
    - _Examples:_ Multi region; US, Storage-testing-1 is configured
  - **For pending actions:** Provide brief context on what needs to be done; use second person whenever possible  
    - _Example:_ You must configure your backend
  - **For new products:** Use a positive, engaging tone  
    - _Examples:_ Get started with enterprise security, Congratulations! You just started your first machine learning job
- **Button label:**
  - Offer a clear path forward
  - Use "Continue" to advance to the next step in multi-step processes
  - Clearly communicate alternatives to the primary action (e.g., “Back”)
  - _Examples:_ Create, Cancel


### Accessibility

#### Overview


Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Checkbox has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of two producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Checkbox component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Checkbox.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Checkbox labels are descriptive, brief and clear.**: When you view or interact with the checkbox component on your page, all labels have short descriptions that are easy to understand and act on. 2.4.6 Headings and labels (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader

- **Screen reader announces all labels.**: When you use a screen reader and navigate to a checkbox you hear every label or title associated with that check box.1.3.1 Info and relationships (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Visible instructions explain checkbox requirements. **: The checkbox has a visible label above it to indicate its purpose. For example, “Select your state.” 3.3.2 Labels or instructions
 (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes

- **Focus indicator on the checkbox is clearly visible.**: When you use a keyboard to focus on a checkbox group, you will see a visible outline or other clear indication of focus. 2.4.7 Focus visible
 (included)
- **Checkbox focus follows logical content order.**: When you tab through the checkbox with a keyboard, the focus stays in order of the content as intended. 2.4.3 Focus order
 (included)
- **Users can access and select checkbox items using only a keyboard. **: When you use a keyboard to navigate to the checkbox, you are able to move focus using tab and can select options with the spacebar. 2.1.1 Keyboard
 (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces the checkbox group label and then announces each checkbox.**: When listening to the checkbox button using a screen reader, you hear the question related to the checkbox read first. Then you will hear the checkbox group and labels within the checkbox and their checked state. 4.1.2 Name, role, value
 (included)
- **Screen reader values for checkbox buttons match screen display. **: When using a screen reader, you can hear the same value for the checkbox button that is shown on the screen.2.5.3 Label in name
 (included)

# Chip

Chips should be used when multiple interactive elements appear together in the same area. In Cloud, chips can be configured to be used for inputs, filtering (outside of the Filter bar), and suggestions. 

### Guidelines

#### Description

- Can be configured for inputs, filtering (outside of the Filter bar), and suggestions 
- Unlike buttons, which are persistent to their specific layout, chips represent contextual optionality 


#### When it’s used

- When multiple interactive elements appear together in the same area 
- For inputs, filtering (outside of the Filter bar), and suggestions


#### When it’s not used

- For use cases outside of inputs, filtering (outside of the Filter bar), and suggestions
- As an organizational tool to associate metadata to resources, use <a href="/components/tag" target="_blank">Tags</a> instead
  - Tags are mostly used by teams for Key:Value list. Tags are presentational UI, they are not interactive.


#### Requirements

- Chips begin to wrap when the width of a text field or text area decreases on small devices
- Removable chips wrap the available content area


#### Configurations

- Chips can be configured for different contexts: Input, Filter, and Suggestive
- When input chips are used in tables, an extender can be used to handle overflow, configurable via the <a href="/components/table" target="_blank">Table component</a>

###### Input Chips

- Represent discrete pieces of information entered by a user
- Always removable with an actionable “X” icon for deletion
- Used in <a href="/components/rich-filter" target="_blank">Filters</a> for auto-suggesting or [Text Fields](/components/text-field) for quick addition or deletion of user input (e.g., IAM permissions filtering)
- Input chips in the [Rich filter](/components/rich-filter) are editable when double-clicked and have a different appearance than those in a Form Field

**Configurations:**

Input chips already exist as configuration options specific to the Text field and Rich filter components. Input chips use the following configurations:
- **Parent element:** `mat-chip-grid`
- **Child element:** `mat-chip-row`
- **Appearance:** `input`


###### Suggestive Chips

- Help narrow a user’s intent by presenting dynamically generated suggestions (e.g., possible responses or search filters)
- Used as generated response options inside the Gemini AI chat interface

**Configurations:**
- **Parent element:** `mat-chip-listbox`
- **Child element:** `mat-chip-option`
- **Appearance:** `hairline-suggestive`


###### Filter Chips

- Represent filters for a collection; can be an alternative to <a href="/components/toggle-button" target="_blank">Toggle buttons</a> or [Checkboxes](/components/checkbox)
- Tapping activates the chip and appends a leading checkmark icon

**Configurations:**
- **Parent element:** `mat-chip-listbox`
- **Child element:** `mat-chip-option`
- **Appearance:** `hairline-filter`
- **Optional attributes:** `multiple` (for multi-select)

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Chip has passed all accessibility tests to be compliant with WCAG 2.1.

We test components in isolation. You need to test the Chip component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using the Chip.

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color alone is not used to convey meaning.**: When viewing a chip, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color (included)
- **Chip content meets color contrast requirements. **: The contrast between the text and background color is at least 4.5:1.1.4.3 Contrast (Minimum) (included)
- **Chip meets color contrast requirements against the content background. **: The contrast between the chip and surrounding background is at least 3:1.1.4.3 Contrast (Minimum) (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes


- **Chips are visible and functional when the screen is magnified.**: When you zoom the screen to 400%, you can use badges with no loss of information. 1.4.10 Reflow
 (included)

# Code Editor

The Code Editor lets users write or edit code or code-like content. By default, the number line gutter is displayed (you can hide it if needed).

### Guidelines

#### Description

- Displays a number line gutter by default, which can be hidden 
- Supports rich autocompletion based on language or application-specific logic 
- Allows for code annotation in the numeric gutter using text, icons, row highlights, or breakpoints


#### When it’s used

- When users are writing or editing code or code-like content 
- **Inline & full-width usage**
  - For most cases, the code editor is inline
  - Consider a full-width editor for editing large blocks of text as a main task, such as source code editing or query building


#### Configurations

###### Layout

- The control height can be specified in number of lines 
- The control height can be configured to add rows as the user types 
- A minimum and maximum row height can be specified 

###### Syntax highlighting & code formatting

- Syntax highlighting must use the same style as the code snippet widget 
- Optional automatic code formatting, text indentation, and line breaks

###### Autocomplete

- Items in the autocomplete menu must display in a monospace font
- Autocompletion menus do not gain focus
- Triggered automatically as the user types or by keyboard combination (Ctrl+Space)
- Pressing Down or Up keys lets users navigate the menu
- Pressing Enter populates the highlighted row into the editor

###### Code annotation

- Code annotations may be used in the numeric gutter. They can be:
  - Text-based: Brief content
  - Icon-based: Small (12x12) icons with alt-text 
  - Row highlights: Differentiating rows  (for example, commented text in a code review)
  - Breakpoints: Indicate where code should stop executing


###### Validation

- Can be performed as the user types if syntax is well-defined 
- Can be performed on form submission if syntax is not well-defined or requires server-side validation 
- Can be omitted (for example, users can save code regardless of syntax validity)


**Error Messages (Inline):**
- Default: Border of the code editor turns red and an error message displays below the editor
- Optional: Underline and use red text for the first error element
- Optional: Display an error icon next to the line with the first error

**Error Messages (Full-Screen):**
- Default: Show an error icon in the gutter next to the first line with an error
- Optional: Develop a sophisticated error experience using other components such as displaying a message component


# Code Snippet

Code Snippet is used to display blocks of code, and adds syntax highlighting, selection support and other helpful features.

### Guidelines

#### Description

- Displays blocks of code
- Provides syntax highlighting
- Supports code selection and copying


#### When it’s used

###### Inline

- To display code, keys, or scripts within a text block

###### Key selector

- To display API keys or other long code content

###### Shell

- To display code that must be entered into the Cloud Shell or terminal 
- Shell snippets are differentiated from standard code displays by their lack of syntax highlighting and bash prompt sign

#### Requirements

- When a code snippet first gains focus, all code within the block must be selected
- All subsequent times the snippet gains focus, the user can select any part of the code displayed in the snippet
- The copy button sits after the code block in tab-index order
- The copy button must select all code and store it in the clipboard, regardless of any partial selection made by the user.
- For Key selector, when the snippet gains focus, all content must be highlighted, and partial selection must not be allowed
- For Shell snippets, The bash symbol ($) can't be selected or copied when the user interacts with the snippet 



#### Configurations

###### Width

- Code snippets default to a comfortable width, but can fit within a columned layout or be full-width for larger code blocks that deserve ample room
- In a narrow panel, the width should span 100%. Where possible, avoid scrollbars

###### Overflow

- Overflow options are are "hidden", "auto", and "scroll". Default is "hidden"

# Command Input

The Command Input component enables users to input natural language commands to perform specific actions or initiate workflows within Gemini-backed services. This component is designed for single-turn, non-conversational, task-oriented interactions.

### Guidelines

#### Description

- Designed for single-turn, non-conversational, task-oriented interactions
- Collects user intent, integrates with Gemini services, displays responses, provides additional CTAs, and integrates with other in-page UI elements
- Primarily intended for use cases where user commands are interpreted to perform specific actions or modify resources
- Can be used as a stand-alone component or embedded within a Gemini container


#### When it’s used

- To perform CRUD-like actions (creating, updating, deleting resources)
- For form manipulation (editing, pre-filling form fields)
- For workload customization (configuring existing workloads)
- To collect user intent, display Gemini responses, and provide additional CTAs
- To integrate with other in-page UI elements


###### App Design Center

Users want to modify an application’s infrastructure, add resources to build out solutions.

- User tells Gemini to “scale this infrastructure”
- Gemini automatically updates the architecture

###### IAM Role Selector

As an IAM administrator, when assigning a role to a principal, I want Gemini to help recommend roles based on my intent and explain to me what the role does so that:

- I don't have to search and read through documentation to figure out the right role
- Understand what the role would allow the principal to do
- Pre-filling my form fields with Gemini suggested role

###### BigQuery Generate SQL

Users want to refine the generated SQL to insert to the code editor

###### Billing Gemini Reports Generation

The user types in a question to initiate a report creation. The LLM chooses relevant filters and creates a new report view

#### When it’s not used

Do not use the Command Input to initiate a chat with GCA. It should be performing specific actions or initiating workflows in the page (e.g., building a diagram, or pre-filling a form). To trigger a GCA chat, use a <a href="components/quick-prompt" target="_blank">Quick Prompt</a> button instead.

#### Requirements

- Supports text input with placeholders and floating labels
- Includes an action button with an AI icon to indicate Gemini integration
- Provides a loading state indicator
- Includes error handling
- Supports reflows: text field wraps to a new line for long inputs and allows vertical scrolling

#### Configurations

The Command Input can be used either as a stand-alone component or embedded within a Gemini container, depending on the specific use case. Below are common configurations to accompany the Command Input:

**Required**:
- Placeholders and floating labels
- Action button with AI icon

**Optional:**
<ul>
<li><strong><a href="/components/gemini-card" target="_blank">Gemini Card</a>, or <a href="/components/gemini-pop-out" target="_blank">Gemini Pop-out</a> container</strong>: Provides visual structure and context for the component</li>
<li><strong><a href="/components/gemini-response-feedback" target="_blank">Gemini Response Feedback</a></strong>: Gather user feedback on the Gemini-generated content</li>
<li><strong>Suggestive chip</strong>: Offers contextually relevant command suggestions</li>
<li><strong>Response area</strong>: Displays detailed Gemini responses or options the users can choose. It adapts to the type of Gemini response you need</li>
<li><strong>Actions</strong>: Button(s) or <a href="/components/quick-prompt" target="_blank">Quick Prompt</a> for further user interaction or hand-off to GCA chat when the questions are irrelevant.</li>
</ul>

### Accessibility

# Comparison Table

The Comparison Table displays two or more items with similar properties, allowing users to quickly spot differences and similarities between the items, leading to an informed choice without digging into details.

### Guidelines

#### Description

- Allows users to quickly spot differences and similarities between items
- Enables informed choices without extensive detailed examination


#### Requirements

##### Key Column:
- Maximum width: 200px
- Left-aligned by default; center/right alignment is optional
##### Value Columns:
- Minimum width: 188px
- Maximum width: 260px
- Content must always be left-aligned
- A maximum of 8 value columns is recommended
##### Header Row: 
- Must have flexible height
#####  Property Rows:
- Default row height: 40px
- Double-line row height: 56px

#####  Highlighted Column: 
- Only one column can be highlighted at any given time, similar to a radio button
- When the action button is clicked, the selected value column must be highlighted, and the action button must be replaced by a "current choice" label
- If the user returns to the page, their last selection must be highlighted and editable


#### Configurations

##### Content:
- **Header Row**: May contain a label, item name, logo (40 x 40px), description, and a primary or secondary action button
- **Property Rows**: May contain short labels describing item properties, true/false values, and links

##### Extender: 
- Used to hide/show additional property rows when the table becomes too long 


### Accessibility

# Create Page

The Create Page guides users through creation and configuration tasks with logical presentation of form fields, helpful informational content, and detailed pricing content.

### Guidelines

#### Description

- Guides users through creation and configuration tasks with logical presentation of form fields, helpful informational content, and detailed pricing content

#### Flow

###### Entry

Users typically enter the creation flow from a "Create" button in either a <a href="/components/resource-list" target="_blank">resource list</a> or [resource detail page](/components/details-page).


###### Form launcher

A <a href="/guides/form-launcher" target="_blank">form launcher template</a> should be used if there are multiple form options for the user to choose from. These can include templates, saved versions, or marketplace solutions. 



###### Completion

After form submission, it's recommended to redirect to the details  page of the resource that was created. This can optimize the user flow both for accessibility and performance (versus redirecting to a resource list page). If the creation process takes a lengthy amount of time, use the long running operations component to show status to the user. 

#### Requirements

###### Displaying help content

- For more details on description and helper text, see <a href="/components/text-field" target="_blank">Text Fields</a>
- For more info on tooltips, see the [Tooltips](/components/tooltip) spec
- For writing tips, see the UI text guidelines section

##### **Description text**
- For broadly useful information 
- In infrequent form flows where the user is less familiar with their task
- Can technically appear anywhere on the page but typically appears between text field and selection control labels
- Text fields, selects, and date picker components don’t support description text well. Use helper text instead. 
- You can place a "Learn more" link in description text

##### **Helper text**
- To convey permanent, costly, or unexpected effects of their input (e.g., a permanent ID or a setting that raises monthly costs)
- To indicate character restrictions or formatting requirements
- For important information that it's difficult to make a choice without
- Directly beneath an input
- Stick to no more than 2 lines at full width

##### **Help tooltips**
- For non-critical info
- To target specific audiences. Content is relevant only for a subset of user types (e.g., new users.)
- For frequent tasks. Users have familiarity with choices that are made more frequently.
- To prevent too much lengthy content on the page, which will clutter the form
- Compatible with all form elements
- Can be over 2 lines at full width
- You can place a "Learn more" button in help tooltips

##### **Learn assistant and Neos tutorials**
- Present contextually relevant documentation and tutorials to users.
- See the <a href="/guides/learn-flows" target="_blank">spec page</a> for more info

###### Validation and errors

- Validation can occur on several occasions:
  - Most commonly: delayed by 700ms after a user has supplied an incompatible value but could reach a valid state
(Example: Typing a few characters before reaching a specified minimum). If a required control has been acted upon and loses focus without containing a value, validation should appear immediately.
  - Immediately when an error is guaranteed (Example: Invalid characters are entered)
  - Certain complex cases may require a form to be submitted in order to validate.
- **Don’t:** Errors should not trigger before acting on a form, nor immediately upon focus of an individual field

##### **Errors detected upon form submission**
- Upon submission, all forms with more than 3 input areas should return a global error message at the top of the page, as well as any inline validation message(s), as shown here. After an error occurs, never clear the already completed fields, so users can more easily correct them. 
- The page scrolls to the top to view the global validation message. Users and assistive technologies are informed of the global error message (using role=”alert”).
- When users click on “Go to issue(s),” they should be directed to the first field or group of fields in the form with an error.
- Whenever possible, you should customize the error message to clarify what action was attempted. 

#### Configuration

- To view the full list of Create component configurations, view the <a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/create-page/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&mods=corp_account&inv=1&invt=AbynKQ" target="_blank">Create component demo</a>

- Unless specified below, guidance for each of the components and their available configurations can be found on the corresponding component spec page.

###### Action bar

- The Create page action bar allows a title, and an optional badge to indicate if a feature is in preview
- Apart from the back button, no additional buttons are permitted. This is to focus the user within the form and prevent abandonment. Applicable form actions should be contextually placed in the form content. 
- View the <a href="/components/action-bar" target="_blank">Action bar spec page</a> for full guidance.

###### Steplist panel (optional)

- The <a href="/components/steplist-panel" target="_blank">steplist panel</a> is an optional configuration that organizes the form into steps. To determine if you should use the steplist, first determine the hierarchy and structure of your form content.
- If you have only one level of section hierarchy, meaning there are no sections nested inside of other sections, use a single page form
- If instead your form has two or more levels of section hierarchy, you should use the steplist. The steplist panel steps represent your top level of section hierarchy. Form headings can be used within each step for sub-sections. 
- View the [Steplist spec page](/components/steplist-panel) for full guidance

###### Step content

- Steps may have pre-populated or default content. The continue button should be used to advance to the next step to ensure the user reviews any pre-populated selections. 
- A review step may be included to ensure the user sees all of the selections before submitting the form. If using a review step, and listing pricing information in the form content, you may hide the summary column to avoid repetition. 
- For accessibility adherence, any content placed inside the step container must be responsive down to 320px. 

###### Form body

- The content of the form body is fully customizable
- See individual spec pages for form component guidance and details

##### **Hierarchy, grouping, and associations**
- Organization makes forms clear Use these tools to establish logical hierarchy and groupings  
See UI text guidelines section for related writing tips
  - Use text headings and their built-in margins to create logical form sections
  - Leverage <a href="/components/stepper" target="_blank">Steppers</a> to create high-level sections when you want to reinforce a linear sequence of content
  - Use an [Extender](/components/extender) to progressively disclose groups of content with no necessary order for completion 
  - Consider a [Subtask](/components/subtask) for forms requiring deeper hierarchy for a specific step or task within the form
  - Use a [form list](/components/form-list) to aggregate one or more objects or groupings into collapsed rows that can appear inline
  - Group any fields that are dependent on one another in close proximity

##### **Feature summary**
- The feature summary is 1-2 sentences and a learn more link that describe the feature at a high level
- When the steplist panel component is used, the feature summary is placed above the steplist steps, otherwise, it's placed at the top of the form

##### **Name field**
- Name fields are required fields
- The label of the name field should be “[Resource] name”. For example, “Instance name” or “Backup plan name”
- If a name field is left empty, the error string should be “Required”
- Use hint text to indicate field requirements. If the field is permanent, indicate that as well. Common strings: “Cannot be changed later” and “Lowercase letters, numbers, hyphens allowed” 
- Don't use a help button for the name field. Any character requirements should be placed in the hint text

##### **Description field**
- The description field is an optional text area. The label of the description field should be “[Resource] description”. For example, “Instance description” or “Backup plan description”
- The description field should not use hint text or help buttons, as the field is self explanatory

##### **Location selection**
- See the [Location Selection](/components/location-selection) spec page for info about this component



###### Form body common use cases

##### **Selection**
| Use case                     | Recommended component       |
|-----------------------------|-----------------------------|
| 2–5 options, single select  | Radio Buttons          |
| 1–5 options, multi-select   | Checkbox               |
| Over 5 options, single select | Select               |
| Over 5 options, multi-select | Multi-select        |


##### **Sub-creation**
| Use case                                                                 | Recommended component       |
|--------------------------------------------------------------------------|-----------------------------|
| Create multiple entities with 3 or fewer shared characteristics  _or_ 4 or fewer if it’s a wide form | Form stack             |
| Create multiple entities with 4 or more shared characteristics  _or_ 5 or more if it’s a wide form | Form list              |


##### **Route changes**
- If the user navigates away from the form before completion (when a route change is detected), a <a href="/components/dialog" target="_blank">confirmation dialog</a> is shown to prevent lost work and/or abandonment

###### Summary column (optional)

The content of the <a href="/components/summary-column" target="_blank">summary column</a> is fully customizable. The summary column is best used to show pricing information related to the user’s selections in the form. 
- When creating a resource that incurs cost, use a pricing estimation display to show the details to the user.
- The pricing content dynamically updates as the user fills out the form. 
- On small or zoomed views, the summary column collapses into an overlay accessed from an icon button in the action bar on small screens. 
- When content updates in the collapsed state, a notification dot appears on the icon and an aria polite announcement is used to inform the user of the change.
- Any default selections that incur cost will also be shown by default in the pricing display. 

See the [summary column spec page](/components/summary-column) for more info.

###### Form CTAs and form footer

- The recommended form footer pattern is:
  - Primary CTA: “Create”  
  - Secondary CTA: “Cancel”  
  - A split button can be used to show additional options, such as:
    - Equivalent rest/CLI
    - Save for later
- The footer must resize down to 320px without horizontal scroll. For a11y compliance, do not overload the footer with buttons
- The form CTAs are placed in a form footer that sticks to the bottom of the screen when either:
  - 1. the steplist component is used, or  
  - 2. the page has vertical scrolling
- Otherwise, form CTAs are found directly (32px) beneath the form content
- The primary submit CTA should always be enabled
- Upon activation, use the global error message to help users identify errors and remaining required fields


#### UI Writing

| Form element | Guidance | Examples |
| :--- | :--- | :--- |
| **Page title** | <ul><li>Use specific language that reflects the form's action</li><li>Suggested format: a(n)</li></ul> | <ul><li>Do: Create a VPC network</li><li>Don't: VPC Network</li><li>Don't: Create VPC Network</li></ul> |
| **Text field** | <ul><li>When grouping related text fields, use a header that clearly describes that feature grouping</li><li>Suggested format: </li><li>Indicate what a field or selection can't be altered after creation, preferably using helper text. Frame this text in a positive way. Suggested format: </li></ul> | <ul><li>Do: Disk label</li><li>Don't: Create label</li><li>Do: Location type is permanent</li><li>Don't: You can't edit the location type after submission</li></ul> |
| **Field label** | <ul><li>Be as descriptive as possible without causing truncation or repetition. When labels move from inline to above a text field, keep the wording consistent; see "placeholder text" below for details.</li><li>As needed: insert the word "(Optional)" in parentheses next to the field label for non-required fields: (Optional)</li></ul> | <ul><li>Do: Disk label</li><li>Don't: Label</li></ul> |
| **Step titles and descriptions** | **Titles:**<ul><li>Make sure the title refers to each step's primary goal</li><li>Suggested format: </li></ul>**Descriptions:**<ul><li>No more than 2 lines (on a standard desktop) that provide context related to the title</li><li>Frame text in a positive, active way if space allows</li></ul> | **Title:**<ul><li>Do: Set permissions</li><li>Don't: Firewall</li></ul>**Descriptions:**<ul><li>Do: You must configure your backend</li><li>Don't: You haven't configured your backend</li></ul> |
| **Placeholder text** | <ul><li>Reduce the likelihood of a user skipping an input by distinguishing placeholder text from actual values</li><li>See <a>Text fields</a> for details on field label/placeholder text behavior</li></ul> | <ul><li>Do: Ex. "example", "example.com", or "example-bucket-1"</li><li>Don't: example-bucket-1</li></ul> |
| **Description text** | <ul><li>1-2 lines of text that appears above fields</li><li>Use for critical info that screen reader users should be aware of before entering text</li><li>See <a>Descriptions and helper text</a> for details</li></ul> | <ul><li>Do: Pick a globally unique, permanent name</li></ul> |
| **Helper text** | <ul><li>Supplementary help text that appears below the field</li><li>Stick to no more than 2 lines at full width</li><li>See <a>Text fields</a> for more guidance</li></ul> | <ul><li>Do: Must not include sensitive information</li></ul> |
| **Buttons** | <ul><li>Use no more than 3 grouped buttons</li><li>Aim for no more than 3 words per button</li><li>Place the action to commit changes to the left</li></ul><br>**Primary button label:**<ul><li>Should clearly communicate the intended primary action. For instance, "create" or "save."</li></ul><br>**Other button labels:**<ul><li>Clearly communicate an alternative to the primary action (e.g., "Back")</li><li>Offer the user a path forward for multi-step flows ("Continue")</li></ul> | <ul><li>Do: Create, Cancel</li><li>Don't: Cancel, Create</li></ul><br>See Steplist spec for multi-step flow examples |

###### Content requirements

| Question | Guidance |
| :--- | :--- |
| Are form fields arranged in a clear, logical way? | See <a>Hierarchy, grouping, and associations</a> for tips. |
| Are required fields shown first and enabled? Have optional fields been omitted whenever possible? | Provide a path to resolution through a sub-task, dialog, or inline disclosure of dependent fields via indentation. See <a>Hierarchy, grouping, and associations</a> for tips. |
| Have you collapsed infrequent or unimportant optional controls or deferred them (e.g., introduced them later in the form)? | Example: Use an extender toward the bottom of the form, but do not collapse a single form field. |
| Are defaults populated whenever a clear default exists? | Example: A capacity field can be auto-populated with the most commonly used capacity. |
| For limited choices, have you used checkboxes or radio buttons instead of selects/drop-downs? | Users prefer to see options without multiple clicks. A checkbox should be used for 1 to 8 options with more than 1 choice allowed. A radio button should be used for a range of 2-8 options with only 1 choice allowed. |
| Does the form disclose fields that are permanent after submission? | Use <a>helper text</a> to indicate where user inputs cannot be changed later. |
| Have you avoided embedding form lists within each other? | Instead, use a <a>sub-task</a> to keep vertical nesting to a minimum. |

### Accessibility

# Date Picker

Date Picker is a component that enable users to pick dates, times, or manually enter values in a given format.

### Guidelines

#### Description

- Allows users to select a date from a calendar or manually input a date
- Allows users to select a date and time with timezone, or manually enter date and time with millisecond precision


#### When it’s used

- When users need to pick only a date
- When users need to pick a date and time
- When a date and time range needs to be specified as part of a duration selection


#### Requirements

- When the date picker control opens, today’s date must be highlighted as the default selection
- Dates that are not allowed must inherit disabled behavior


### Accessibility

# Details Page

The Details Page displays all available information associated with a resource including components like charts for monitoring, and tables of child or related resources.

### Guidelines

#### Description

- Displays all available information associated with a resource including components like charts for monitoring, and tables of child or related resources

#### When it’s used

- An opinionated layout that scales in complexity to your product needs
- Some detail pages are relatively simple with only a key value list of details, while others have a large amount of information and even child or associated resources
- First, determine what your resource needs based on the three standards below

###### Basic content

- One or more key-value list sections to house your resource information

###### Middle tier content

- One or more key-value list sections
- One table of associated resources
- Each row of the table should link the user to either another child detail page or another associated resource elsewhere in the console

###### Complex content

- Multiple key-value list sections or multiple lists
- One or more tables of associated resources
- Tabs to organize large amounts of data
Scorecards to highlight key details

#### Configurations

###### Action Bar

- Action bar is required
- None of the actions EXCEPT for the BACK button are required
- The name of the page should be a generic resource name followed by "Details"
  - For example: VM Details, Bucket Details, etc
- Edit and Delete actions are the default, and you can add any custom actions necessary for your resource

###### Messages

- All messages by default show up at the top of the page
- When designing and implementing the page, stack messages from highest to lowest severity, top to bottom
- Any style of message can be used in this template
- Messages can be shown within key-value list sections and will be directly under the header of that section

###### Long running operations

- Used to indicate the status of an action that may take longer than 5-10 seconds. Examples:
- **Creating** - in this state the KV list and/or other page content may or may not be populated until the creation process is competed
- **Updating/Editing** - when certain attributes of a resource are being updated the user may not be able to interact with the content. The LRO gives clear updates as to why, and status of progress. 

###### Key-value list - details

- Details within a key-value list are required and built in
  - Resource name is typically above the key-value list. If the resource name is long, you can truncate it or it will wrap within the bounds of the key-value list. 
- Content order should match the order of the columns in the previous Resource List the user came from or the order in which they created this resource within the create form. 
- The only in page components allowed above the first key-value list section are: Tabs, messages, and scorecards



###### Key-value list - resource name placement

- The resource name appears directly above the key-value list except when tabs or scorecards are present
- The resource name appears above the tab group


###### Key-value list - sections and indentation

- Nesting and indentation of parent / child details are available up to 4 levels. If you have more than 4 levels, move this content to a new section.
- The key-value lists can be grouped into sections to allow the user to easily parse large amounts of data. There is no limit to how many sections you may have. Standard Title-2 are built it as the section headers, and allow you to include a help icon button if needed. 


###### Key-value list - actions and mechanisms for content presentation

- Line items can have key help icons, extenders, and buttons such as edit or quick copy
- Extenders can be used next to edit or quick copy actions
- Extenders can be used to hide large amounts of information
- Edit triggers can be placed on individual items
- Information will wrap to two lines. By default, if more content is present, it will be cut-off and an extender will appear
- Truncation can also be used in place of an extender, and shown in a tooltip
- Truncation and extenders can be used together

###### Table

- If the table will only ever contain 1 resource, then that data should be put into a key-value list instead of a table
- Tables should be used for linking deeper to associated resources
- The table will always be placed after the key-value list
  - The table comes with a table title bar, with optional actions
  - Table rows can have checkboxes for selection, or be read only
  - When a resource is selected, the selection bar is shown with additional actions that can be taken on that associated resource. The actions within the selection bar should also be available in the overflow row menu. 

###### Footer with Equivalent REST button

- A footer is optional
- The only supported CTA in the footer is the Equivalent REST button
- Equivalent REST, when clicked, shows the raw response from the GET request for the resource in JSON format


###### Tabs

- By default tabs are placed at the top of the page right below the action bar and resource name

###### Tabs - overarching key-value list section

- A small set of details are allowed above the tabs. A key-value list above tabs should only ever be used if the details are applicable to all the tabs below. 
- A key-value list above tabs should be small set of high priority details, as opposed to sections of details that should be contained within a details tab 
- Tabs can never be placed below a table of associated resources, instead the table should be within a detail tab or product specific tab

###### Scorecards

- Scorecards are optional, and every configuration of the scorecard component is supported
- Scorecards can be used to help highlight status or provide a roll up of key metric data. Use the scorecard to bubble up data for quick access to this information.
- Since a scorecard's core use case is to roll up information, it should always be placed above key details
- Scorecards can be placed within a tab or above the tabs - replacing the key details

#### UI Writing

| UI element                  | Guidelines                                                                                                                                                                                                                                                                              | Examples                                                                 |
|----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Page title                 | Format as: details<br>The page title lives in the action bar and will inherit behavior such as truncation as called out in the <a href="/components/action-bar" target="_blank">action bar spec</a>                                                                                                                 | **Do**: Instance details, Bucket details, Network details<br>**Don’t**: Instances, Compute Engine |
| Tab name (optional)        | Use 1 to 2 words that concisely describe the information in the tab                                                                                                                                                                                                                      | • Overview<br>• Nodes<br>• Databases<br>• Monitoring<br>• Networking     |
| Essential details section  | Use a [key / value list](/components/key-value-list) to display essential meta information about the resource<br>If unsure that a custom section heading would be useful, the default heading of "resource details" is recommended<br><br>Required items:<br>• Resource name<br>• ID (if applicable)<br>• Resource type<br>• Status<br>• Any additional essential information | **Resource details**:<br>• **Name** Resource1234<br>• **Type** VM Instance<br>• **Status** ✅ Running |
| Section heading            | Use a noun or phrase that clearly describes the related items in the section<br>Do not repeat the same section heading on a page or tab                                                                                                                                                | • Nodes<br>• Management<br>• Security<br>• Custom metadata               |
| “Create association” action| Use “Create” or “Create ” when creating a new resource and “Add” or “Add ” when appending to an existing resource<br>See [go/gcp-button-words](https://docs.google.com/document/d/1wcc0-qF_3kFf-tJr5Ik-PHtBD3sdtxB8eTKxQfsqVOw/edit?tab=t.0#heading=h.dze9pn4eihvv)                                                                                                                     | • Create backup<br>• Add network                                        |
| “Remove association” action| Use “Delete” when the item is destroyed and “Remove” when the item is removed from the table but not destroyed<br>See [Deletion & confirmations](/guides/deletion-and-confirmations)                                                                                                                  | • Delete<br>• Remove                                                    |


### Accessibility

# Dialog

Dialogs interrupt the user flow by providing important information and often request a user decision before continuing

### Guidelines

#### Description

- Purposefully interruptive and should be used sparingly
- Used to provide critical information that requires a specific user task, decision, or acknowledgement
- Can communicate errors that block console operation

#### When it's used

- **Inform changes**: Dialogs are used to communicate important information to the user that may affect their work. Don’t use one to confirm an expected result.
- **Confirm important changes**: Ask for confirmation when the user is about to make an important change, such as, permanently deleting an important resource
- **Confirm irreversible, destructive action**: Ask for confirmation when the user is about to make an irreversible, destructive action, such as deleting a Storage bucket. Require users to type a string of text to validate their action. 
- **Communicate an error**: Examples include:
  - Take the user to a page where they can correct the error
  - Describe the steps needed to resolve the error
  - If the error can’t be resolved by the user, describe the effects and how long it will last

#### When it's not used

- To confirm an expected result (e.g., "your file was successfully saved")
- For form content, even small forms; use a Sub-task instead
- Context that is overly complex and better suited for alternatives:
  - <a href="go/cds-doc-stepper" target="_blank">Stepper</a>: If the flow is not linear or does not require external content
  - [Snackbar](go/cds-doc-snackbar) or Notification: If an action can be undone and does not have obscure consequences (include an "Undo" button)

#### Requirements

- **Inform Changes**:
  - Acceptable close affordances are "Close" or "Cancel".
- **Confirm Important Changes:**
  - For high-risk actions, avoid emphasizing the Confirm button by using a text primary for the Cancel button.
  - Dialog content should inform the user of consequences and confirm intent.
- **Confirm Irreversible, Destructive Action:**
  - Requires users to type a string of text to validate their action.
  - Use the warning message bar and textfield configuration.
  - Use text primary for both buttons to avoid emphasizing a high-risk action.
  - Type-to-confirm inputs are typically a single field; for multi-step processes or edit flows, use a <a href="go/cds-doc-subtask" target="_blank">Subtask</a>
- **Communicate an Error:**
  - If possible, the dialog should provide a method of resolution (e.g., take the user to a page, describe steps, or describe effects if unresolvable).
  - Must provide 1 Dismiss button, or 1 Dismiss + 1 Confirmation/CTA button.
  - Content must describe the error from the user’s perspective, focusing on impact to the user, not internal service state.


#### Configurations

- **Header:** Required for all dialog use cases
- **Body text:** Recommended for all dialog use cases
- **Buttons:** Required for all dialog use cases
- **Inputs:** Only supports form inputs for terms of service acceptance or "type to confirm" actions; any other form content must be placed in a <a href="go/cds-doc-subtask" target="_blank">Subtask</a>

#### UI Writing

- **Inform Use Case:**
  - **Header**: Short, clearly relates to body text description. Use sentence case, no punctuation, except for proper nouns.
  - **Body text:** Clearly state needed information in the first sentence; do not repeat Header text. Keep to 1 to 3 sentences. Use ending punctuation if more than one sentence.
  - **Button:** Only use "Close". Avoid "Got it", "OK".
- **Confirmation / Type to Confirm Use Case:**
  - **Header:** Describes potential action. Can use question construction if button text clearly responds to the Header question.
  - **Body text (optional):** Provides added context if necessary to clearly state consequences. Don’t repeat Header text. Keep to 1 to 3 sentences. Use ending punctuation if more than one sentence.
Confirmation string: Best practice is "delete" (translated to user's language). Can use instance name for specificity.
  - **Buttons:** Two buttons, with text reinforcing Header wording. Dismiss button is placed to the left of the Confirmation/CTA button. Avoid "Yes | No" for button text; text should directly respond to the Header call for action. Example: Header: "Add account?"; Buttons: "Cancel | Add account".
- **Error Use Case:**
  - **Header:** Briefly describes issue. Use sentence case, no punctuation, except for proper nouns.
  - **Body text:** Clearly state problem, consequences for the user, and suggested fix.
  - **Buttons:** Provide 1 Dismiss button, or 1 Dismiss + 1 Confirmation/CTA button. Button text should reinforce Header text. Dismiss button is placed to the left of the Confirmation/CTA button.

### Accessibility

# Easy Copy

The Easy Copy component helps users copy values and commands for configuration, setting up cross-product workloads, troubleshooting, and collaborating.

### Guidelines

#### Description

- Helps users copy values and commands for configuration, setting up cross-product workloads, troubleshooting, and collaborating

#### When it's used

- Easy copy lets users quickly and easily copy key information out of the Console so that they can paste it into application code, CLI tools, and other GCP services, etc., while getting out of the way when users don’t need it
- Consider the holistic user journey as you decide which data fields/elements are most valuable for users to copy and don’t use it as a blanket functionality for everything in your product
- Copy is especially useful for active links where traditional copy shortcuts are more cumbersome to use
- Users benefit from copying resource name, paths, IP addresses, etc. Some real-world examples of effective application of easy copy:
  - Copying a static VM IP to add to a user's SQL authorized networks
  - Copying the instance name of a VM to set up port forwarding
  - Copying the destination bucket path to set up a DataFlow job to write Pub/Sub messages to a GCS bucket


###### Show on hover

- When many values in one space use easy copy, like an entire column of table values, use the component's show on hover configuration
- This helps reduce visual noise

###### Visible by default

- Make easy copy visible by default in contexts where it appears infrequently
- This prevents users from feeling like they have to hover-hunt to find the component 

###### Customizable text

- Although the default text is recommended for most use cases, the <a href="/components/message" target="_blank">Message</a> displayed in the tooltip on hover and that in the [Snackbar](/components/snackbar) notification (when copy is performed successfully) can be customized if needed



#### Accessibility

- **Action item:** Match the ARIA label to the easy copy tooltip text if you've overridden the tooltip text

###### ARIA label

- If you use the default easy copy tooltip text, the correct ARIA label is built into the component. If you customize the tooltip text, update the ARIA label to match.
- Default tooltip text and ARIA label is 'Copy to clipboard

###### Confirmation message

- Action confirmation is shown as a tooltip to ensure accessibility regardless of where the easy copy component is placed (e.g. dialogs)
- Default confirmation message is 'Copied'

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Easy Copy has passed all accessibility tests to be compliant with WCAG 2.2 with the addition of two producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Easy Copy component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Easy Copy.

#### Accessibility Action Items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual Design Tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Button tooltip text conveys the meaning of the icon.**: When you view the button on a page and determine the button’s purpose, the text (not color alone) conveys the button’s meaning. 1.4.1 Use of color (requires-config)

###### Screenreader tests

Tests that check for the functionality and usability of your UI using a screen reader


- **Screen reader announces buttons in the same order that they appear on the page.**: When you use a screen reader and navigate from button to button on a page (using the B shortcut key or tab key), you hear the buttons announced in the same order that they appear on the page. 1.3.2 Meaningful sequence (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.

###### Visual Design Tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Buttons meet color contrast requirements.**: The contrast between the button background and text is at least 4.5:1.1.4.3 Contrast (Minimum) (included)
- **Buttons are at least 44 pixels wide.**: When you right click on the button and select “inspect element” to review the button’s computed value, the width of the button is at least 44 px. 2.5.5 Target size
 (included)

###### Responsive Reflow Tests

Check for the functionality of your UI across a wide range of screen sizes


- **Buttons are visible and functional when the screen is magnified.**: When you zoom the screen to 400%, you can scroll through buttons with no loss of information. 1.4.10 Reflow
 (included)

###### Keyboard Navigation Tests

Check for the functionality of your UI across a wide range of screen sizes


- **Buttons do not trap focus.**: When you use a keyboard to tab into a button and click tab again, you don’t get stuck in the button. 2.1.2 No keyboard trap (included)
- **Focus indicators are clearly visible.**: When you use a keyboard to tab into a button, the button has a visible outline or other clear indication of focus. 2.4.7 Focus visible (included)
- **Focus indicators have proper size, perimeter, and contrast.**: When you use a keyboard to tab into a button, the focus indicator has proper size, perimeter and contrast. 2.4.13 Focus appearance (WCAG 2.2) (included)

###### Screenreader Tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces the button role.**: When you use a screen reader and navigate from button to button on a page (using the B shortcut key or tab key), you hear the role “button”. 4.1.2 Name, role, value (included)

# Edit Page

Editing a resource is one of the most common interactions in the Cloud console, enabling users to easily update configurations (such as labels, storage class, or disks) from a resource list or detail page.

### Guidelines

#### Description

- One of the most common interactions in the Cloud console, enabling users to easily update configurations (such as labels, storage class, or disks) from a resource list or detail page

#### Guiding principles

Consider the following areas of complexity for your edit use case. Your answers to these questions will help you determine which design solution (edit trigger placement, edit state, and saving method) is best for your user

###### Scope

- Does the user need to edit a specific resource configuration by itself?
- Does the user need to edit multiple resource configurations at once?

###### Consequence

- Does the resource configuration have a consequence or destructive change to the resource (e.g. Deleting a resource or making a change that impacts cost or performance)?

###### Dependency

- Is the configuration disabled due to certain parameters that were set elsewhere? (e.g., Configuration 1 is disabled because Configuration 2 is set to X instead of Y)

#### Flow

###### Edit triggers (entry)

- All edit triggers should be discoverable so users can quickly recognize what they can and cannot edit on a resource
- On a resource list, triggers may be placed in the overflow menu and/or in the selection bar
- On a resource detail page, triggers may be placed in the action bar, beneath tabs, or inside a key/value list

###### Edit states

- To edit a specific resource configuration by itself, use a sub-task
- To edit multiple resource configurations at once, use a full-page form

###### Edit completion (save and recall)

- If the configuration being edited has a medium/high consequence (changing CPU, deleting a resource), use a dialog before saving
- Ensure users can recall a saved configuration update after navigating to a new page. Add a “View update” action to the snackbar which will take them to the updated resource detail page where they can see the update in context.

#### Edit triggers

###### Resource list

##### **Standard overflow menu**
1. Display and group the most frequent edit actions in the overflow menu (including delete actions). Order is determined by frequency of use within your product.
2. To edit multiple resource configurations at once, display an “Edit [resource]” action
3. To edit a specific resource configuration by itself, display an “Edit [configuration]” action
4. Display a "Delete [resource]" action to delete a resource

##### **Cascading overflow menu**
- If there are more than three edit actions (excluding delete), use a cascading menu to display these actions. Display a generic “Edit” action at the first menu level

##### **Selection bar**
- In the selection bar, only display edit actions that can be done across multiple resources at once (in bulk)
- Do not display and disable actions that cannot be done in bulk

###### Resource detail

##### **Action bar**
- To edit multiple resource configurations at once on a page without tabs, display the trigger in the action bar. Use a text primary button

##### **In tab**
- To edit multiple resource configurations at once on a page with tabs, display the trigger inside the tab above all of its page content. Use a raised neutral button.

##### **Key/Value list**
- To edit a specific configuration, place an edit icon button next to its value in the third column of the list
- To edit multiple nested configurations at once, place an edit icon button next to the section title (parent value) in the third column of the list


###### Edit consequences and dependencies

##### **Disabled edit buttons**
- If a configuration is disabled in the detail page, help the user enable it and/or continue the user flow by using a rich tooltip (e.g., Enable Configuration 1 by editing Configuration 4 on this detail page).
- A rich tooltip is recommended (instead of a basic tooltip) as it allows the user to instantly edit the dependent configuration

##### **Inline Message**
- If a configuration has a consequence (destructive change to the resource), use an inline message band to describe the consequence paired with an action to prevent it from happening. This action should trigger the same edit state as one of the buttons in the list.
  - Use a warning message band for proactive suggestions.
  - Use an error message for reactive alerts (i.e., do this now!)

#### Edit states

###### Sub-task edit

##### **Standard sub-task**
- To edit a specific configuration independently, use a standard sub-task
  - In the action bar, use a generic title displayed as, “Editing [configuration]” (E.g.,  “Editing labels” or “Editing machine configuration”)
  - Display the resource name above sub-task body content.
- Follow Form body, Text field, and Sub-task spec for additional guidance

##### **Sub-task with summary**
- To edit a specific configuration that has a consequence (potentially harmful change to the resource), add a summary column that displays a preview edit implications.
  - Open the sub-task double width (1,152px)
  - Summary column (example showing cost estimations that will change depending on which values are entered on the left)

###### Form edit

##### **Standard form**
- To edit multiple resource configurations at once, use a full-page form
  - Display a generic “Editing [resource]” title in the action bar
  - Preserve the detail page display and order of section headers
  - Display detail page read-only key/value pairs as read-only text fields in the form and preserve detail page order of fields 
  - Follow form body guidance to display editable fields
  - Optional: If a configuration has a consequence (destructive change to the resource), add a summary to display edit implications such as cost or performance estimates

##### **In tab form**
- To edit multiple resource configurations in a tab at once, use a full-page form inside of the tab
  - Preserve the detail page action bar title, resource name, and tab display
  - Add a page-level message band inside the tab that is being edited. In the message band, display an “Editing [Resource name] [Tab name]” title
  - Summary column (example showing cost estimations that will change depending on which values are entered on the left)

###### Edit consequences and dependencies

- Inform users about edit consequences and dependencies in a form

##### **Consequence message**
- Carry over the detail page inline message bands that display consequences

##### **Dependency message**
- Use tooltips to help users enable disabled dependent configurations
- Use an inline message to inform users of any new dependencies that may arise after changing field values; help them continue their user journey after this point

###### Responsive sub-task edit

##### **Standard sub-task (small screen)**
- Sub-tasks become full-screen on smaller devices 
- Follow the standard sub-task edit guidance for smaller screen sizes

##### **Sub-task with summary (small screen)**
- Hide the summary on smaller screens. Add a “View Summary” button to the action bar. A lightbulb icon button is recommended for consistency.
  - On initial breakpoint (when the summary hides for the first time), use callout to draw attention to the “View Summary” button in the action bar
  - An update is made that will impact the summary (e.g. increase cost estimate)
  - Provide summary alerts in context by using use inline message bands
  - Open the summary by selecting the “View Summary” button in the action bar or the action in the message band. Use a second sub-task (stacked over the main sub-task) to display the summary. 


###### Responsive form edit

##### **Standard form (small screen)**
- Follow the standard form edit guidance for smaller screen sizes

##### **Standard form with summary (small screen)**
- On initial breakpoint (when the summary hides for the first time), use callout to draw attention to the “View Summary” button in the action bar
- When an update is made that will impact the summary (e.g. increase cost estimate), provide summary alerts in context by using use inline message bands
- Open the summary by selecting the “View Summary” button in the action bar or the action in the message band. Use a sub-task to display the summary.

##### **In tab form (small screens)**
- Hide the summary on smaller screens. Add a “View Summary” action to the page-level message. 
- On initial breakpoint (when the summary hides for the first time), add a “View Summary” action to the page-level message band
- When an update is made that will impact the summary (e.g. increase cost estimate), provide summary alerts in context by using use inline message
- Open the summary by selecting the “View Summary” action in either message in the page

#### Edit completion

###### Snackbars

- Use a standard snackbar without an action if the updated configuration is visible in the current page
- Use a snackbar with an action to "View Update" if the updated configuration is not visible in the current page

###### Dialogs

- While saving configurations with a low consequence (e.g., edit labels on a resource), a dialog is not required
  - While saving configurations with a medium-high consequence (e.g., edit machine type), use a standard dialog or confirmation dialog
  - While saving configurations with a high consequence (e.g., deleting a resource), use a type-to-confirm dialog

##### **Unsaved changes**
- If form fields have been modified during an edit (within a sub-task, full-page form, or form within a tab), show a confirmation dialog before the user navigates away from the edit state
- Use a standard dialog with clear actions as shown on the right



###### View updated configurations

- To ensure users can easily recall what they edited (e.g. long-running operation or if they navigate to a different page), redirect users to the detail page of the updated resource
  - Move focus to the edit button in the page via an action in a snackbar
  - Simulate a key press for them to ensure that the focus indicator is visible when they get there. For sighted and screenreader users, the experience will be the same.


### Accessibility

# Empty State

Empty state informs users when a product has no data to display and guides them toward actions to resolve this state

### Guidelines

#### Description

- Provides a concise message indicating missing information (e.g., resources).
- Highlights the primary action users can take to populate the empty state.

#### When it's used

*   Cleared data (e.g., deleting all data in a Table)
    
*   Populating data for the first time following product activation
    
*   Providing information on the reason for a state
    
*   Prompting a user to take an action

#### When it's not used

*   To prompt a user to enable APIs; refer to the [Activation States]() pattern
    
*   For a search that returns no results; the <a href="go/cds-doc-table" target="_blank">Table</a> component has a default state for this
    
*   To indicate permissions; see the [Permissions Error Handling]() pattern
    
*   To indicate quota limits; use a [Message](go/cds-doc-message) component
    

* To indicate the relative time remaining for an operation to complete; instead, use [Loader](go/cds-doc-loader), [Progress Bar](go/cds-doc-progress-bar), or [Long Running Operation](go/cds-doc-lro) components

#### Where it's used

###### Inside a data display (e.g., Table, Charts)

- Used when a data display has been cleared of all its data, or has not been populated with data (but APIs have already been enabled)
- Placed within the bounds of the emptied data display


###### Within a subtask

- Used when the contents of a subtask are in an empty state
- Typically occurs due to unselected content or no data for a specific selection


###### Page-level or tab-level

- Used when an entire page or tab is in an empty state


#### Requirements

*   **Actions:** 
    
    *   An Empty State can include a primary action and/or a secondary action.
        
    *   It must not have multiple primary actions or multiple secondary actions.
        
    *   Actions can coordinate with <a href="go/neos" target="_blank">Neos</a>, a framework for creating in-context learning experiences via interactive tutorials and learn panels.

#### Configurations

*   **Title (required):** A brief title (up to 7 words, no period) displayed below the illustration to highlight the missing resources
    
*   **Image Source (recommended):** Specifies the path to the contextual illustration. A generic image is used if unspecified. 
    
*   **Body (recommended):** Descriptive text (1-2 lines recommended, can be multiple paragraphs if needed) displayed below the title to provide additional context
    
*   **Link (recommended):** An optional link following the body text, directing users to more information or documentation
    
*   **Actions (recommended):** An option to include a primary and/or secondary action, both are recommended

#### UI Writing

*   All empty state copy should indicate that data isn’t available and should be framed in a positive manner
    
*   Empty state copy can vary based on the amount of info and space available. If more context is needed, consider using a <a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/feature-summary/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&inv=1&invt=Ab4w7g&mods=pan_ng2" target="_blank">Feature Summary</a>. Refer to the different amounts of info:
    
    *   **Detailed info:** Educate the user about how to fill the missing content. Include buttons and links to help users get started. Include labels as needed to provide context for buttons.
        
        *   Example: "No buckets available / Create a bucket to serve static info directly or to store data for other Google Cloud Platform services. Learn more about buckets <\\link> / Create bucket| Learn how"
            
    *   **Less info:** Indicate what is empty and explain what the user can do next, either through links or CTAs
        
        *   Example: "You haven’t set up any discounts / Set up discounts | Show me how"
            
    *   **Even less info:** State what is missing.
        
        *   Example: "No clusters available"
            
*   **Guidance for UI text:**
    
    *   **Title:** Noun or noun phrase that describes the empty state, up to 7 words, no period.
        
        *   Examples: "No instances to display; No matching entries; You’re all caught up"
            
    *   **Body text:** Short message indicating that something is missing and/or explaining how to fill missing info. If data was cleared, avoid wording that suggests the resource was never used.
        
        *   Examples: "To view services, select a backend service or add a new one; When you dive back in to work, you’ll find a summary of your activities here; Instances you create will appear here; No scheduled snapshots"
            
    *   **Links:** Include links to key documentation/resources.
        
        *   Example: "Learn more about SSL certificates"
            
    *   **Buttons:** Reinforce wording used in the title and/or body text. The primary button should provide the most direct route to filling empty space (e.g., creating an instance). A secondary button should be used for the second most direct way to fill empty space (e.g., importing an instance) or to direct to the Learn Assistant or a specific tutorial.
        
        *   Examples: "Create instance; Import instance; Start tutorial"

### Accessibility

# Event Timeline

The Event Timeline provides different ways to view events occurring over time, highlights issues, and offers additional context

### Guidelines

#### Description

The Event Timeline consists of a histogram, swimlanes, an axis, and a time selection pin.
- **Histograms**: Display total event counts for intervals within a selected time span, scalable for millions of events, highlighting spikes, dips, and trends. Multiple histograms can be included.
- **Swimlanes**: Display categories of event types, suitable for up to 15 simultaneous events, and highlight event durations
  - Composed of Labels and an Event Lane
  - **Labels**: Identify the metric for the attached swimlane.
  - **Event Lane**: Houses event blocks within a category. Each shaded block represents an event, with block length indicating duration. Darker shades indicate more simultaneous events.
  - Event blocks with pointed ends signify events starting/ending outside the selected time span.
- **Axis and Time Units**: Typically displays one axis with indicators for time units and event counts. Multiple axes can appear for visualizations with many categories, providing greater context.
- **Time Selection Pin**: Used to select a single point in time. Multiple pins can be used to select a time span.

###### Behavior

- **Time Range Selection**: Clicking and dragging the timestamp initiates time range selection. Feedback is provided by graying out non-selected events, highlighting the selected range on the axis, and using date/time chips.
- **Hover Cards**: Provide quick information about events or sets of events
- **Expanding Swimlanes**: Swimlanes can be expandable/collapsible for readability with denser data. An expand control appears to the left of an expandable swimlane label. Expanding reveals a panel displaying individual events.


#### When it's used

- Monitoring systems in real time for root cause analysis and troubleshooting
- Uncovering insights, discovering correlations, and storytelling with findings
- Tracking past trends and insights for predicting future events and making recommendations
- Filtering dashboards with other time series visualizations to understand event correlation

#### When it's not used

- Charting the flow of entities through a system or process
- Diagramming network architecture


#### Where it's used

###### Cloud Logs Explorer

Used to identify unexpected spikes, dips, and trends in log events to troubleshoot issues, anomalies, and incidents

###### GVC Monitoring UI

Used for investigating support incidents, correlating events leading to alerts and anomalies, and troubleshooting root causes.

###### Anthos Service Mesh traffic view

Used to monitor and spot inefficiencies in traffic flow and identify issues within Anthos Service Mesh.

###### Loon SDN UI

Used to view the number of failed network intents over time, particularly in the context of managing high-altitude balloon networks.

#### Requirements

- **Chart title and description:** A chart title and visible description must always be included above the diagram.
- **Histogram Colors:** When a histogram appears alone, its bar fill colors must be bold and monochromatic. If a fill color does not achieve sufficient visual distinction with its background, a border must be used.
- **Swimlane Colors:** Event blocks must include an opaque border when using semi-transparent fills.
- **Borders (General):** If a fill color does not achieve sufficient visual distinction with its background, a border must be added. The required visual distinction for border colors varies based on weight: 
  - For borders less than 3px, the border color must achieve a higher level of visual distinction. 
  - For borders 3px or greater, the border color must achieve a slightly lower level of visual distinction.
- **Icons:** Icons must be used in conjunction with color to differentiate categories.
- **Swimlane Background:** The swimlane background is not required to meet the same visual distinction requirements as essential chart elements, as its primary purpose is not to convey data directly.
- **Swimlane Labels:** Labels must appear on visualizations with multiple swimlanes and categories of event types.

#### Configurations

- **Interactive States**: Visual properties (e.g., colors, borders, drop shadows) for hover, focus, and selected states of histogram bars and swimlane event blocks can be configured.
- **Swimlane Expandability**: Swimlanes can be configured as expandable or collapsible.

#### UI Writing

- **Time Range Selection Prompt**: Recommended tooltip text: "Click and drag to select range of time."
- **Swimlane Labels**: Labels are optional for single swimlane visualizations but strongly recommended for visualizations with multiple swimlanes.

### Accessibility

# Expand Button

The Expand Button is used to remotely trigger visibility of a portion of UI.

### Guidelines

#### Description

The Expand Button can be rendered as either a Text Button or an Icon Button.

#### When it's used

When the visibility of a UI element needs to be remotely toggled.

#### Configurations

* **Required (included by default):**
    * `[altLessText]`: Text to show when content is expanded.
    * `[altMoreText]`: Text to show when content is collapsed.
    * `[collapseAriaLabel]`: Aria label for the collapse action on an expanded button.
    * `[expandAriaLabel]`: Aria label for the expand action on a collapsed button.
* **Optional:**
    * `[iconButton]`: Set to `true` if there is no content and the button is an Icon Button (default is `false`).
    * `[nonPrimary]`: Set to `true` if the Expand Button should be Text Neutral instead of Text Primary (default is `false`).

### Accessibility

# Expanding Row

An Expanding Row is a single, equal-width, continuous column divided into rows of items. Items can be expanded to reveal more information and relevant actions.

### Guidelines

#### Description

*   Items can be expanded to reveal additional information and actions
*   Behavior:
    *   Clicking anywhere on an item expands it, except on areas allocated for actions
    *   Collapsing an item can be done by:
        *   Clicking the header of the expanded item
        *   Clicking another item within the expanding list
        *   Clicking anywhere outside the expanded item

#### When it's used

*   Displaying quick and succinct information
    
*   When users frequently and quickly need to access and parse through 'like' items
    
*   Items are relatively summarized or involve only simple interactions
    
*   The main distinguishing element of the item is not an image

#### When it's not used

*   For complex, lengthy interactions such as forms, which are better suited on their own page
    
*   To display deeply hierarchical content; use a <a href="/components/tree" target="_blank">Tree</a> control instead
    
*   When clicking a row navigates the user elsewhere; use a standard [List](/components/list) component as the foundational structure

#### Requirements

- **Collapsed items can include:** Text strings, iconography, icon buttons, links, and a pinning icon button
    - **Avoid:** Imagery and standard buttons
    - **Use with caution:** Spark-line charts; consider placing full chart details in the expanded area
- **Expanded items can include:** Text strings, icons, icon buttons, and charts.
    - **Avoid:** Imagery and standard buttons
- **Information density:** Provide useful, necessary information without being overly verbose. For large amounts of supporting content, provide a summary in the expanded state and link to extended explanations.
- **Reinforce hierarchy:** Place the most useful and identifying information to the left or top, and less useful information to the right or below
- **Consistent format:**
    - Important, identifying elements (e.g., title, status, time) from the collapsed item must be carried forward to its expanded state. Color can also be carried forward if it aids distinction.
    - Items in an expanding list must present their content consistently to enhance readability and visual scanning
    - Maintain consistent placement and organization of elements from one expanded item to another, even if their position differs from the collapsed state
- **Read-only or editable:**
    - Content of an expanded item can be read-only or editable, provided it is simple and lightweight
    - Read-only content should be supported with related actions (e.g., view, edit)
    - Editable expanded items must have explicit Save and Cancel actions

### Accessibility

# File Picker

The File Picker is a user interface component that enables users to select and manage files from their devices or public links, with built-in preview functionality.

### Guidelines

#### Description

* The File Picker identifies and stores files from previously external sources, like local computers or public web links 
* Image preview is essential for confirming visual files (e.g., icons, logos) and ensuring their appearance isn't negatively affected by manipulation or resizing before publishing

#### When it’s used

* Letting users pick files directly from their local device (e.g., desktop, mobile gallery)


* While not ideal as GCP storage, public URLs can also be used to provide images

#### When it’s not used

* For OnePick (files stored in Google Photos in a personal user's account) 

####  Where it’s used

###### Forms

Most files can simply ask for the location and offer a preview before form submission of the entire task – permanent file upload is only guaranteed upon submission. File identification doesn’t need to be complicated at this stage as identifying an icon/file as part of a larger task.

###### Asset management view

- Direct upload that enables previewing or managing directly from the asset management view. This provides a richer workspace for basic operations such as upload, view, delete.
- A user might benefit from a drag-and-drop feature to include 40 files from a local computer to Cloud Storage, then view directly from a list view
- For multiple or large files in asset management, the upload format requires persistent feedback and should be non-blocking while relaying that the uploads will continue across pages.
- A link in a table can offer a file preview and can appear in a new tab


###### Detail page

- Previews can appear directly in the primary content area of detail pages
- A download option can also be provided

#### Requirements

######  Image Preview

* Image previews expander is collapsed by default due to the variable sizes that the file preview can support. This can be overridden to expand the preview after selection if the image preview height is 128px or smaller.
* The same behavior should exist across all image previews if more than one appears on the page at a time
* For public URLs, the extender to collapse the preview can be omitted, meaning the image preview can be set to default expanded
* Previews can be omitted when the format cannot be rendered, or a preview doesn't provide any user benefit
* A download option can also be provided for previews


###### Data security

* The original and preview instances should be wiped in a way that conforms to security and privacy protocols when a form is abandoned without committing, the project is deleted, or a newer icon replaces an old one.


#### UI Writing

* The label or group heading for the Browse button should suggest that a file needs to be selected, such as "Image files," "512 × 88 image," or "64 × 64 icon."

### Accessibility

# Filter

The Basic Filter component uses simple text input to apply a query string to a dataset, without chips or auto-suggestions.
</br></br>
The Rich Filter component offers advanced filtering capabilities, including autosuggestions, key-value filtering, and chips for refining filter results. It also supports storing filter data in the URL and in-place editing of chips.

### Guidelines

#### Description

###### Basic Filter

- A simple text input field for applying a query string to a dataset
- Does not use chips or provide auto-suggestions
- The 'clear field' button appears after the user enters text
- Uses the same error styling as a standard text input

###### Rich Filter

- Uses chips and a powerful auto-suggest to allow users to create complex, stackable queries based on the data
- Includes a "Clear" button to remove all user input
- Long query strings can wrap to multiple line
- The filter box can share space with table modifiers
- Users can double-click a filter chip to edit it in place


#### When it's used

###### Basic Filter

- To filter simple lists of options where the user needs to quickly trim the list to match a keyword
- Most commonly used within the [Selects](/components/select) component

###### Rich Filter

- To create complex, stackable queries based on the displayed data, using chips and auto-suggestions

#### Where it's used

###### Rich Filter

- The filter bar appears directly above the data source and matches the width of the content it filters

#### Requirement

###### Rich Filter

###### Zero results

- Displays an empty row with a message informing the user that the query returned no matching results

###### Error conditions

- Queries must not resolve into a chip if improperly formatted 
- Only the improperly formatted value (not the property) must be highlighted in red
- Auto-suggest menu must display the error message only after the user attempts to resolve the query (by hitting Tab/Enter)
- Error messages:
  - **Strings**: “Incorrectly formatted query”
  - **Numeric values**: “Only numeric values are allowed”
  - **Booleans**: “Only one of the two options is allowed”
  - **Date range**: “Incorrectly formatted date”

#### Configurations

### Basic Filter

###### Queries

- A basic query that filters the data to match a user-entered string
For more complex queries, use the Rich Filter


### Rich Filter

###### Editable chips 

- Can be configured to allow users to double-click and edit chips in place

###### Queries

A basic query filters the data to match a user-entered string
- Spaces in query strings trigger substring matching (e.g., "some name")
- Quotes in query strings trigger absolute matching (e.g., "“some name”")
- Asterisks in query strings trigger wildcard matching (e.g., Prefix: Zone: us-central*, Suffix: Zone:* central1-b, -Substring: Zone:* central *, General: Zone:us * b)
- Hitting Enter or Tab will convert a query string into a query token (chip)

###### Properties

More complex queries can be accomplished with properties, a filter that contains a key/value pair. The properties available are dependent on the data being filtered. After selecting a property as the key, the value can be set with a string, a preset list, or by a variety of input options, including Numeric Values, Booleans, or Date Ranges.

###### String

- String-based properties load a programmatic set of matching values. The user may type more to narrow this list, then select a value from the auto-suggest menu, or hit Tab/Enter to create the query token.

###### Preset list

- Some properties have a preset list of value options, which the user must select for the property filter to be valid. In this examples, the Status values are displayed with their associated icons. For more info on the Status property, see the example.

###### Numeric values

- Require a comparison operator to function
- Upon selecting a numeric property, a menu of 6 comparison operators must appear instantly, and the user must select one before proceeding 

###### Boolean

- Input for boolean values must be restricted to "Yes" or "No" (or other defined boolean pairs); any other input results in an error

###### Date range

- Hint text for the date format must appear immediately upon selecting any property that accepts date values 

###### Operators

- The default operator between all query tokens is AND 
- Users can apply an OR operator by typing ‘OR’ or using a comma inside a chip
- 'Or', 'OR', 'or', '-or-', and '-OR-' must all resolve to the OR operator
- The string resolves into the operator upon hitting Space, Enter, or Tab

###### Exposed filter 

- Can be configured to elevate a specific filter type outside the main filter bar and auto-suggest menu
- Use when: users need to know a specific property is filterable, data needs to be pre-filtered, or data needs more than 3 filters to be useful
- If enabled, it can be placed to the left of the filter icon or on the right side of the filter bar


#### UI Writing

###### Basic Filter

##### **Placeholder Text**: 
- Describes the expected filter results
- Use a verb phrase indicating what will be filtered (e.g., "Filter items")
- Use sentence case with no ending punctuation


###### Rich Filter

##### **Placeholder text**: 
- Describes the expected filter results
- Use a verb phrase indicating what will be filtered
- Use sentence case with no ending punctuation


### Accessibility

# Flow Diagram

Flow Diagram are used to visualize steps in a sequence and dependencies between them.



### Guidelines

#### Description

- Used to visualize steps in a sequence and dependencies between them
- Represent complex workflow definitions in an easy to understand way
- Put an abstraction layer over functions, variables, syntax rules to enable users to build workflows in a no-code interface



#### When it’s used

- Represent the directed acyclic graphs (DAG)
- Represent flowcharts (algorithms and decision trees)
- Represent step-by-step workflow executions
- Show problems in context of a workflow and enable user to debug easily



###### Use case

##### **Cloud Composer**
I want to understand the order of tasks and their dependencies. I also want to view the parameters defined in code for a directed acyclic graph (DAG), subDAG, or a task 

#### Configurations

The Dag flow visualization consists of two elements: nodes and connecting edges.

A. **Nodes** are connected entities within the diagram. They represent a step in a specific process, sequence, task, or subtask.

B. **Edges** are typically represented by arrows. They represent the order in which steps occur. in the visualized sequence.

###### Nodes

**Step icons** are used to describe the step. They can be used to communicate status along with the status bar.

**Titles** describe the name of each step.

The **content area** can be used for providing an explanation of each step.

**Status bars** use colors and textures to provide additional information on the step's status when applicable.

**Action icons** represent actions that can be taken in context to each node. Nodes with multiple actions can include an overflow menu. In this example, the action icon expands and collapses the node.


###### Edges

**Edges** are the connections between nodes. They can be marked with an arrow to imply direction and sequence. 

**Labels** can be placed on top of edges. They further describe the transition from one step to another. 

Arrows are used to represent a direction or flow

Endpoints are used to show connections between two steps

###### Groups

Nodes can be grouped. Grouped nodes can be expanded and collapsed. 

Edges can have different treatments. They can begin and end outside of the node group container, or they can pass through the node group container and connect nested nodes. When deciding, consider how each option affects the visualization's overall readability. 

###### Layouts

###### Horizontal layout

For this layout, the Workflow diagram is read from left to right. This layout can be mirrored for users in regions that read from right to left. This layout works well for screens that include a table or logs viewer beneath the visualization.

###### Vertical layouts

The vertical layout is read from top to bottom. This layout works well for visualizing tall, multilevel diagrams.

###### Status

Status indicators can be used to represent inefficiencies, failures, and progress in task completion. In some cases, statuses are updated live so a task's progress to completion can be viewed in real time. Statuses are communicated through a series of colors and icons.

##### **Use the node's icon or caption to communicate status**

In order to meet accessibility requirements, use an icon, pattern, or graphical element in addition to color to represent the node's status. If it's required to feature both a step icon and status icon, consider the following live status node layout.

### Accessibility

# Form List

A Form List allows users to add or edit multiple resources or configurations within a larger form.


### Guidelines

#### Description

* Allows users to add or edit multiple resources or configurations within a larger form


#### When it's used

- When users need to add or edit multiple resources or configurations within a larger form 

#### Requiements

###### Always provide a unique title

- All Form Lists must have a unique title
- If the title is redundant with surrounding components, reference the accessibility guidelines to programmatically reference a surrounding title 

###### Errors & validation

* Errors are indicated with an icon in the collapsed state
* When an item is expanded, the error icon is not present in the header
* Contained form fields use standard error highlighting
* The **Done** button is always enabled to allow incompatible fields to trigger validation
* A new item cannot be added until all other items are validated as complete
* Validation occurs when the user:
    * Hits **Done** or collapses a new item
    * Makes an edit and hits **Done** or collapses an existing item
    * Adds a new item using the **Add** button
    * Submits the parent form


#### Configurations

###### Double line item

- An optional treatment for cases where an additional line of metadata is needed to distinguish items in the stack
- This does not affect the header of the item when expanded

###### Reorder line item

- Users can rearrange line items by clicking the upward or downward arrow

#### UI Writing

* **Form list element title:**
    * **Guideline:** Briefly describe the intended action the user will complete in the form list. Use a short verb phrase
    * **Examples:** Edit starting URLs, Upload files
* **Label:**
    * **Guideline:** Succinctly describe the items in the form list. Use a noun or noun phrase, not a verb phrase, that is as descriptive as possible
    * **Examples:** Starting URLs, Policy files
* **Description (optional):**
    * **Guideline:** Hint text (no more than 2 lines) that provides context or instructions about consequences when adding or removing a list item
* **Tooltip (optional):**
    * **Guideline:** If additional explanation is needed beyond the space constraints of the Description, add a tooltip next to the Label
* **Add button:**
    * **Guideline:** Follow this format: "Add &lt;item&gt;"
    * **Example:** Add cluster

### Accessibility

# Form Stack

Form Stack allows for customized columns of form components, which are added and removed by the row. They are good for quickly adding, editing, deleting, or disambiguating amongst multiple entries.


### Guidelines

#### Description

- Allows for customized columns of form components 
- Rows are added and removed individually
- Facilitates quick addition, editing, deletion, or disambiguation among multiple entries

#### When it’s used

- Entering or editing bulk data with few properties. Multi-Column Stacks are best suited for up to three columns

#### When it’s not used

* When more than 20 rows may be needed. Instead, explore alternatives that provide clearer organization and scannability
* When more than 3 columns are needed, use [Form List](/components/form-list) instead
* When fields lose usefulness at smaller widths due to label and value truncation


#### Requirement

- Must always be associated with a form that has an associated ‘Submit’ action

###### Initial state

- The number of initially exposed rows should match the required count of entries for submission
- Initial rows can be removed even if less than the required amount
- If the entire stack is optional, start as a button without a row present

###### ‘Add’ button

- An 'add' button is required. The text should refer to the stack label (e.g., "Add disk" for a stack titled "Additional disks")

###### Errors

- Errors are shown for individual fields
- A stack-wide error can be included below the stack's title for higher-level errors (e.g., when required stacks are removed), with associated fields in an error state

- Minimum row counts can trigger validation by exposing required rows and including a stack-wide error message

###### Eligible components that fill columns

- Input (including special features like prefix/suffix)
- Textarea
- Checkbox
- Select dropdown
- Slider
- Row-level Delete icon (resulting in deletion, disassociation, or removal of an uncommitted item)
- Read-only text (housed in a read-only input styled similarly to disabled inputs)


###### Secondary elements

- Plain body text (as helper caption only)
- Links (in helper and error caption only)


###### Not supported

- Button that fills a column
- Status icons
- Code snippets
- Switch (implies immediate activation, whereas forms require a confirmatory button press)


#### Configurations

###### Row removal

- Row removal requires descriptive tooltip text (e.g., "Delete [item]," "detach")

###### Handling limits

- The ‘add’ button can be disabled when a limit has been reached

###### Responsive

- Columns resize by default but can be set not to resize.
- Each row need a title: When column width falls below 144px, the form stack reflows vertically, and a title is added for item groupings

#### UI Writing

#### Title
- Simply describe the intended action the user will complete in the form stack using a short verb phrase (e.g., "Edit starting URLs," "Upload files").

#### Label
- Succinctly describe the items in the form stack using a noun or noun phrase that is as descriptive as possible (e.g., "Starting URLs," "Policy files").


### Accessibility

# Gemini Card

A Gemini Card is a presentational UI container component to display arbitrary content with Gemini branding. 

### Guidelines

#### Description

- Used when a pre-configured Inline Insights generated from the Gemini LLM is not needed, allowing teams to customize their own business logic for generating insights.
- Behaves similarly to the Inline Insights component
- Offers a flexible content area for elements such as text, code snippets, code blocks, inline links, lists, tables, charts, Common Button(s), or Quick Prompts
- Its responsive layout enables it to live within various container sizes 


#### Placement

Its placement implies the context it describes:
- Placed at the top of a page in the main canvas, it implies it describes the entire page
- Placed inside a card, it implies it describes the content of that card


#### Configurations

<strong>Required:</strong> <ul> <li>Container (Gemini branding)</li> <li>Icon (Gemini brand icon)</li> <li>Headline (e.g. Insights from Gemini, Suggested by Gemini)</li> </ul>  <strong>Optional:</strong> <ul> <li>Expand/collapse feature</li> <li> <a href="https://cloud-design-system.googleplex.com/gemini/components/gemini-response-feedback" target="_blank">Gemini Response Feedback</a> (Rate this answer, Thumbs up/down) </li> <li><a href="https://cloud-design-system.googleplex.com/gemini/components/quick-prompt" target="_blank">Quick Prompt</a></li> <li> Suggestive chips </li> </ul>

#### API

<div class="scroll-table-x"><table> <tr> <th>Name</th> <th>Type</th> <th>Required</th> <th>Description</th> </tr> <tr> <td>title</td> <td>string</td> <td>optional</td> <td>Card title displayed next to Gemini spark icon. Default is “Insights from Gemini”</td> </tr> <tr> <td>collapsible</td> <td>boolean</td> <td>yes</td> <td>Default is false. Whether panel body should be collapsible</td> </tr> </table></div>

### Accessibility

#### Sub Section Header

test tab content

# Gemini Menu

Gemini Menu allows users to take AI actions, enable Gemini features, navigate to other pages, or trigger the GCA chat by attaching Quick Prompt directive to menu items.


### Guidelines

#### Description

- Allows users to take AI actions, enable Gemini features, navigate to other pages
- Allows attaching a Quick Prompt directive to menu items to trigger the GCA chat

###### Use cases

- BigQuery Gemini in SQL query

#### Requirements

###### Trigger

- Can be triggered using either a Menu button or an Icon button
- Use an AI icon for these buttons to signify Gemini magics


#### Configurations

Gemini Menu may include the following optional configurations:

- AI icons
- Section divider
- Subheader
- Support text
- Submenus (Cascading menu)
- Note text

### Accessibility

# Gemini Message

A Gemini Message offers a single-line layout for displaying static/hard-coded messages about taking action with Gemini.

### Guidelines

#### Description

- Displays a single-line layout, static/hard-coded messages about taking action with Gemini
- Can include a Gemini icon, a headline/description, and Calls to Action (CTAs)
- Its responsive layout enables it to fit within various container sizes
- Can invoke the Gemini Chat Panel if configured with a <a href="/components/quick-prompt" target="_blank">Quick Prompt</a> component

#### Where it’s used

Some common use cases where a Gemini Message component can be placed:


- In a subtask

- On top of a page




##### Product use cases
- Monitoring smart investigation: To upsell the Gemini service when customers don't have a subscription or access
- BigQuery in-line code review: To call out suggested code fixes in-line

#### Requirements

- Messages are static/hard-coded about taking action with Gemini
- Responsive layout to live within various container sizes
- Can invoke the Gemini Chat Panel if configured with a Quick Prompt component
- Styling implies the "magic" of Gemini and differentiates it from other traditional UI elements


#### Configurations

##### Required:
- Container (Gemini branding styles)
- Icon (Gemini brand icon)
- Headline (e.g., "Insights from Gemini", "Suggested by Gemini")


##### Optional:
- Description (supporting text)
- Actions: Common Button(s) or Quick Prompt


### Accessibility

# Gemini Pop-out

A UI container with Gemini branding that displays arbitrary content inside a tooltip or a dialog modal when triggered by a button/icon button.

### Guidelines

#### Description

- Compact presentation for placement within complex/dense UI elements, and inline next to titles and form elements
- Can be anchored to and triggered by a Gemini-branded button or icon button
- Offers flexible content area for elements such as text, code snippets, code blocks, inline links, lists, tables, charts, Common Button(s), and Quick Prompts


###### Use cases

- The BigQuery Help me code feature lets customers use natural language to generate a SQL query that can then run in BigQuery Studio

#### Requirements

The Gemini Pop-out can be anchored to and triggered by a Gemini-branded button/icon button, which opens either a Tooltip or a Dialog modal 

###### Trigger

- The Gemini Pop-out can be triggered using the **`caiPopoutTriggerFor`** directive. This directive can be applied to the following Gemini-branded elements:
  - <a href="/components/common-button" target="_blank">Common Button</a>
  - [Icon Button](/components/common-button): for compact layouts or secondary actions

###### Tooltip

- Ideal for brief contextual information, insights, or small interactive elements that enhance the user’s immediate context without obstructing the main interface.
- Automatically adjusts its position to remain within the viewport
- Persistent by default, remaining active even when leaving the target region
- Dismisses when clicking outside the tooltip or clicking the close button

###### Dialog

- Suitable for presenting more complex content, forms, or interactive elements that require the user's attention. They are typically larger modal blocking interactions with the rest of the page.
- Can center itself on the screen
- Blocks interaction with the rest of the page
- Dismisses when clicking the close button or a "Cancel" button in the footer

#### Configurations

##### Required:
Gemini-styled Container (a Tooltip or a Dialog Modal)
- Gemini icon
- Headline (e.g., Insights generated by Gemini, Summaries generated by Gemini)
- Description (e.g., supporting text, list, code, and graph)
- Close button
##### Optional:
- Preview badge
- Disclaimer
- Gemini Response Feedback (Rate this answer, Thumbs up/down)
- Quick Prompt
- Suggestive chips

### Accessibility

# Gemini Response Feedback

The Gemini Response Feedback component is used to gather user feedback on the quality, relevance, and helpfulness of Gemini-generated content.

### Guidelines

#### Description

- Prompts users for feedback on inline Gemini content (e.g., Inline Insights, Pop-out Insights, Gemini Card)
- Provides a feedback loop for continuous improvement of the Gemini model and user experience
- Default display includes prompt text and "Thumb Up" and "Thumb Down" icons


#### Placement

- Appears directly below the Gemini-generated content

#### Requirements

#### Default
- Prompt text: Rate this suggestion
- An outlined "Thumb Up" and a "Thumb Down," are displayed side by side
</br></br>
#### Thumb up clicked
- The "Thumb Up" icon transitions into a filled-in state
- A confirmation message appears: Thanks for your feedback
</br></br>
#### Thumb down clicked
- Presents a concise form to the user for reasons (e.g., Offensive / Unsafe / Biased, Inaccurate content, Irrelevant content, Product design or functionality)
- Offers written feedback with a screenshot in a side panel for "Thumb down" feedback
- "Thumb down" click event is sent to analytics immediately; written feedback data is sent only upon submission from the side panel
- Clicking the "Thumb down" button expands the feedback component vertically, requiring the parent container to be expandable or scrollable to accommodate for all supported display sizes

###### Submission

- Sends specific data to the analytics service for thumb up/down click events, including event name, metadata (thumb type, feature name, trace ID), AI chat response, and product data
  - ‘featureName’: passed feature name
  - ‘aiChatResponse’: passed chat response
  - ‘traceId’: passed trace id
- Analytics data is saved to Concord for querying and dashboarding
- "Thumb up/down" click event is sent immediately; additional feedback for "Thumb down" is sent upon submission from the side panel 

<table>
  <tr>
    <th>Event name</th>
    <th>Medata</th>
    <th>Parameters</th>
  </tr>
  <tr>
    <td>thumbClick</td>
    <td>CLOUD_CONSOLE_KEY_FEEDBACK_THUMB: ‘up’ or ‘down’
CLOUD_CONSOLE_FEATURE_NAME: passed feature name
</td>
    <td>traceId: passed trace id</td>
  </tr>
</table>


#### API

<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Description</th>
  </tr>

  <tr>
    <td><strong> aiChatHistory </strong></td>
    <td>ChatResponse[]</td>
    <td>no</td>
    <td>Optional chat response history users submitting feedback for. This response is attached to product data sent to the feedback service. Additional custom information can be added via feedbackProduct Data input</td>
  </tr>

  <tr>
    <td><strong> analyticsEventType </strong></td>
    <td>string</td>
    <td>yes</td>
    <td>Event type for Analytics Service event. Used for associating events to a specific product</td>
  </tr>

  <tr>
    <td><strong> analyticsMetadata </strong></td>
    <td>MetadataArray</td>
    <td>no</td>
    <td>Additional metadata to be sent to analytics service as part of thumb click events</td>
  </tr>

  <tr>
    <td><strong> featureName </strong></td>
    <td>string</td>
    <td>yes</td>
    <td>Feature name feedback is set up for. This name is sent to both analytics and feedback service as additional parameter to breakdown analyzed data</td>
  </tr>

  <tr>
    <td><strong> feedbackProductId </strong></td>
    <td>number</td>
    <td>yes</td>
    <td>Product ID to be used for a user feedback flow if users click the thumb down button</td>
  </tr>

  <tr>
    <td><strong> feedbackProductData </strong></td>
    <td>ProductData</td>
    <td>no</td>
    <td>Additional productData to be sent to feedback service for feedback flow</td>
  </tr>

  <tr>
    <td><strong>traceId</strong></td>
    <td>string</td>
    <td>yes</td>
    <td>Trace identifier associated with Gemini response(s) the feedback is displayed for</td>
  </tr>

</table>

### Accessibility

# Grid Layout

### Guidelines

#### Description

- This component is active and fluid, supporting grid items that span multiple columns and rows
- It dynamically responds to changing container sizes and browser zoom levels


#### When it’s used

- When assembling custom full page layouts (e.g., an <a href="/guides/product-overview-page" target="_blank">Overview page</a>), noting that Page Templates are the preferable layout mechanism
- For container components (e.g., a Card) that lack a pre-existing layout meeting specific needs


###### Example use cases

###### Page layouts

- The Grid layout component can be used for assembling custom full page layouts, such as an Overview page

###### Container layout

- The Grid layout component can be used for assembling container components (like a Card) that don’t already include a pre-existing layout that meets your needs

#### Requirements

- **Design:**
  - All grid items are fluid and adapt to changing viewport or parent container widths; do not define layouts with hardcoded widths or heights
  - The gutter and margin settings should be 16px
- **Implementation:**
  - Ensure designs include examples of how the grid layout changes based on changing viewport or parent container widths for proper implementation
  - Use <a href="/tokens/system" target="_blank">spacing design tokens</a> for gutters or margins, specifically resolving to 16px (default)
- **Reflow:**
  - Producers are responsible for ensuring that cards or other UI elements placed in the grid are authored accessibly.
  - Configure reflow based on design, not arbitrary numbers (e.g., illustrations may have different reflow behavior from text elements)
  - Test all layouts down to a minimum 320 width and 256 height (400% browser zoom) to ensure proper reflow at various fluid sizes
  - Ensure images or other block elements in the grid do not unexpectedly overflow their grid or overall container



#### Configurations

- Supports a dynamic layout – the number of columns is dynamically determined by the maximum number of grid items that can fit in the grid container while respecting the minimum width of the grid items
- It doesn't require hard coded columns or size breakpoints

###### Grid container

- Specify the grid container (e.g., a card container or a full page)
- Example:

```
<cm-grid-layout>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
</cm-grid-layout>
```

###### Row and column span

- Specify row and column span of items using CSS classes like `cm-grid-col-span-[1-3|all]` and `cm-grid-row-span-[1-3|all]`
- `all` spans all columns or rows on the grid
- Span is an integer indicating how many columns or rows a grid item occupies, independent of column size
- Default value for column and row span is `1`
- If an item's specified column span is larger than the appropriate number of columns, it will be automatically reduced



```
<cm-grid-layout>
    <mat-card class="cm-grid-layout-col-span-3"> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card class="cm-grid-layout-row-span-2"> [...] </mat-card>
    <mat-card class="cm-grid-layout-col-span-all"> [...] </mat-card>
</cm-grid-layout>
```


###### Min width

- Adjust the minimum width of grid items by specifying `minColWidth`
- This value applies only when there is enough space for more than one column in the viewport
- Note: Max column span value is set by component logic, as opposed to hardcoded container queries. By knowing the container width, min item width, and the constant gutter width we can calculate how many columns would be shown if all items had a span of 1 and programmatically set the `cm-grid-max-col-span` to that value. 
- Example:

```
<cm-grid-layout [minColWidthPx]="250">
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
</cm-grid-layout>
```

###### Dense

- The `dense` input switches `grid-auto-flow` between dense and not dense
- By default, the component is set to `not dense` to preserve the order of children
- Example:


```
<cm-grid-layout [dense]="true">
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
</cm-grid-layout>
```

###### Gutter

- The `gutterSizePx` input sets the width of the gutter between each column
- Example:
```
<cm-grid-layout [gutterSizePx]="24">
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
</cm-grid-layout>
```

###### Auto fit columns

- The `autoFitColumns` input can be set to `true` or `false`
- If `true` and there's space for more columns than grid items, the number of columns will only go as high as the number of grid items, and they will stretch to fit the container
- If `false`, empty columns will fill the container
- Example:

```
<cm-grid-layout [autoFitColumns]="true">
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
    <mat-card> [...] </mat-card>
</cm-grid-layout>
```

### Accessibility

# Help Button

A Help Button is an Icon Button with a Tooltip that appears on hover and click.

### Guidelines

#### Description

Help buttons are often used inline with form elements.

#### When it's used

* For non-critical information.
* To target specific audiences (e.g., new users) where content is relevant only for a subset of user types.
* For frequent tasks where users have familiarity with choices.
* To prevent lengthy content from cluttering the page.


#### When it's not used

* Within a group of elements (e.g., attached to an option within a radio group), as users should have all necessary information before interacting with grouped sets.
* For content vital to task completion, as users should not need to rely on a tooltip to complete a task.


#### Requirements

* Tooltips should not contain instructions or directly actionable information like field requirements, as tooltips disappear.

#### Configurations

* **Required (included by default):** None specified as user-configurable.
* **Recommended:**
    * `[ariaLabel]`: Aria label for the button. Default is 'Help popup'. Recommended values include 'Help with' or 'help'.
    * `[dialogAriaLabel]`: An aria label set on the tooltip dialog when opened. Optional, but recommended. Default is 'Help tooltip'.
* **Optional:**
    * `[cfcTooltipPosition]`: Determines the position of the tooltip relative to the icon.

### Accessibility

# Inline Insights

An Inline Insights component is Gemini generated content that appears inline (not invoked from a button) inside a container (like a page or card). It renders statically as the Console page loads, no separate user action is required.

### Guidelines

#### Description

- Renders without requiring user action upon page load
- Supports single and multi-line summaries based on prompt guidance
- Can be configured with a Quick Prompt component to launch the Gemini Chat Panel
- Supports product team defined multi-actions using common Button components with custom product logic
- Presents a loading state while awaiting response from Gemini
- Displays an error message if the Chat API returns an error


#### When it’s not used

- If a pre-configured Inline Insights generated from the Gemini LLM is not needed, use a <a href="/components/gemini-card" target="_blank">Gemini Card</a> instead

#### Where it’s used




- At the top of a page, above the main content, implying it describes the entire page

- Adjacent to a specific component: in a Form

- Adjacent to a specific component:in a Summary Column

- Adjacent to a specific component:above a Table

###### Don't

- Avoid nesting Gemini insights within non-Gemini insights (e.g., placing an Inline Insights within a Message bar)

#### Requirements

- Renders statically on page-load
- Supports single/multi-line summary based on prompt guidance
- Can invoke the Gemini Chat Panel if configured with a Quick Prompt component
- Responsive layout to live within various container sizes



##### Design
- Provides responsive layout for various container sizes
- For containers no larger than 800px, a full-width treatment is applied to all elements (text, list, code block, code snippets, inline links, table, chart, chips, and actions)
- For containers larger than 800px, text, lists, and inline links are constrained to a max-width of 800px for readability. Allow full width for other elements such as code block, code snippets, table, chart, chips and actions. 


#### Configurations

##### Required:
- Container (Gemini branding styles)
Icon (Gemini brand icon)
- Headline (e.g. Insights from Gemini, Summarized by Gemini)
- Description (supporting text, and/or lists)
- Gemini Response Feedback (Rate this answer, Thumbs up/down)


##### Optional:
- Actions: Button(s) or <a href="/components/quick-prompt" target="_blank">Quick Prompt</a>
- Expand/collapse feature

#### UI Writing

To ensure a consistent experience, our headers for Inline/Pop-out Insights should be the same across our product. However, we understand this isn’t a one size fits all situation. So we’ve provided you with three headers to choose from:

1. “Insights generated by Gemini”
2. “Suggestions generated by Gemini”
3. “Summaries generated by Gemini”

##### “[noun] insights generated by Gemini”
- Use this header when Gemini will be generating any content not consisting of a suggestion or summary. This header will come by default in the components offering. Use a noun to provide further detail on what kind of insights are being generated.

##### [noun] suggestions generated by Gemini

- Use this header when Gemini will be providing options. Use a noun that provides further detail on what the options are. Avoid using the word “Recommendations” since we don’t want user’s to think Gemini is pushing them in one direction. If “suggestions” doesn’t work for your use case, you can also use “options”.

- **Example**: "Cost optimization suggestions generated by Gemini", "CPU and memory limits suggestions generated by Gemini", or "Cluster stability suggestions generated by Gemini"

##### “[noun] summaries generated by Gemini”

- Use this header when Gemini will be providing a summary. Use a noun to provide further detail on what kind of summary it is.

- **Example**: “Cost optimization summaries generated by Gemini", "CPU and memory limits summaries generated by Gemini", or "Cluster stability summaries generated by Gemini"

#### API

<table>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Required</th>
            <th>Description</th>
          </tr>
          <tr>
            <td>title</td>
            <td>string</td>
            <td>optional</td>
            <td>Card title displayed next to Gemini spark icon. Default is “Insights from Gemini”</td>
          </tr>
          <tr>
            <td>prompt</td>
            <td>string</td>
            <td>yes</td>
            <td>A prompt to be sent to Gemini Chat API</td>
          </tr>
          <tr>
            <td>additionalDetails</td>
            <td>string</td>
            <td>optional</td>
            <td>Additional details to be sent to Gemini Chat API alongside the main prompt.</td>
          </tr>
        </table>

### Accessibility

#### Requirements

At a minimum, all users must be able to:

- Access the insights content, in-line, without being interrupted
- Navigate to any applicable actionable elements located within the Inline Insight
- Scroll the insight vertically to access all of its content (if that content extends beyond the Inline Insights container)
- Navigate back and forth between the chat panel and the main content when prompted by a quick prompt button

#### Interaction & focus management

- Inline Insights should be treated the same as informational message bars. They should not be actively announced by default. Screen reader users can still access message content in context as they navigate the page.
- Inline insights follow the built-in focus order of the page. Users can access Inline Insights actions by tabbing through the page.


#### Labeling elements

An additional ARIA label may be necessary to connect the Inline Insight to the content it is meant to augment if it’s located too far from the original header

# Interval Picker

The Interval Picker enables users to toggle the displayed time range within a set of data.

### Guidelines

#### Description

- The Interval Picker enables users to toggle the displayed time range within a set of data

#### When it’s used

- As a global control
- Tied to a single data visualization

#### Requirements

- The default starting value is the first interval
  - Starting value can be changed in implementation
- When the user selects a new interval, the view of the data will change to represent that selected time
- The interval picker is right-aligned by default, and implemented inside of a bar that spans the container
  - Other components can be placed inside the bar 
  - Can be left aligned 

##### Responsive
- When the screen size is reduced so that there is no longer available space for the component at full size, the component collapses to a single selection dropdown menu

#### Configurations

The following properties **can be customized** and adjusted in implementation:
- Interval values
- Number of intervals
- Default starting interval
- Alignment: Can be left-aligned or right-aligned (default)

###### Custom range selection

After determining a pre-set list of intervals, there is an additional configuration to allow the user to specify their own range: 
- Allows user-specified time ranges selection
- Includes inline error states for invalid ranges
- Exposes high-level time range selection

### Accessibility

# Key Management Service

The Key Management Service (KMS) integration enables users to select the type of encryption key used for protecting GCP resources. For Customer-managed encryption keys (CMEK), it also enables the selection and display of the Cloud KMS key used on the resource.

### Guidelines

#### Integration instructions

- We require all new and existing teams integrating with, or updating their KMS integration, to follow our integration process and connect with us during their design phase
- To do so, follow instructions on <a href="https://g3doc.corp.google.com/cloud/console/web/kms/g3doc/integrations.md?cl=head" target="_blank">go/kms-ui-integrations</a>

#### Overview

Resources in Cloud are encrypted by default using Google-managed encryption. However, many customers want to retain control over the keys and configurations being used to protect their resources. Google Cloud provides the Cloud Key Management Service (KMS) as the offering for users to manage their own keys. Customers can then use these Customer-managed encryption keys (CMEK) to encrypt data in existing GCP services.

There are two capabilities that can be employed to enable users to view and manage their own keys on Google Cloud.

1. **Key picking:** The ability for users to specify the keys that they want to use to protect a resource.  
2. **Key viewing:** The ability for users to view which Cloud KMS key they’ve previously selected for use on a resource.


#### Key Picking

Key picking can be enabled via any one of the two components:


###### Key Select

Use the <a href="https://pantheon.corp.google.com/demo2/components/key-select/demos?e=13802955&mods=pan_ng2&project=google.com:kms-ui-test&inv=1&invt=Abyz3g" target="_blank">Key Select</a> when: 
- Your product needs to support other key types instead of/in addition to symmetric keys, and/or
- Your product needs to allow separate key selection on child resources with only one encryption radio button group on the parent resource

###### Key Picker

<a href="https://pantheon.corp.google.com/demo2/components/key-picker/demos?e=13802955&mods=pan_ng2&project=google.com:kms-ui-test&inv=1&invt=Abyz3g" target="_blank">Key Picker</a> enables selection of a single key from Cloud KMS on a resource
Use the Key Picker when:
- Your product only needs symmetric keys
- The resource only needs one key selection


###### Anatomy

The key picker component includes:
1. **Section label**  
   Use the title `"Encryption"` unless your product absolutely requires this label to be changed to better fit the context
2. **Description text (optional)**  
    Add any product-specific information for the user (e.g., how keys are applied to the product’s resource or product-specific restrictions).  
   Note: This text is not part of the component and must be added by your engineering team
3. **Encryption radio button group**  
   Allows users to elect to manage their own keys (rather than using Google-managed keys)
4. **Key select**  
   Lets users select from a list of available keys for use on a resource. Key select is progressively revealed after selecting the CMEK radio button option.

If the **"Cloud KMS keys"** radio button is selected, depending on the Cloud KMS key type selected, the key picker will either show:

- **Key select:** Used to select from a list of available keys for use on a resource. Key select is progressively revealed upon selection of the CMEK radio button option.
- **Button:** Used to request an Autokey to be created immediately

View configurations for the key picker component on the <a href="https://pantheon.corp.google.com/demo2/components/key-picker/api?pli=1&rapt=AEjHL4NOziRC43jlsvy1B84OHo4mYtvASY2zf8XVJQ92kwiFL5xEecTrMKcP2130Cbm12F7G2mn58iTDaDAcl17ivWCrVqjbo9Pv9jZGWmefuDdBQdpZbRE&e=13802955&mods=pan_ng2&inv=1&invt=AbzDUg" target="_blank">Pantheon demo page</a>

**Note:** There used to be a checkbox version of the key picker which has been deprecated. All teams are required to use this radio button option instead.


###### Placement and Behavior

###### Placement

Add the key picker or key select to your resource creation flow. Put it in the sequence that makes the most sense given your user’s context.
</br></br>
##### Default behavior
In resource creation flows, unless configured, the key picker’s default behavior will be to have the "Google-managed encryption key" option selected so as not to block the flow. If a user proactively switches the radio button to "Cloud KMS key", the default selection of the "Key type" dropdown is dependent on whether or not Autokey is enabled, or integrated with the resource type.


###### Picking or entering a key

OnFocus of the CMEK radio button, the select drop-down appears, and is populated with the available customer-managed keys. Available keys are defined as:
1. Keys in the same project as the resource
2. Keys in locations that are allowed based on your product's integration (generally the same location as the protected resource)
3. Key types supported by the key picker (and allowed by the team integrating the key picker in their product)
4. Keys the user has the permission to view

The user can select one of these. If they don’t see their key, they can click "Switch project" which will allow them to view and select available keys from a different project. Or, users can click “Enter key manually.” Upon click, a dialog appears that enables the user to enter the Resource Name of the key or key version they want to use.

###### Choosing a key in different project(s)

- Switching projects allows users to select a key that is in a different project than the resource
- Selecting a key from the Key Picker component drop-down requires that the user have permissions to view and select the available keys in that project
- In the case where the user lacks permissions to view available keys, they can select a key by manually entering the resource name 

###### Choosing a key via resource name

- Selecting a key from the Key Picker component drop-down requires that the user have permissions to view the available keys
- In the case where the user lacks permissions to view available keys, they can select a key by manually entering the key's resource name
- This can also be used to select a key that is in a different project than the resource

###### Per-Product Per-Project Service Account (P4SA) permissioning

In order to use a key on a resource, the resource's service account must have the permission to use the key. In order to make this easier for users, when a user selects a key on a resource, KMS checks if a service account exists on the resource and if it has the appropriate permissions. If not, then KMS creates the service account and asks the user to grant the appropriate permissions to use the key. If the user doesn't have the permission to do so, then the "Grant" button is disabled.

Note: currently the banner only supports the "cloudkms.cryptoKeyEncrypterDecrypter" role permissioning. If your product requires other permissioning checks, contact the Cloud KMS team.

###### KMS Autokey

KMS Autokey automates the provisioning and assignment of encryption keys managed by customers according to industry best practices.

KMS Autokey is a new option for users to get a key to encrypt their resources. If KMS Autokey is integrated into the resource type AND enabled on a project by the Org Admin, the "Cloud KMS with Autokey" option will be defaulted if a user toggles the radio button to "Cloud KMS key". From there, a user can automatically request a key by clicking the button.


#### Key Viewing

Key viewing is enabled via the Key Viewer component. This component displays details about the encryption on a user’s protected resources (such as Storage buckets, GCE disks, etc).

Use the key viewer when:
- Your users might want to view details about their resource
- And when your user has used CMEK keys to encrypt that resource
- You want to show if a CMEK key is unavailable

###### Anatomy

The key viewer component is comprised of the encryption key field, the key name, version number (if applicable), status (only appears if the key is not available), resource string, and, if applicable, Hardware Security Module (HSM) status. In contexts where real estate is scarce (e.g. table views), the resource string can be hidden.

While it is not included with the key viewer component it is strongly recommend that integrators also add "encryption type"—whether encryption is customer-managed, Google-managed, or customer-supplied.

Key viewer is not an interactive component, with the exception of the name of the key, which when clicked takes the user to the key detail page in KMS.

For all configuration options, view the component on the <a href="https://pantheon.corp.google.com/demo2/components/key-viewer/api?e=13802955&mods=pan_ng2&inv=1&invt=AbzDaw" target="_blank">Pantheon demo page</a>

###### Placement

The key viewer component can be used any context, but is typically placed in a resource overview page—often nested in a list, table, or sub-task component.

#### KMS integrations in Regulated Cloud

Key Management is a critical component of Regulated Cloud data protection, as it helps to ensure the confidentiality, integrity, and availability of data. For more on Regulated Cloud, please visit <a href="https://sites.google.com/corp/google.com/regulatedcloud?pli=1" target="_blank">go/regulatedcloud</a>, [go/drz](https://g3doc.corp.google.com/company/teams/cloud-data-residency/index.md?cl=head), [go/tpc](https://g3doc.corp.google.com/company/teams/trusted-partner-cloud/home/index.md?cl=head).

Each Regulated Cloud program has its own set of sovereignty / compliance requirements and dependencies that may affect how the Key Management Service (KMS) integrations behave and are used. Integrators are expected to share the responsibility of ensuring compliance of the KMS integrations. It is important to always consider the overarching guidelines and principles of each Regulated Cloud program (DRZ and Trusted Partner Cloud), when integrating with KMS. For more information on Regulated Cloud design guidelines, please visit [spec](/guides/an-intro-to-regulated-cloud).

###### Integrator considerations

CMEK components are designed to detect the sovereignty regime of the instance and change to comply with the regulations of the corresponding regime. However, the KMS integrations can be configurable to the context and placement of a product. Therefore, integrators have a responsibility to ensure that all changes to the KMS integrations follow the Regulated Cloud guidelines. For details on CMEK components, please see <a href="https://g3doc.corp.google.com/cloud/console/web/kms/g3doc/integrations.md?cl=head" target="_blank">go/kms-ui-integrations</a>

Here are a few items to check your integrations for:

##### **Copy**
- If integrators decide to override the default copy of the common components, it is up to the integrators to ensure that the new copy complies with sovereignty requirements, including any future requirement changes that may be issued by the Regulated Cloud team and/or CMEK team.

##### **Functionality**
- For non-configurable properties, the component will automatically detect the current sovereignty regime and change its internal properties and functionality to account for these scenarios. These will show up in the tables below as **"CMEK team enforced changes."**  
  Integrators do not need to take any action to enable this. There is no way for integrators to override these settings. If integrators want an exception, they must file a request at: `go/kms-ui-integration-request-form`.

- For configurable properties, it is the integrator's responsibility to make any changes to a component's functionality that are needed in a sovereignty regime, but that may differ between integrators.  
  These will show up in the tables below as **"Integrator enforced changes."** These changes can be made using the configurable inputs of the CMEK components: `go/cmeks-spec`, `go/kms-ui-integrations`.

##### **Surrounding UI**
- It is the integrator's responsibility to ensure:
  - The copy surrounding the component adheres to sovereignty requirements (e.g., the copy outside the key select)
  - The placement of the CMEK components continues to make sense given sovereignty restrictions (e.g., do not put the KMS components under an "optional" section if required)
  - Functionality changes outside of the components are updated so that they adhere to sovereignty requirements


###### Regulatory implications on KMS components

The tables below show what KMS integration properties will change and are configurable due to Regulated Cloud regulations. Ensure that your team reviews the integrator considerations listed below.

###### Key picker

**Note**: If you are a product that supports DRZ without supporting Google-managed encryption, use the key select instead of key picker because Customer-managed encryption key (CMEK) will be the only available option

<div class="scroll-table-x">
<table>
  <tr>
    <th> Property </th>
    <th> Description </th>
    <th> DRZ changes</th>
 <th> TPC changes </th>
    <th> Team to enforce </th>
 <th> Integrator checklist </th>
  </tr>
 
 <tr>
    <td>A. Heading label</td>
    <td>Heading label to display over the key picker. If none is provided, the default "Encryption" label will be shown.</td>
    <td></td>
    <td></td>
    <td> Integrator </td>
    <td>DRZ & TPC] If the heading label is changed, integrators are responsible to comply with sovereignty guidelines</td>
  </tr>
  <tr>
    <td>B. Description (optional)</td>
    <td>An optional description below the heading label</td>
    <td></td>
 <td></td>
    <td> Integrator </td>
    <td>[DRZ & TPC] If the description is added, integrators are responsible to comply with sovereignty guidelines</td>
  </tr>

  <tr>
    <td> C. "Google-managed encryption key" option with subtext "No configuration required" </td>
    <td>"Google-managed encryption key" option that will be displayed in the encryption plan radio group</td>
    <td></td>
 <td>Option renamed to "Google Cloud-powered encryption key" with the subtext "Managed in {CLOUD_BRAND_NAME} "</td>
    <td> CMEK team </td>
    <td></td>
  </tr>

 <tr>
    <td> D. "Customer-managed encryption key (CMEK)" option with subtext "Manage via Google Cloud Key Management Service"</td>
    <td>"Customer-managed encryption key (CMEK)" option that will be displayed in the encryption plan radio group</td>
    <td></td>
 <td></td>
    <td> CMEK team</td>
    <td></td>
  </tr>

 <tr>
    <td> E. Preview badge (optional) </td>
    <td>Optional preview badge shown next to "Customer-managed encryption key (CMEK)" option</td>
    <td></td>
 <td></td>
 <td></td>
    <td></td>
  </tr>

 <tr>
    <td> F. "Customer-supplied encryption key (CSEK)" option with subtext "Manage outside of Google Cloud"</td>
    <td>Optional "Customer-supplied key" option that would be displayed in the encryption plan radio group</td>
    <td>"Customer-supplied encryption key (CSEK)" option should not be available</td>
 <td>"Customer-supplied encryption key (CSEK)" option should not be available</td>
 <td> Integrator </td>
    <td></td>
  </tr>
 
<tr>
    <td> G. Key select</td>
    <td>Component that allows users to select a key</td>
    <td></td>
 <td></td>
 <td> Integrator </td>
    <td>[DRZ & TPC] View "Key select" section below for key select changes (link)</td>
  </tr>

<tr>
    <td> H. Placement and Context </td>
    <td>Where the component is placed and what it is surrounded by</td>
    <td></td>
 <td></td>
 <td> Integrator </td>
    <td>[DRZ] If a key picker is required but lives in an optional section, it needs to be moved
[DRZ] If a key picker is required, the heading should not say "Optional"</td>
  </tr>

</table>
</div>

###### Examples of CMEK-team handled changes to key picker component

These examples show what the key picker component could look and behave like with only the CMEK-team handled changes and no additional integrator configurations

###### Key select

<div class="scroll-table-x">
<table>
  <tr>
    <th> Property </th>
    <th> Description </th>
    <th> DRZ changes</th>
 <th> TPC changes </th>
    <th> Team to enforce </th>
 <th> Integrator checklist </th>
  </tr>
 
 <tr>
    <td>A. Selection control</td>
    <td>Form element used to select keys from the current or selected project</td>
    <td></td>
    <td></td>
    <td> Integrator </td>
    <td>[DRZ & TPC] If the key select label is changed, integrators are responsible to comply with sovereignty requirements</td>
  </tr>
  <tr>
    <td>B. Helper text/ link</td>
    <td>"Don't see your key? Check permissions. Learn more"</td>
    <td></td>
 <td>"Learn more" link will be changed to a TPC-specific link</td>
    <td> CMEK team </td>
    <td></td>
  </tr>

  <tr>
    <td> C. Filled dropdown </td>
    <td> Dropdown populated with available keys</td>
    <td>Project restriction will be handled by the project picker common component. Key select will not allow selection of keys outside of containers allowed by org policy, including AW IL4 folder(s)</td>
 <td></td>
    <td> Integrator </td>
    <td>[TPC] Integrators must not set a filter to only allow HSM keys</td>
  </tr>

 <tr>
    <td> D. Empty state dropdown </td>
    <td>Dropdown with no available keys</td>
    <td>Project restriction will be handled by the project picker common component. If keys are not available due to location restrictions and the integrator has configured the location field of the key select correctly, the empty state of the key picker will show that keys are only displayed from x location.</td>
 <td></td>
    <td> Integrator </td>
    <td>Integrators need to specify the inputs properly to match the sovereignty ecosystem they are in
[TPC] Integrators must not set a filter to only show HSM keys
[DRZ & TPC] Integrators must set location filters to compliant locations</td>
  </tr>

 <tr>
    <td> E. Purview picker </td>
    <td>Component that allows users to select the project that they want to select keys from</td>
    <td>Purview picker will be handled by purview picker common component</td>
 <td></td>
 <td></td>
    <td></td>
  </tr>

 <tr>
    <td> F. "Enter key manually" dialog</td>
    <td>Dialog shown if user clicks button to "Enter key manually"</td>
    <td></td>
 <td>"How do I find my resource name?" link will be a TPC-specific lilnk</td>
 <td> CMEK team </td>
    <td></td>
  </tr>
 
<tr>
    <td> G. Per-product, per-project service account (P4SA) permissioning</td>
    <td>Provides scoped access and ability to grant permissions</td>
    <td></td>
 <td>Service accounts will be in a different format</td>
 <td> Integrator </td>
    <td>[TPC] If a serviceAccount name is provided to a key picker, the integrator needs to ensure it meets TPC guidelines
[TPC] If the P4SA is being auto-generated (using the "serviceName" input), the P4SAs will automatically comply with the necessary requirements</td>
  </tr>

<tr>
    <td> H. Placement and Context </td>
    <td>Where the component is placed and what it's surrounded by</td>
    <td>Key select is required, so it will not live within an optional section</td>
 <td></td>
 <td> Integrator </td>
    <td>[DRZ & TPC] If a key select is required but lives in an optional section, it needs to be moved</td>
  </tr>

<tr>
    <td> I. Other </td>
    <td>If product does not support Google-managed encryption (default encryption)</td>
    <td>Integrator should use key select component. Configurable message</td>
 <td></td>
 <td> Integrator </td>
    <td>[DRZ] If message is added to explain why default encryption is not available, integrators are responsible to comply with sovereignty requirements</td>
  </tr>

</table>
</div>

###### Key viewer

The key viewer component will not be subject to changes due to Regulated Cloud requirements

### CMEK Org policy

### KMS integrations in Regulated Cloud

# Key Value List

Key Value List display content as a unified group, and it's used when items do not share common labels. Key Value List can take many forms: read-only, editable, indented, and as bylines. 

### Guidelines

#### Description

- Display content as a unified group
- Used when items do not share common labels
- Ideal when quick and clear disambiguation is critical and sorting is not needed
- Key Value List can take many forms: read-only, editable, indented, and as bylines 


#### When it’s used

###### Key/Value list

- Used instead of a Table when items do not share common labels
- Ideal when quick and clear disambiguation is critical and sorting is not needed
- Multiple "values" may exist for a single "key"
- Multiple values are given a new line if provided as distinct strings
- Features may also provide a single string containing multiple items as long as the delimiter is non-conflicting with the given namespace or localization
- Key/Value lists span the full width of their container, so it is a best-practice to contain them within a Grid Column
- The "key" column has a minimum width, but can grow if its contents exceed that width


###### Read-only vs. editable key/value list

###### A static, read-only version

- <a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/list/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&jsmode=o&mods=pan_ng2&inv=1&invt=Abyi1g" target="_blank">cfc-kv-list</a> version is plain, text-only, and non-interactive
- It provides styling only
- Adding any interactive content other than links or icons is a potential a11y issue: it's fixable, but not baked in

###### A read/edit version

- <a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/form/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&jsmode=o&mods=pan_ng2&inv=1&invt=Abyi1Q" target="_blank">Form (RAF)</a> or [cfc-form](https://pantheon-hourly-sso.corp.google.com/demo2/components/form/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&jsmode=o&mods=pan_ng2&inv=1&invt=Abyi1Q), [cfc-form-section](https://pantheon-hourly-sso.corp.google.com/demo2/components/form/demos?e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled&jsmode=o&mods=pan_ng2&inv=1&invt=Abyi1Q) version is interactive and editable. It includes functional configurations like:
  - Refresh button
  - Copy button
  - Show/hide button
  - Row expansion toggle
  - Display values


###### Indented key/value list

- Keys can be indented
- Indentation should only be applied for the interactive/editable version
- Ideally only 5 or fewer levels of indentation should be used


###### Byline list

- Used as supporting key/value information which associated with a heading
- Visually subdued so as to not draw undue attention away from the heading above or content below
- Multiple "values" can be displayed for a single "key" 

#### Configurations

###### Key Value List width

- The ratio for Key Value List is set as 3:5
- The Key Value List spans the full width of its container
- It can be configured to smaller sizes depending on your use case
  - **Auto (default):** The width of the Key Value List will adjust based on the largest key's or largest value's content. This option allows the list content to be bounded to its parent container (e.g., a page, panel, or subtask)
  - **Preset Fixed Sizes (Small, Medium, Large):** Use these options to limit the size of the list content to fit your page layout

### Accessibility

Key Value List component has been built with all necessary accessibility requirements. No additional actions are required of teams at this time. 

#### List variations & ARIA role

List elements (ol, ul, and dl elements) are used to create a list. These elements have ARIA role=listitem by default, so you won't have to do anything but it's always good to know how it's built.

- List items are non-interactive therefore are not keyboard focusable
- For additional guidance, refer to the following pages: <a href="https://www.w3.org/TR/WCAG20-TECHS/H48.html" target="_blank">WCAG:  Using ol, ul and dl for lists or groups of links</a>

#### Numbering system & labels 

###### Consider using an nested ordered list with a different numbering system

If you are using nested lists, consider using an ordered list with a different numbering system in the secondary levels than in the primary levels to help users distinguish between them. It will help both screen reader users and a general audience comprehend the content more easily

###### Caution

Be cautious on using a similar numbering system for both primary levels and secondary levels in a nested list.

###### Do

Using different numbering system for each level of your lists will help your audience distinguish between them

###### Labels in ordered lists should be in sequential order

For ordered lists, the label may be alphabetic or numeric and must be in ascending order.
- Numbers must be in numeric order,
- Alphabetic labels must be in alphabetical order or in numeric order when interpreted as Roman numerals.


###### Don’t

Don't arrange alphabetic or numeric labels in descending order 

###### Do

Do arrange alphabetic or numeric labels in ascending order 

#### Things to avoid

##### Do not manually format a list

Avoid making paragraphs that look like lists using bullets symbols or numbers. A sighted user can tell the content is a list by the visual formatting even if it was manually formatted bulleted list, and can make an assessment of the length of the list. However, for the screen reader users, a screen reader will announce the items as unrelated paragraphs: it is not possible to tell the user that this is a list, or how many items there are in it, or which items were indented. When making lists, use the appropriate <a href="https://pantheon.corp.google.com/demo2/components/list/demos?mods=pan_ng2&e=PanGm2themeLaunch::PanGm2themeEnabled,PanGm2themeDarkLaunch::PanGm2themeDarkEnabled&inv=1&invt=Abyi5g" target="_blank">list component frameworks</a>.

**Action item:** Avoid making paragraphs that look like lists using bullets symbols or numbers. Use the appropriate Console framework components.


# Line Chart

### Guidelines

#### Description

- Line charts connect individual data points with a line, implying continuity for displaying continuous data

###### Anatomy

- **Y Axis:** Represents the measure of the metric, placed on the left or right depending on readability direction
- **X Axis:** Represents time intervals using major and minor ticks
- **Lines:** Connect plotted data points
- **Legend:** Delineates categories of information

#### Variations

###### Standard Line Chart

Connects data points with lines, typically allowing the Y-axis to be truncated

###### Sparklines

Simplified, compact line charts without axes, designed to highlight general trends within scorecards or table cells

###### High-Low Charts

Display a middle value line along with upper and lower values (e.g., max/min, standard deviations, confidence limits)

###### Multiple Categories

Visualizes multiple categories on the same chart to show correlations and trends

###### Expanded Line Chart

Include a chart combined with a table, where the table acts as the chart's legend and may include filter/sort controls

#### When it's used

- To show changes over time
- To display continuous data
- To show category comparison over time
- To show a correlation of metrics over time
- To work with many time series (8+)
  - For 8+ categories, consider alternate layouts like small multiples or sparklines


#### When it's not used

- To show data that is not continuous (e.g., an open funnel where a user moves between discrete groups)

#### Where it's used

###### Example: APIs

To view API requests per second over time to spot unhealthy trends and patterns

###### Example: Billing

To review hourly spend by product to understand bills and determine future budget requirements

###### Example: Compute Engine

To monitor CPU utilization over time to understand the health of VM instances


#### Requirements

- A chart title and visible description must always be included above the diagram
- **Category Limits:** Limit the number of categorical colors used in the chart to 8 or less
- **Color Usage:** Use shapes, icons, and textures in addition to color to convey meaning
  - Instead of using color to represent each category, consider placing emphasis on the what matters most to a viewer. Use a combination of neutral and bold colors to highlight outliers, key trends and patterns.
- **Color Palette:** Utilize the primary categorical color palette for line charts. If additional categorical colors are required, use the secondary categorical color palette

#### Configurations

- **Y-Axis Placement:** Configurable to be placed on the left or right of the chart
- **Y Axis Baseline:** The Y axis may be truncated; a zero baseline is not always necessary for line charts
- **Legend Display:** The legend can be displayed in a table format for charts with many categories to improve readability
- **Layout Alternatives (for many categories):**
    - **Small Multiples:** Configurable to display categories as a grid of smaller charts
    - **Sparklines in Tables:** Configurable to display categories as sparklines within table cells
- **High-Low Chart Data:** Configure the middle, upper, and lower values (e.g., average/median, min/max, standard deviations, confidence limits)
- **Expanded Line Chart:** Configurable to include a sortable table as the chart's legend
- **Combined Charts:** Can be configured to combine with other components, such as an Events Timeline, to highlight significant events within the dataset

#### UI Writing

- **Sparkline Labels:** Labels are not part of the sparkline component itself and should be placed adjacent to it

### Accessibility

# Links

Links facilitate navigation between pages and other content. They differ from buttons, which are focused on actions.

### Guidelines

#### Description

- Links facilitate navigation between pages and other content
- Links differ from buttons, which are focused on actions


#### When it’s used

- Navigation within Google Cloud Console
- Opening a web page of Google documentation
- Opening an external web page


#### Requirements

###### External links

- All links that open in a new tab or window must have an "open in new window" icon appended. This includes links to GCP help documentation. See <a href="https://www.w3.org/WAI/WCAG21/Techniques/general/G201" target="_blank">accessibility resources</a>. 
- External links must always have text with the icon; never use the external link icon without accompanying text 


###### Buttons vs. Links

- Links that are calls to actions can be styled to look like buttons. See <a href="/components/common-button" target="_blank">Buttons</a> for more information.
- **Never style buttons to look like links**, since buttons don’t fulfill accessible link features such as “open in new tab” and URL disclosure

#### UI Writing

- Place links to provide just-in-time information without distracting the user from their primary focus
- Link text should match the destination to inform users they have selected the correct element
- Use sentence case and no punctuation, unless the link text is in the form of a question
- Always use distinctive and meaningful link text. Avoid generic phrases like "Learn more" and "Click here"
- Point to the <a href="https://pantheon.corp.google.com/support/cases/options;showError=true;originUrl=%2Fsupport%2Fcases?project=google.com:devuxtext-sandbox&e=PanGm2themeLaunch::PanGm2themeEnabled,PanGm2themeDarkLaunch::PanGm2themeDarkEnabled&mods=pan_ng2&inv=1&invt=AbyjJQ" target="_blank">Cases page</a> of GCP Support when a user with role-based support encounters an issue that requires escalation
- Route all other "contact support" links to the GCP Support [Overview page](https://pantheon.corp.google.com/support?project=google.com:devuxtext-sandbox&e=PanGm2themeLaunch::PanGm2themeEnabled,PanGm2themeDarkLaunch::PanGm2themeDarkEnabled&mods=pan_ng2&inv=1&invt=AbyjJQ), which offers customized help based on available service level


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Links has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of one producer checklist item found in the A11y action items section below.

We test components in isolation. You need to test the Links component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Links.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text

- **Both the purpose and destination of the link are clearly indicated by the text.**: When viewing the link, you can determine the link’s purpose and where the link will take you. 1.3.1 Info and relationships (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.

###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color is not the only method used to indicate links.**: When you view the link and determine what your link’s location is, you can tell where the link is without relying on color. 1.4.1 Use of color
 (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **The link is operable using the enter and spacebar keys.**: When you use your tab key for navigation and press enter or spacebar for interaction, the link gets selected.2.1.1 Keyboard
 (included)
- **Focus indicator is clearly visible on links.**: When using the tab key and navigating between links, a focus indicator appears around each link that gets selected. 2.4.7 Focus visible
 (included)

# List

List display content as a unified group. Lists can take many forms: ordered, unordered, as key/value pairs, and as bylines, but are all primarily read-only. For selectable lists, see Menus.

### Guidelines

#### Description

- List displays content as a unified, read-only group
- Lists can take many forms: ordered, unordered, as Key Value List and as bylines 

#### When it’s used

###### Ordered list

- For items requiring a specific sequence, like instructions or priorities

###### Unordered list

- For items that don't require a specific order, such as details related to a common topic

###### Unstyled list

- In rare cases where list items aren't dependent on a preceding heading or paragraph for context, such as a list of links or a table of contents


#### When it’s not used

- For selectable lists; use the <a href="/components/menu" target="_blank">Menu</a> component instead

#### Requirements

- **Ordered Lists** and **Unordered Lists** must be preceded by an associated heading or paragraph. They should not stand alone

#### Configurations

- **Ordered List:**
  - Inset list items use `upper-roman` and `lower-roman` ordering
- **Unordered List:**
  - Inset list items alternate between unfilled and filled circles
- **Unstyled List:**
  - Inset list items use simple indentation to offset them from top level list items


### Accessibility

- Refer to <a href="/components/key-value-list" target="_blank">Key Value List accessibility</a>

# List (CM)

### Guidelines

#### Description

- [Cloud Matter] Lists are continuous, vertical indexes of text or images 
- They are composed of one or more list items and contain actions represented by icons and text
- Lists organize and present a sequence of related information
- Lists can have varying degrees of functionality, from no interactive elements to multiple interactive elements


#### When it’s used

- As a container component that wraps and formats a series of list items 
- As a base component to build on top of


#### Requirements

- Secondary actions or elements in lists should always be distinguishable from static information
- For Action lists, items should not contain any additional interactive elements (e.g., buttons, checkboxes)
- For Navigation lists, items should not contain any interactive elements (e.g., buttons, checkboxes)
- Action lists and Navigation lists should have an accessibility label 


#### Configurations

The List component supports three different user interaction patterns:


###### Normal list (unordered)

- Presents an unordered list of items that are not interactive
- Mimics using `<ul>` and `<li>` elements.
  - Apply `role="list"` to the `<ul>` element
  - Apply `role="listitem"` to each `<li>` element 

###### Action lists

- Each item is an action the user can take
- `<ul role="list">` and `<li role="listitem">`


###### Navigation lists

- Implements a navigation list accessibility pattern 
- Used when the list items are links
  - `<ul role="navigation">` and `<li role="listitem">`

### Accessibility

# Loader

Loader is a type of progress indicator, which can express an unspecified wait time or visualize the duration of a process. In Cloud,  Loader tells the user the application is busy doing something.

### Guidelines

#### Description

- Loaders can express an unspecified wait time or visualize the duration of a process
- The loader is hidden for the first 300ms (var loading-delay) to prevent janky transitions on short loads


#### When it’s used

- For loading page-level actions or inline actions

#### When it’s not used

- For long loads (10 seconds or more), consider offloading the process to a system notification, message, or phantom row

#### Where it’s used

###### Page-level

- In pages, Tabs, Panels, Subtasks, and Dialogs, use a large circular loader centered on the container. 
- The container's contents are entirely hidden until loading is completed

###### Inline

- Use a small loader when an inline action has been taken and needs immediate contextual feedback
- Placed within the body of the container or any other component
- It is acceptable to include multiple inline loaders on the page at once
- Their alignment should reflect the content that will appear
  - Most are left-aligned by default but can be positioned flexibly
  - They should be centered when the component has a defined shape (e.g., a card)
- Examples include Inline Loader in Tabs, Cards, Menus, Buttons, Inputs, and Tables & phantom rows

#### UI Writing

- Label is optional
- Use 1 word **gerund** + **ellipsis** (e.g., "Loading…")

### Accessibility

#### Overview

Loading animations inform users of the current working state and make the process more tolerable to the user by reducing uncertainty. The same experience should be applied for the screen reader users. There are two critical requirements for accessible loaders.

- A user must be aware that a content loading has started/has been completed.
- A user focus must move to the new content, preferably a heading element, after the update has completed.

Most of the time, these accessibility requirements are already defined in code so you don't have to do anything. However, it's good to double check.

#### Verbalization

Use markup features to programmatically determine status messages so they can be presented to the user by assistive technologies without receiving focus.

For example, the screen reader should announce when it starts loading and after the content has been loaded/completed.

**Action item:** Ensure to provide better context for the loading state by providing verbalization that announces the status for screen readers.

# Location Selection

Use the location selection component when users must choose where to create their resources.

### Guidelines

#### When it's used

- Used when users need to choose where to create their resources
- Enables users to choose which GCP data center they want their resources to run in

#### Configurations

The following are all optional
- **Section heading**: A heading can be added separately. Common headings include "Location" or action-oriented options like "Choose where to store your data."
- **Section description**: A description can be added separately to outline high-level considerations and best practices for location selection
- **Org policy message**: A default message displays when an organization policy restricts available regions, explaining why some regions are not listed
- **Requiredness**: You can indicate whether the dropdown selection is a required field
- **Zone selection**: Configuration for selecting zones
- **Multi-regional location type**: Configuration for multi-regional locations
- **Radio item description text**: Customizable text to describe the unique benefits and considerations for each location type
- **Select hint text**: Customizable text to provide essential information like selection requirements and permanency


##### **Dropdown configurations**
- **Locations**: Configure which locations are included in the dropdown. The component handles the string for each location.
- **Carbon indicator**: Display which regions have lower carbon emissions to encourage sustainable choices
- **Multi-select**: When enabled, a checkbox appears next to each item, allowing users to select multiple locations

#### UI Writing

##### **Locations**
- Human-readable descriptions for multi-regions:
  - If a product uses multi-regions without fixed constituent regions (e.g., BigQuery, GCS), use "multiple regions in [general geographic area]" in parentheses (e.g., us (multiple regions in United States))
  - If a product's multi-regions consist of fixed regions (e.g., Spanner), list them out in parentheses, separated by commas and/or 'and' (e.g., eur3 (Belgium and Netherlands))
  - It is acceptable to omit "the" for countries like "the United States" (e.g., us-central1 (Iowa))
##### **Location types**
- Optionally include a single line of text below each location type to describe a service attribute, behavior, or use case common to locations of that type (e.g., "Multi-regions may offer higher availability while regions may offer lower latency")

### Accessibility

# Logs Panel and Logs Viewer

The Logs Panel and Logs Viewer integration enables a view of Google Cloud project logs — giving your users a way to quickly troubleshoot issues across their infrastructure and applications.

### Guidelines

#### Description

- The Logs Panel and Log Viewer displays rows of log entries
- Each entry includes an icon related to the severity, a time-stamp, the long payload, and an option to expand the row to display additional log details

**To use the Logs Panel or Logs Viewer components, your team must be whitelisted. Steps to whitelisting:**
- Request a viewerId to be assigned to your team by opening <a href="https://b.corp.google.com/issues/new?component=175970&template=1469100" target="_blank">a ticket here</a>
- Add your team's component path to the [logs_viewer_allowlist](https://source.corp.google.com/piper///depot/google3/cloud/console/web/common/components/logs_viewer/BUILD;rcl=351575626;l=25) package group 
- Use the supplied viewerId when configuring the component

#### Logs Panel vs. Logs Viewer

###### Logs Panel

- Logs Panel integration is contained in a embeddable component for displaying Google Cloud logs
- It encompasses all the functionality available in Logs Viewer, while also providing text and severity filters.
- The Logs Panel includes:
  - A severity filter that enables users to reduce the log entries list down to a specific entry severity
  - A text filter enabling the list to be filtered by custom dimensions

###### Logs Viewer

- The Logs Viewer component is an embeddable viewer that displays Google Cloud project logs, restricted by a filter
- The filter is created externally and fixed as part of the component configuration
- If you want an embeddable component that includes some basic filtering features, consider using the Logs Panel instead

#### Eng Implementation

- The **Logs Panel** is contained in a embeddable component for displaying Google Cloud logs. It encompasses all the functionality available in Logs Viewer while also providing text and severity filters

- The **Logs Viewer** is an embeddable viewer that displays Google Cloud project logs, restricted by a filter. The filter is created externally and fixed as part of the component configuration. If you want an embeddable component that includes some basic filtering features, consider using the Logs Panel instead

###### Demo

- The <a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/logs-panel?e=PanGm2themeLaunch::PanGm2themeEnabled&inv=1&invt=Abyy_g" target="_blank">**Logs Panel Demo**</a> can be used to try out the viewer with a ProductID and scope filter. The log entries will then be retrieved using the specified configuration values and displayed in the list

- The [**Logs Viewer Demo**](https://pantheon-hourly-sso.corp.google.com/demo2/components/logs-viewer?e=PanGm2themeLaunch::PanGm2themeEnabled&inv=1&invt=Abyy_g) can be used to demo the viewer with a ProductID and fixed filter. The log entries will then be retrieved using the specified configuration values and displayed in the viewer. Those values are subsequently saved as query parameters in the URL and are respected on page load. In other words, you can bookmark a specific search for later use.

###### Component

<table>
  <tr>
    <th>Component</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>Logs Panel</td>
    <td>The logs panel itself, which displays the log entries selected by the resourceNames and scopeFilter.</td>
  </tr>
  <tr>
    <td>Logs Viewer</td>
    <td>The logs viewer itself, which displays the log entries selected by the resourceNames and scopeFilter.</td>
  </tr>
</table>


###### Logs Viewer configuration

<table>
  <tr>
    <th>Property</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>viewerId <i>(required)</i></td>
    <td>A unique identifier which signals the location of the logs-viewer component within the Google Cloud console. This allows the Cloud Logging Frontend team to compile usage statistics and performance analysis data. The values for the viewerId are assigned by the Google Cloud Logging backend team. Please follow the whitelisting process above to receive an ID.</td>
  </tr>
  <tr>
    <td>[resourceName] <i>(required)</i></td>
    <td>
      <p>A string array of resource names, specifying the Google Cloud resources from which logs are retrieved. Examples:</p>
      <ul>
        <li><i>projects/my-logs-project</i></li>
        <li><i>organizations/123456789</i></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>[filter]</td>
    <td>
      Filter that limits the scope of the log entries retrieved from the resources. See the <a target="_blank" href="https://cloud.google.com/logging/docs/view/advanced_filters">Advanced Logs Filters</a> documentation for the syntax.
    </td>
  </tr>
  <tr>
    <td>pageSize</td>
    <td>The maximum number of log entries that are retrieved per request.</td>
  </tr>
  <tr>
    <td>heightPx</td>
    <td>The height in pixels for the logs-viewer component.</td>
  </tr>
</table>


###### Logs Panel configuration

<table>
  <tr>
    <th>Property</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>viewerId <i>(required)</i></td>
    <td>A unique identifier which signals the location of the logs-viewer component within the Google Cloud console. This allows the Cloud Logging Frontend team to compile usage statistics and performance analysis data. The values for the viewerId are assigned by the Google Cloud Logging backend team. Please follow the whitelisting process above to receive an ID.</td>
  </tr>
  <tr>
    <td>[resourceName] <i>(required)</i></td>
    <td>
      <p>A string array of resource names, specifying the Google Cloud resources from which logs are retrieved. Examples:</p>
      <ul>
        <li><i>projects/my-logs-project</i></li>
        <li><i>organizations/123456789</i></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>pageSize</td>
    <td>The maximum number of log entries that are retrieved per request.</td>
  </tr>
  <tr>
    <td>heightPx</td>
    <td>The height in pixels for the logs-viewer component.</td>
  </tr>
  <tr>
    <td>[scopeFilter]</td>
    <td>
      Filter that limits the scope of the log entries retrieved from the resources. See the <a target="_blank" href="https://cloud.google.com/logging/docs/view/advanced_filters">Advanced Logs Filters</a> documentation for the syntax.
    </td>
  </tr>
  <tr>
    <td>[hasSeverityFilter]</td>
    <td>
      Whether a severity filter option will be shown in the panel to restrict displaying log entries of the specified severity or higher. Defaults to <b>true</b>.
    </td>
  </tr>
  <tr>
    <td>[hasTextFilter]</td>
    <td>
      Whether a text filter field will be shown which allows users to apply whole-text filtering to log entries. Users can enter a set of text-chips and all log entry fields will be searched for the given text. Only log entries that contain all of the specified search text-chips will be displayed. Defaults to <b>true</b>.
    </td>
  </tr>
  <tr>
    <td>[hasPanelTitle]</td>
    <td>
      Whether the value specified in the panelTitle is displayed to the left of the logs count. Defaults to <b>true</b>.
    </td>
  </tr>
  <tr>
    <td>[hasRefreshButton]</td>
    <td>
      Whether to show a refresh button near the top-right of the panel that will fetch the newest log entries matching the filter. Defaults to <b>true</b>.
    </td>
  </tr>
  <tr>
    <td>[panelTitle]</td>
    <td>
      The name of the panel that is shown if hasPanelTitle is true. Defaults to <b>Logs</b> (localized).
    </td>
  </tr>
  <tr>
    <td>(filterChange)</td>
    <td>
      Event emitted when the filter is changed. The event receives the filter sent to the Logging service as a string.
    </td>
  </tr>
  <tr>
    <td>(close)</td>
    <td>
      Event emitted when the panel's close box is clicked.
    </td>
  </tr>
</table>


### Accessibility

# Long Running Operation

The Long Running Operation (LRO)  informs users about the progress of an operation. It is used for operations that take longer than 10 seconds to complete.

### Guidelines

#### Description

- Provides feedback about operation progress for operations taking longer than 10 seconds to complete
- Standardizes the representation of progress across the product


#### When it’s used

- To update users about important status information
- To manage user expectations
- To make wait times feel shorter


#### Where it’s used




- On the page canvas of a detail page (e.g., Resource Detail, operation detail page)

- In a subtask

- In a card

#### Requirements

- The LRO indicator must be used for operations that take longer than 10 seconds to complete

#### Configurations

###### Basic (default) variation

- **Title**: Description of the operation, formatted as "Gerund action + item..." (e.g., "Creating cluster...")
- **Wait time**:
  - Describes the amount of time remaining until the operation completes
  - If the time remaining is unknown, the string reads: "This may take awhile."
  - This subhead is exclusively used to indicate wait time; no other text is permitted
- **Tooltip**: Informs users if they can navigate away from the page without interrupting the operation.  
  - Default text: "You can leave this page without losing changes."
- **Progress bar**: Can be determinate or indeterminate

###### Rich configuration options

- Include as many rich configuration options as are technically possible. Good feedback is the best mechanism for putting users at ease and making wait times feel shorter.
- **Buttons**: The indicator may include 1–2 buttons (e.g., "cancel", "pause")
- **Work units**: Displays progress feedback such as items processed, bytes written, or resources created

#### UI Writing

#### General recommendations
- Phrase what’s happening in a positive, jargon-free way, avoiding any mention of “waiting” (per <a href="https://docs.google.com/document/d/1xLFVtxDP2T6XOZD9_PyjAZSl8Plhg6PMKpl40nrJGhw/edit?tab=t.0" target="_blank">Loading content</a>)
- Titles should follow the format: "Gerund action + item…" (e.g., "Creating cluster...")
- Avoid using gerunds for UI text, except for titles, due to [localization reasons](https://sites.google.com/corp/google.com/searchl10n/l10n-friendly-strings)
  - Update verb tenses to reflect the current state (e.g., "Cluster created" for completed work)
- For [sub-operations](/components/loader), use imperative verb + object (e.g., "Move files")
- Use a Tooltip to indicate if information will not be lost when leaving the page  
- Use a confirmation Dialog if information will be lost when leaving the page
- See [go/time-guidelines](https://docs.google.com/document/d/1Z90c_ibx-nn3HUU7XgYPALngPDRBYjsq2HXYBIUzJlQ/edit?tab=t.0) for guidance on abbreviations


###### Wait times

LRO indicator content should vary based on data availability. See below for content guidance listed in order of priority

| Use case                                                                 | Guidance                                                                                           |
|--------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------|
| Exact wait time is available                                             | Indicate the exact time left to complete                                                           |
| Estimated completion time is available                                   | Indicate the estimated time left to complete. See options below.                                   |
| Only the elapsed time is available / users need to know the elapsed time vs the estimated completion time | Indicate the elapsed time using the time units that work best for your product.  <br><br>**Examples:**<br>4 minutes elapsed<br>2 weeks, 4 days elapsed<br><br>**Suggested formats:**<br>elapsed<br>, elapsed<br><br>See <a href="go/time-guidelines" target="_blank">go/time-guidelines</a> for more tips on time formats. |
| No information is available                                              | may take a while                                                                                   |


| Condition: wait time (estimated)                 | String                                                                 |
|--------------------------------------------------|------------------------------------------------------------------------|
| 1–5 seconds                                      | n/a (Don’t list the wait time)                                        |
| 6–10 seconds                                     | "A few seconds left"                                                  |
| 11 seconds to 59 seconds                         | "Less than a minute left"                                            |
| between 1–59 mins                                | When time can be accurately determined, count down minutes from 59 to 1. <br>Examples: <br>“About 10 minutes left”<br>“About 9 minutes left”<br><br>When not precise, indicate max minutes remaining. <br>Examples: <br>“This could take up to 10 minutes” |
| 1 to up to 23 hours                              | When time can be accurately determined, count down hours from 23 to 1. <br>Examples: <br>“About 23 hours left”<br>“About 22 hours left”<br><br>When not precise, indicate max hours remaining. <br>Example: <br>“This could take up to 1 hour” |
| 1 to 6 days                                      | When time can be accurately determined, count down days from 6 to 1. <br>Examples: <br>“About 6 days left”<br>“About 5 days left”<br><br>When not precise, indicate max days remaining. <br>Example: <br>“This could take up to 6 days” |
| 1 week                                           | “About 1 week left”                                                   |
| More than a week left but within the month       | “About x weeks left”                                                  |
| 1 month to 12 months                             | “About 1 month left”<br>“About x months left”                         |
| 1 year or more                                   | Show progress feedback (e.g., bytes written, files uploaded).<br>Alternatively: “may take a long time” or “usually takes up to a year”<br>Example: <br>Uploading may take a long time |
| Indefinite period of time                        | Template: may take a while<br>Example: <br>Uploading may take a while |


### Accessibility

#### Overview

Loading animations inform users of the current working state and make the process more tolerable to the user by reducing uncertainty. The same experience should be applied for the screen reader users. There are two critical requirements for accessible loaders.

- A user must be aware that a content loading has started/has been completed.
- A user focus must move to the new content, preferably a heading element, after the update has completed.

Most of the time, these accessibility requirements are already defined in code so you don't have to do anything. However, it's good to double check.



#### Verbalization

Use markup features to programmatically determine status messages so they can be presented to the user by assistive technologies without receiving focus.

For example, the screen reader should announce when it starts loading and after the content has been loaded/completed.

**Action item:** Ensure to provide better context for the loading state by providing verbalization that announces the status for screen readers.

# Marketplace

Google Cloud Marketplace is a storefront for users to explore and find products built by Google and our partners. It is also a procurement platform where users can browse and manage approved products that meet their organizational needs.

### Guidelines

#### Description

- Google Cloud Marketplace is the one-stop shop to find products such as SaaS, Kubernetes solutions, VMs, and datasets built by Google and our partners
- Information of a product such as overview and pricing is managed via the Producer portal to help users evaluate if a product matches their needs
- You can publish your product on Google Cloud Marketplace to increase discoverability and help users find relevant products that meet their needs
</br></br>
##### **User experience**
- Users can access the Marketplace via the Google Cloud console, online search, or from a subtask integration within a product area
- In the Marketplace, users can browse, search and use filters to help find products and initiate the procurement process based on their organizational configurations

#### Integration

###### Product onboarding

<p>Anyone who wants to list their products on the Marketplace needs to go through the partner onboarding process to receive access to the Producer Portal. The process for first-party products is different from third-party partners. For more information regarding onboarding and listing a product, visit <a href="https://g3doc.corp.google.com/company/teams/cloud-commerce-and-marketplace/user-guides/new-product/onboard.md?cl=head"> Onboarding a new product to Google Cloud Marketplace</a>.</p>

<p>

After getting access to the Producer Portal, you can submit a product listing that includes configurations such as the information of your product, description, keyword, category, and pricing. Currently, Google Cloud Marketplace supports the following product types:</p>

<ul>
<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:gcp&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">Google Cloud products</a></li>

<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:saas&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">SaaS and APIs</a></li>

<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:vm&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">Virtual machines </a></li>

<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:k8s&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">Kubernetes apps</a></li>

<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:container&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">Container images</a></li>

<li><a href="https://pantheon.corp.google.com/marketplace/browse?filter=solution-type:dataset&jsmode=O&mods=prod_coliseum&e=13802955" target="_blank">Datasets</a></li>

</ul>

###### Product activation

<p>For in-depth guidelines on <a href="https://carbon.googleplex.com/cloud-platform/pages/activation-state" target="_blank">product activation</a>, see the activation states pattern.</p>

<p>Once your product is published on the Marketplace, users will be able to view the details of the product and enable the product based on the governance settings in their organizations. If you want to provide additional instructions or information that is not supported by the product onboarding process in the Marketplace, you can consider building a custom product activation page. </p>


###### Filters

<p>Google Cloud Marketplace supports various types of filters that help users find products. Attributing your product to the most appropriate filters will help users discover your products and improve their user experience. Currently, there are the following types of filters:</p>

<ul>
<li>Category: The categories that best fit a product. You can choose up to 4 categories for a product during product onboarding. </li>

<li>Type: The product type. You will be asked to specify the product type during product onboarding.</li>

<li>Price: The pricing model of a product.</li>
</ul>

###### Subtask integration (formerly “Cameo integration”)

<p>If your product is already on the Marketplace, or you need to integrate the Marketplace in your product interfaces, you can use a subtask integration. 

Subtask integration provides a quick access to the Marketplace from your product area in the console. Typically, a Marketplace subtask link is added in the footer area in the <a href="https://carbon.googleplex.com/cloud-platform/pages/section-nav/overview#95dcf96c-bdaa-404a-b37d-6e5d37f2f9a0" target="_blank">section navigation</a> of a product. The link opens the Marketplace homepage or a filtered view tailored to the product area as a popover on an overlap to help users stay in the console without losing progress in the primary user journey.  

Additionally, a filter can be applied to a subtask integration to increase the relevance of products that are displayed to users. For example, “Containers” filter is applied when users click the Marketplace subtask link from <a href="https://pantheon.corp.google.com/kubernetes/list/overview?jsmode=O&mods=prod_coliseum&project=cloud-marketplace-testing&e=13802955"> Kubernete’s</a> section navigation. </p>



<p>
To integrate your product using a subtask integration, here’s where you can start with:</p>

<ol>
<li>Identify the location for the subtask integration in the section navigation of your product area</li>

<li>Determine the content in the subtask integration (Marketplace homepage or a filtered view)</li>

<li>Follow the instructions in <a href="https://g3doc.corp.google.com/company/teams/cloud-commerce-and-marketplace/user-guides/cameo.md?cl=head" target="_blank">Marketplace Subtask Integration (Cameo) Guide</a></li>

</ol>

<p>Here are some examples:</p>

<ul>
<li><a href="https://pantheon.corp.google.com/compute/instances?jsmode=O&mods=prod_coliseum&project=cloud-marketplace-testing&e=13802955" target="_blank">Compute engine</a></li>

<li><a href="https://pantheon.corp.google.com/kubernetes/list/overview?jsmode=O&mods=prod_coliseum&project=cloud-marketplace-testing&e=13802955" target="_blank">Kubernetes engine</a></li>

<li><a href="https://pantheon.corp.google.com/storage/browser?jsmode=O&mods=prod_coliseum&project=cloud-marketplace-testing&prefix=&forceOnBucketsSortingFiltering=true&e=13802955" target="_blank">Cloud storage</a></li>

<li><a href="https://pantheon-hourly-sso.corp.google.com/net-services/loadbalancing/list/loadBalancers?project=stofe-firestore-bughunt&organizationId=433637338589&jsmode=O&mods=staging_coliseum&e=CommonComponentsDemosLaunch::CommonComponentsDemosEnabled" target="_blank">Network services</a></li>

</ul>

###### Product shelf

- Products are organized by product type on the Marketplace
- You can view each product shelf and click “View all” for all products of a product type
- There are some product shelves that show featured products based on strategic partnerships or personalized product recommendations

### Accessibility

# Menu

Menu allows users to take actions or navigate to other pages.

### Guidelines

#### Description

- A Menu allows users to take actions or navigate to other pages

#### Configurations

- **Icons:** Can be included with menu items
- **Section divider:** Separates groups of menu items
- **Subheader:** Provides a heading for a section of menu items
- **Support text**
- **Submenus**
- **Note text** 

###### Menu buttons

- Menus can be paired with either a menu button or icon button

###### Support text

- Frequently used to indicate keyboard shortcuts
- Must be very short so it does not interfere with the main item text

###### Submenus

- (Cascading menu): Nested menus that appear on hover or click
- Avoid more than 3 levels of menu cascading

###### Note text

- Provide more detail about a menu item
- Should not exceed 2 lines (approximately 80 characters)

#### UI Writing

- Use parallel grammar, wording, and phrase length
- Avoid beginning all menu items with the same word
- Aim for consistent structure of menu items (e.g., all verb phrases or all noun phrases), prioritizing clarity and conciseness
- Use sentence case, except for proper nouns
- Avoid punctuation, except for an ellipsis to indicate truncation


### Accessibility

Menu comes with most of their accessibility features built in, but there are a few action items required of Pantheon producer teams to implement Menus in an accessible way.

#### Menu button
- The SR announces that this menu button has a pop up, and expresses if it is expanded or not through aria-expanded: true or false.

#### Icon only menu button
- By default the aria-label of "more options" is built in.

#### Note text

Screen readers don't properly verbalize item name as distinct from note text. Instead, they're verbalized together as a continuous sentence. Note text should clearly describe the item, rather than sound like it could be a new item entirely.
- Note text should be a description, rather than a rephrasing of the menu item
- Menu items and note text should follow consistent writing structures that are distinct from one another

**Action item:** Write note text that reads like it is describing a menu item, rather than reading like a menu item itself.

###### Don't

- Note text shouldn't read like a menu item

###### Do

When a screen reader verbalizes "Creates" instead of "Create" it's clear that the text refers to the menu item preceding it

#### Icons

Icons in menus should be purely decorative; the menu label should provide enough information for the user to understand the action.

**Action item:** Menu icons should be purely decorative. Don't rely on them to communicate what the menu item is. Instead, write descriptive menu item labels.


###### Don't

- Don't use icons to stand in for words that should be in the item label

###### Do

- Use icons as decoration or as a visual metaphor for what's expressed in the item label text

# Message

Messages are used to convey supplemental information, confirmations, warnings, and errors.

### Guidelines

#### Description

- Messages convey supplemental information, confirmations, warnings, and errors

#### When it’s used

- To display supplemental or task-specific information
- To respond to an event, such as an error or warning
- To display persistent information on a page
- **Informational:** To convey supplementary information that isn’t critical to a user’s task, usage tips, task-related information, clarify displayed data, or show maintenance information, feature versions, or legal disclaimers
- **Success:** In response to a user action (e.g., successfully deploying a cluster)
- **Warning:** To preemptively communicate nearing quota limits, approaching bandwidth thresholds, possible loss of data, partially loaded data, partially completed operations, or insufficient permissions
- **Error:** To communicate problems that need resolution for task completion (e.g., failed form submission, exceeded quotas), or error states (e.g., failed to load data, unable to complete task, network disruption)
- **Destructive:** For high-impact irreversible actions (e.g., deleting a project or organization)


###### Informational

- To convey supplementary information that isn’t critical to a user’s task
- Present information that users should know but isn’t urgent. For examples: 
  - Usage tips, task-related information
  - Clarify displayed data
  - Show maintenance information, feature versions, or legal disclaimers

- Informational message clarifies what data is being shown

- Informational message used to provide supplemental task information

###### Success

- Provide feedback for a successful operation in response to a user action (e.g., successfully deploying a cluster)

###### Warning

- To preemptively communicate use cases such as:
  - Nearing quota limits
  - Approaching bandwidth thresholds   
  - Possible loss of data
  - Partially loaded data
  - Partially completed operations
  - Insufficient permissions


- Use warning message bars when user has insufficient permissions

- Use warning messages when displaying partial data

###### Error

- To communicate problems that need resolution for task completion. For examples:
  - Failed form submission
  - Exceeded quotas
- To communicate error states. For examples:
  - Failed to load data
  - Unable to complete task
  - Network disruption 

- Use error messages to convey failed operations

- Error messages convey failed submissions

###### Destructive

- Destructive messages should be used sparingly and are reserved for high-impact irreversible actions (e.g., deleting a project or organization)
- Do not use destructive messages for resource deletion
- **Do not include a "Dismiss" action for destructive messages**

#### When it’s not used

###### Feature promotion

- Avoid using message bars to promote cross-product engagement, as they take users away from their current task
  - Several experiments validate that message bars are ineffective for promoting cross-product usage
- Visit <a href="/guides/feature-discovery" target="_blank">Feature Discovery</a> patterns for feature promotion use cases

###### Empty states

- For empty states. Use the <a href="/components/empty-state" target="_blank">Empty state</a> component instead

#### Where it’s used

###### Page-level

- At the top of the page for messages relevant to the entire page

###### Tabs

- Within the relevant tab for messages specific to that tab

###### Container

- Inside containers like cards, dialogs, or subtasks for messages related to that container


###### Inline

- Inline with page content in close proximity to the features they describe

#### Configurations

- Messages can have one, two, or no actions
- Messages may contain links inside the body text


- Messages with one or two actions: Use standard text buttons. Do not use primary text buttons.
- Message with two actions: The right-most button represents the primary action; the secondary action is to the left.


###### Messages without actions

- Messages without actions is used to represent status or supplemental information without any required user input

###### Message with one action

- Used when there is a clear next step associated with the contents of the message
- It should be clear to the user how the action relates to the message

###### Message with two actions

- When two buttons appear in a message, the right-most button represents the primary action
- The secondary action is to the left of the primary action

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Message has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of four producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Message component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Message.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **All headings are clear and descriptive. **: When you view the message, the heading is clear and concise.2.4.6 Headings and labels (requires-config)
- **Each message and message icon has a consistent meaning across pages.**: When you use a screen reader or view the page, the message icon and layout mean the same thing across all pages where an message is used. No other message or element uses the same icon or layout. For example, when you see a “warning” message, the exclamation point icon and yellow design, supporting ARIA labels, headings and alt text are solely used to show a warning on the page. 3.2.4 Consistent identification  (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces the message in logical order.**: When you use a screen reader and navigate to the message, the content in the message follows the visual location on the page. 1.3.2 Meaningful sequence (requires-config)
- **Screen reader announces alert region.**: When using a screen reader to access an alert, you hear the role of the region or landmark announced. 1.3.6 Identify purpose 
 (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color alone is not used to convey meaning.**: When viewing an alert, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color
 (included)
- **Message content meets color contrast requirements.**: The contrast between the text and background color is at least 4.5:1. 1.4.3 Contrast (Minimum)
 (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes


- **Message remains visible and functional when the screen is magnified.**: When you zoom to 400% you can still read the content inside the message and surrounding area. 1.4.10 Reflow (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces role values.**: When you use a screen reader to access a message, you hear the appropriate role announced. For example, time-sensitive alerts with role="alert" will announce “alert”. 4.1.2 Name, role, value
 (included)
- **Status messages are announced by screen readers. **: When triggered, assertive message (i.e., warning status) content and status message is announced to screen reader users. 4.1.3 Status Messages
 (included)

# Neos Tutorials

Learning in context (go/neos)

### Guidelines

#### Description

- Neos is an integrated sidebar component within GCP that supports users with contextual content 
- Neos renders interactive tutorial content
- Neos Tutorials allow for users to learn while using Pantheon, taking advantage of a number of built-in integrations
- <a href="https://g3doc.corp.google.com/cloud/gettingstarted/tutorial/g3doc/index.md?cl=head" target="_blank">go/neos</a> is the source of truth for all things Neos, including authoring guidance, examples, and directive documentation


#### Overview

- The primary use case for the panel is to support users with onboarding/learning for a GCP product or specific CUJ (including cross-product journeys) by surfacing contextually relevant content
- Neos can present users with tutorials, links to content (such as other Neos tutorials, Cloud documentation, or external content), and recommendations for further learning
- It also supports integrating w/ GCP APIs (i.e. detecting which need to be enabled and enabling them for the user), spotlighting elements w/in GCP, navigating the user to specific pages, and more
- They can be a single page or span multiple pages
  - **Multi-page formats** are typically used for step-by-step tutorials
    - These can cover both single-product and cross-product journeys
  - **Single-page formats** are typically used to display static documentation in context
    - Authors often copy material directly from the Cloud documentation site into the Neos format for added visibility and easier access
- Try a <a href="https://pantheon.corp.google.com/welcome/new?walkthrough_tutorial_id=compute_short_quickstart&e=13802955&mods=pan_ng2&project=a11y-testing&inv=1&invt=AbyzaA" target="_blank">Neos demo</a> to see how it works
- To create a new Neos tutorial, see go/neos. We have a go/neos-quickstart and go/neos-authoring available for getting started quickly
  - If you need help or more guidance getting started, feel free to reach out to us on the [Neos Helpdesk](https://chat.google.com/room/AAAAC_UIAqE)


#### When it’s used

- Neos tutorials are especially useful for cross-product user journeys
- Their guided approach educates users on how to use multiple products together to complete a journey in a step-by-step fashion
- When using a Neos tutorial for cross-product journeys, you can embed entry points in multiple places, such as the product's documentation or the product's page via the Learn Button
- This helps contextualize the tutorial in the users workflow and increase its discoverability 



#### When it’s not used

- Do not use Neos for one-time use, wizard-like experiences that aren’t focused on learning

#### Converting existing tutorials to the Neos format

- We highly recommend converting tutorials (Quickstarts, How-to-Guides, Code labs, etc) to the Neos format so that the content can be experienced in context and users can take advantage of Neos features such as spotlighting



#### Multi-page formats

###### Introduction view

The Introduction view is required for multi-page Neos tutorials

- Info button: contextually appears to allow users to submit feedback about the tutorial
- Close: Pressing the “X” button closes the panel
- Introductory content: Content that sets expectations. This is specified via markdown.
- Tutorial metadata: Quick stats about the duration/difficulty of the tutorial
- Start Button: launches the tutorial and takes the user to the first step

###### Step view

The Step view is used for each step in the Neos tutorial. It may be used once or several times for a multi-page tutorial

- Content: The meat of the tutorial. Specified in markdown and can contain a variety of Neos directives such as spotlights
- UI Buttons: Neos supports several icons that will highlight the corresponding icon in the host app
- Open Cloud Shell: Neos integrates with Cloud Shell; this button will open it
- Code Blocks: Neos allows users to copy and paste code snippets into Cloud Shell
- Previous/Next: At any time, the user can move forward and backwards through the tutorial

###### Conclusion view

The Conclusion view is required for multi-page Neos tutorials

- Content: For the conclusion, authors usually focus on cleaning up and linking to more resources
- Links: Can point to external content or to another tutorial for continued learning
- Ratings: Users can provide feedback
- More Tutorials: Users can go to a view w/ a list of relevant tutorials based on their previous tutorial and current page path, among other indicators

#### Learn Panel

- This is a single page Neos tutorial meant to begin a user's learning experience
- A learn panel generally lists links to help documentation, tutorials, and videos
- These are often configured to open via a Learn button in Pantheon, or automatically for first time users of a product
- For guidelines on the content that should appear in a learn panel, see <a href="https://cloud.google.com/guides/in-product-content/panels#general_guidelines_to_select_content" target="_blank">General guidelines </a> to select content in the Cloud iX Publishing Guide

#### Content Styling

- Icon to match specific content type labeled in chip
- Up to three most relevant pieces of content to be displayed per section, if there is more relevant content available, a "View more" link will appear
- Consumption time, if available, to display next to labeled chip
- Description text to appear if available for relevant content

#### Frequently asked questions

| **Question**                              | **Answer**                                                                                                                                      |
|-------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| What is Neos Tutorial?                    | Neos is a type of interactive tutorial supported by the Learn Assistant.                                                                       |
| What is a Neos Learn Panel?              | Neos content that leads to other content; is essentially a tutorial w/ a single step that consists of links to other resources, such as Neos tutorials and Cloud documentation. |
| Is content translated into different languages? | Yes; after submission, content is generally translated within a month. See go/neos-translations                                                |
| How do I contact the Neos team?          | Email the team alias: neos-eng@google.com                                                                                                       |


### Accessibility

# Panel Layouts

### Guidelines

#### Description

- Panel layout components combine to create a variety of page views
- Panels do not have full closure or dismissal functionality
- Content displayed within panels must be essential to the intent of the page


#### When it’s used

- To show content relevant to information in the main content area, such as an overview or summary
- **Right panel**: To surface primarily static information supplementary to the main canvas within list or detail templates 
- **Left panel**: For navigational content controlling the main content area view and/or traversal of a specific section 
- **Top panel**: For filtering or manipulating content of the main canvas and/or applicable panels 
- **Bottom panel**: For comparison or data manipulation of the main canvas content
- **2-panel layouts**: When multiple use cases exist within a page 
- **3 or more panel layouts**: To address unique, complex needs 


#### When it’s not used

- To display information specific to a user selection in the main content area or dismissible information
- To complete tasks (e.g., viewing, adding, or editing labels or permissions). Use the <a href="/components/subtask" target="_blank">**Subtask**</a> component instead.
- To have invoked actions triggered outside the panel (such as buttons, icons, or visual cues that are intended to invoke specific actions from users). Use the [**Subtask**](/components/subtask) component instead.
- For broad overviews or to focus the user on a singular area or task. Use layouts without panels instead. **Use case examples:** 
  - Forms
    - Use a full-page template to focus the user on the completion of the form 
    - Any secondary tasks should be grouped within the flow of the form or handled as an interstitial step by a subtask or modal
    - Use a standard form page to avoid information overload
  - Resource details
    - Resource details should not be placed within a panel. Instead, they should have their own dedicated page to align with the recommended resource hierarchy and way-finding pattern. 
    - Use page templates **Resource list** and **Details Page** instead


#### Requirements

- All panels must include a panel title and an expand/collapse button in the panel action bar. The expand/collapse button controls responsive and accessible functionality
- Main action bars and panel action bars must sit side by side, not vertically stacked, to ensure proper responsive behavior
- Only one of each panel type should be used in the same view to ensure clear page content hierarchy
- A single panel consists of a sub-header and a body. The sub-header is required and should use an H2 heading element or less, depending on page hierarchy. The panel body is required and holds the main content.
- Panel footer actions should be arranged from most important to least important (left to right)
- Panel footers are limited to supporting only the Button component. Other components may break accessibility configurations.
- Button components in the footer should not have icons or be icon buttons
- Messages or static text should not be used inside the footer


###### Panel layouts sit below the Platform bar

- Position the supporting panel within the main panel 
- Place the action bars on the same horizontal plane

#### Configurations

- **Actions (in panel action bar)**: Can be included as needed

- **Hierarchy**: Panels can be configured by hierarchy. If a panel pertains to a single container, it can match that container’s width or height. If it pertains to multiple containers, it can span those containers.
- **Manual resizing**: All panels can be manually resized using the grip affordance. Panel content responds as the panel container is resized.
- **Window resizing**: When either the main content area or a panel reaches its minimum size, the container with active focus remains visible, while other containers minimize. If no active focus, the main content area takes priority, and panels minimize in the order they were assigned.


### Panel layouts option

###### Single panel (full-page view)

- For creating a simple full-page layout with a single container for page content

###### Right panel

- To surface primarily static information supplementary to the main canvas within list or detail templates
- Examples include activity or overview information of a particular resource, service, or operation

###### Left panel

- For navigational content controlling the main content area view and/or traversal of a specific section
- Examples include file/tree structures that change the main content and related information in additional panels

###### Top panel

- For filtering or manipulating content of the main canvas and/or applicable panels
- Examples: <a href="/components/basic-filter" target="_blank">**Filters**</a>, [**Event Timeline**](/components/event-timeline)

###### Bottom panel

- For comparison or data manipulation of the main canvas content, such as filtering options or drilling into log details
- Examples: **Logs**, **Charts & graphs**

###### 2-panel layouts

-  Used to surface supplementary information and/or manipulate the content of the view
- Use when multiple use cases exist within a page
- To ensure a clear page content hierarchy, use no more than one of each panel type in the same view. For instance, don’t use more than one bottom panel in a layout.
- Examples include a bottom panel with logs + a right panel with detailed information on selected resources, or a left panel with a tree structure where the selected item shows in the main canvas and a bottom panel with logs filtered to the selected item.
- Panels should be configured by hierarchy. If a panel pertains to a single container, it can match that container’s width or height. If it pertains to multiple containers, it can span those containers.


###### 3 or more panel layouts

- To address unique, complex needs
- Examples include Integrated Development Environments (IDEs)
- Left panel content will always control the entire layout view, and should span the collective height of the main panel and any other panels

### Panel footer
- Optional Used to fix action buttons to the bottom of a panel
- Panel footer actions should be arranged from most important to least important (left to right)
- Actions of least importance will be the first to collapse into an overflow menu when the footer is resized
- Panel footers are limited to supporting only the Button component. Other components may break accessibility configurations.
- Button components in the footer should not have icons or be icon buttons
- Messages or static text should not be used inside the footer 



###### Do 

- Option to use Progress buttons when appropriate

###### Don't 

- Don’t configure action buttons to have icons 

- Don’t use icon buttons inside the footer

- Don’t use  a Message or static text inside the footer

###### Sticky footer

- The sticky footer configuration makes footer actions stick to their respective panel body, not the bottom of the page
- By default, footer actions will stick to the panel body. When panel content overflows, then the footer will move to the bottom of the panel.
- When the sticky footer configuration is disabled, the footer panel will be located at the bottom of the panel 
- Primary global action (e.g., Create) and Cancel should always be visible and active in a sticky footer. "Save for later" is an optional action.


- When sticky footer is enabled, and content is short, footer actions stick to the bottom of the panel 

- When sticky footer is enabled, and content is short, footer actions stick to the panel content

###### Responsive

Panel layout components are responsive out of the box when using the default expand / minimize affordance

###### Panel resizing

- All panels can be manually resized using the grip affordance
- The user can click and drag along the edge of the panel to adjust the container size according to their preference
- Panel content responds as the panel container is resized

###### Window resizing

- When either the main content area or a panel reaches its minimum size, the container with active focus remains visible, while other containers minimize
- If no active focus, the main content area takes priority, and panels minimize in the order they were assigned
- On small screens, panels move up to a navigational affordance in the action bar, and the product nav moves into the page title lockup

###### Vertical panels (on small screens)

- An affordance is placed in the action bar to navigate between the right panel and main content area
- Vertical panels minimize by priority and/or user focus and are accessed by an affordance in the action bar

###### Horizontal panels (on small screens)

- Split the view on small screens, the same as they do on large screens
- They remain in view until the user minimizes the panel
- The user can adjust the exact dimensions of their view using the grip affordance

###### Footer actions

- As the parent panel is resized, so is the footer
- Buttons collapse into an overflow menu (right to left)
- Once collapsed, all button styles default to non-primary styling

##### Progress buttons

- If loading progress buttons are collapsed, the "more actions" button will be in a loading state until all progress buttons in the menu are done loading

#### UI Writing

- For button pairings to use within the Footer component, refer to <a href="go/gcp-button-words" target="_blank">go/gcp-button-words</a>
- For general guidance on creating UI text for first-time use, cleared data, or search without results, refer to [Empty states](/components/empty-state)
- For tips on how to indicate that a selection is required, refer to [Subtasks](/components/subtask)


### Accessibility

#### Heading structure

A consistent heading structure helps screen reader users quickly navigate and skim content. H1 is the highest level of hierarchy and should be reserved for page titles. Panel titles should have a semantic heading of H2. If necessary, the visual treatment of headings may differ, but the panel header element should remain H2, to denote the correct hierarchy of the page to screen readers.

###### Do

Ensure Panel titles use a heading element of H2 or less, depending on the page hierarchy. Ensure panel title strings are contextual to the panel content. 

###### Don't

Do not use general labels for headings, or include a reference to location or placement

#### Accessibility labels

- Each Panel will need an a11y label that succinctly describes the content in 3 or 4 words
- Every Panel  affordance should have a contextual a11y label, such as “Minimize [panel title]”

# Pop-out Insights

An Pop-out Insights component is Gemini generated content invoked from a button with the content being displayed inside a tooltip/modal. Its compact presentation enables it to be placed inside complex/dense UI elements and placed inline next to Titles, form elements.

### Guidelines

#### Description

- Compact presentation allows placement within complex or dense UI elements, and inline next to titles or form elements
- Supports summaries (action-oriented or informational) and insights (analytical data, contextual information)
- Composed of an icon button and a rich tooltip
- The rich tooltip appears only when the AI-branded icon button is clicked (not on hover)
- Tooltips may appear centered above or top-right of the icon button and adjust position to avoid going off-screen
- Tooltips should not cover the icon button
- Can invoke the Gemini Chat Panel if configured with a Quick Prompt component


#### Where it’s used

- Adjacent to a specific component, such as next to a form list item, or within a table column

###### Don't

- Avoid putting Pop-out Insights nested inside checkbox groups and radio groups. The user needs to have all information available to them before they enter the selection group. The placement needs to live at the highest level of hierarchy

#### Requirements

- The rich tooltip only appears when the AI-branded icon button is clicked
- Rich tooltips may appear centered above or top-right of the icon button and remain visible while moving within the target region. They adjust position to avoid going off screen
- Pop-out Insights are persistent by default, they remain active until users interact with another UI element
- Can invoke the Gemini Chat Panel if the rich tooltips are configured with a Quick Prompt component


##### Design
- Styling implies the "magic" of Gemini and differentiates it from other UI elements
- Card layouts can vary to support content types


#### Configurations

##### Required:
- An Icon Button with Gemini branding
- Tooltip container with Gemini branding
  - Icon (Gemini brand icon)
  - Headline (e.g., "Insights from Gemini", "Summarized by Gemini")
  - Description (supporting text and/or lists).
  - <a href="/components/gemini-response-feedback" target="_blank">Gemini Response Feedback</a> (Rate this answer, Thumbs up/down)


##### Optional:
- Actions: Button(s) or [Quick Prompt](/components/quick-prompt)
  - Only one Quick Prompt is recommended per Pop-out Insight
  - Pop-out Insights can have a maximum of two action buttons per instance, including the Quick Prompt component


#### UI Writing

##### Header Label:
- Use "Insights generated by Gemini" for general content not consisting of a suggestion or summary. Use a noun to provide further detail (e.g., "[noun] insights generated by Gemini").
- Use "Suggestions generated by Gemini" when Gemini provides options. Use a noun to provide further detail on the options. Avoid "Recommendations". "Options" can be used as an alternative (e.g., "Cost optimization suggestions generated by Gemini").
- Use "Summaries generated by Gemini" when Gemini provides a summary. Use a noun to provide further detail on the summary (e.g., "Cost optimization summaries generated by Gemini").


### Accessibility

#### Requirements

At a minimum, all users must be able to:

- Users must be able to open and close the Pop-out Insight
- Users must be able to provide and submit other inputs if the insight is interactive
- Users must be able to scroll the insight to access all content if it extends beyond the rich tooltip container
- Users must be able to navigate back and forth between the chat panel and the main content when prompted


#### Interaction & focus management

- Focus must remain on the triggering element until the Pop-out Insight is displayed, then focus should be trapped inside the modal
- The first item to receive focus inside the modal depends on the insight type: passive tooltips focus on the close button (X), while tooltips prompting confirmation or user decision focus on the primary button


#### Keyboard navigation

The tab order should proceed left and down from the item with focus, then wrap back to the close button (X)

#### Labeling elements

The Pop-out Insight must describe the context for which it is summarizing or providing insight for in the description

# Progress Bar

Progress Bar is used to indicate to the user the relative time remaining for an operation to complete.

### Guidelines

#### Description

- Communicates the status of an ongoing process to the user
- Indicate to the user the relative time remaining for an operation to complete
- Visually represents the advancement of a task or operation


#### When it’s used

- Operations completing within 10 seconds or less


#### Requirements

##### Determinate progress bar
- Display a tooltip above the control to communicate progress to the user
- Tooltips must appear above the control
  - See basic <a href="/components/tooltip" target="_blank">Tooltip</a>

#### Configurations

###### Determinate

- Predicts the operation's completion time  
- Displays progress linearly from left to right  
- Cannot reverse the direction of progress  
- Animates smoothly and continuously from start to finish 
- Upon completion, replace the bar with a success message that reiterates the completed process
- **Error state**
  - In case of failure, replace the bar with an error message and an action to retry or restart  
- **Width**
  - Designer must specify width of the indicator. Min-width is 100px

###### Intervaled

- Shows progress in linear intervals based on completed steps in a multi-step process 
  - For example, an operation that consists of 3 steps will show an update of 33% when the first step completes, 66% for the second and so on. The progress bar grows in intervaled jumps. 
- Supports text updates above the progress bar  
- Each message is followed by animated ellipses  
- Upon completion, the final message must clearly reiterate what was completed  

###### Indeterminate

- Indeterminate progress is typically indicated with the circular loader, though determined progress is strongly recommended when technically feasible
- Cannot predict the operation's completion time  
- Used for relatively short loading times  
- Typically indicated with a circular loader  
- Linear indeterminate bars are used to load data into a table
  - When loading is taking longer than expected, use a **Snackbar** to communicate the cause of delay and provide a Retry option if possible  

#### UI Writing

##### Determinate progress bar:
- Provide tooltip upon hover
- Use a numeral percentage from 0% to 100%
- Do not spell out numbers or "percentage"

##### Intervaled progress bar:
- Use a one-word **gerund** + **ellipsis** (e.g., "Preparing…")
- Use a one-word **gerund** + **noun** + **ellipsis** (e.g., "Installing API…") to describe ongoing action


### Accessibility

#### Overview

Loading animations inform users of the current working state and make the process more tolerable to the user by reducing uncertainty. The same experience should be applied for the screen reader users. There are two critical requirements for accessible loaders.
- A user must be aware that a content loading has started/has been completed.
- A user focus must move to the new content, preferably a heading element, after the update has completed.

Most of the time, these accessibility requirements are already defined in code so you don't have to do anything. However, it's good to double check.

#### Verbalization

Use markup features to programmatically determine status messages so they can be presented to the user by assistive technologies without receiving focus.

For example, the screen reader should announce when it starts loading and after the content has been loaded/completed.

**Action item**: Ensure to provide better context for the loading state by providing verbalization that announces the status for screen readers 

# Promotion Card

Use Promotion Card to promote new or hard to discover features in your product

### Guidelines

#### Description

- Surfaces hidden or undiscoverable features located on other pages
- Serves as a supplementary component for feature awareness and learning
- Allows users to take action on a promoted feature


#### When it’s used

- To promote new or undiscovered features
- To provide entry points to related features
- To provide entry points to tutorials or setup flows for new features

- To provide entry points to demos, feature setup flows, or additional documentation

- Promote hard to discover features, such as features hidden in Settings
  - Users could still access the promoted feature in other parts of the product, without relying on the Promotion Card 

#### When it’s not used

- As the primary way for users to access features
- For more guidance, visit <a href="/guides/feature-discovery" target="_blank">GCP Feature discovery patterns</a>

#### Where it’s used

- Typically at the top of a page
- Consider the tradeoff between promoting a feature and obstructing the view of a user's workflow, as promotion cards push content down the page

#### Requirements

- Must not be the primary access point for features
- Should include a close button


#### Configurations

- **Heading:** Communicates value to users
- **Body text:** Provides a brief description of user benefits
- **Illustration (optional):** Reinforces product or feature branding
- **Primary action:** Allows users to take action on a feature
- **Secondary action (optional):** Links to documentation, related pages, or other learning content
- **Text link (optional):** Links to complementary content or related pages
- **Close button:** Always provides an affordance to close the banner


### Accessibility

# Quick Prompt

The Quick Prompt component is a button that sends along an initial prompt to launch the Gemini Chat Panel. It allows Console pages to trigger predetermined prompts into Gemini Chat Panel, and inject additional dynamic context relevant to the user's current activity or data from the page they are on.

### Guidelines

#### Description

- Triggers predetermined prompts into the Gemini Chat Panel
- Injects additional dynamic context relevant to the user's current activity or data from the page
- Supports features such as Explain, Summarize, Retrieve, Transact, and Recommend


#### When it’s used

- To explain a particular query, log, error message, or block of code in natural language
- To provide a quick summary or overview of a page or collection of information
- To access real-time data about project assets, resources, or logs
- To perform administrative actions on an account (e.g., billing alerts, QIRs)
- To suggest improvements for a workload, design, or project (e.g., efficiency, performance, cost, reliability, security)


#### Product use cases
- Cloud Logging, Logs Explorer: Used for "Explain this log" to summarize log entries
- IAM Summarize Recommendations: Used within a Message Bar to summarize IAM role recommendations



#### Where it’s used

- Within a page, often next to a header

- Within components such as Message bars, Dialogs, Forms, and Cards

- Within an Inline Insights component

- Within a Pop-out Insights component


#### Requirements

- Invokes and launches the Gemini Chat Panel
- Automatically populates the chat input field with the predetermined prompt
- The predetermined prompt can be dynamically generated by a product's page
- Applies with AI-branded color outlines
- Uses the "Chat-spark" icon to signify the launching of the Gemini Chat Panel


#### Configurations

###### Quick Prompt button

- Required: Label, Chat-spark icon

###### Chat prompt

- Required: Define the main prompt (basic command for Gemini)
- Optional: Specify parts of the prompt as "collapsed" for long, technical, or non-human-readable content (e.g., JSON, SQL)

#### UI Writing

- Be specific about how Gemini can help the user
- Primary and secondary buttons should follow existing rules and be less than 3 words.
Examples: "Help me choose", "Ask a follow-up question", "Tell me more"
- Use first person
- Do not use "Gemini" in the button label


### Accessibility

#### Requirements

At a minimum, all users must be able to:

- Navigate to the Quick Prompt button and launch the Gemini Chat Panel
- Navigate back and forth between the chat panel and the main content when prompted
- Consume the automated content generated by the Quick Prompt button

#### Interaction & focus management

- All actionable elements must receive both screen reader and keyboard focus
- The focus of the Quick Prompt button should never be hidden
- Users must be able to navigate back and forth between the chat panel and the main content
- The Quick Prompt button should always be presented as a call to action in close proximity to relevant contextual content, ideally below a heading or description
- The quick prompt button should never replace an existing UI element that would otherwise be present. For example, in a table row, you can’t replace a single instance of an icon with a quick prompt button. The button must be located at the highest level of hierarchy.


#### Keyboard navigation

- Components utilizing the Quick Prompt button should follow the built-in top-to-bottom, left-to-right focus order
- Keyboard navigation should follow the guidance of the parent component, treating the Quick Prompt button as an interactive button 


###### For examples

Within a card, the keyboard navigation would be as follows:

**Tab**	
- Move to the next actionable element
- Directly actionable cards: Move to next card container
- Non-actionable cards with actionable elements: Move to next actionable element


**Space or Enter**
- Confirm action


If the quick prompt button is utilized outside of a component - for instance, within a form, it should be treated as an actionable element accessible via tab, and confirmed via space or enter.	

#### Labeling elements

- The button's text serves as the descriptive label; an additional ARIA label may be needed if located far from contextual content


# Radio Button

Radio Button allows users to select one option from a set.

### Guidelines

#### Description

- Options are mutually exclusive; selecting one option deselects any previously chosen option

#### When it’s used

- When users need to see all available options
- When there are 2 to 8 options, and only one choice is allowed

#### When it’s not used

- When two states (on/off, show/hide) need to be supported, use a Toggle/Switch instead
- When more than one choice is allowed from 1 to 8 options, use a Checkbox instead
- When a change becomes effective immediately, use Button or Toggle/Switch instead
- When an icon or thumbnail needs to be displayed, use Button instead
- When the change navigates to a location outside of the product or app, use a Link instead
- If the user does not need to see all available options, consider a dropdown, which uses less space

#### Requirements

- The first radio button should be the default option and selected unless there are safety, security, or legal reasons
- Help button cannot be used with radio buttons due to accessibility considerations
  - Help button should be placed beside group label instead of individual item label. Otherwise, users will not be able to focus on the help button beside item label

#### Configurations

#### Paragraph text
- Sits below the label and describes the group

#### Helper text
- Sits below each option and describes only that item

###### Suffix and help content

- If additional help content is needed, use either a tooltip or description text, but not both
- The only text that can be linked should be included in the phrasing of the description text
- Help button should be placed beside group label instead of individual item label
- Learn more links should be placed inside the help tooltip, and otherwise avoided on selection controls

#### UI Writing

- Use sentence case for all UI text, with no ending punctuation
- Lead-in text (optional): Use "Select" or "Clear" when referring to the user action. If the lead-in text is more than one sentence, use ending punctuation.


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Radio button has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of one producer checklist item found in the A11y action items section below.

We test components in isolation. You need to test the  Radio button component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using the Radio button.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Radio button labels are descriptive, brief and clear.**: All labels have short descriptions that are easy to understand and act on. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#headings-and-labels">2.4.6 Headings and labels </a> (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Touch target size for all clickable elements meets height and width requirements. **: The size and spacing of the touch target are at least 24px wide and 24px tall. <a target="_blank" href="https://www.w3.org/TR/WCAG22/#target-size-minimum">2.5.8 Target Size (WCAG 2.2)</a> (included)
- **Visible instructions explain radio button requirements.**: Each radio button group has a visible label above it to indicate its purpose. For example, “Select your state.” <a target="_blank" href="https://www.w3.org/TR/WCAG21/#labels-or-instructions">3.3.2 Labels or instructions</a> (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **Radio button focus can be moved and selection can be selected or deselected.**: When you use the spacebar and arrow keys on a keyboard, you can toggle between selections and clearly see when the choice is selected or not.<a target="_blank" href="https://www.w3.org/TR/WCAG21/#on-focus"> 3.2.1 On Focus</a> (included)
- **Focus indicator on the radio button is clearly visible.**:  When you use a keyboard to focus on a radio button group, you will see a visible outline or other clear indication of focus. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#focus-visible">2.4.7 Focus visible</a>
 (included)
- **Radio button focus follows logical content order.**: When you tab through the radio button group with a keyboard, the focus stays in order of the content as intended.<a target="_blank" href="https://www.w3.org/TR/WCAG21/#focus-order">2.4.3 Focus order</a> (included)
- **Users can access and select radio button group items using only a keyboard. **: When you use a keyboard to navigate to the radio button option, you are able to move focus, check and uncheck buttons, and move focus into and out of the radio group. If none of the radio buttons are checked, focus is set on the first radio button in the group. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#keyboard">2.1.1 Keyboard</a> (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces the radio button group label and then announces each radio button.**: When listening to the radio button using a screen reader, you hear the question related to the radio button read first. Then you will hear the radio button and label and its checked state.<a target="_blank" href="https://www.w3.org/TR/WCAG21/#name-role-value"> 4.1.2 Name, role, value</a> (included)
- **Screen reader values for radio buttons match screen display.**: When using a screen reader, you can hear the same value for the checkbox button that is shown on the screen. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#label-in-name">2.5.3 Label in name</a> (included)
- **Screen reader announces number and focus position inside radio button group.**: When you use a screen reader and navigate to a radio button group, you hear focus position, and how many other button options there are within that group. <a target="_blank" href="https://www.w3.org/TR/WCAG21/#info-and-relationships">1.3.1 Info and relationships</a> (included)

# Resource List Page

The resource list page displays a collection of objects or groups, helping users navigate and take action on parent-child content.

### Guidelines

#### Description

- Displays a collection of objects or groups, helping users navigate and take action on parent-child content

#### When it's used

###### Preconfigured

✅ Recommended for standard use cases

This template is fully functional out of the box and optimized for common use cases, however each component can be reconfigured

##### Included
- Empty state
- Action bar
- Selection bar
- Tabs
- Message bar
- Feature summary
- Table
  - Message
  - Filter
  - Deletion confirmation dialogs
  - Checkbox row selection
  - Overflow menu
  - Pagination
  - Note: <a href="#" target="_blank">columns</a> must be configured

###### Non-preconfigured

⚠️ Involves more dev time, UX decisions, and maintenance 

Swap out any or all preconfigured components if your product requires it for non-preconfigured versions. For example, you could use the template layout with the preconfigured action bar with a custom table.

##### Available
- Breadcrumbs
- Scorecards
- Margin around table
- Table
  - Radio button row selection
  - Tree table
  - Sticky column choice
  - Progress indicators
  - Charts
  - Buttons in cells
  - Utilization data

Resource list page templates can accommodate both single-views (a table or tree-grid is the primary content) with the resource list page (<a href="https://pantheon-hourly-sso.corp.google.com/demo2/components/resource-list-page/demos?mods=corp_account&e=CommonComponentsDemosGm2Launch::CommonComponentsDemosGm2Enabled&inv=1&invt=Abys1g" target="_blank">cfc-table-based-resource-list-page</a>) and tabbed views with the resource list section ([cfc-resource-list-section](https://pantheon-hourly-sso.corp.google.com/demo2/components/resource-list-section/demos?e=CommonComponentsDemosGm2Launch::CommonComponentsDemosGm2Enabled&mods=corp_account&inv=1&invt=Abys1g))

###### Resource list page

A page containing only a table (or tree-grid) means the table title is synonymous with the page title (and action can be placed accordingly). A table title bar is unnecessary.
1. Page
2. Actions
3. Content
4. Selection bar overlays the action bar


###### Resource list section

With tabs (or other content between the action bar and the table), a table title bar is necessary to identify the table content and to contain the actions relevant to the table component.
1. Page
2. Page-level actions
3. Content
4. Table title bar
5. Selection bar overlays the table title bar

#### Configurations

###### Selection bar

- The selection bar is required if the table has selectable rows
- It's recommended to add custom actions to the left of default actions
- See the <a href="/components/selection-bar" target="_blank">selection bar</a> page for component details



###### Message bar

- Message bars can include one action and multiple message bars will appear stacked. See the <a href="/components/message" target="_blank">message bar</a> page for component details (i.e., when to use each status variation)

###### Feature summary

Use the feature summary to help users understand what the page’s primary resource is and what they can do or achieve by using it

- Keep it simple and focused (1–2 sentences) Only include high-level info and key user benefits
- Use objective language and user-orientated value propositions Avoid hyperbolic, subjective, or business-focused messaging
- Don’t include calls to action
- Optionally, add a single “Learn more” link after the last sentence to direct users to documentation Don’t include more than one link


###### Actions menu

- Contains high frequency actions that can be taken on a single resource (see <a href="/components/selection-bar" target="_blank">selection bar</a> guidance for multi-resource actions)
- For edit actions specifically, review the "[edit resource](/components/edit-resource)" page template.

###### Pagination

- Set at 50 rows per page by default. The default maximum is set to 100, however this is configurable

###### Table columns (action required)

- Table columns do not come preconfigured and teams must take action to display them according to these guidelines
- *Note: 230px is the recommended column width*


##### **Column order & sorting**
Recommended column order:
1. Status  
2. Name  
3. Type (could be "[Resource] Type" e.g., "Disk type" or "Machine type")  
4. Location  
5. Time (could be "[Start/Stop/Creation] Time")  
6. Labels  
7. In use by  
- Any additional columns should come after those listed above
- Include sort functionality for at least one column (usually name, location, and time)


##### **Status & loading**

- Recommended status types: Success, Error, Warning, Stopped, Paused, Disabled, Destroyed, Loading, Roll back, Running, Pending, Inactive, and In progress (appears while row data loads).
- Completed or Active can be used in place of Success, and Failed can be used in place of Error
- Using a status icon with descriptive word is required to meet accessibility standards

##### **Resource name**

- Resource names are usually links which take users to resource detail pages; however, you may choose to use a read-only table where resource names are plain text
- Truncation is recommended at 60 characters, and typically obscures trailing characters; however, you may develop truncation that obscures leading characters if identifying information comes at the end of the resource name. You may also choose to skip truncation completely
- Long resource names wrap lines

#### UI Writing

| UI element | Guidelines | Examples |
| :--- | :--- | :--- |
| **Page title** | <ul><li>1-3 words to describe the content of the entire page.</li><li>For default list templates, the page title also serves as the table title.</li><li>If the page applies to a specific resource (i.e., a group of resources), cite the resource name:<ul><li>For tips on truncating resource names, see the <a href="/components/action-bar" target="_blank">Action Bar spec</a>.</li></ul></li></ul> | <ul><li>VM instances</li><li>resource 123</li><li>Images for resource123</li></ul> |
| **Empty states** | Include a short message to indicate that there aren't resources and an action button to create a resource. | Instances you create will appear here. Create instance |

### Accessibility

# Rich Card

The Rich Card component is an alternative to the Card component. It provides an additional set of rich features that can be configured for more flexibility. It is most commonly used to assemble Dashboard and Overview pages.

### Guidelines

#### Description

- Provides an additional set of rich features for increased configurability
- Composed of a Header, Content, and Footer
- Content region is un-opinionated and allows for projectable content with appropriate padding and margin
- Supports multiple vertical content sections separated by a hairline divider

#### When it’s used

- For assembling Dashboard and <a href="/guides/product-overview-page" target="_blank">Overview pages</a>
- When designs require rich configurations beyond the basic [Card](/components/card) component
- Card components can be used with [Grid layout](/components/grid-layout) to create complex dashboards and landing pages
  - All grid items using Rich Cards should be vertically and horizontally flexible to adapt their size to cover the entire grid cell


#### When it’s not used

- If rich configurations are not required, use the basic <a href="/components/card" target="_blank">Card</a> component instead

#### Requirements

- Card content must be designed to be compatible with a 320px viewport size  
- The card’s minimum content width should be designed for 240px (320px screen size – 48px page padding – 32px card container padding)
- Ensure all headings in cards are properly ordered and nested
- Do not add a "wrapper" for cards if the card itself is not interactive


#### Configurations

- The rich card component is composed of the following anatomical elements: Header, Content, and Footer 


###### Header

- **Title:** Required
- **Subtitle:** Optional
- **Additional Header Elements:** Icon, Help button, Badges

###### Header action area

Supports actions such as:
- <a href="/components/select" target="_blank">Select</a> (for filtering card content)
- [Slide toggle](/components/slide-toggle) (for turning card visibility on/off)
- [Icon button](/common-button) (for overflow actions)

###### Content

The content region is un-opinionated and allows for projectable content. The content region of the Rich card adds appropriate padding and margin to align content with the title. 

A few common content body use cases include:
- Text (e.g. paragraph, stylized metrics)
- Lists (e.g. cm-list, cfc-kv-list)
- Charts
- Tables

###### Content sections

- Supports multiple vertical content sections. The following configuration options are applicable:
  - Content alignment (alignContent)
  - Vertical grow (verticalGrow)

###### Content columns

- The <a href="/components/grid-layout" target="_blank">Grid layout</a> component uses responsive column layouts that reflow to a single column as the viewport decreases in size
- The Grid layout component can be used within a card to create columns that reflow with the card size. Other custom layouts can be defined using CSS.


###### Footer

- Footers are an optional configuration of the Rich card 
- The Rich card supports a CTA footer (cm-rich-card-cta-footer) – a pressable button shaped like a footer
- The CTA text is provided via the input ctaText and it can have two different functions when clicked:
    1. Navigate to pantheon page
    2. Trigger and producer defined action
- The Rich card also supports the following footer configurations, as inherited from the Card component.
  - mat-card-footer
  - mat-card-actions 
- If a card requires more than one action, or requires navigating to documentation, prefer using mat-cards-action over cm-rich-card-cta-footer

#### UI Writing

**Headings:**
1. Convey meaning and structure: Use headings to group related content and clearly describe sections, providing an outline of the card content
2. Make it short and unique: Put unique and most relevant information first; cut out useless words. A single word may suffice if it provides an appropriate cue for finding and navigating content
3. Be consistent: If multiple cards are on a page, maintain consistent heading format across pages
4. Don’t repeat headings: Avoid repeating the same heading multiple times on the same page. If repetition is necessary, use an ARIA label to differentiate them

### Accessibility

# Scorecard

Scorecard helps users quickly understand the state of their system with at-a-glance metrics, typically at the top of the page. You can group multiple scorecards together in a scoreboard.

### Guidelines

#### Description

- Each scorecard contains only one metric or piece of information
- Scorecards can be grouped together in a scoreboard 


#### When it's used

- To display at-a-glance metrics at the top of a page
- To show a quick overview of system status

#### Requirements

- Each scorecard must present a single metric or piece of information
- Links to long lists of elements should be included in a scorecard’s caption (secondary content)
- **When grouped in a scoreboard:**
  - Scorecards can be laid out horizontally in a scoreboard
  - Scoreboards extend the full width of the page
  - Individual scorecard widths within a scoreboard are equal and evenly distributed
  - Group 3–5 scorecards in a scoreboard
  - Order scorecards by their importance to the user’s primary task. Totals should appear as the last scorecard
  - If a scoreboard is larger than its container, it wraps to a second line
  - The scoreboard typically does not need a title


- **Responsive**
  - When a scoreboard is larger than its container, the scoreboard wrap to a second line

#### Configurations

- **Title:** Specific to the metric  
- **Value of metric:** Includes a unit (e.g., GB)  
- **Secondary content (optional):** Provides additional information  
- **Links or Buttons (optional):** Can be placed in the secondary content slot
- **Graph (optional):** Displays relevant metrics


#### UI Writing

**Title:**
- Use a noun or noun phrase to describe the metric  
- 1–3 words, limit to about 20 characters  
- Use sentence case  
- Examples: Memcache service level, Total cost, Total size, Items in cache  

**Tooltip (optional):**
- Use sparingly for titles requiring brief explanations  
- Can be basic or rich tooltips  

**Value of metric (filled):**
- Include the unit if applicable  
- Does not have to be a number  
- Use the appropriate number of decimal places. For example, 9.94% may be precise enough for some user tasks. For other tasks, round up to 10%, which is easier to scan and sufficiently precise.
- Examples: Shared, $5,552.96, 1.22 KB, 2  

**Value of metric (empty):**
- Use an em dash (—) to indicate missing data  
- Use 0 to indicate data is available but the value is zero  
- Ensure the em dash stands alone, separated from explanatory text by titles or colons  
- Attach the ARIA attribute `aria-hidden` with the label "None yet"  
- Example: 
  - **DO**: Average %: —
  - **DON’T**: Average: —%

**Secondary content (optional):**
- Explain or clarify the metric  
- May include what the metric does or does not contain  
- Do not introduce a different metric  
- Examples: Includes $92.86 in credits, 1.67 KB  

**Link (optional):**
- May connect to an expanded list of information or allow a user to take action  
- When possible, include links to actions that can resolve problems  
- Examples: View all, Change  


### Accessibility

#### ARIA roles & labels

###### Basic scorecards

Currently, GCP does not support interactive scorecards. All of the scorecards are non-interactive. The ARIA-list role can be used for GCP Scoreboards and the ARIA-listitem role can be used for each scorecard.

###### Rich scorecards: Interactive elements within scorecards

Although the scorecard itself may not be interactive, interactive elements such as links, buttons and rich tooltips can be added. Make sure to set a descriptive aria label to those actions so screenreader users will have additional context.

**Action item:** Make sure elements inside the scorecard like buttons and links elements have the appropriate aria labels defined.




###### Empty value of metric

Some scorecards may have an empty state applied to them. An em dash indicates that data is missing. A sighted user can make the connection that no metric data is yet available, but for non-sighted users they’ll most likely be left wondering why only the metric label is read out then followed by the em dash.

The empty state em dash is not built into the component. If you are using an em dash in your product to communicate an empty value, attach the ARIA attribute: “aria-hidden” to the em dash. The ARIA label should read: None yet.

**Action item:** If you are using an em dash in a scorecard to communicate an empty value in, attach the ARIA attribute: “aria-hidden” to the em dash. The ARIA label should read: None yet.

#### Keyboard navigation

###### Tab order

Tab order for interactive elements within scorecards follows intrinsic left to right, top to bottom.

Tab orders should be already built into the component so you won't have to do anything but it's always good to double check.

# Section Chart

A section chart is a visualization that displays parts and their relationship to the whole

### Guidelines

#### Description




- Shows how partial elements contribute to a total
- A variation of the pie chart with a hollowed-out center, providing space for in-line metrics and contextual information

###### Anatomy

- **Segments**: The length of each segment is equal to the represented entity’s relationship to the whole, displayed as percentages
- **Highlighted Metric**: The center of the donut chart can be configured to highlight contextual information or provide more information on the entity or segment in focus
- **Legend**: The legend provides information on the categorical breakdown of entities displayed in the chart
  - **Value**: In some cases it can be helpful to display the breakdown of values for each entity represented in the donut chart. This is a configurable option available in the donut chart.


#### When it's used

- To visualize how partial elements add up to a total (e.g., device battery consumption by app, CPU utilization, budget allocation)

#### When it's not used

- For showing changes over time
- For side-by-side comparisons
- For displaying more than 12 categories; consider a bar chart instead if there are too many or very small segments


### Accessibility

# Section Nav

The section navigation (also known as the product navigation) displays root-level navigational links, allowing consistent traversal within a Cloud product or section.

### Guidelines

#### Description

- Provides persistent root-level navigation for console products and sections
- Navigation items are fixed at the product (or section) level, but can be configured based on license tiers, user roles, and other higher-level criteria
- **Nested navigation**
  - A solution intended to support GCP products that function as platforms and have multiple sub-products and levels of navigation
  - It is designed to enable product navigation solutions to scale with Google Cloud's growth
  - Product teams can elevate a category and its subpages to a higher level within the navigation schema 

#### When it’s used

- When displaying root-level navigation for Cloud products or sections


###### Default variation

- For navigation that does not require grouping 
- For sections with fewer than 5 navigation items 

###### Accordion variation

- For sections that contain groups of products with their own root-level navigation 
- For sections with 5 or more navigation items 


###### Nested navigation

- For complex products where the existing linear navigation can become dense, inhibiting wayfinding
- Intended to help both new users who are exploring and onboarding, and existing users who need to navigate quickly to resources and discover new products

**Use nested nav to address:**
- Limited vertical real estate in the product nav, forcing users to scroll
- Increasingly complex products contributing to dense product navs that inhibit wayfinding, overwhelming users
- Difficulty moving around the console (rated as a moderately troublesome navigation pain point)
- Difficulty getting the view of resources or other console data that the user is looking for (rated as a top navigation pain point)

**How it works**
- Take users to the nested nav when users click on higher level nav like Vertex AI Studio
- Defaults to the first page in the container (example: Overview)

#### When it’s not used

- On form pages (e.g., Create) for clarity and focus
- For custom section navigation where items are contextual to specific pages

#### Requirements

- Navigation items must persist regardless of page hierarchy

###### Nested navigation

**Use Breadcrumbs**
- UXR findings indicate that users find breadcrumbs useful to navigate back to the section navigation
- Strongly recommend using nested navigation in conjunction with breadcrumbs

**Elevated navigation**
- Avoid assigning nested navigation to any item in a grouped category or accordion
- Nested navigation items are always used at the highest level in the section navigation

**Avoid back arrows**
- Using a back button (with or without an icon) is not advised, as it leads to confusion between other similar ‘Back’ calls to actions that might be present on the action bar and/or the browser.
- Use breadcrumbs instead

#### Configurations

###### Accordion headings

- Not included in the page title service by default, but can be configured
- Can be configured as text-only (disables show/hide functionality)
- All headings in the section navigation should conform to the chosen setting (avoid mixing text-only and accordion headings)


###### Tailored navigation

- By default, the section navigation is a static configuration
- Can be configured to dynamically show, hide, and/or reorder items based on user needs and intent
  - **Configurable properties:**
    - Product name
    - Badges on the product lock-up (show, hide, or change)
    - Specific navigation items (show or hide)
    - Text or destination URLs of navigation items
    - Order of items
    - Icons within navigation items (show, hide, or change)
    - Badges on navigation items (show, hide, or change)
  - **Non-configurable properties:**
    - Layout and style of the content
    - Truncation behavior
    - Accordion heading structure and behavior (e.g., no links or badges)


#### UI Writing

##### General guidelines for navigation items:
- Use nouns rather than verbs
- Use unique labels; avoid repeating section headings (e.g., if "Settings" is the section heading, do not have a navigation item for "Settings")
- For common platform-wide concepts (e.g., Billing, Security, Monitoring, Logging), link to the console-wide sections for consistency
- Section nav is a fixed width (on wide viewports) and long labels will truncate rather than wrap. Test that your labels fit within 256px - scrollbar: ~10px = 246px
- Use sentence case, with the exception of proper nouns (e.g., Security Command Center)


### Accessibility

# Select

Select allows users to make choices from a list of options.

### Guidelines

#### Description

- Select allows users to make choices from a list of options
- The Select component is primarily used in form contexts but can also be used for filtering

#### Configuration

###### Select dropdown

- It supports various optional configurations, including filters, section dividers, subheaders, note text, icons, sticky footers, and multiselect


###### Multiselect

- Support additional configurations:
  - Filter
  - Select all toggle (optional, but when it is enabled, an options title is required for a11y)
  - OK/Cancel footer (required for a11y)

###### Select trigger

##### **Default**
- Used within form fields, aligning with other form field visual styles


##### **Basic**
- Used outside of form field contexts


##### **Inline**
- Displays the select inline rather than stretching to 100% width as a block 

###### Select option

##### **Select all toggle**
- Used in multi select columns to toggle the selection of all items
- If a filter is applied, only filtered items are toggled
- Requires an options title for accessibility when enabled 

##### **"None" option**
- Can be configured to include "None" at the top of the list, allowing users to deselect a previously chosen option in optional form fields 

###### Sticky footer

- Actions should be placed in a sticky footer
- It's common in Pantheon to show users a list of selections, but also allow them to enter a create flow if they need a new item
- Multiple actions are supported but should be used sparingly
- The "OK/Cancel" footer is required for accessibility in multiselects

###### Filtering

##### **Native type-to-select behavior**
- When the select has keyboard focus, users can type to immediately select an item
- A filter bar is not required for this behavior

##### **Filter bar**
- An optional configuration for the select dropdown
- Typing in the filter bar will show only items that match the typed characters

##### **When to use**
- When users may only know part of an item name (e.g., a prefix) but need to browse to select the desired item
- On multi-selects when users may want to filter down to a group of items and then use the "Select All" checkbox to select them 
- On touch devices, when scrolling to find an item would be burdensome due to an extremely high number of items

##### **When not to use**
- Avoid using the filter if the list is short or if filtering is unnecessary, as it offers marginal benefit over type-to-select and can create a jarring experience for touch-device users by causing the on-screen keyboard to appear

#### UI Writing

**Item names:**
- Use concise item names that clearly describe the item
- Use parallel grammar, wording, and phrase length
- Aim for consistent structure of select items (avoid mixing noun and verb phrases), but prioritize clarity and conciseness over strict consistency

**List arrangement:** 
- Arrange the list to reflect the user's thinking for the context, such as alphabetically, chronologically, or by grouping thematically

**Placeholder text:**
-  Use placeholder text to help users fill empty selects
- Suggested format for a select with no options, e.g. 'No instances to display'

**Capitalization:** 
- Use sentence case, except when using proper nouns

**Punctuation:** 
- Avoid punctuation, except for an ellipsis in cases of truncation

### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Select has passed all accessibility tests to be compliant with WCAG 2.1 with the addition of three producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Select component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Select.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Select component offers visual and auditory instructions.**: When you view or interact with the select component, you hear details about the purpose of the input with a screen reader and see them on the page. The instructions are specific to the component’s intent (e.g., “Select a state”, “Select a fruit”). 3.3.2 Labels or instructions  (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader provides information about the purpose of the select. **: When you are using a screen reader, you will know the common purpose of the select option (e.g., “Select your state”). 1.3.5 Identify input purpose (requires-config)
- **Select components are identified consistently. **: When using a screen reader to navigate a page with multiple select components, each of them is announced as a select. 3.2.4 Consistent identification  (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Select meets color contrast requirements.**: The contrast between the text and background color is at least 4.5:1. 1.4.3 Contrast (Minimum) (included)
- **Select component has appropriate labels and instructions.**: When you view or interact with the select component on your page, it is accompanied by a descriptive label. 2.4.6 Headings and labels
 (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes


- **Select component remains visible and functional when the screen is magnified. **: When you zoom to 400% select list remains both visible and functional. 1.4.10 Reflow
 (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **All features of the select element are keyboard operable.**: When using a keyboard, you are able to tab into the select element, arrow down to select an option, and hit enter to select. 2.1.1 Keyboard
 (included)
- **The focus indicator appears around every element in the select component.**: When navigating to select, you can see the focus indicator appear around the select component and on options within the select dropdown. 2.4.7 Focus visible (included)
- **Navigating to select doesn’t trigger a change of context. **: When you interact with the select component, the context of the component doesn’t change. For example, landing on select doesn’t cause a window to open or focus to jump to another field. 3.2.1 On Focus (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces select dropdown items in a list.**: When you navigate with arrow keys, enter and spacebar key while using a screen reader, you hear the the drop down label and items in the list. 1.3.1 Info and relationships (included)
- **Select options are read in the same order that they appear on the page. **: When you use a screen reader and navigate through the dropdown list, you hear each text option in the same order in which they appear on the page.1.3.2 Meaningful sequence (included)
- **Content doesn’t change until the user takes an action to change it. **: When using a screen reader to navigate to the select, if you don’t take a prompted action, the content stays the same. 3.2.2 On Input (included)

# Selection Bar

The Selection Bar progressively displays actions available upon user selections within a data-source component.

### Guidelines

#### Description

- Displays actions that can be taken on selections from a table or tree-grid
- Designed to leverage multi-selection within its data-source component


#### When it’s used

- When there are actions that can be performed on multiple selected resources (in bulk)

#### When it’s not used

- For surfacing contextually inappropriate actions (e.g., "create")
- For displaying actions that are only valid for single selections
- For showing anything other than selection-dependent actions
- When intermingling both single- and multi-resource actions would reduce visibility


#### Where it’s used

- Overlaid either the action bar or the table title bar

#### Requirements

- Only display edit actions that can be performed across multiple resources at once (in bulk)
- Do not display (and disable) actions that are valid only for single selections
  - If an action can only be taken on a single resource, consider placing it in the table row "actions" menu or on the resource details page


#### Configurations

##### Required:
- “Clear selections” button
- Selection text
- Action buttons

##### Actions:
- Actions available should be applicable to the selections made within the associated data-source component
- Use collapsible buttons to accommodate responsive behavior
- All supported components will use text primary button style
- Common actions:
  - Labels 
  - Permissions 
  - Delete 
  - Reboot 
  - Start 
  - Stop 

##### Supported components:
- Collapsible button (recommended)
- Common button in text primary style


### Accessibility

# Slide Toggle

A Slide Toggle switches the state of a single item on or off.

### Guidelines

#### Description

- A Slide Toggle switches the state of a single item on or off
- Slide Toggles let users toggle a setting, system state, or feature on or off


#### When it’s used

- When the change becomes effective immediately 
- A choice can be undone, or a user may want to return to the switch to change its state multiple times
- To support two states (on/off), (show/hide)


#### When it’s not used

- Do not use switches in form contexts that include "Submit" buttons, use checkboxes instead
- Do not use when the change navigates to a location outside of the product or app, use a link instead
- Do not use when you have 1 to 8 options, with more than one choice allowed. Use checkboxes instead.
- Do not use when you have 2 to 8 options, with only one choice allowed. Use radio buttons instead.
- Switches should take effect immediately, instead of requiring a button to submit their state 


#### Requirements

- Switches should take effect immediately
- The switch’s label should clearly state what setting the switch acts on, and what the “on” state of the switch does


#### Configurations

#### Paragraph text
- Sits below the label and describes the group

#### Helper text
- Sits below each option and describes only that item

###### Suffix and help content

- If additional help content is needed through a tooltip or description text, use one or the other, but not both
- The only text that can be linked should be included in the phrasing of the description text
- "Learn more" links should be placed inside the help tooltip and otherwise avoided on selection controls


#### UI Writing

- Use for interactions that have binary (on or off) states 
- Selecting a switch triggers an immediate action 
- The label should use sentence case and fewer than 5 characters, with no ending punctuation 


### Accessibility

# Slider

Slider allows users to select from a range of values by moving an input along a continuous scale.

### Guidelines

#### Description

- Sliders are effective for adjusting settings and preferences that represent intensity levels, such as subjective visual properties or brightness
- They are suitable when precise values are not critical, or when experimentation and feedback are needed to determine an ideal setting 
- Sliders are useful when the exact desired value is unknown, but an approximation is acceptable (e.g., tweaking information density preferences)


#### When it’s not used

- **High-stakes changes:** 
  - Avoid using sliders for ranges with dramatic implications (e.g., price, infrastructure).   Sliders can make significant adjustments appear trivial.
- **Multiple inter-related Sliders:** 
  - When multiple sliders are on the same page, they should function independently. Do not use inter-related sliders (those used for both input and visual feedback) as they can introduce complexity and confuse users.
- **When precise values are necessary:** 
  - If specific values are required, consider alternative interaction or visualization methods


#### Configurations

###### Indicating range

- Use icons or numeric values to indicate the range
- Display indicators inline with the range continuum
- The left side represents the minimum value, and the right side represents the maximum

###### Indicating units

- Indicate units in the title, a tooltip, or alongside the input value
- Avoid using units in addition to icons or alongside min/max values
- When noting units with input present (discrete sliders), avoid duplicate unit references and always indicate units alongside the input value
- Do not indicate units within the range itself

###### Tooltips

- Use a tooltip next to the slider's title to provide additional information about functionality or input
- Do not position tooltips alongside the slider's range continuum

###### Discrete sliders

- Continuous sliders are recommended for subjective settings that do not require specific values for meaningful adjustments

- Discrete sliders can be appropriate when displaying input increases clarity, but use them with discretion
- If specific values are necessary, consider other options of interaction / visualization

###### Two thumbs

- Sliders with two thumbs indicate a minimum and maximum value within a range
- As an alternative, consider using multiple independently functioning sliders


###### Pair with input

- A separate text input field can be added outside the slider instead of the built-in value label
- If a text input field is used, the slider and the value in the text field should automatically update to match each other
- Ensure users can tab to the text field directly after the slider

### Accessibility

# Snackbar

Snackbar provides feedback about an operation by showing a brief message at the bottom of the screen.

### Guidelines

#### Description

- Snackbars are used for lightweight confirmations of executed events
- They differ from dialogs, which are used for more interruptive occasions
- Snackbars include a dismiss ('X') button
- They can display a single text button allowing users to take action  on a process performed by the app

#### When it’s used

- For lightweight confirmations that events have executed

#### When it’s not used

- As the only method to access a core use case
- For confirming the completion status of long-running operations


#### Requirements

##### Duration:
- Snackbars appear without warning and do not require user interaction
- They remain on screen until the user takes action or dismisses the message
- Snackbars can persist as users navigate to different pages in the console.

##### Timing:
- Snackbars should be displayed within 10 seconds of a user action to maintain context

##### Frequency:
- Display only one Snackbar at a time.
- Do not stack Snackbars


#### Configurations

##### Actions:
- A Snackbar can contain a single action button and a dismiss icon
- Because Snackbars can be dismissed, ensure that the actions they represent can also be performed elsewhere in the product

#### UI Writing

- Use a one-word, active-voice CTA (e.g., "Undo," "Retry") for optional actions
- Do not use more than two lines of text
- Do not use links in the text; only one text button action is allowed
- Do not use icons


### Accessibility

# Split Button

Split Buttons are used to trigger a primary action, while also offering a menu of secondary actions that the user can take.

### Guidelines

#### Description

- The Split Button provides the user with multiple actions in a single button

#### When it’s used

- For more than three actions
- When there is more than one secondary action in a task flow


#### When it’s not used

- For less than three actions; instead, refer to grouping options for Common Buttons

#### Configurations

- **Dependencies**: The Split Button has a dependency on the Common Button
- **Optional**:
  - **[primary]**: alse by default. Style the secondary menu button as color = primary
  - **[raised]**: False by default. Style button as raised


#### UI Writing

**Split Button Label**:
- The primary action (default) should be the most common option
- Clicking the down arrow reveals alternative actions
  - Each action should be able to stand alone as a separate button
  - **Examples**: `Run and Run selected; Send and Schedule send

### Accessibility

# Steplist Panel

The Steplist Panel makes multi-step forms easier to navigate by consolidating steps into a list, which contain associated form content.

### Guidelines

#### Description

- Makes multi-step forms easier to navigate by consolidating steps into a list, which contain associated form content
- Consolidates form steps into a list view
- Selecting a step controls the displayed form content

#### When it's used

- Rich, multi-step flows
- Sub-resource creation 
- To focus the user on a more complex, stand-alone step within a create flow (compact version in a sub-task)

#### Where it's used

###### Sub-task use case

- The compact version can be used within the sub-task component
- This can be useful for sub-resource creation, or to focus the user on a more complex, stand-alone step within the create flow
- Its content should be limited to form elements, including Text Fields, Selects, Form Lists, and Form Stacks

#### Requirements

###### Navigation

- In addition to using a Continue button, step headers can be used to jump between steps. In sequential Steplists, users can only advance to the step after their last completed step

###### Error handling

- Validation occurs upon form submission and can also occur when advancing to the next step
- Field-level validation occurs like any other form (e.g., after a time delay, after moving focus, upon entering invalid characters)
- The leading icon for the errored step (number or dot) is replaced with an error icon
- Upon submission, if an error occurs, a global banner with a "Go to issues button" is displayed at the top of the steplist
  - Clicking this button takes the user through errors in order


#### Configurations

- **A. Leading icon**
  - There are three leading icon states: Not started/in progress (in sequential steplists this is a number, non-sequential uses a dot), Completed (checkmark), and Error
- **B. Step title**
  - Describes the category of actions the user will need to take in that step 
- **C. Step description (optional)**
  - Describes pending/completed actions or introduces new products
  - Completed actions can be displayed in a bulleted summary
- **D. Form content**
  - Can include any form elements in the body of each step, including **text fields, selects, form lists**, and **form stacks**
  - A **sub-task** can be used for another level of hierarchy
- **Actions:**
  - **E. Navigational buttons:** Take the user to the next (e.g., Continue) or previous (e.g., Back) step and should always be visible and active
  - **F. Primary global action:** (e.g., Create) and Cancel should always be visible and active in a sticky footer
  - "Save for later" is an optional action


###### Default Steplist

- Uses a two-pane view to keep users in a single context throughout a rich, multi-step flow
- The steplist pane on the left controls the form content in the pane on the right 

###### Compact Steplist

- Stacks step containers vertically with associated step content beneath each step header 
- Each step is expandable and collapsible

###### Non-sequential

- No particular order for step completion
- Users can navigate between any step by selecting its heading
- Multiple non-sequential steps can be expanded simultaneously in compact mode

###### Sequential

- Future steps depend on information from preceding steps 
- Future steps are disabled until the current step is completed 
- Only one step can be expanded at a time
- Sequential and non-sequential steps can be combined

###### Section headers

- Can be used to create clearer hierarchy in the form if there are many steps in the left pane 

###### Summary column

- The [summary column](/components/summary-column) is a form component that should contain pricing content and additional form information or resources
- A separate component that may be used with the steplist in the [Create page template](/components/create-page)
- It sits to the right of the form content on larger or default views, and collapses into an icon button in the action bar on smaller views or the compact configuration 

#### UI Writing

- **Step Title (for individual steps):**
  - No more than 30 characters (including spaces) 
  - Clearly describes the primary goal of the step.
  - Suggested format: imperative verb + object
  - Use parentheses to flag optional steps, e.g., "Title (Optional)" 
  - **Do**: Set permissions, Configure firewall, Review (Optional)
  - **Don't**: Firewall
- **Step Description (optional):**
  - No more than 2 lines on a standard desktop 
  - Provides context related to the title; do not simply repeat the title 
  - Frame text positively and actively if space allows, e.g., "You must configure your backend"
  - For **completed actions:** Describe hard-to-remember information (e.g., resource name, storage class). Format text as a noun or compound noun with a past-tense verb
    - **Examples:** Multi region; US (Completed user actions); Storage-testing-1 is configured (Completed backend actions)
  - For **pending actions:** Provide brief context on what needs to be done. Use the second person when possible.
    - **Example:** You must configure your backend
  - For **new products:** Use a positive, engaging tone
    - **Examples:** Get started with enterprise security; Congratulations! You just started your first machine learning job
- **Button Labels:**
  - Offer a clear path forward
  - Use "Continue" to advance to the next step in multi-step processes
  - Clearly communicate alternatives to the primary action (e.g., "Back")
  - **Examples:** Create, Cancel

### Accessibility

# Stepper

Stepper makes long forms easier for users to understand and complete by progressively disclosing chunks of dense form content within a single page.

### Guidelines

#### Description

- Makes long forms easier to understand and complete by progressively disclosing chunks of dense form content within a single page
- Enables users to navigate through distinct sections of a form in a structured manner


#### When it’s used

- For complex forms that would be too overwhelming in a single view
- When form content is long, complicated, and can be separated into categories
- When a form requires at least 3 steps


#### When it’s not used

- When a form has only 2 steps; the Default Form Template is better suited for this use case

#### Where it’s used

- Can stand alone on the main content area
- Can live within a Checklist Panel (e.g., Create Page Template)
- Can live within a Sub-task when another level of hierarchy is needed
- **Usage examples**:
  - <a href="https://screenshot.googleplex.com/73CZpG2aTUoxUbA" target="_blank">Create logs routing sink</a> 
  - <a href="https://screenshot.googleplex.com/AfDgkNPww8H7ccg">Create storage bucket</a> 


#### Requirements

- Should have at least 3 steps
- Form content should not exceed a set max-width of 512px
- If summaries are enabled for a stepper, then all steps should have summaries configured
- When users open a previously completed stepper that has step summaries, the first step should be expanded and editable on page load, while all other steps display their respective summaries. Selecting another step will expand that step, and the first step will show its summary.
- In addition to using a Next button to advance to the next step, step headers may also be used to jump back and forth between steps.
  - In the case of sequential Stepper, users may only advance as far as the step that comes after their last completed step


###### Error handling

- Error validation will always occur when a form is submitted, but can also occur when advancing to the next step. Field-level validation occurs like any other form (e.g., after a time delay, after moving focus, upon entering invalid characters).
- In addition to the general error validation guidelines, stepper errors have the following state changes:
  - The leading icon for that step (either a number or dot) is replaced with an error icon
  - The first step that contains an error opens automatically when the user attempts to submit the form

###### Responsive

- On small screens, step titles wrap and form content scales to width
- If you’re planning to embed the Vertical Stepper inside a [Checklist](/components/checklist), see the [Create Page](/components/create-page) for specific responsive behavior

#### Configurations

###### Sequential

- By default, Stepper is sequential, meaning future steps depend on information entered from preceding steps and future steps should be disabled until the current step is completed 

###### Non-sequential

- Allows users to navigate between any step by selecting a step heading, as there is no particular order for completion

###### Step descriptions

- Can describe pending or completed actions or introduce new products 
- Descriptions can be added to one or more steps to tell users what to expect

###### Step summaries

- Lists user inputs for a completed step 
- Summaries should show inputs that the user has taken action on or defaults that remain unchanged 
- All inputs will be displayed in a key/value list by default, but teams can configure the summary to display other content types (e.g., code snippet)

###### Conditional steps

- Later steps can be dynamically added or removed based on selections made in earlier steps
- Similarly, later steps may be removed based on a change to default selections in earlier steps

###### Skip steps on page load

- If a "Save for later" button is included as a global action, users can be directed to the step they left off on when they return

###### Step title style

- Can be configured to display as title level 1 through 5 (heading level 2 through 6 on the engineering demo site)
-  It’s important there’s not a jump in semantic heading levels for screen reader users

###### Button labels

- Can be configurable
- All buttons, global and navigational, should be visible and active at all times

#### UI Writing

-   **Title (for individual steps):**
    - No more than 30 characters (including spaces) that clearly describes the primary goal the stepper performs
    - Suggested format: imperative verb + object
    - Use parentheses to flag if a step can be skipped, e.g., "Title (Optional)"
    - **Do:** Set permissions, Configure firewall, Review (Optional)
    - **Don't:** Firewall
</br></br>
-   **Description (optional):**
    - No more than 2 lines (on a standard desktop) that provide context related to the title Don't simply repeat info in the title
    - Frame text in a positive, active way if space allows, e.g., "You must configure your backend" instead of "You haven't configured your backend"
    - **For completed user actions:** If the user entered hard-to-remember info (e.g., resource name or storage class), describe it Format text using a noun or compound noun
        - **Example:** Multi region; US
    - **For completed backend actions:** Use past tense to indicate any action completed on the backend Format text using noun/compound noun and a past-tense verb
        - **Example:** Storage-testing-1 is configured
    - **For pending actions:** Provide brief context on what needs to be done, use second person whenever possible
        - **Example:** You must configure your backend
    - **For new products:** Look for opportunities to add "Googley" personality by using a positive, more engaging tone when introducing a new product
        - **Examples:** Get started with enterprise security, Congratulations! You just started your first machine learning job!

-   **Button label:**
    - Offer the user a clear path forward
    - Use "Next" to advance to the next step in multi-step processes
    - Clearly communicate an alternative to the primary action (e.g., "Back")
    - **Examples:** Create, Cancel

### Accessibility

# Storage Location Picker

The Storage Location Picker helps users pick a read or write path. It consists of input text field and a subtask panel where you can navigate to a path instead of manually entering it.

### Guidelines

#### Description

- It combines an input text field and a subtask panel
- The input text field allows users to paste a path or launch the subtask panel via a "browse" button
- The icon within the input text field indicates the expected type (file, folder, or bucket) and the status (success or failure) of user input, along with basic validation
- The subtask panel allows users to navigate to a path rather than manually entering it


#### Requirements

###### Display navigation and selection

- Buckets, files, and folders are displayed in a main scrolling region
- Unavailable or disabled items are greyed out and not selectable
- When a bucket or folder is being selected, files are visible but not accessible

###### Navigation methods

- A dropdown menu at the top indicates the current bucket or folder, allowing users to select any item higher in the hierarchy
- A back button provides quick navigation up a single level
- Right chevrons within the file/folder list, or double-clicking on a row, allow users to drill down into a directory

###### Search

- The search icon initiates a basic prefix matching filter
- A message is displayed to users indicating that they can only see items from the current buckets or folders that begin with the characters they typed

###### Bucket creation

- Users can create a bucket from within the subtask panel
- Once bucket creation is initiated, all other functionality is disabled until the user cancels, closes, or completes the creation process by typing a valid bucket name and confirming
- Upon successful creation, the user is automatically dropped into the new bucket

### Accessibility

# Subtask

Subtask is modals that allow a dependent task to be completed while retaining context.

### Guidelines

#### Description

- A modal that allows a dependent task to be completed while retaining context to the main content
- Used to display content that needs to be invoked and dismissed from the current view



#### When it’s used

- To display additional information or actionable content pertaining to the main content

#### When it’s not used

- For property or meta details; use a [Resource Detail Template](/components/resource-list) instead
- For modal content that pertains to global information existing outside the current view; use a [Dialog](/components/dialog) instead
- For content that should always be present on the page; use a [Panel](/components/panel-layouts) instead
- When retaining context isn’t critical; use a full page instead 


#### Requirements

When a new Subtask is initiated while another is active, only one Subtask should be in view at a time, as they trap focus

###### Side by side modals

- Never place multiple Subtasks side by side as they are modal elements and trap focus

###### Stacking Subtask modals

Generally discouraged, but acceptable in specific scenarios with caution, such as:

- **Confirmation dialogs for critical actions:** For actions with significant consequences (e.g., permanent deletion, large-scale changes, costly operations)
- **Subtasks requiring user input before proceeding:** When additional information or confirmation is needed within a complex task in a subtask

- Limit stacking to two modals to avoid overwhelming the user 
- When implementing modal on modal, ensure keyboard navigation and screen reader compatibility across both modals. Pay special attention to focus order and trapping.

#### Configurations

All Subtasks use a title bar that contains the Subtask title and a right-aligned close button

###### Subtask template

To easily built create or edit flows using a subtask, use a subtask template
- Includes a standardized action bar with heading and close button
- Error handling and validation
- A Summary column for additional form content and pricing information
- Built in accessibility and focus states 

###### CTA Behavior

- CTAs use the primary pairing button treatment. Button titles should be "Save" and "Close". 
- Any CTAs in the body of the subtask use a stroked button treatment and may contain an icon (e.g., Edit or Add).


- When content is short, CTAs stay closer to the content


- When content is long, CTAs stick to the bottom of the page


###### Action Bar

- The only actions in the Subtasks Action Bar should be the help icon (which triggers the send feedback feature) and the close button
- Applicable CTAs can be placed inline with the content



#### UI Writing

**Title:**
- Emphasize what the subtask is about rather than what action was already completed
- Specify the resource name and concisely list the subject of the subtask
- Use approximately 10 words or fewer
- Suggested format for single selection: Labels for cluster-74f7
- Suggested format for bulk selection: Permissions for 4 clusters

**Body text:**
- Can include any of the following: 
  - A single line of text
  - A short paragraph
  - A label with text
  - An icon with text
  - Key/value pairs
  - Form fields
  - A button 

**Sticky footer:**
- Button pairings examples: Save | Cancel

**Empty state: unselected content**
- Short message to indicate that something needs to be selected in the main content area for a feature to work
- Optional: Add a few words of descriptive text to provide necessary context or info on the feature If possible, direct the user to where they can take action
- Suggested format: [Content] you select will appear here
- **Examples:**
    - To view services, select a backend service
    - Services you select will appear here
    - A backend service is a resource with fields containing configuration values for select Google Cloud load balancing services
    - Select backend service | Learn how

**Empty state: no data for specific selection**
- Use as few words as possible to indicate that content can't appear due to some dependency Avoid wording that suggests there isn't any data in general
- Optional: Provide users with an action to take
- Suggested format: No [content] for [selection]
- **Examples:**
    - No matching results for this month
    - Load older logs | Load newer logs
    - No active incidents for your selection

### Accessibility

#### Heading structure

- A consistent heading structure helps screen reader users quickly navigate and skim content. 
- H1s should be reserved for page titles. Any Subtask title string should have a semantic heading of H2 or less depending on where it fits into the overall content hierarchy. 
- It’s OK if the visual treatment doesn’t match the semantic heading.

#### Accessibility labels

- Each Subtask will need an a11y label that succinctly describes the content in 3 or 4 words
- Every Subtask close affordance should have a contextual a11y label, such as “close [sub-task title]”

#### Landmarks

- Complementary landmarks help screen reader users quickly navigate to different areas of the page and make elements discoverable
- The main content area serves as a "main" landmark and each subsequent sub-task serves as a "complementary" landmark
- Each complementary landmark needs a descriptive a11y label

# Subtask Form

The subtask form template is a pre-configured layout that displays customizable form components and includes accessibility standards and error propagation out of the box.

### Guidelines

#### Description

- Pre-configured layout that displays customizable form components and includes accessibility standards and error propagation out of the box 

#### When it's used

- Used for scenarios which requires an in-context create or edit experience. Some examples include:
  - Creating or editing a child resource
  - Editing a single field in a larger form

#### Configurations

###### Default

- A basic form made up of form elements such as input and selection controls. It always includes:
  - An <a href="/components/action-bar" target="_blank">action bar</a>
  - The sticky footer with a primary and secondary CTA

###### Complex

- When the form content requires steps, the <a href="/components/steplist-panel" target="_blank">steplist panel</a> can be used in its default or compact (single column) configuration

###### Summary column

- If the use case incurs or changes cost, the <a href="/components/summary-column" target="_blank">summary column</a> should be included as an area to house pricing and/or help information

### Accessibility

# Summary Column

A form summary is an optional help feature that makes it easier to create and edit resources. By adding dynamic tips and pricing info, the form summary gives users all the context they need, right when they need it.

### Guidelines

#### Description

- An optional help feature that makes it easier to create and edit resources
- By adding dynamic tips and pricing info, the form summary gives users all the context they need, right when they need it
- Provides supplementary information alongside the main form content
- Content can build from step to step in a steplist panel as the user fills out the form


#### When it's used

- Pricing information
- Supporting information for form content
- Only on **Create** and **Edit** pages 

#### When it's not used

- For heavy workflows. Content should be brief and pertain only to the form
- To arrange items within a section or page in non-create and edit scenarios. Consider using the CSS-grid class or a right panel instead.
-  If you need to show supporting content within a page, consider using a [right panel](/components/panel-layouts)
- Only one Summary Column is supported per page

#### Configurations

- **Floating:** Column content remains in its specified position even when the page scrolls. This is suitable for information relevant to all parts of the scrolling content (e.g., value propositions)
- **Fixed:** Column content remains in its specified position and scrolls with the rest of the page content
- **Eligible components:** Primarily informational and supplemental 
    - **Primary:** Text, List, Image, Links, Extender 
    - **Do not use:** Form components 
- **Detailed content:** Additional information (e.g., pricing breakdown) can be useful. Non-essential information should be hidden by default using an Extender.
- **Images and illustrations:** Apply sparingly and with care to avoid distraction. Use only when they assist the user in achieving their goal.
- **Headers:** Provide additional detail to the user, concise and to the point
- **Responsive:**
  - On narrow screens (less than 640px), the Summary Column collapses into a sub-task view, accessible via an info icon in the form action bar 
  - The keyboard shortcut to toggle these views when the narrow treatment is invoked is **Ctrl/Cmd + I**
  - On wider views, the Summary Column sits to the right of the form content

### Accessibility

# Tab

Tabs display groups of related content in a single location. You can navigate views by switching tabs. Tabs can appear on a page, panel, or inline content.

### Guidelines

#### Description

- Displays groups of related content in a single location
- Allows users to navigate views by switching tabs
- Can appear on a page, panel, or inline content


#### When it’s used

- For frequent switching between views
- For organizing equally important groups of content
- For promoting awareness of alternate views not found in the navigation


###### Page tabs

- Use if a template or a panel can't show all content in a single view
- Appear in a fixed position beneath the Action Bar
- Can also appear in a panel toward the top of the panel beneath the title (if applicable)
- Span the full width of their container


###### Inline tabs

- Can be used below and within the page content
- Do not pivot the entire page view.
Are not used in panels
- Can appear inline within forms


#### Requirements

- Limit the number of tabs to 5 tabs or less
- Do not stack tab groups on top of one another
- If a tab has an error or warning icon:
  - Allow the user to act on the item immediately
  - Provide the user with additional information where appropriate
- Tab overflow
  - If all tabs cannot fit, use overflow pagination for scrolling. This functionality is built into all variations of the tab component.


#### Configurations

#### Errors and warning states

- Error and warning icons are used to guide the user to take action on the content within the tab
- Apply an error icon alongside each tab where there is an error within its content
- The error text helps the user recover

- When errors occur within tabs in a form, apply the error icon along with error messaging to guide the user to the problem area
- This may result in multiple error messages on the page 

#### UI Writing

- Use sentence case for tab labels
- Avoid truncating or wrapping tab labels


### Accessibility

- Our standard tabs match ARIA authoring practices and follow this ARIA design pattern
- To interact with tabs users can hit tab to enter the tab group and use arrow keys to navigate between tabs. To activate a tab the user hits enter or space, and can tab into the active tabs content. 
- Tabs should never be given a navigation landmark
- The navigation landmark implies to the user that the URL will change and they will be taken to a new page, while the expected "tablist" landmark tells technology assisted users that they are in a tab group, and only the content below the tab bar will change. 
- Ensure all tab groups have the ARIA role of tablist, and each tab item the ARIA role of tab


# Table

The Table component lets users compare and analyze tabular data displayed on multiple axes.

### Guidelines

#### Description

- The Table component allows users to compare and analyze tabular data displayed on multiple axes.
- In its simplest form, a table includes a row of column names and data rows separated by divider lines
- Tables can be placed directly on the page or within a card 


##### **A basic table contains:**
1. Title bar
2. Filter bar
3. Header
4. Row
5. Column
6. Cell
7. Pagination


#### When it’s not used

- When the table comprises the primary content of a page, it's recommended to reference the [Resource List page](/components/resource-list) template

#### Requirements

###### Column & cell

- The primary column must never be hidden from the column selector as it usually contains a link to the detail view
- If a table column has only one action item, it should be exposed as an action button in the table row, not hidden in an overflow button
- Table cells do not support editable content

###### Content alignment

- Column content is left-aligned by default
- Numeric content columns are right-aligned
- Center-alignment is available as a configuration and is typically used for icons

###### Pagination

- For tables with more than 10 rows, a footer providing pagination appears at the bottom
- Do not use pagination for chronological tables

###### Table messages

- Should only describe interactions with the table and always be dismissible

###### Metadata

- Text in the metadata line of a double row must not contain links
- It is recommended to never leave the metadata line empty; use an em dash ('–') if nothing is displayed

###### States

- When loading data into the table for the first time, display all the column headers and a single empty row with a loader and a message

- When there's nothing to display in the entire table, use the empty state component
- Include imagery, buttons, and a link as needed

- When a table row is undergoing some changes and must not be interrupted, the Phantom row treatment blocks the user from making additional changes


#### Configurations

###### Inline actions

- Actions that apply to a single row in the table
  - **Navigation Links**: [Links](/components/links) in tables should conform to the Link component
  - **Action Button**: The primary row action can be displayed as a text action button. Only one action button should be used per row
  - **Action Menu (Overflow)**: Secondary actions can be offered as icon buttons and/or housed within the overflow menu










###### Status indicators

- Status should be presented in a dedicated column, using both icon and text whenever possible
- Alternative status formats should be used with caution: icon-only column (the only column that may precede the primary column), text status, or icon appended to the primary resource identifier.

###### Column selector

- Allows users to selectively hide and display columns

###### Title bar

- Applied when the table is used with other components on the page and can contain actions related to the table, similar to action bars

###### Selection bar

- Used to progressively display actions available when a user makes selections within the table, and should contain actions that can be taken on multiple resources

- If a page's content area is a single table instance, the selection bar overlays the primary Action Bar
 

- If a page uses tabs or includes multiple content sections, the selection bar overlays a table's title bar

###### Table message

- Supports inline messages to communicate aspects of table usage
- May contain an action, like 'refresh', which dismisses the message on-click

###### Exposed filter

- Can be placed to the left of the filter icon or on the right side of the filter bar. Use if:
  - Users need to know a specific property is filterable
  - Data needs to be pre-filtered
  - Data needs more than 3 filters to be useful

###### Extender

- Cells with content that includes line breaks or discrete elements (like Chips) can use a row extender to allow users to manually expand the cell to view more content 
- Single-line content should use truncation or wrapping

###### Refresh

- If manual refreshing is required, use the refresh button in the [Action Bar](/components/action-bar#UnGJ22HtcKS6dKsihuVw)
- Do not place a refresh button in the table title bar or filter

###### Pagination

- Defaults include controls to change the number of rows per page, text displaying the current set and total rows, and 'previous' and 'next' buttons
- The default number of rows per page is 50

###### Double Row

- Table rows can contain an additional line of metadata
- This is different from text wrapping
- This is implemented using a custom cell template

### Layout
- By default, table columns are as wide as their content. If content is not as wide as the container, the table should only be as wide as its content
- If content is wider than its container, table cell content wraps by default, but columns may be set to truncate, or the table itself may be set to horizontally scroll



###### Wrapping

- By default, table cells wrap their content when the table content is wider than its container

###### Truncation

- Columns with content that doesn’t need to be viewed entirely may be set to truncate
- Truncated columns must have a fixed width:
  - Default: 276px
  - Small: 96px
  - Large: 444px


###### Horizontal Scrolling

- For wide tables where truncation is not appropriate, the table itself may be set to scroll horizontally
- A scrollbar is added to the top (below the filter) and bottom (above the footer) of the table
- Tables set to scroll should pin the overflow actions column to the right, and possibly pin the primary column to the left


###### Responsive Reflow

- When no mouse is detected or a small breakpoint implies a touch device, touch table styles override defaults

#### UI Writing

##### **Table title**
- Use when the table appears with other components on the page
- If the table contains resources, the title is the pluralized name of the resource (e.g., "VM instances")

##### **Column headers**
- Use a single noun or noun phrase describing the column content
- Avoid overly general headers like "Options."
- Examples: "Name", "Status", "Labels."
- If a column header is long, truncate or wrap to avoid excessive whitespace
- Use tooltips only when needed to briefly explain unfamiliar column headers
- Whenever possible, use headers to indicate if table content applies to a particular time period (e.g., "Estimated cost (monthly)").
- Column headers contain no punctuation

##### **Columns**
- Order columns by importance of information to the user; more important information generally goes to the left
- Refer to punctuation and style guidance for date and time formats

##### **Table cells**
- While the default is for text to wrap, consider the potential for very long strings; if possible, truncate or use an extender
- Exception to sentence case: case-sensitive text that must be lowercase (e.g., names of instances, objects, or clusters)

##### **Inline message**
- Use to describe interactions within the table
- Contains an 'X' or 'Dismiss' button

##### **Empty State and loading**
- When there is nothing to display in the table, or when loading data, display a message

##### **Filter**
- Placeholder: Use "Filter " (e.g., "Filter instances")
- No results: Include a short message indicating no results and, whenever possible, provide initial suggestions or an action (e.g., "No matching results", "No rows to display").



###### Special cell values

- **Hidden**: Use an asterisk ('*') with aria-hidden="true" and aria-label="Value hidden". A message component should be added to inform the user about hidden values due to permissions.
- **None**: The data source is unavailable or has no value. Can be displayed as an em dash ('—') with aria-hidden="true" and aria-label="None yet", or the word "None" to draw more attention.
- **NULL**: Only use if the data source is expressing a NULL value
  - NULL has a specific meaning in databases (an unknown value)
- **Zero**: Display as '0', as it is a value distinct from "none."

### Accessibility

# Tag

Tags are an organization tool used to associate metadata to resources.

### Guidelines

#### Description

- An organization tool used to associate metadata to resources
- Each tag consists of a key:value pair
- At minimum, a tag must have a key that is unique to the resource it is associated with


#### Requirements

###### Edit Tag

- The Labels editor is an extension of the Form Stack

-  It is recommended that this component be surfaced using the Subtask component

###### Tooltips

- Hovering over a label reveals the full key + value within a Tooltip

###### Truncation

- When a tag (label) or value exceeds 24 characters, it should become truncated

### Accessibility

# Text Field

Text Fields let the user input text. Text fields support placeholders, hidden labels, errors and prefix/suffixes.

### Guidelines

#### Description

- Let the user input text
- Text fields support placeholders, hidden labels, errors, and prefix/suffixes

#### When it’s used

- When the user needs to input text

#### When it’s not used

- If a dropdown is needed, use the <a href="/components/select" target="_blank">Select</a> component
- On resource detail pages, do not use read-only text fields; instead, use the [Key/Value List](/components/key-value-list) component


#### Configurations

###### Required Asterisk(*)

- Display an asterisk (*) next to the label of a required field
- At the bottom of the form, include a note stating that asterisks indicate required fields
- Annotate the asterisk with an accessible label indicating “Required”
- The asterisk is emphasized in red only when the field is empty and in focus
- Do not indicate required fields if indicating optional fields would not cause confusion

###### Placeholders and hidden labels

- Placeholder text can show a sample of expected input but should supplement helper text, not replace it

- Temporary placeholders appear on focus of an empty field
- Placeholders can help set expectations for input, but should be used carefully  
- Placeholder text doesn’t replace assistive labels. Screen readers don’t treat placeholder text as labels

##### Text field with no visible label
- Retain a label in the markup for screen readers, even if the visible label is omitted
- Only omit a visible label if the text field's function is obvious from context. For example, in a search bar, a date+time picker, or form stack where a column is already labeled where text fields repeat.
- In all cases: retain a label accessible to screen readers

###### Helper text and/or errors

- Helper text is optional text that appears below the field
- Use helper text to inform users of character restrictions, formatting requirements, permanent or costly effects of input, or provide a basic definition for unfamiliar fields

- Provide minimal information to prevent errors or issues
- Consider what info would be obvious vs. unfamiliar to your users
- For example, if there is a min or max number of allowed characters, indicate it using caption and error text

###### Tooltips vs. helper text

- Helper text is persistently visible and should be used for critical information
- Tooltips are used for content with situational value


###### Prefix/Suffix text

- Read-only text can be prepended or appended beside the typeable field
- Use for formatting assistance (e.g., URL) or supporting information (e.g., a metric)
- Do not use to "fill in" a sentence, as grammatical construction varies by language
- Text fields fill their container, typically 512px for a form
- Fields can be placed on the same line and will have the same width based on a percentage of the container size

###### Read-only Text Fields

- Use when a field is system-populated and uneditable by the user (e.g., due to product constraints, only a single option is available in a dropdown)
- Use in edit flows where a specific part of the form is being edited while another part is read-only

###### Disabled Text Fields

- Use when a field is editable in its immediate context but cannot be due to an unmet prerequisite (e.g., a Zone field disabled until a Region is selected)

###### Text area

- A multi-line text field that automatically breaks to a new line for overflow text and scrolls vertically
- By default, the number of visible lines is one (can be changed)
- Can be resized vertically only to accommodate all lines or the initially displayed number of lines
- A scrollbar must be displayed if text overflows
- A character count field is optional

###### Other features

- Text fields support actions inside and beside themselves, chips, and input types such as "password" and "number"
- Actions like help tooltips and row-level actions (e.g., "X" to remove a line in a form stack) reside outside the text field

#### UI Writing

- **Field Label:**
  - Use a noun or noun phrase to describe the field's purpose
  - Use sentence case, no ending punctuation
  - *Do:* Project name, First name  
  - *Don’t:* Enter project name
- **Placeholder Text (optional):**
  - Leave the field blank if the field label is self-explanatory (e.g., "First name")
  - For multiple items, show how items are separated (e.g., "item1, item2")
  - For multiple fields under a single label, use placeholder text to indicate expected input (e.g., "Key" and "Value")
  - Use sentence case, no ending punctuation
  - *Do:* Example.com, Item 1, item 2, item 3  
  - *Don’t:* Proceed text with “e.g.,” or “example:”
- **Helper Text:**
  - Static text, no more than two sentences, that remains under the field
  - For additional detail not related to field text entry, use a tooltip
  - Use a complete sentence or sentence fragment
  - Use for text hints (e.g., password requirements, URL format, maximum number of characters allowed) or essential warnings to help user fill out field correctly


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Text fields have passed all accessibility tests to be compliant with WCAG 2.1 with the addition of two producer checklist items found in the A11y action items section below.

We test components in isolation. You need to test the Text fields component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Text fields.

#### Accessibility action items

These are the accessibility tests you’re responsible for. These items can only be tested in your implementation of the component.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Instructions that use visual cues also provide non-visual instruction. **: If you use visual cues like shapes or locations to describe controls (e.g., “input below”), also provide extra instructions. This way, users who can’t see shapes or locations can still understand how to use the controls. 1.3.3 Sensory characteristics  (requires-config)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Fields and labels are read in the same order that they appear on the page.**: When you use a screen reader and navigate through input fields, you hear each text field and label announced in the same order in which they appear on the page (e.g., left to right and top to bottom for English pages).1.3.2 Meaningful sequence  (requires-config)

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color alone is not used to convey meaning.**: When viewing an alert, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color
 (included)

###### Responsive reflow tests

Check for the functionality of your UI across a wide range of screen sizes


- **Text field component remains visible and functional when the screen is magnified.**: When you zoom to 400% the text area remains both visible and functional. 1.4.10 Reflow
 (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **Text field is fully keyboard operable.**: When using a keyboard, you can navigate to the text field, type in it, and navigate away from it.  2.1.1 Keyboard
 (included)
- **The focus indicator is clearly visible around text inputs.**: When you use a keyboard to tab into a text input, you see an indicator around the input field. 2.4.7 Focus visible
 (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces field purpose. **: When you are using a screen reader, you whear that the purpose of the input is to type in text. For example, “Edit, blank. Type in text.”. 1.3.5 Identify input purpose (included)
- **Screen reader announces field labels and instructions. **: hen you use a screen reader and navigate to a text input, you hear the label or instructions that appear above the text area. (For example, “Enter first name.”) 3.3.2 Labels or instructions (included)

# Timezone Picker

Timezone Picker allows users to select a timezone.

### Guidelines

#### Description

- Provides a dropdown list of available timezones
- Allows users to narrow down the list by location (country, city) and timezones


#### Requirements

- The control should default to the automatic timezone selection for the user
- If required, the timezone selection is triggered by selecting timezone dropdown

### Accessibility

# Toggle Button

Toggle buttons are useful for switching the state of a control or setting. Toggle buttons work independently or amongst a group similarly to radio button.

### Guidelines

#### Description

* Toggle Buttons can work independently or as part of a group, similar to radio buttons.
* The Toggle Button component includes specific button types: Button Toggle and Button Toggle Group.

##### Button Types

* **Button Toggle:** A standalone Toggle Button that behaves more like a checkbox or radio than a true button. Standalone Toggle Buttons should always indicate a clear state change in the icon or label used on selection.
* **Button Toggle Group:** Groups 2+ Toggle Buttons together. Button Toggle Groups can have a single toggle value on or multiple toggle values on simultaneously.

#### When it's used

* To switch the state of a control or setting.

#### When it's not used

* Do not use grouped toggle buttons as tabs, as tabs change the view of content while toggle buttons take action on content.

#### Requirements

* <b>Icon-only Toggle Button: </b>Icons must be easily identified in both the on and off states, clearly indicating a state change.
* <b>Text Primary Toggle Button: </b>Labels must clearly indicate a state change using words like "On/Off" or "Enable/Disable."

#### Configurations

* **States:**
    * **Indeterminate state:** Toggle buttons can have an indeterminate state, typically set by the system when settings applied by the toggle button are in a mixed on/off state. Users can change the indeterminate state to either toggled on or toggled off. User-initiated state changes should default to toggled on, unless it's a potentially damaging action.
* **Common Use Cases:**
    * **Icon-only Toggle Button:** Use the `cfc-button-toggle-icon` configuration.
    * **Text Primary Toggle Button:** Use the default configurations.
    * **Text Neutral (+ Icon) Toggle Button:** Used in tables with no container for the on state to reduce visual noise. Use the `cfc-button-no-toggle-background` configuration.
    * **Grouped Text Primary Toggle Buttons:** Can act as both radio and checkbox type selection, typically ranging from 2 to 4 buttons. Includes a border for additional selection affordance. Use the `mat-button-toggle-group` component. To allow multiple toggles to be on, use the `multiple` configuration.

#### UI Writing

* **Toggle Button Label:**
    * 1 word, 5 characters or less, for each label.
    * Use a NOUN for the current state (e.g., "On", "Off", "Mixed").
    * Some toggles only have an icon.

### Accessibility

# Tooltip

Tooltip is content overlays that are opened by a touch or hover action, and provides more information about an icon, term or button. Basic tooltip clarifies the meaning of an object. Rich tooltip provides additional detail about the object, and may include links.

### Guidelines

#### Description

- Content overlays that are opened by a touch or hover action
- Provides more information about an icon, term, or button
- **Basic Tooltip**: Clarifies the meaning of an object
- **Rich Tooltip**: Provides additional detail about the object and may include links


#### When it’s used

###### Basic Tooltip

- To provide an accessible alternative to visual elements that lack accompanying text
- To clarify the meaning of an icon or why an action is disabled


###### Rich Tooltip

- To help users understand a term, button, or icon, or the impact of a decision related to the element
- To provide information the user may need to perform an action successfully
- When there's no room for inline content (e.g., a monitoring page)
- When there are several tooltips in close proximity, display each tooltip to easily associate it with the appropriate widget


#### When it’s not used

- For verbose, unnecessary, or duplicative explanations
- When users (especially new users) will need the information to perform an action; use inline text instead
- To put form elements or other complex interactions inside rich tooltips
- When inline assistance or an error will work better
- For information that can easily be put inline.
When information is redundant with what's already in the UI


###### Inline text versus a tooltip

- Users rarely engage with tooltips; many rich tooltips on a page can add visual clutter without a large increase in helpfulness.
- Users are more likely to notice inline text than a tooltip
- Evaluate whether the information can be conveyed in supplementary lines of text in the UI (e.g., a description above the field and helper text below)
- Ensure the tooltip adds essential information for the user; it should not address an edge case an error message could handle, or give technical detail the user may not need.
- Tooltip content vanishes when the user interacts with the form, requiring the user to remember what they've read. Inline assistance doesn't require memorization.


#### Requirements

- If multiple tooltips overlap, combine them with a rich tooltip
- Do not use two tooltips for one control
- Ensure the consolidated tooltip will easily fit in the user's viewport (i.e., it will not scroll out of view)
- Tooltip should never cover up the associated control
- The default (and recommended) position is below the associated control, but any direction can be specified


###### Basic Tooltip

- Appears when a user hovers over an element with their cursor, focuses on an element with their keyboard, or performs a long press on a touch UI
- Remains visible as long as the associated control is touched
- Disappears without delay when the event ends (hover, focus or press & hold)

###### Rich Tooltip

- Appears when a user hovers over an element with their cursor or performs a long press on a touch UI
- For help buttons, rich tooltip appears on hover and click
- Remains visible while it or the associated control is hovered or touched
- Keep interactions inside rich tooltips limited; one action button is generally acceptable (two in rare cases). Dialogs are recommended for more than one action control.
- It can contain a text link or text button, and its text can be selected for copying and pasting.
  - Only text links and text buttons are allowed as controls

#### UI Writing

###### Basic Tooltip

- Limit to one sentence or less
- Do not include links
- Do not end with a period


###### Rich Tooltip

- Be concise; aim for 2 sentences or less. They can be up to 2 short paragraphs with headers to increase scannability.
- Provide links to extended content (Neos walkthroughs, Learn panels, and documentation)
- Focus on the task and what information the user needs for task completion
- Provide sufficient context for links; "Learn more" should follow information that clearly details what users will learn more about.
- Follow Google Material guidelines for text style (e.g., don't include a period after links)
- Be selective; for UI components that appear to need multiple tooltips, try consolidating them (e.g., next to a heading instead of individual components)


### Accessibility

#### Overview

Cloud Design System has performed a number of accessibility tests to check for compliance with WCAG. Tooltip has passed all accessibility tests to be compliant with WCAG 2.1.

We test components in isolation. You need to test the Tooltip component in the context of your own UI to ensure compliance with accessibility standards. Here you will find documentation around the types of tests Cloud Design system has already run, with guidance around how to test your designs for accessibility when using Tooltip.

#### Accessibility tests completed by Cloud Design System

Our team has identified and completed the following accessibility tests. If you use this component without modifications, these requirements are already met.


###### Visual design tests

Tests that ensure your UI is perceivable, understandable, and readable through color, size, and text


- **Color alone is not used to convey meaning.**: When viewing an alert, you never have to rely on color alone to determine part of its meaning. 1.4.1 Use of color
 (included)
- **Tooltip meets color contrast requirements. **: The contrast between the text and background color is at least 4.5:1. 1.4.3 Contrast (Minimum) (included)
- **You can hover over tooltip content.**: When you move the pointer over an active tooltip, the tooltip stays open.1.4.13 Content on hover or focus
 (included)
- **Active tooltips can be dismissed without moving the mouse or keyboard focus away from the tooltip trigger.**: When you press the escape key while the tooltip is active, the tooltip closes. 1.4.13 Content on hover or focus
 (included)
- **Active tooltips stay open until they are dismissed. **: Active tooltips close only when you move focus away from the tooltip trigger or press the escape key. 1.4.13 Content on hover or focus
 (included)

###### Keyboard navigation tests

Check for the functionality of your UI across a wide range of screen sizes


- **Tooltips can be accessed with only a keyboard.**: When you tab to an element that has a tooltip, the tooltip activates. 2.1.1 Keyboard (included)
- **The tooltip does not trap the user or move the user around the page unwillingly.**: When you open a tooltip, you can navigate in and out of the trigger component without difficulty. 2.1.2 No keyboard trap (included)
- **Focus indicator is clearly visible around the trigger element.**: When you tab into an element with a tooltip, a visible focus indicator appears around that element. 2.4.7 Focus visible
 (included)

###### Screenreader tests

Check for the functionality of your UI using a screenreader


- **Screen reader announces tooltip content. **: When you focus on the tooltip trigger, the screen reader announces the tooltip content. 1.3.1 Info and relationships
 (included)
- **Tooltip content is read in a logical order.**: When you use a screen reader to listen to the tooltip, you first hear the trigger element content, then the tooltip content, followed by the next content on the page. 1.3.2 Meaningful sequence 
 (included)

# Topology Graph

Topology Graph is made up of nodes and connected edges. They are used to visualize topology, architecture, systems, and complex networks.

### Guidelines

#### Description

- A Topology Graph is a collection of nodes and edges with a particular structure called topology
- Nodes are important entities representing people, group members, physical infrastructure, or any categorizable or linkable object
- Edges are the relationships between nodes
Properties are secondary or descriptive characteristics of nodes and links
- Hulls represent expanded nodes and usually contain child nodes and edges. They are used to minimize initial graph complexity.

#### When it’s used

- Identifying clusters (e.g. grouping friends).
- Identifying outliers who don’t fit into any cluster or are on the periphery of a network
- Determining the most influential nodes in a network (e.g. a company wants to target a small group of people on Twitter for a marketing campaign)
- Discovering bridges (information brokers or boundary spanners) between clusters in the network

#### When it’s not used

-   Charting the flow of entities through a system or process (use <a href="http://go/cds-doc-flow-diagram" target="_blank">Flow diagrams</a>)

- Visualizing events in chronological order (use [Events Timelines](http://go/cds-doc-event-timeline))

#### Where it’s used

###### Cloud Topology Graph

Provides an interactive visualization of a Google Cloud application's structure, drawing from multiple data sources and APIs. Used by Istio (Cloud Services Management), Netviz, and Cloud Security.

###### Network Typology Graph

Visualizes Cloud network traffic and overlays metrics like bandwidth, round-trip-time, or availability on communication relationships between connected Google Cloud workloads and the Internet. Used by network administrators for capacity planning, performance analysis, diagnosis, and troubleshooting.

#### Requirements

- Topology graphs are not highly scalable and can become complex with many nodes and connections without an obvious pattern. To reduce complexity, consider:
  - Reducing the number of edges or removing less interesting nodes
  - Adding interactivity to make the graph dynamic and show information on demand

#### Configurations

- **Nodes**: Nodes may represent people, group members, physical infrastructure, or any object that can be categorized or linked
  - Sub-labels are available as a configuration
- **Hulls**: Hulls represent expanded nodes. Grouping nodes into hulls is a technique used to minimize the complexity of the initial graph
  - Represented by a large circle containing child nodes
  - Supports hover, select (click), collapse, and move (click and drag) states
  - Collapsed hull alert states can reflect properties like error or warning icons, using a number to show counts for nested entities
- **Edges (Lines)**: Edges display connections and relationships between nodes in the Topology graph

### Accessibility

# Tree

Tree controls are for viewing hierarchical lists of information three or more levels deep. Tree controls inherit row hover and link styles from tables. Simple tree controls can be used for navigation. For tabular trees, see Tree grid.

### Guidelines

#### Description

- Displays hierarchical lists of information
- Inherits row hover and link styles from the Table component
- Can be used for navigation in simple tree controls 

#### When it’s used

- When displaying hierarchical lists with three or more levels of depth
- To offer staged loading for trees with many child rows
- To show rows from the middle of a set of rows 


#### When it’s not used

- For tabular trees requiring sortable columns; use a Tree Grid instead

#### Requirements

- Tree controls have no distinct columns or column headers
- Row content can take up the entire width of the list
- Child rows do not need to have the same content because columns are not delineated
- For staged loading, the 11th row of each child set must offer a link to load more rows within that set
- When staged loading is enabled, 'X' child rows should be loaded by default, and clicking 'load more' should load 'X' more rows (where 'X' is 10 by default, but defined based on user need and engineering limitations).
- Trees with many child rows should show the number of children in the parent row
- For loading middle rows, a 'load more' button should appear at the top and bottom of the visible rows 
  - Ideally, 'load more' buttons for middle rows should be appended with the number of rows that would be loaded 


### Accessibility

# Tree Grid

A Tree Grid (aka tree table) is used to display a hierarchical dataset in a grid. The grid interacts like a regular table with row selection, highlighting, sorting, inline elements, links, filtering, table modifiers and other features of the regular table.

### Guidelines

#### Description

- Displays hierarchical data in a grid format
- Interacts like a regular Table, with features such as row selection, highlighting, sorting, inline elements, links, filtering, and table modifiers


#### When it’s not used

- To display a single tree column; use the Tree component instead

#### Requirements

- Hierarchy must always be presented in the primary column (the first column in the grid)
- Status can be represented as an independent column (part of the primary)
- Metadata (columns) must remain the same across the entire hierarchy
- Expanding a node causes the grid to stretch wider. The grid column must not be fixed width nor force horizontal scrolling
    - This is done to avoid double horizontal scrolling inside the grid and inside the page
- Each node in the hierarchy can optionally have an icon in the primary column for better identification 
- A tree grid must always be sorted recursively, whether by the name column or any other column in the grid, to preserve the hierarchical structure
  - First, sort the parent nodes. Then sort the nodes inside each parent node and so on
  - The hierarchy must never be flattened when sorting
- New columns must not be added in the middle of the hierarchy if the child node has a different set of metadata than the parent
- Selecting a parent node will not select all the children under it. This is to allow for a unique set of actions to be applied to the parent that may not apply to the children
- Selecting a child node must not change the selection state of the parent node to its indeterminate state 


### Accessibility

# Unfold

Unfold reveals an entire section's contents.

### Guidelines

#### Description

- Reveals an entire section's contents
- The arrow indicates the state of the component
- The entire heading row is clickable


#### When it’s used

- For any type of content, including images, form components, or JSON data
- Typically placed within forms and Resource Detail templates where optional (and often lengthy) content needs to be hidden


#### UI Writing

##### Heading:
- Keep it short
- Text should clearly relate to the body text description
- Use sentence case, except when using proper nouns, with no punctuation


### Accessibility

# Universal Breadcrumb Bar

### Guidelines

#### Description

- A Platform-level component that provides hierarchical links to orient the user within a Product or Application
- The Universal Breadcrumb bar sits at the Platform level, above the page content. It is the primary representation of product or application hierarchy throughout the console
  - It is is separate from the `cfc-breadcrumb` component
  - The `cfc-breadcrumb` component can be displayed within the page content to show further nested hierarchies and can be used in addition to the Universal Breadcrumb bar when necessary
- Links are flexible but should reflect the information architecture of the space they’re applied to
- Products need to configure their routes according to guidance and ensure the proper structure of their resources is reflected


#### Requirements

- Breadcrumb labels and page titles are configured separately but should match to correctly orient the user
- Page titles should be concise and specifically reflect the page content
- For detail pages, use a Key: Value display in the breadcrumb label. The key should be configured to the resource type, and the value should pull in the exact resource name or ID.
- Do not use the generic page title in the breadcrumb label for detail pages


#### Configurations

###### Truncation

- When truncation of an individual node is necessary, the label truncates from the end


- Truncates from the middle nodes first, leaving the first and last node visible as the container width lessens

- Truncated nodes go into an overflow menu button

- When space is further constrained, the first node is truncated, leaving only the last node visible

- A tooltip shows the product name when the product name truncates and only the icon remains

### Accessibility

# Usage Indicator

Usage Indicator represents resource usage over time. The indicator changes color at different usage levels to draw attention to a depleting resource.

### Guidelines

#### Description

###### Pill Indicator

- Uses a segmented pill to show usage of resources over time
- Always accompanied by a usage ratio in text form (e.g., "XXX unit / XXX unit" or a percentage)
- Min. width is set to 100px


###### Ring Indicator

- Shows usage status of a set amount, usage of resources over time, using a continuous ring
- Primarily used as a visual affordance for the usage status of a finite resource
- Always accompanied by usage information


#### Requirements

###### Pill Indicator

- The usage ratio should be of type "XXX unit / XXX unit" or a percentage (e.g., "450GB / 500GB", "3 of 5", "58%")
- The number of segments can range from a minimum of 2 to a maximum of 10
- When multiple values are displayed, the minimum width for the indicator is 180px
- When the accompanying text for a pill indicator is not sufficient to describe usage, use a rich tooltip to display supporting information

###### Ring Indicator

If multiple ring indicators are used to signal exhaustion of multiple resources that add up to a total amount (ideally two or less):
  - There should only be one color indicator used for nearing a limit (e.g., green + yellow, green + red should not be used in conjunction)
  - You can optionally use the “resource” color value for the second value
  - E.g. credits + spend equalling total amount that was used towards a specific resource, as shown above


#### Configurations

###### Pill Indicator

**Segments:** 
  - The number of segments can be specified by the designer (default is set at 4 segments)
  - Usage can spread across multiple segments, and cover portions of a segment
 
**Warning colors:** 
  - Optional feature
  - Warning colors can be introduced at configurable threshold values
  - Designer can choose to introduce warning colors for different threshold values
  - The threshold at which the warning colors appear is configurable by the designer

**Multiple values:**
  - Can have a set of values that add up to the sum total for the indicator
  - The color "Resource" can indicate usage not in current spend (e.g., credits or free tier resources)
  - Designer can choose whether to include supplementary text indicating the values of the set
  - Designer can discretionally stack values horizontally

**Width:** 
  - The width of the indicator is variable and the number of segments ranges from a minimum of 2 to a maximum of 10
  - Designer must specify

**Position of text fields:** 
  - Text can be displayed on the right or underneath the bar
  - Designer must specify

**Tooltips:** 
  - Optional and should appear above the control

###### Ring Indicator

**Warning colors:** 
  - Optional; can be included for separate threshold values

**Icon usage:** 
  - Can be supplemented with an icon to distinguish multiple ring indicators used in conjunction

### Accessibility

# Workflow Graph

Workflow Graph component represents acyclic workflows in a graph that captures state and data  transformations, and artifacts produced by workflow steps.


### Guidelines

#### Overview

The Workflow Graph is a critical part of the Managed Pipelines ask. Since this component has many other use cases in other parts of the stack, it is made to be highly extensible across Cloud console. 

#### Use Cases

The Workflow Graph component is the recommended option for architecture diagramming.

**Managed pipelines:**
- Rendering Pipelines with Steps that have shared Ancestry
- DAG like pipeline shapes
- Possible cross-edging
- Multi-depth children
- Single-Selection mode (with event or data passing)

**Workflow Graph visualization:**
- Tree based rendering
- All node relationships are 1-to-many
- Graph needs to be mutated, with new children (edits), with re-render in place
- Graph will need to re-render deterministically (to avoid a jarring node replacement experience)
- Multi-Selection mode (all nodes selected are data-binded to a shared prop)

#### Features

###### Pipeline parameters

Displays a list of parameters the pipeline accepts for a run

###### Pipeline step

Pipeline step
1. Input parameters
2. Outputs

###### Pipeline step - scope to Input or Edge

**Scope to Input:** Displays a list of input parameters for this step.

**Scope to Edge:** Scope to data being passed between steps

###### Pipeline step status

Status of completed steps and current step that is executing



###### Output viewer

Some steps produce special, robust output that is displayed in the ‘Output Viewers’ section

#### Configurations

There are a few components that help with your DAG Needs

###### Renderers

Can be used to render a graph on page



###### Toolbar

A toolbar that provides a collapsability toggle along with task status for the graph



###### Scaffold

A parent element that can position the toolbar to be sticky above the graph while flexing within its parent to allow for CSS-less page design



###### Status badge

Status icon badges for each state that an execution node can exist in



### Accessibility

