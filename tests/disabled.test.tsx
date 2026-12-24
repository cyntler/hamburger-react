import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import * as variants from '../src';

const { default: Hamburger, ...named } = variants;

it.each(Object.entries(named))(
  `ignores click and enter when %s is disabled`,
  (name, Variant) => {
    const onToggle = jest.fn();
    render(<Variant disabled onToggle={onToggle} />);
    const burger = screen.getByTestId(name.toLowerCase());

    fireEvent.click(burger);
    fireEvent.keyUp(burger, { key: 'Enter' });

    expect(onToggle).not.toHaveBeenCalled();
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(burger).toHaveStyle({ cursor: 'not-allowed' });
  },
);

it(`is enabled by default`, () => {
  const onToggle = jest.fn();
  render(<Hamburger onToggle={onToggle} />);

  fireEvent.click(screen.getByTestId('tilt'));

  expect(onToggle).toHaveBeenCalledWith(true);
  expect(screen.getByTestId('tilt')).toHaveStyle({ cursor: 'pointer' });
});
