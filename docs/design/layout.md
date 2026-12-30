# Layout

Do not write the page-width classes by hand (`max-w-7xl mx-auto px-4 ...`). Use `Container` and `Section`.

**Container** (`src/components/ui/container.tsx`)

Centers its content, sets a maximum width and adds side padding. The side padding is the same for every width: `px-4`, then `sm:px-6`, then `lg:px-8`.

| Width            | Max width | Use for                              |
| ---------------- | --------- | ------------------------------------ |
| `page` (default) | `7xl`     | Headers, footers, sections, admin    |
| `prose`          | `150`     | Long reading text (FAQ, legal pages) |

```tsx
<Container>...</Container>
<Container width="prose">...</Container>
<Container as="header" className="py-4">...</Container>
```

`prose` is 600px, which gives a maximum of approximately 75 characters in a line. The FAQ overrides it with `max-w-2xl`, because its cards have side padding.

`page` stops at `7xl` (1280px) on every screen, and the gutter is the same in the header and the page below it. Wider screens do not get a wider page.

Use `className` for layout on top (grid, flex, vertical padding, margin). It can override the width.

**Section** (`src/components/ui/section.tsx`)

A `<section>` with vertical padding. It passes `id` and `aria-*` through.

| Prop                    | Meaning                                                                   |
| ----------------------- | ------------------------------------------------------------------------- |
| `spacing="default"`     | Standard space above and below                                            |
| `spacing="compact"`     | Less space, for short sections                                            |
| `spacing="belowHeader"` | Extra space on top, for a page whose first section sits under the header  |
| `anchor`                | Keeps the heading clear of the fixed header when a link jumps to the `id` |

`SectionSubtitle` is the centered line of body text under a section heading. `SectionHeader` is the centered heading with the standard gap below. Its `subtitle` is optional: use it only when the line adds something that the section does not already show.

```tsx
<Section id="about" anchor aria-labelledby="about-heading">
  <Container>
    <Text role="heading" id="about-heading">
      About
    </Text>
    <SectionSubtitle>Short line under the heading</SectionSubtitle>
  </Container>
</Section>
```

**Card** (`src/components/ui/card.tsx`)

A bordered surface. Add the padding with `className`. Use `as` to change the tag.

| Surface   | Look                      | Use for                                  |
| --------- | ------------------------- | ---------------------------------------- |
| `default` | White, `rounded-xl`       | Small cards, such as a review in a slide |
| `large`   | White, `rounded-2xl`      | Main cards: estimate, booking summary    |
| `quiet`   | Warm sand, `rounded-lg`   | Admin panels                             |
| `tinted`  | Pale green, `rounded-2xl` | Contact panels at the end of a page      |

```tsx
<Card surface="large" className="p-5">
  ...
</Card>
```

**StatusShell** (`src/components/ui/status-card.tsx`)

One centered large card that fills the screen. `StatusCard` uses it for messages. Use it directly for a form or a loading state.
