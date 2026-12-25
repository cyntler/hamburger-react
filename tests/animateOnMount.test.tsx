import React from 'react';
import { render } from '@testing-library/react';
import { Burger } from '../src/Burger';
import { CommonBurgerProps } from '../src';

const getRenderedStates = (props: CommonBurgerProps) => {
  const states: boolean[] = [];

  render(
    <Burger
      {...props}
      render={(o) => {
        states.push(o.isToggled);
        return null;
      }}
    />,
  );

  return states;
};

it(`starts from the opposite state and settles after mounting`, () => {
  const toggled = getRenderedStates({ toggled: true, animateOnMount: true });
  expect(toggled[0]).toBe(false);
  expect(toggled[toggled.length - 1]).toBe(true);

  const untoggled = getRenderedStates({ toggled: false, animateOnMount: true });
  expect(untoggled[0]).toBe(true);
  expect(untoggled[untoggled.length - 1]).toBe(false);
});

it(`keeps the given state on mount by default`, () => {
  expect(new Set(getRenderedStates({ toggled: true }))).toEqual(
    new Set([true]),
  );
});
