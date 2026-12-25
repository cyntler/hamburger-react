import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import * as variants from '../src';

const { default: Hamburger, ...named } = variants;

it.each(Object.entries(named))(
  `ignores click, enter and space when %s is disabled`,
  (name, Variant) => {
    const onToggle = vi.fn();
    render(<Variant disabled onToggle={onToggle} />);
    const burger = screen.getByTestId(name.toLowerCase());

    fireEvent.click(burger);
    fireEvent.keyUp(burger, { key: 'Enter' });
    fireEvent.keyUp(burger, { key: ' ' });

    expect(onToggle).not.toHaveBeenCalled();
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(burger).toHaveAttribute('aria-disabled', 'true');
    expect(burger).toHaveStyle({ cursor: 'not-allowed' });
  },
);

it(`is enabled by default`, () => {
  const onToggle = vi.fn();
  render(<Hamburger onToggle={onToggle} />);

  fireEvent.click(screen.getByTestId('tilt'));

  expect(onToggle).toHaveBeenCalledWith(true);
  expect(screen.getByTestId('tilt')).not.toHaveAttribute('aria-disabled');
  expect(screen.getByTestId('tilt')).toHaveStyle({ cursor: 'pointer' });
});
