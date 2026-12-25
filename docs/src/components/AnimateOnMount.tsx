import { useState } from 'react';
import Hamburger from '../../../src';

export const AnimateOnMount = () => {
  const [run, setRun] = useState(0);

  return (
    <div className="flex items-center">
      <button
        type="button"
        className="cursor-pointer mr-2 sm:mr-4 px-3 py-1 text-sm font-medium rounded-sm border border-purple-600 hover:bg-purple-600 transition-colors duration-300"
        onClick={() => setRun(run + 1)}
      >
        Replay
      </button>
      <Hamburger
        key={run}
        label="Hamburger icon"
        size={32}
        toggled
        animateOnMount
      />
    </div>
  );
};
