import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Squash: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Squash(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        render={(o) => (
          <button {...o.buttonProps} data-testid="squash">
            <span
              data-testid="bar-wrap-one"
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing} ${
                  o.isToggled ? '0s' : `${o.time / 2}s`
                }`,
                transform: `${
                  o.isToggled
                    ? `translateY(${o.barHeight + o.margin}px)`
                    : 'none'
                }`,
              }}
            >
              <span
                data-testid="bar-one"
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset}px`,
                  transition: `${o.time / 2}s ${o.easing} ${
                    o.isToggled ? `${o.time / 2}s` : '0s'
                  }`,
                  transform: `${o.isToggled ? `rotate(45deg)` : 'none'}`,
                }}
              />
            </span>

            <span
              data-testid="bar-wrap-two"
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing}`,
                opacity: `${o.isToggled ? '0' : '1'}`,
              }}
            >
              <span
                data-testid="bar-two"
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset + o.barHeight + o.margin}px`,
                  transition: `${o.time / 2}s ${o.easing}`,
                }}
              />
            </span>

            <span
              data-testid="bar-wrap-three"
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing} ${
                  o.isToggled ? '0s' : `${o.time / 2}s`
                }`,
                transform: `${
                  o.isToggled
                    ? `translateY(-${o.barHeight + o.margin}px)`
                    : 'none'
                }`,
              }}
            >
              <span
                data-testid="bar-three"
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset + o.barHeight * 2 + o.margin * 2}px`,
                  transition: `${o.time / 2}s ${o.easing} ${
                    o.isToggled ? `${o.time / 2}s` : '0s'
                  }`,
                  transform: `${o.isToggled ? `rotate(-45deg)` : 'none'}`,
                }}
              />
            </span>
          </button>
        )}
      />
    );
  },
);
