import React from 'react';
import Hamburger, { Cross } from '../src';
import { render, screen } from '@testing-library/react';

it(`has an area of 48x48 pixels by default`, () => {
  render(<Hamburger size={24} />);

  expect(screen.getByTestId('tilt')).toHaveStyle({
    height: '48px',
    width: '48px',
  });
  expect(screen.getByTestId('bar-one')).toHaveStyle({ left: '12px' });
});

it(`makes the button as large as the icon`, () => {
  render(<Hamburger hidePadding />);

  expect(screen.getByTestId('tilt')).toHaveStyle({
    height: '32px',
    width: '32px',
  });
  expect(screen.getByTestId('bar-one')).toHaveStyle({
    left: '0px',
    top: '5px',
    width: '32px',
  });
});

it(`centers the bars vertically in combination with a custom size`, () => {
  render(<Cross hidePadding size={24} />);

  // Two bars of 2px with a margin of 7px, in an area of 24px.
  expect(screen.getByTestId('bar-one')).toHaveStyle({ top: '7px' });
  expect(screen.getByTestId('bar-two')).toHaveStyle({ top: '16px' });
});

it(`respects the size limits`, () => {
  const { rerender } = render(<Hamburger hidePadding size={4} />);
  expect(screen.getByTestId('tilt')).toHaveStyle({ width: '12px' });

  rerender(<Hamburger hidePadding size={100} />);
  expect(screen.getByTestId('tilt')).toHaveStyle({ width: '48px' });
});
