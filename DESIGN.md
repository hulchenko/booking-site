---
name: COZYFRESH
description: Daylight, clean air, calm surfaces, and one living green.
colors:
  primary: "#15803d"
  primary-foreground: "#ffffff"
  primary-hover: "#166534"
  background: "#faf9f5"
  card: "#ffffff"
  muted: "#f1efe8"
  foreground: "#1f2937"
  muted-foreground: "#57534e"
  accent: "#c9e2c3"
  accent-foreground: "#14532d"
  tint: "#ebf5ee"
  border: "#e7e5df"
  ring: "#15803d"
  destructive: "#b91c1c"
  destructive-foreground: "#ffffff"
  destructive-tint: "#fdf0ee"
  warning: "#b45309"
  highlight: "#fbbf24"
  messenger: "#0078ff"
typography:
  title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  subheading:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1
  stat:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
  price:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  group-title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.025em"
  badge:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  control:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  gutter-lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-large:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "0 32px"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0 16px"
  button-secondary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.destructive-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "18px 12px 4px"
    height: "44px"
  choice:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  choice-selected:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent-foreground}"
  pill-nav-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
---

# Design System: COZYFRESH

## Overview

**Creative North Star: "The Freshly Opened Window"**

The site feels like a room after someone opens the window: daylight, clean air, and nothing in the way. Surfaces are warm white and calm. One living green shows the visitor where to act. Real photos of clean rooms and of the two founders supply the detail.

The interface is quiet so that the visitor can decide without pressure. Space, thin borders, and small changes of tone separate the content. Text is large, plain, and easy to read on a phone. One word in a heading can have a soft, hand-drawn underline. That line is the only ornament.

The system rejects four looks. It is not a large cleaning franchise, with cold blue, stock photos of smiling staff, and discount banners. It is not a software start-up, with purple gradients, glass panels, and rows of icon cards. It is not childish, with cartoon mops, bubbles, and sparkles. It is not cold luxury, with black, gold, and thin serif fonts.

**Key Characteristics:**

- Warm white surfaces with one green for action.
- One font family, Manrope, for all text.
- Flat panels with thin warm borders. Shadows are only for controls and for elements that float.
- Each control is at least 44px tall.
- One underlined green word in a heading.

## Colors

The palette is daylight on warm white, with green as the only voice of the brand.

### Primary

- **Brand Green** (`primary`, #15803d): buttons, links, the selected state, the price, and the highlighted word in a heading. The focus ring (`ring`) has the same value. A filled green button becomes darker on hover (`primary-hover`, #166534).

### Secondary

- **Sage** (`accent`, #c9e2c3): the selected navigation pill, soft chips, icon circles, and the hover state of secondary controls. Its text is always Deep Green (`accent-foreground`, #14532d).
- **Pale Green** (`tint`, #ebf5ee): the background of a selected choice. Its text is Deep Green.

### Tertiary

Status colors. They have a meaning and are never decoration.

- **Clear Red** (`destructive`, #b91c1c): errors and cancel actions. Error notes use **Pale Red** (`destructive-tint`, #fdf0ee).
- **Amber** (`warning`, #b45309): status in the admin dashboard.
- **Sunlight Yellow** (`highlight`, #fbbf24): review stars, and busy days in the admin calendar. It is too light for text.
- **Messenger Blue** (`messenger`, #0078ff): the Messenger button only. It is the color of a partner brand. Its white text is 4.1:1, a deliberate exception.

### Neutral

- **Warm White** (`background`, #faf9f5): the page.
- **White** (`card`, #ffffff): raised panels, fields, and the header.
- **Warm Sand** (`muted`, #f1efe8): quiet panels, and the page behind the booking form.
- **Ink** (`foreground`, #1f2937): headings and main text.
- **Warm Gray** (`muted-foreground`, #57534e): paragraphs, captions, and helper text.
- **Warm Line** (`border`, #e7e5df): borders and dividers.

### Named Rules

**The One Green Rule.** Brand Green means "act here" or "you selected this". If a green element does neither and is not the highlighted word or a trust icon, change its color.

**The Role Name Rule.** Code uses the role name, never the raw value. The source is the `@theme` block in `src/app/globals.css`. Lint rejects raw colors in `src/app` and `src/components`.

**The Green Text Rule.** Brand Green text belongs only on White or Warm White (5.0:1 and 4.8:1). On Warm Sand, Pale Green, Sage, or a green tint it is less than the 4.5:1 that WCAG AA requires. Use Deep Green there (6:1 or more).

## Typography

**Display Font:** Manrope (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Manrope (the same stack)

**Character:** One open, geometric family does all the work. Size and weight make the hierarchy, not a second font. Large headings have tight letter spacing, and body text has open line height.

### Hierarchy

The frontmatter gives the size on a wide screen. Each role starts smaller on a phone.

- **Title** (600, 2.25rem on a phone, 3.75rem from 640px, 4.5rem from 1024px, line height 1.1): the one large heading in the hero.
- **Heading** (600, 1.875rem, then 3rem from 640px, line height 1.1): section and page headings.
- **Subheading** (600, 1.25rem, then 1.5rem from 640px): headings in a section or a card.
- **Body** (400, 1rem, line height 1.625): paragraphs, in Warm Gray. Text below a section heading has a maximum width of 672px.
- **Small** (400, 0.875rem, line height 1.5): captions, helper text, and fine print.
- **Label** (500, 0.875rem): form labels.
- **Stat** (600, 1.25rem, then 1.5rem from 640px): numbers and totals.
- **Price** (800, 1.875rem, line height 1): the large price, in Brand Green.
- **Badge** (600, 0.75rem, then 0.875rem from 640px): chips and tags.
- **Group title** (700, 0.75rem, then 0.875rem from 640px, uppercase): the title of a small group in the booking form, the estimate, and the admin booking details.
- **Control** (1rem; small 0.875rem; large 1.125rem, then 1.25rem from 1024px): text in buttons, fields, and links.

### Named Rules

**The Line Break Rule.** Headings and section subtitles have balanced lines. All other text uses `text-wrap: pretty`, so a word is not alone on the last line. `globals.css` sets this for all pages.

**The Role Rule.** Select a role from the `Text` component. Never write a font size by hand.

**The Line Height Rule.** The role sets the line height. Do not change it at the call site for a paragraph or a caption.

**The Weight Rule.** Manrope is one variable font file, so all weights are available at no extra cost. Use 400 for text, 500 for labels, 600 for headings and controls, 700 for large buttons and small emphasis, and 800 only for prices and totals.

## Layout

Content is in one centered column with the same side padding on the header and on the page: 16px, then 24px from 640px, then 32px from 1024px.

- **Page width:** 1280px for headers, footers, sections, and the admin dashboard.
- **Reading width:** 600px for the legal pages, and 672px for the FAQ, because its cards have side padding. Both give approximately 75 characters in a line.
- **Ad landing width:** 576px, one column on all screens (`/get-your-price`).
- **Booking width:** 672px in one column. From 1280px, it becomes 1152px with the estimate card (340px) on the right.

**Vertical rhythm:** a standard section has 48px above and 32px below on a phone, then 96px and 64px from 640px. A compact section has 32px, then 48px, on both sides. Groups in the booking form are 12px apart, and choices are 8px apart.

**Breakpoints:** 480px (`xs`), 640px (`sm`), 768px (`md`), 1024px (`lg`), 1280px (`xl`). Design for the phone first. Most changes occur at 640px.

**Fixed elements:** the header stays at the top (72px, then 80px from 1024px). Below 1280px, the booking page has a fixed estimate bar at the bottom, which replaces the footer. The landing page has a sticky button bar.

### Named Rules

**The Shared Gutter Rule.** Use `Container` and `Section` for page width and section space. Do not write these classes by hand.

## Elevation & Depth

The system is flat. A panel is separate from the page because of its color and a 1px Warm Line border, not because of a shadow. Shadows are soft, neutral black, and light.

### Shadow Vocabulary

- **Control** (`shadow-xs`, `0 1px 2px 0 rgb(0 0 0 / 0.05)`): fields, secondary buttons, and the header.
- **Soft** (`shadow-soft`, `0 10px 30px rgb(0 0 0 / 0.06)`): the estimate card that stays beside the booking form.
- **Lift** (`shadow-lift`, `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): hero photos, the main call to action, and open menus.
- **Bar** (`shadow-bar`, `0 -8px 24px rgb(0 0 0 / 0.06)`): the fixed estimate bar. The shadow goes up.

### Named Rules

**The Float Rule.** Only an element that floats above other content, or that is the main action on the page, can have a shadow larger than Control. Static cards and lists stay flat.

**The Clear Air Rule.** Background blur is only for bars that content scrolls below (the header and the sticky button bar) and for the layer behind a dialog. Do not make glass panels.

## Shapes

Corners are gently curved. The radius increases with the size of the element.

- **6px** (`rounded-md`): fields, secondary buttons, and large buttons.
- **8px** (`rounded-lg`): default primary and destructive buttons, choices, selects, and small panels.
- **12px** (`rounded-xl`): cards.
- **16px** (`rounded-2xl`): large cards, dialogs, and photos.
- **Full** (`rounded-full`): navigation pills, chips, avatars, and icon circles.

Borders are 1px in Warm Line. A dashed border means "optional": it is on the buttons that open optional details. Photos are square or 4:3 with 16px corners. Founder avatars are circles that overlap.

**The hand-drawn line:** a soft green curve (40% Brand Green) below one word in a heading. It is the signature shape of the brand.

### Named Rules

**The One Word Rule.** A heading has a maximum of one highlighted word with the hand-drawn line. The word is Brand Green.

## Components

Components are calm and easy to touch. Each control is at least 44px tall. Focus shows a 2px Brand Green ring. Disabled controls have 50% opacity. Hover changes the color, never the size.

### Buttons

- **Shape:** gently curved (8px for the default primary and destructive buttons, 6px for the others and for the large size). Minimum height 44px; large 56px.
- **Primary:** Brand Green with white text. Hover: a darker green.
- **Secondary:** White with a Warm Line border and the Control shadow. Hover: Sage with Deep Green text.
- **Quiet:** no background until hover, then Sage.
- **Destructive:** Clear Red with white text, for cancel actions.
- **Link:** underlined green text. The underline goes away on hover. Links in a paragraph on Warm Sand are Deep Green with a permanent underline.
- **Loading:** a spinner appears before the label, and the button is disabled.

### Chips

- **Room chip:** Warm Sand with Ink text, full radius.
- **Extra chip:** Sage with Deep Green text, full radius.
- **Badge:** a static tag or count, such as "Required". Full radius. The user cannot touch it.
- **Pill:** an on or off control for tabs and status filters. The selected state has a fill.

### Cards / Containers

- **Corner Style:** 12px; large cards 16px.
- **Background:** White on Warm White or Warm Sand. Admin panels are Warm Sand with an 8px radius. Contact panels at the end of a page have a pale Brand Green tint.
- **Shadow Strategy:** none. See the Float Rule.
- **Border:** 1px Warm Line.
- **Internal Padding:** 16px on a phone, 20px to 24px on wider screens. Status cards use 32px.

### Inputs / Fields

- **Style:** White, 1px Warm Line border, 6px radius, 44px tall, Control shadow.
- **Label:** it is inside the field. When the field has focus or a value, the label moves up, becomes small, and turns green.
- **Focus:** 2px Brand Green ring.
- **Error:** Clear Red border, with a message below the field.
- **Select:** 48px tall with an 8px radius. The open menu has the Lift shadow.

### Navigation

- **Header:** fixed, 95% White with background blur, a Warm Line below, and the dandelion logo on the left. The company name is hidden below 640px.
- **Links:** large text in full pills. The active page has a Sage fill. "Book" has a green outline.

### Choice Tile

The main control of the booking form: a full tile that the customer touches to select an option. White with a Warm Line border and an 8px radius. When selected, it has a Brand Green border, a Pale Green fill, and semibold Deep Green text. It can have a second line in small Warm Gray text.

### Estimate Card and Bar

The price is always visible while the customer fills in the form. On a wide screen it is a card that stays on the right. On smaller screens it is a bar at the bottom, next to the "Book cleaning" button. Touch the bar to see the details.

### Motion

Motion is short and quiet. Colors change in 150ms, or 300ms for text links. The accordion opens in 200ms. A drawer on a phone slides up in 450ms, follows the finger, and does not slide when the visitor asks for reduced motion. When an estimate price changes, its digits roll to the new value in 900ms, the NumberFlow default. They do not roll when the visitor asks for reduced motion. The hero photos change every 3 seconds, and the side photos become smaller and lighter. The photos do not change automatically when the visitor asks for reduced motion.

## Do's and Don'ts

### Do:

- **Do** use Brand Green (#15803d) for the main action and for the selected state.
- **Do** separate panels with White, Warm White, or Warm Sand and a 1px Warm Line border.
- **Do** make each control at least 44px tall.
- **Do** use `Text`, `Button`, `Field`, `Choice`, `Pill`, `Badge`, `Card`, `TextLink`, `FormError`, `Highlight`, `Container`, and `Section` before you make a new component.
- **Do** show real rooms and the two founders in photos.
- **Do** keep Brand Green text on White or Warm White, and use Deep Green on tints.

### Don't:

- **Don't** use cold blue, stock photos of smiling staff, or discount banners. Messenger Blue (#0078ff) is only for the Messenger button.
- **Don't** use purple gradients, glass panels, or rows of icon cards.
- **Don't** use cartoon mops, bubbles, or sparkles.
- **Don't** use black and gold, or thin serif fonts.
- **Don't** write raw colors, font sizes, or shadows. Lint rejects them.
- **Don't** put a shadow on a static card.
- **Don't** highlight more than one word in a heading.
- **Don't** use Sunlight Yellow (#fbbf24) for text.
