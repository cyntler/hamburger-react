import { Burger } from '../Burger.js';
import React, { FunctionComponent } from 'react';
import { CommonBurgerProps } from '../types.js';

export const Cross = ((props) => (
  <Burger
    {...props}
    lines={2}
    render={(o) => (
      <div
        className="hamburger-react"
        aria-label={o.label}
        aria-expanded={o.isToggled}
        data-testid="cross"
        onClick={props.disabled ? undefined : o.handler}
        onKeyUp={
          props.disabled ? undefined : (e) => e.key === 'Enter' && o.handler()
        }
        role="button"
        style={o.burgerStyles}
        tabIndex={0}
      >
        <div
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
        <div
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
      </div>
    )}
  />
)) as FunctionComponent<CommonBurgerProps>;
