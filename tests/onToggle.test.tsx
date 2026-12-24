import React from 'react';
import Hamburger from '../src';
import { fireEvent, render, screen } from '@testing-library/react';

it(`fires the callback with correct arguments`, () => {
  const onToggle = vi.fn();
  render(<Hamburger onToggle={onToggle} />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(onToggle).toHaveBeenCalledWith(true);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(onToggle).toHaveBeenCalledWith(false);
});

it(`fires when state value and action are provided`, () => {
  const onToggle = vi.fn();
  render(<Hamburger toggled={true} toggle={vi.fn()} onToggle={onToggle} />);

  fireEvent.click(screen.getByTestId('tilt'));
  expect(onToggle).toHaveBeenCalledWith(false);
});
