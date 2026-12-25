import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Sling: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Sling(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        render={(o) => (
          <button
            {...o.buttonProps}
            data-testid="sling"
            style={{
              ...o.burgerStyles,
              transform: `${
                o.isToggled
                  ? `rotateY(${180 * (o.isLeft ? -1 : 1)}deg)`
                  : 'none'
              }`,
            }}
          >
            <span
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
              style={{
                ...o.barStyles,
                top: `${o.topOffset + o.barHeight + o.margin}px`,
                transition: `${o.time}s ${o.easing}`,
                transform: `${
                  o.isToggled
                    ? `scale(0, 1) translate(${
                        o.move * 20 * (o.isLeft ? -1 : 1)
                      }px, 0)`
                    : 'none'
                }`,
              }}
            />

            <span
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
