import React from 'react';
import Hamburger from '../src';
import { fireEvent, render, screen } from '@testing-library/react';

it(`fires the action with correct arguments`, () => {
  const toggle = vi.fn();
  render(<Hamburger toggled={false} toggle={toggle} />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(toggle).toHaveBeenCalledWith(true);
});

it(`accepts a React state setter`, () => {
  const Menu = () => {
    const [isOpen, setOpen] = React.useState(false);
    return <Hamburger toggled={isOpen} toggle={setOpen} />;
  };
  render(<Menu />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(screen.getByTestId('tilt')).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(screen.getByTestId('tilt'));
  expect(screen.getByTestId('tilt')).toHaveAttribute('aria-expanded', 'false');
});

it(`accepts a custom function with a boolean argument`, () => {
  const calls: boolean[] = [];
  const toggle = (next: boolean): void => {
    calls.push(next);
  };
  render(<Hamburger toggled toggle={toggle} />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(calls).toEqual([false]);
});

it(`accepts a custom function without arguments`, () => {
  let count = 0;
  const toggle = (): void => {
    count++;
  };
  render(<Hamburger toggled={false} toggle={toggle} />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(count).toBe(1);
});
