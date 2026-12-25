import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Tilt: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Tilt(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        render={(o) => (
          <button
            {...o.buttonProps}
            data-testid="tilt"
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
                transform: `${o.isToggled ? 'scaleX(0)' : 'none'}`,
              }}
            />

            <span
              data-testid="bar-three"
              style={{
                ...o.barStyles,
                top: `${o.topOffset + o.barHeight * 2 + o.margin * 2}px`,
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
