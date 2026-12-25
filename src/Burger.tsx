// Node.js can't detect the named exports of older React versions, so use the
// default export for the hooks.
import React, { CSSProperties, FunctionComponent, HTMLAttributes } from 'react';
import { BurgerProps } from './types.js';

const AREA = 48;

export const Burger: FunctionComponent<BurgerProps> = ({
  color = 'currentColor',
  direction = 'left',
  distance = 'md',
  duration = 0.4,
  easing = 'cubic-bezier(0, 0, 0, 1)',
  hideOutline = false,
  label,
  lines = 3,
  onToggle,
  render,
  rounded = false,
  size = 32,
  toggle,
  toggled,
  disabled = false,
  animateOnMount = false,
}) => {
  const [toggledInternal, toggleInternal] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const width = Math.max(12, Math.min(AREA, size));
  const room = Math.round((AREA - width) / 2);

  const barHeightRaw = width / 12;
  const barHeight = Math.round(barHeightRaw);

  const space = distance === 'lg' ? 0.25 : distance === 'sm' ? 0.75 : 0.5;
  const marginRaw = width / (lines * (space + (lines === 3 ? 1 : 1.25)));
  const margin = Math.round(marginRaw);

  const height = barHeight * lines + margin * (lines - 1);
  const topOffset = Math.round((AREA - height) / 2);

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
  const move = parseFloat((width / translate - deviation / (4 / 3)).toFixed(2));
  const time = Math.max(0, duration);

  const burgerStyles: CSSProperties = {
    cursor: disabled ? 'not-allowed' : 'pointer',
    height: `${AREA}px`,
    position: 'relative',
    transition: `${time}s ${easing}`,
    userSelect: 'none',
    width: `${AREA}px`,
  };

  const barStyles: CSSProperties = {
    background: color,
    height: `${barHeight}px`,
    left: `${room}px`,
    position: 'absolute',
    width: `${width}px`,
  };

  if (hideOutline) {
    burgerStyles['outline'] = 'none';
  }

  if (rounded) {
    barStyles['borderRadius'] = '9em';
  }

  const toggleFunction = toggle || toggleInternal;

  const getIsToggled = () => {
    const isToggled = toggled !== undefined ? toggled : toggledInternal;
    return animateOnMount && !mounted ? !isToggled : isToggled;
  };

  const isToggled = getIsToggled();

  const handler = () => {
    toggleFunction(!isToggled);

    if (typeof onToggle === 'function') onToggle(!isToggled);
  };

  const buttonProps: HTMLAttributes<HTMLElement> = {
    className: 'hamburger-react',
    'aria-disabled': disabled || undefined,
    'aria-expanded': isToggled,
    'aria-label': label,
    role: 'button',
    style: burgerStyles,
    tabIndex: 0,
  };

  if (!disabled) {
    buttonProps.onClick = handler;
    buttonProps.onKeyDown = (e) => {
      // Prevent the page from scrolling, like a native button does.
      if (e.key === ' ') e.preventDefault();
    };
    buttonProps.onKeyUp = (e) => {
      if (e.key === 'Enter' || e.key === ' ') handler();
    };
  }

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
  });
};
