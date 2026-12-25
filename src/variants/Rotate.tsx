import { Burger } from '../Burger.js';
import React, { FunctionComponent } from 'react';
import { CommonBurgerProps } from '../types.js';

export const Rotate = ((props) => (
  <Burger
    {...props}
    lines={2}
    render={(o) => (
      <div
        {...o.buttonProps}
        data-testid="rotate"
        style={{
          ...o.burgerStyles,
          transform: `${
            o.isToggled ? `rotateY(${180 * (o.isLeft ? -1 : 1)}deg)` : 'none'
          }`,
        }}
      >
        <div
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
        <div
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
      </div>
    )}
  />
)) as FunctionComponent<CommonBurgerProps>;
