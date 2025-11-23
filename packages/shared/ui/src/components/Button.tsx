import React from 'react';
import { cn } from '@gati/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'subtle' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-input focus:outline-none focus:ring-2 focus:ring-gati-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variantStyles = {
      primary: 'bg-gati-primary text-white hover:bg-gati-dark active:scale-95',
      subtle: 'bg-neutral-50 text-neutral-900 border border-line hover:bg-neutral-100 active:scale-95',
      ghost: 'bg-transparent text-neutral-900 hover:bg-neutral-50 active:scale-95',
    };
    
    const sizeStyles = {
      sm: 'px-12 py-8 text-caption',
      md: 'px-16 py-12 text-body-sm',
      lg: 'px-24 py-16 text-body',
    };
    
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
