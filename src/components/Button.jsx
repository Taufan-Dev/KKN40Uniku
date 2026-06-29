import React from 'react';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const baseStyle = "px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-lg hover:shadow-brand-500/40",
    secondary: "bg-white text-brand-700 border-2 border-brand-600 hover:bg-brand-50 shadow-md",
    outline: "border-2 border-gray-300 text-gray-700 hover:border-brand-600 hover:text-brand-600"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
