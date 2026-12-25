import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Squeeze: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Squeeze(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        lines={2}
        render={(o) => (
          <button {...o.buttonProps} data-testid="squeeze">
            <span
              data-testid="bar-wrap-one"
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing} ${
                  o.isToggled ? '0s' : `${o.time / 2}s`
                }`,
                transform: `${
                  o.isToggled
                    ? `translateY(${o.barHeight / 2 + o.margin / 2}px)`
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
              data-testid="bar-wrap-three"
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing} ${
                  o.isToggled ? '0s' : `${o.time / 2}s`
                }`,
                transform: `${
                  o.isToggled
                    ? `translateY(-${o.barHeight / 2 + o.margin / 2}px)`
                    : 'none'
                }`,
              }}
            >
              <span
                data-testid="bar-three"
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset + o.barHeight + o.margin}px`,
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
