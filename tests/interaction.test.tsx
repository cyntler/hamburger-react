import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Hamburger from '../src';

it(`animates on click, enter and space`, () => {
  render(<Hamburger />);
  expect(screen.getByTestId('bar-two')).toHaveStyle({ transform: 'none' });

  fireEvent.click(screen.getByTestId('tilt'));
  expect(screen.getByTestId('bar-two')).toHaveStyle({ transform: 'scaleX(0)' });

  fireEvent.keyUp(screen.getByTestId('tilt'), { key: 'Enter' });
  expect(screen.getByTestId('bar-two')).toHaveStyle({ transform: 'none' });

  fireEvent.keyUp(screen.getByTestId('tilt'), { key: ' ' });
  expect(screen.getByTestId('bar-two')).toHaveStyle({ transform: 'scaleX(0)' });
});

it(`doesn't scroll the page when pressing space`, () => {
  render(<Hamburger />);
  const burger = screen.getByTestId('tilt');

  // `fireEvent` returns `false` when the default action is prevented.
  expect(fireEvent.keyDown(burger, { key: ' ' })).toBe(false);
  expect(fireEvent.keyDown(burger, { key: 'Tab' })).toBe(true);
});
