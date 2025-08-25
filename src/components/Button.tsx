import React from "react";
// import { cn } from "@/lib/utils"; // helper for class merging (optional)

// Define allowed props
export interface ButtonProps {
  label: string;
  variant: "primary" | "secondary" | "danger";
  size: "sm" | "md" | "lg";
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;

}

// Default button styles
const baseStyles =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 cursor-pointer";

// Variants (colors)
const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
  secondary:
    "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
};

// Sizes
const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1 text-sm mx-1",
  md: "px-4 py-2 text-base mx-2" ,
  lg: "px-6 py-3 text-lg mx-3",
};

// Button component
export const Button: React.FC<ButtonProps> = (props: ButtonProps) => {
  return (
    <button
      className={
        `${baseStyles}
        ${variantStyles[props.variant]}
        ${sizeStyles[props.size]}
        ${props.className}
      `}
      onClick={props.onClick}
      
    >
      {props.startIcon && <span className="mr-2">{props.startIcon}</span>}
      {props.label}
      {props.endIcon && <span className="ml-2">{props.endIcon}</span>}
    </button>
  );
};
