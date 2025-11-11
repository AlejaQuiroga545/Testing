'use client';

import React from 'react';

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  disabled = false,
  type = 'button',
  ...aria
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 rounded-md border focus:outline-none focus:ring"
      style={{
        backgroundColor: disabled ? '#ccc' : '#9C7BF6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '10px 20px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: '16px',
      }}
      {...aria}
    >
      {label}
    </button>
  );
};

export default Button;