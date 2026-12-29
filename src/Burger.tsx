// Node.js can't detect the named exports of older React versions, so use the
// default export for the hooks.
import React, { CSSProperties, FunctionComponent } from 'react';
import { BurgerProps, RenderOptions } from './types.js';
import { useReducedMotion } from './useReducedMotion.js';

const AREA = 48;

const wrapStyles: CSSProperties = {
  left: 0,
  position: 'absolute',
  top: 0,
  width: '100%',
};

export const Burger: FunctionComponent<BurgerProps> = ({
  color = 'currentColor',
  direction = 'left',
  distance = 'md',
  duration = 0.4,
  easing = 'cubic-bezier(0, 0, 0, 1)',
  hideOutline = false,
  hidePadding = false,
  label,
  lineWidth,
  lines = 3,
  onToggle,
  render,
  rounded = false,
  size = 32,
  toggle,
  toggled,
  disabled = false,
  animateOnMount = false,
  buttonRef,
  className,
  onClick,
  style,
  ...rest
}) => {
  const [toggledInternal, toggleInternal] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const reducedMotion = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const width = Math.max(12, Math.min(AREA, size));
  const area = hidePadding ? width : AREA;
  const room = Math.round((area - width) / 2);

  const space = distance === 'lg' ? 0.25 : distance === 'sm' ? 0.75 : 0.5;
  const marginRaw = width / (lines * (space + (lines === 3 ? 1 : 1.25)));
  const margin = Math.round(marginRaw);

  const barHeightRaw = width / 12;
  const barHeightMax = Math.floor((width - margin * (lines - 1)) / lines);
  const barHeight =
    lineWidth === undefined
      ? Math.round(barHeightRaw)
      : Math.max(1, Math.min(barHeightMax, lineWidth));

  const height = barHeight * lines + margin * (lines - 1);
  const topOffset = Math.round((area - height) / 2);

  const translate =
    lines === 3
      ? distance === 'lg'
        ? 4.0425
        : distance === 'sm'
          ? 5.1625
          : 4.6325
      : distance === 'lg'
        ? 6.7875
        : distance === 'sm'
          ? 8.4875
          : 7.6675;
  const deviation =
    (barHeightRaw - barHeight + (marginRaw - margin)) / (lines === 3 ? 1 : 2);
  const moveRaw =
    lineWidth === undefined
      ? width / translate - deviation / (4 / 3)
      : (barHeight + margin) / (Math.SQRT2 * (lines === 3 ? 1 : 2));
  const move = parseFloat(moveRaw.toFixed(2));
  const time = reducedMotion ? 0 : Math.max(0, duration);

  const burgerStyles: CSSProperties = {
    WebkitTapHighlightColor: 'transparent',
    appearance: 'none',
    background: 'none',
    border: 0,
    boxSizing: 'border-box',
    color: 'inherit',
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'block',
    height: `${area}px`,
    margin: 0,
    padding: 0,
    position: 'relative',
    transition: `${time}s ${easing}`,
    userSelect: 'none',
    width: `${area}px`,
    ...(hideOutline && { outline: 'none' }),
    ...style,
  };

  const barStyles: CSSProperties = {
    background: color,
    height: `${barHeight}px`,
    left: `${room}px`,
    position: 'absolute',
    width: `${width}px`,
  };

  if (rounded) {
    barStyles['borderRadius'] = '9em';
  }

  const toggleFunction = toggle || toggleInternal;

  const getIsToggled = () => {
    const isToggled = toggled !== undefined ? toggled : toggledInternal;
    return animateOnMount && !mounted ? !isToggled : isToggled;
  };

  const isToggled = getIsToggled();

  const buttonProps: RenderOptions['buttonProps'] = {
    type: 'button',
    'aria-label': label,
    ...rest,
    'aria-expanded': isToggled,
    className: `hamburger-react${className ? ` ${className}` : ''}`,
    disabled,
    onClick: (event) => {
      if (onClick) onClick(event);
      if (event.defaultPrevented) return;

      toggleFunction(!isToggled);

      if (typeof onToggle === 'function') onToggle(!isToggled);
    },
    ref: buttonRef,
    style: burgerStyles,
  };

  return render({
    barHeight,
    barStyles,
    burgerStyles,
    buttonProps,
    easing,
    isLeft: direction === 'left',
    isToggled,
    margin,
    move,
    time,
    topOffset,
    width,
    wrapStyles,
  });
};
