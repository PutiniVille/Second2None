
import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input: React.FC<InputProps> = (props) => {
  return (
    <input
      {...props}
      className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500 transition"
    />
  );
};
