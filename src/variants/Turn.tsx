import { Burger } from '../Burger.js';
import React, { FunctionComponent } from 'react';
import { BurgerVariantComponent } from '../types.js';

export const Turn: BurgerVariantComponent = (props) => (
  <Burger
    {...props}
    render={(o) => (
      <div
        className="hamburger-react"
        aria-label={o.label}
        aria-expanded={o.isToggled}
        data-testid="turn"
        onClick={props.disabled ? undefined : o.handler}
        onKeyUp={
          props.disabled ? undefined : (e) => e.key === 'Enter' && o.handler()
        }
        role="button"
        style={o.burgerStyles}
        tabIndex={0}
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
            transition: `${o.time / 2}s ${o.easing}`,
            transform: `${o.isToggled ? 'scaleX(0)' : 'none'}`,
          }}
        />

        <div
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
      </div>
    )}
  />
);
