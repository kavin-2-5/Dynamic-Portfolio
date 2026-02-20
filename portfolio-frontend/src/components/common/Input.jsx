import React from 'react';

export function Input({
  label,
  error,
  fullWidth = false,
  className = '',
  ...props
}) {
  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        className={`
          px-3 py-2 bg-white border shadow-sm border-gray-300 placeholder-gray-400 
          focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 
          rounded-md w-full ${className} ${error ? 'border-red-500' : ''}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function TextArea({
  label,
  error,
  fullWidth = false,
  className = '',
  ...props
}) {
  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        className={`
          px-3 py-2 bg-white border shadow-sm border-gray-300 placeholder-gray-400 
          focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 
          rounded-md w-full ${className} ${error ? 'border-red-500' : ''}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

// Also export Input as default for backward compatibility
export default Input;
