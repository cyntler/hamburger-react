import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as variants from '../src';

const { default: Hamburger, ...named } = variants;

it.each(Object.entries(named))(
  `passes the ref and other props of %s to the button`,
  (_, Variant) => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Variant
        ref={ref}
        id="toggle"
        aria-controls="menu"
        className="custom"
        style={{ margin: '4px' }}
      />,
    );
    const button = screen.getByRole('button');

    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('id', 'toggle');
    expect(button).toHaveAttribute('aria-controls', 'menu');
    expect(button).toHaveClass('hamburger-react', 'custom');
    expect(button).toHaveStyle({ margin: '4px', position: 'relative' });
  },
);

it(`calls a custom click handler before toggling`, async () => {
  const calls: string[] = [];
  render(
    <Hamburger
      onClick={() => calls.push('click')}
      onToggle={() => calls.push('toggle')}
    />,
  );

  await userEvent.click(screen.getByRole('button'));

  expect(calls).toEqual(['click', 'toggle']);
});

it(`doesn't toggle when a custom click handler prevents it`, async () => {
  const onToggle = vi.fn();
  render(<Hamburger onClick={(e) => e.preventDefault()} onToggle={onToggle} />);

  await userEvent.click(screen.getByRole('button'));

  expect(onToggle).not.toHaveBeenCalled();
});
