import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hamburger from '../src';

it(`animates on click, enter and space`, async () => {
  const user = userEvent.setup();
  render(<Hamburger />);
  const bar = screen.getByTestId('bar-two');
  expect(bar).toHaveStyle({ transform: 'none' });

  await user.click(screen.getByRole('button'));
  expect(bar).toHaveStyle({ transform: 'scaleX(0)' });

  await user.keyboard('{Enter}');
  expect(bar).toHaveStyle({ transform: 'none' });

  await user.keyboard(' ');
  expect(bar).toHaveStyle({ transform: 'scaleX(0)' });
});
