
import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ children, ...props }) => {
  return (
    <select
      {...props}
      className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500 transition"
    >
      {children}
    </select>
  );
};
