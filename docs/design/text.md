# Text

Use the `Text` component from `src/components/ui/text.tsx`. Pick a role. Never pick a size. Do not write `text-[13px]`, `text-sm sm:text-base` or a bold class by hand.

| Role         | Use                                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `title`      | The one big page title (hero)                                                                                    |
| `heading`    | Section and page headings                                                                                        |
| `subheading` | Headings inside a section or a card                                                                              |
| `body`       | Paragraphs and long text                                                                                         |
| `small`      | Captions, fine print, footer text                                                                                |
| `label`      | Form field labels                                                                                                |
| `stat`       | Numbers and totals                                                                                               |
| `price`      | The big price                                                                                                    |
| `groupTitle` | Uppercase title of a small group of fields or rows                                                               |
| `badge`      | Small chips and tags                                                                                             |
| `control`    | Text size of buttons, inputs, links (`control`, `controlSmall`, `controlLarge`). Use `textRoles.control.classes` |

Each role starts at the phone size and grows on larger screens. Sizes use rem, so they follow the system text size.

`globals.css` balances the lines of headings and prevents a single word on the last line of other text. Do not add a `<br />` to correct a line break.

Use `as` to change the tag. Use `ariaRole` for an ARIA role such as `alert`. The look does not change. Use `className` for layout only (margin, width, alignment), or to change the color.

**Highlight** (`src/components/ui/highlight.tsx`)

The one highlighted word of a heading, with the hand-drawn line. Use it one time in a heading. For a very short word, make the line thicker with `strokeWidth`.

```tsx
<Text role="heading">
  Our <Highlight>services</Highlight>
</Text>
```

**TextLink** (`src/components/ui/text-link.tsx`)

A link in running text: deep green and underlined. Use `underline="hover"` only where the context already shows that it is a link, such as an email address after its label. For a Next.js link, pass `render`.

```tsx
<TextLink href="/terms">Terms of Service</TextLink>
<TextLink render={<Link href="/#contact" />}>Get a quote</TextLink>
```

**Badge** (`src/components/ui/badge.tsx`)

A static tag or count. Select a `tone` (`accent`, `primary`, `soft`, `muted`, `overlay`) and a `size` (default, `lg`). `muted` and `overlay` keep the text color around them. If the user can turn it on or off, use `Pill`.

```tsx
<Badge>Required</Badge>
<Badge as="li" size="lg" tone="muted">2 bedrooms</Badge>
```
