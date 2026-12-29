<p>‌</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/cyntler/hamburger-react/main/docs/public/preview-dark.gif">
    <img alt="Preview" src="https://raw.githubusercontent.com/cyntler/hamburger-react/main/docs/public/preview.gif" height="96" width="640">
  </picture>
</p>
<p>‌</p>
<p align="center">
<h1 align="center">Animated hamburger menu icons for React</h1>
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/hamburger-react"><img alt="npm version" src="https://img.shields.io/npm/v/hamburger-react?logo=npm"></a>
  <a href="https://hamburger-react.netlify.app"><img alt="Documentation status" src="https://img.shields.io/website?url=https%3A%2F%2Fhamburger-react.netlify.app&amp;label=docs&amp;up_message=online&amp;down_message=offline&amp;logo=netlify"></a>
</p>
<p align="center">
<a href="https://hamburger-react.netlify.app">Hamburger menu icons</a> for React, with CSS-driven transitions. Created to be as elegant and performant as possible. This means no JavaScript animations, no transitions on non-cheap properties and a small size.
</p>

## Installation

```sh
npm install hamburger-react
```

## Size

When using one hamburger, ~1.4 KB will be added to your bundle (min + gzip, measured with v3 in a Vite production build, excluding React).

## Usage

[Visit the website](https://hamburger-react.netlify.app) for full documentation, API and examples. A basic implementation looks as follows:

```js
import Hamburger from 'hamburger-react';
```

```js
const [isOpen, setOpen] = useState(false);
```

```jsx
<Hamburger toggled={isOpen} toggle={setOpen} />
```

Or without providing your own state:

```jsx
<Hamburger onToggle={toggled => ...} />
```

## Properties

| Property         | Type             | Default                    | Description                                                                                                                |
| ---------------- | ---------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `toggled`        | `boolean`        |                            | A way to provide your own state value. Can be used together with `toggle`.                                                 |
| `toggle`         | `function`       |                            | A way to provide your own state action, which receives the new state as a boolean. Has to be used together with `toggled`. |
| `onToggle`       | `function`       |                            | A callback which receives a boolean, indicating if the icon is toggled.                                                    |
| `label`          | `string`         |                            | An ARIA label to improve accessibility.                                                                                    |
| `size`           | `number`         | `32`                       | The size of the icon, between 12 and 48.                                                                                   |
| `color`          | `string`         | `currentColor`             | The color of the icon bars, accepts any CSS value.                                                                         |
| `direction`      | `left`, `right`  | `left`                     | The animation direction of the icon.                                                                                       |
| `distance`       | `sm`, `md`, `lg` | `md`                       | The vertical distance between the lines.                                                                                   |
| `lineWidth`      | `number`         |                            | The thickness (not the length) of the lines in pixels. Based on `size` by default, and limited to what fits in the icon.   |
| `duration`       | `number`         | `0.4`                      | The duration of the animation in seconds. Use `0` for no animation.                                                        |
| `easing`         | `string`         | `cubic-bezier(0, 0, 0, 1)` | A `transition-timing-function` CSS value.                                                                                  |
| `rounded`        | `boolean`        | `false`                    | Specifies if the icon bars should be rounded.                                                                              |
| `disabled`       | `boolean`        | `false`                    | Specifies if the button should be disabled.                                                                                |
| `animateOnMount` | `boolean`        | `false`                    | Runs the animation on mount, from the opposite state to the actual one.                                                    |
| `hideOutline`    | `boolean`        | `false`                    | Hides the default browser focus style. Only use this if you provide your own.                                              |
| `hidePadding`    | `boolean`        | `false`                    | Removes the padding around the icon. Only use this if you provide a sufficient tap/click area yourself.                    |

A `ref` and all other props, such as `className`, `id` or `aria-controls`, are passed to the `<button>` element.

### Custom toggle function

`toggle` can be any function that receives the new state as a boolean, not only a React state setter:

```jsx
<Hamburger toggled={isOpen} toggle={(toggled) => dispatch(setMenu(toggled))} />
```

Use `onClick` if you need the event. Call `event.preventDefault()` in it to keep the icon from toggling.

### Line thickness

The thickness of the lines is based on `size`. Use `lineWidth` to set it yourself, in pixels:

```jsx
<Hamburger size={24} lineWidth={3} />
```

The value is limited to what fits in the icon, so the maximum depends on `size` and `distance`.

### Without padding

The button is 48x48 pixels by default, with the icon in the center. With `hidePadding` it is as large as the icon, so that it lines up with the content around it:

```jsx
<Hamburger hidePadding size={32} className="menu-button" />
```

You can still keep a tap/click area of 48x48 pixels, without affecting the layout:

```css
.menu-button::after {
  content: '';
  position: absolute;
  inset: -8px;
}
```

The available icons are `Cross`, `Fade`, `Pivot`, `Rotate`, `Slant`, `Sling`, `Spin`, `Spiral`, `Squash`, `Squeeze`, `Tilt` (the default export), `Turn` and `Twirl`.

## Migrating from v2 to v3

- The `Divide` icon has been removed. Use one of the other icons instead.
- The icons are now rendered as a `<button>` instead of a `<div role="button">`. Check your styles if they target all buttons, and don't place an icon inside another button.
- The focus style of the browser is now visible by default. Use `hideOutline` to hide it like before.
- The package only ships ES modules. Bundlers such as Vite, webpack and Next.js need no changes. Loading it with `require()` needs Node.js 20.19, 22.12 or newer. Jest in CommonJS mode has to transform the package (see `transformIgnorePatterns`).
- Files can no longer be imported from `dist-cjs` or `dist-esm`. Import everything from `hamburger-react`.

## Yet another hamburger library?

Yes. Since the creation of these burgers in 2015 a lot of similar ones have appeared, with one or more of the following downsides:

- Animations that don't feel natural
- Transitions on expensive properties (jerky animations)
- No React support
- Size (additional dependencies besides React or no tree shaking)
- Not customizable, or too customizable (no sensible defaults)
- Doing too much

## Accessibility

It is recommended to have a tap/click area of at least 48x48 pixels. Therefore, padding will be added around the icon to create a surface of exactly this size.

Use `hidePadding` to make the button as large as the icon itself. Only do this if you provide a sufficient tap/click area yourself, because a small button is hard to use on touch screens and for people with a motor impairment.

The icon is a native `<button>`, so it works with a keyboard and tells assistive technologies if it is toggled or disabled. Use the `label` property to supply an ARIA label, and `aria-controls` to refer to the `id` of your menu.

The animation is turned off for users who prefer reduced motion.

## Support

The icons are hooks-based, and will work with React 16.8.0 ('the one with hooks') or higher.
