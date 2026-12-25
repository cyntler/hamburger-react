import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as variants from '../src';

const { default: Hamburger, ...named } = variants;

it.each(Object.entries(named))(
  `ignores click, enter and space when %s is disabled`,
  async (_, Variant) => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<Variant disabled onToggle={onToggle} />);
    const burger = screen.getByRole('button');

    await user.click(burger);
    await user.tab();
    await user.keyboard('{Enter} ');

    expect(onToggle).not.toHaveBeenCalled();
    expect(burger).toBeDisabled();
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(burger).toHaveStyle({ cursor: 'not-allowed' });
  },
);

it(`is enabled by default`, async () => {
  const onToggle = vi.fn();
  render(<Hamburger onToggle={onToggle} />);

  await userEvent.click(screen.getByRole('button'));

  expect(onToggle).toHaveBeenCalledWith(true);
  expect(screen.getByRole('button')).toBeEnabled();
  expect(screen.getByRole('button')).toHaveStyle({ cursor: 'pointer' });
});
