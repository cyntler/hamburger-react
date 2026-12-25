import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Twirl: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Twirl(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        render={(o) => (
          <button
            {...o.buttonProps}
            data-testid="twirl"
            style={{
              ...o.burgerStyles,
              transform: `${
                o.isToggled ? `rotate(${90 * (o.isLeft ? -1 : 1)}deg)` : 'none'
              }`,
            }}
          >
            <span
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
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset}px`,
                  transition: `${o.time / 2}s ${o.easing} ${
                    o.isToggled ? `${o.time / 2}s` : '0s'
                  }`,
                  transform: `${
                    o.isToggled
                      ? `rotate(${45 * (o.isLeft ? 1 : -1)}deg)`
                      : 'none'
                  }`,
                }}
              />
            </span>
            <span
              style={{
                ...o.wrapStyles,
                transition: `${o.time / 2}s ${o.easing}`,
                opacity: `${o.isToggled ? '0' : '1'}`,
              }}
            >
              <span
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset + o.barHeight + o.margin}px`,
                  transition: `${o.time / 2}s ${o.easing}`,
                }}
              />
            </span>
            <span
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
                style={{
                  ...o.barStyles,
                  top: `${o.topOffset + o.barHeight * 2 + o.margin * 2}px`,
                  transition: `${o.time / 2}s ${o.easing} ${
                    o.isToggled ? `${o.time / 2}s` : '0s'
                  }`,
                  transform: `${
                    o.isToggled
                      ? `rotate(${45 * (o.isLeft ? -1 : 1)}deg)`
                      : 'none'
                  }`,
                }}
              />
            </span>
          </button>
        )}
      />
    );
  },
);
