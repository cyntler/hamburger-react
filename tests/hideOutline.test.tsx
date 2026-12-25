import React from 'react';
import Hamburger from '../src';
import { render, screen } from '@testing-library/react';

it(`can be hidden`, () => {
  render(<Hamburger hideOutline />);

  expect(screen.getByTestId('tilt')).toHaveStyle({ outlineStyle: 'none' });
});

it(`is visible by default`, () => {
  render(<Hamburger />);

  expect(screen.getByTestId('tilt').style.outline).toBe('');
});
