import React from 'react';
import { act, render, screen } from '@testing-library/react';
import Hamburger from '../src';

afterEach(() => {
  vi.unstubAllGlobals();
});

it(`follows the reduced motion setting of the user`, () => {
  const query = Object.assign(new EventTarget(), { matches: true });
  vi.stubGlobal('matchMedia', () => query);
  render(<Hamburger duration={0.8} />);
  const bar = screen.getByTestId('bar-one');

  expect(bar.style.transition).not.toContain('0.8s');

  act(() => {
    query.matches = false;
    query.dispatchEvent(new Event('change'));
  });

  expect(bar.style.transition).toContain('0.8s');
});
