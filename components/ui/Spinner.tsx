
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div
      className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-400"
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};
