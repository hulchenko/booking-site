# Controls

Use the shared controls. Do not write a raw `<button>`, `<input>` or `<textarea>`. Every control is at least 44px tall on phones (`min-h-11`). Button, Field and Choice have two sizes only: default and `lg`. Pill has its own sizes, listed below.

Hover styles use Tailwind `hover:`. It only applies on devices that can hover, so touch screens never get stuck on a hover look.

**Button** (`src/components/ui/button.tsx`)

Variants: `primary` (default), `secondary`, `quiet`, `destructive`, `link`.

```tsx
<Button variant="secondary" size="lg" loading={pending}>Save</Button>
<Button render={<a href="/book" />}>Book now</Button>
```

`loading` disables the button and shows a spinner. Pass `type="submit"` to submit a form.

**Field** (`src/components/ui/field.tsx`)

```tsx
<Field
  id="email"
  label="Email"
  hint="We send updates here"
  error={errors.email}
/>
```

Use `multiline` for a text area.

**Choice** (`src/components/ui/choice.tsx`)

```tsx
<Choice label="Oven" checked={oven} onChange={setOven} />
<ChoiceGroup name="size" legend="Size" value={size} onChange={setSize} options={options} />
```

`Choice` is a checkbox by default. Use `type="radio"` for one pick. `ChoiceGroup` wraps radio Choices.

**Pill** (`src/components/ui/pill.tsx`)

A chip that is on or off: nav links, tabs, status filters. Say what it is with `tone` (`nav`, `cta`, `tab`, `outline`, `primary`, `warning`, `destructive`, `link`) and `size` (`sm`, `lg`, `icon`, `bare`). Say if it is on with `selected`.

```tsx
<Pill render={<Link href="/faq" />} selected={isActive} aria-current={isActive ? "page" : undefined}>FAQ</Pill>
<Pill tone="destructive" selected={status === "cancelled"} onClick={pick}>Cancelled</Pill>
```

It is a button by default, with `type="button"`. A disabled Pill (`disabled` or `aria-disabled`) is dimmed and ignores the pointer. Pass `aria-current` yourself on links. Pill text sizes come from the `controlSmall` and `controlLarge` Text roles. Every size is at least 44px tall. `icon` is also 44px wide. `selected` only changes the look, so set `aria-current` or `aria-pressed` yourself.

**FormError** (`src/components/ui/form-error.tsx`)

Error text for a form or an action. Screen readers announce it when it appears. `Field` already shows its own `error`, so use this only outside a `Field`.

```tsx
{
  error && <FormError className="mt-1">{error}</FormError>;
}
```

**Overlay** (`src/components/ui/overlay.tsx`)

A panel over the page. It is a bottom drawer on phones and a centered dialog from `sm` and up. Every panel uses it. Do not use a raw Base UI `Dialog` or `Drawer` in feature code.

```tsx
<Overlay open={open} onOpenChange={setOpen}>
  <OverlayContent>
    <OverlayTitle>Your estimate</OverlayTitle>
    <OverlayDescription>Before GST</OverlayDescription>
    <div className="overflow-y-auto overscroll-contain">...</div>
    <div className="bg-card pt-3 pb-safe">
      <OverlayClose render={<Button />}>Done</OverlayClose>
    </div>
  </OverlayContent>
</Overlay>
```

A swipe down, a tap on the backdrop, Escape and `OverlayClose` all call `onOpenChange(false)`. `OverlayContent` is a column with a maximum height of 90% of the screen. Put `overflow-y-auto overscroll-contain` on the part that scrolls, so that the title and the footer stay in view. Put `pb-safe` and `bg-card` on the last part: the drawer continues in that color below the screen edge. Always give it an `OverlayTitle`. Use `sr-only` if the title must not show.

In the booking form, use `ModalDialog` for a panel with a title, a footer and a Done button.

**Icon buttons**: use `<Button size="icon" aria-label="Close">`. Do not set the width by hand.

**Exceptions**: the carousel dots, the "Your estimate" opener and the hidden honeypot inputs stay raw. The Messenger button keeps its brand color.
