import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Slant: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Slant(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        lines={2}
        render={(o) => (
          <button
            {...o.buttonProps}
            data-testid="slant"
            style={{
              ...o.burgerStyles,
              transform: `${
                o.isToggled ? `rotate(${90 * (o.isLeft ? -1 : 1)}deg)` : 'none'
              }`,
            }}
          >
            <span
              data-testid="bar-one"
              style={{
                ...o.barStyles,
                top: `${o.topOffset}px`,
                transition: `${o.time}s ${o.easing}`,
                transform: `${
                  o.isToggled
                    ? `rotate(${45 * (o.isLeft ? -1 : 1)}deg) translate(${
                        o.move * (o.isLeft ? -1 : 1)
                      }px, ${o.move}px)`
                    : 'none'
                }`,
              }}
            />

            <span
              data-testid="bar-two"
              style={{
                ...o.barStyles,
                top: `${o.topOffset + o.barHeight + o.margin}px`,
                transition: `${o.time}s ${o.easing}`,
                transform: `${
                  o.isToggled
                    ? `rotate(${45 * (o.isLeft ? 1 : -1)}deg) translate(${
                        o.move * (o.isLeft ? -1 : 1)
                      }px, ${o.move * -1}px)`
                    : 'none'
                }`,
              }}
            />
          </button>
        )}
      />
    );
  },
);
