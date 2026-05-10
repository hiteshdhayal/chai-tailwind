# ChaiCSS ☕

A lightweight, utility-first CSS engine written entirely from scratch in vanilla JavaScript. It works similarly to Tailwind CSS but requires absolutely no build step, no Node.js, and no dependencies.

Just drop the script into your HTML page, write your classes, and ChaiCSS dynamically evaluates and applies the styles in real-time.

## Features

- **Zero Setup**: No Webpack, Vite, or PostCSS configuration.
- **Dynamic parsing**: Evaluates styles instantly in the browser.
- **Tailwind Compatibility**: Uses standard class name formats (e.g., `chai-p-4`, `chai-bg-red-500`, `chai-flex`).
- **Mutation Observer**: Works perfectly with modern SPA frameworks (React, Vue) or vanilla JS DOM manipulation; it automatically applies styles to newly added elements.
- **No CSS File**: 100% JavaScript.

## Installation

Download `chai.js` and include it in your `<head>`:

```html
<script src="chai.js"></script>
```

Then, start writing `chai-*` classes directly in your HTML!

```html
<div
  class="chai-bg-white chai-p-6 chai-rounded-xl chai-shadow-lg chai-flex chai-flex-col chai-gap-4"
>
  <h2 class="chai-text-2xl chai-font-bold chai-text-gray-900">Card Title</h2>
  <p class="chai-text-base chai-text-gray-600 chai-leading-normal">
    Card description goes here.
  </p>
  <button
    class="chai-bg-blue-600 chai-text-white chai-px-4 chai-py-2 chai-rounded-lg chai-font-medium chai-cursor-pointer chai-transition"
  >
    Click Me
  </button>
</div>
```

## How It Works

1. **Scan**: On load, ChaiCSS queries the DOM for any element with a `class` attribute.
2. **Parse**: It iterates through class names and maps `chai-*` prefixes to inline CSS properties.
3. **Apply**: Uses a highly optimized styling function to set `element.style` directly.
4. **Observe**: A `MutationObserver` watches the `document.body` for added nodes or class modifications and dynamically updates styles.

## Class Reference

All classes must be prefixed with `chai-`.

### Spacing & Sizing

- **Padding/Margin**: `p-{n}`, `px-{n}`, `py-{n}`, `pt-{n}`, `pr-{n}`, `pb-{n}`, `pl-{n}` (Same for `m-*`). (e.g. `p-4` = `16px`)
- **Width/Height**: `w-{n}`, `h-{n}`, `w-full`, `h-screen`, `max-w-{n}`, `min-h-{n}`

### Colors

Powered by the standard Tailwind color palette (50-900 shades).

- **Background**: `bg-{color}-{shade}` (e.g., `bg-indigo-600`)
- **Text**: `text-{color}-{shade}`
- **Border**: `border-{color}-{shade}`

### Typography

- **Size**: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl` ... `text-6xl`
- **Weight**: `font-thin`, `font-normal`, `font-bold`, `font-black`
- **Alignment**: `text-center`, `text-left`, `text-right`, `text-justify`

### Layout & Flexbox

- **Display**: `block`, `inline`, `flex`, `grid`, `hidden`
- **Flex**: `flex-row`, `flex-col`, `items-center`, `justify-between`, `flex-1`
- **Grid**: `grid-cols-{n}`, `gap-{n}`

### Borders & Shadows

- **Border Radius**: `rounded-sm`, `rounded`, `rounded-xl`, `rounded-full`
- **Shadow**: `shadow-sm`, `shadow`, `shadow-lg`, `shadow-2xl`

## Inspector Tool

In the demo page, hold **Shift** and hover over any element styled with ChaiCSS to see the exact inline styles applied by the engine.

## License

MIT License.
