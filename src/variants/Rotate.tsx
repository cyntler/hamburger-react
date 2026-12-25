import { Burger } from '../Burger.js';
import React from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Rotate: BurgerVariantComponent = /* @__PURE__ */ React.forwardRef(
  function Rotate(props, ref) {
    return (
      <Burger
        {...props}
        buttonRef={ref}
        lines={2}
        render={(o) => (
          <button
            {...o.buttonProps}
            data-testid="rotate"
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
