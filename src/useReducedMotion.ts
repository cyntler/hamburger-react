import React from 'react';

/** Tells if the user prefers less motion, according to their system settings. */
export const useReducedMotion = () => {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (!window.matchMedia) return;

    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();

    // Safari 13 and older don't support `addEventListener` here.
    if (!query.addEventListener) return;

    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
};
