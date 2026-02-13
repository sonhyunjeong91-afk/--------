import React from 'react';

/**
 * SafeButton
 * A large, high-contrast button designed for senior users.
 * 
 * variations:
 * - 'primary': Green (default) - for main actions like 'Save', 'Go'.
 * - 'secondary': Orange - for emphasized but non-critical actions.
 * - 'neutral': Gray - for 'Cancel', 'Back'.
 */
function SafeButton({ onClick, children, variant = 'primary', className = '', ...props }) {
    const baseStyle = "w-full md:w-auto py-5 px-10 rounded-2xl font-bold text-xl md:text-2xl shadow-button transition-transform duration-200 active:scale-95 flex items-center justify-center gap-3";

    const variants = {
        primary: "bg-[#4A6741] hover:bg-[#3D5535] text-white",
        secondary: "bg-[#E68A5C] hover:bg-[#D47A4D] text-white",
        neutral: "bg-white border-2 border-gray-300 text-gray-600 hover:bg-gray-50",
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

export default SafeButton;
