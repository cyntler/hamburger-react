import React from 'react';
import Hamburger, { Cross, Squash } from '../src';
import { render, screen } from '@testing-library/react';

const getMove = (transform: string) =>
  parseFloat(transform.match(/translate\((-?[\d.]+)px/)![1]);

it(`is based on the size by default`, () => {
  render(<Hamburger size={24} toggled />);

  expect(screen.getByTestId('bar-one')).toHaveStyle({
    height: '2px',
    transform: 'rotate(-45deg) translate(-4.93px, 4.93px)',
  });
});

it(`sets the thickness, but not the length`, () => {
  render(<Hamburger size={24} lineWidth={3} />);

  // Three bars of 3px with margins of 5px, in an area of 48px.
  expect(screen.getByTestId('bar-one')).toHaveStyle({
    height: '3px',
    top: '15px',
    width: '24px',
  });
  expect(screen.getByTestId('bar-two')).toHaveStyle({ top: '23px' });
  expect(screen.getByTestId('bar-three')).toHaveStyle({ top: '31px' });
});

it.each([
  [Hamburger, 'bar-three', 1],
  [Cross, 'bar-two', 0.5],
])(`moves the outer bars to the center when toggled`, (Icon, last, half) => {
  render(<Icon toggled lineWidth={5} />);
  const first = screen.getByTestId('bar-one');
  const top = parseFloat(first.style.top);
  const distance = parseFloat(screen.getByTestId(last).style.top) - top;

  // The move is diagonal, so it's the hypotenuse of the vertical distance.
  const vertical = Math.abs(getMove(first.style.transform)) * Math.SQRT2;
  expect(vertical).toBeCloseTo(distance / 2, 1);
  expect(distance).toBeCloseTo((5 + (half === 1 ? 7 : 9)) * 2 * half);
});

it(`moves the bars of complex burgers to the center`, () => {
  render(<Squash toggled lineWidth={5} />);

  expect(screen.getByTestId('bar-wrap-one')).toHaveStyle({
    transform: 'translateY(12px)',
  });
});

it(`is limited to what fits in the icon`, () => {
  const { rerender } = render(<Hamburger lineWidth={0} />);
  expect(screen.getByTestId('bar-one')).toHaveStyle({ height: '1px' });

  // Two margins of 7px leave 18px for three bars.
  rerender(<Hamburger lineWidth={100} />);
  expect(screen.getByTestId('bar-one')).toHaveStyle({ height: '6px' });
});

it(`works in combination with hidePadding`, () => {
  render(<Hamburger toggled hidePadding size={40} lineWidth={5} />);

  // Three bars of 5px with margins of 9px, in an area of 40px.
  expect(screen.getByTestId('tilt')).toHaveStyle({
    height: '40px',
    transform: 'rotate(-90deg)',
    width: '40px',
  });
  expect(screen.getByTestId('bar-one')).toHaveStyle({
    height: '5px',
    left: '0px',
    top: '4px',
    transform: 'rotate(-45deg) translate(-9.9px, 9.9px)',
  });
});
