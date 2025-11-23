import React from 'react';
import { cn } from '@gati/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'default', className, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-neutral-100 text-neutral-900',
      success: 'bg-gati-antique text-gati-dark',
      warning: 'bg-yellow-50 text-yellow-800',
      error: 'bg-red-50 text-red-800',
      info: 'bg-blue-50 text-blue-800',
    };
    
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-8 py-4 text-caption font-medium rounded-md',
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
