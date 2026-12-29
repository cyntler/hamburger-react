import {
  ButtonHTMLAttributes,
  CSSProperties,
  ForwardRefExoticComponent,
  ReactNode,
  Ref,
  RefAttributes,
} from 'react';

type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'color' | 'onToggle'
>;

/** Other props, such as `id` or `aria-controls`, are passed to the button. */
export interface CommonBurgerProps extends ButtonProps {
  /** The color of the icon bars, accepts any CSS-parsable argument. */
  color?: string;
  /** The animation direction of the icon, left or right. */
  direction?: 'left' | 'right';
  /** The vertical distance between the lines. Small (sm), medium (md) or large (lg). */
  distance?: 'sm' | 'md' | 'lg';
  /** The duration of the animation. Can be set to zero if no animation is desired. */
  duration?: number;
  /** A valid `transition-timing-function` CSS value, for example 'ease-out'. */
  easing?: string;
  /** Hides the default browser focus style. Only use this if you provide your own. */
  hideOutline?: boolean;
  /**
   * Removes the padding around the icon, so the button is as large as the icon (the `size` prop) instead of 48x48 pixels.
   * Only use this if you provide a sufficient tap/click area yourself.
   */
  hidePadding?: boolean;
  /** An ARIA label to improve accessibility. */
  label?: string;
  /**
   * The thickness (not the length) of the icon bars in pixels. Based on the `size` prop by default.
   * Limited to at least 1 and at most what fits in the icon.
   */
  lineWidth?: number;
  /** A callback which receives a single boolean argument, indicating if the icon is toggled. */
  onToggle?: (toggled: boolean) => any;
  /** Specifies if the icon bars should be rounded. */
  rounded?: boolean;
  /** A number between 12 and 48, which sets the size of the icon. */
  size?: number;
  /** A function which receives the new state, for example a React state setter. Has to be used together with a state value (the `toggled` prop). */
  toggle?: (toggled: boolean) => void;
  /** A way to provide your own state value. Can be used together with a state action (the `toggle` prop). */
  toggled?: boolean;
  /** Specifies if the hamburger should be disabled. */
  disabled?: boolean;
  /** Specifies if the hamburger should run animation when mounted. */
  animateOnMount?: boolean;
}

export interface RenderOptions {
  barHeight: number;
  barStyles: CSSProperties;
  burgerStyles: CSSProperties;
  /** The attributes and event handlers of the element that acts as the button. */
  buttonProps: ButtonHTMLAttributes<HTMLButtonElement> &
    RefAttributes<HTMLButtonElement>;
  isLeft: boolean;
  isToggled: boolean;
  margin: number;
  move: number;
  time: number;
  easing: string;
  topOffset: number;
  width: number;
  /** The styles of an element that wraps a bar. */
  wrapStyles: CSSProperties;
}

export interface BurgerProps extends CommonBurgerProps {
  render: (o: RenderOptions) => ReactNode;
  lines?: number;
  buttonRef?: Ref<HTMLButtonElement>;
}

export type BurgerVariantComponent = ForwardRefExoticComponent<
  CommonBurgerProps & RefAttributes<HTMLButtonElement>
>;
