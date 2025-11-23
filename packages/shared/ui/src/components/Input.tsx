import React from 'react';
import { cn } from '@gati/utils';
import { Search } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ icon, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <div className="relative">
          {icon && (
            <div className="absolute left-12 top-1/2 -translate-y-1/2 text-neutral-600">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full px-16 py-12 text-body-sm bg-white border border-line rounded-input transition-all duration-200',
              'placeholder:text-neutral-600',
              'focus:outline-none focus:ring-2 focus:ring-gati-primary focus:border-transparent',
              'disabled:bg-neutral-50 disabled:cursor-not-allowed',
              error && 'border-red-500 focus:ring-red-500',
              icon && 'pl-40',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-8 text-caption text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

// SearchInput variant
export interface SearchInputProps extends Omit<InputProps, 'icon'> {}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (props, ref) => {
    return <Input ref={ref} icon={<Search size={18} />} {...props} />;
  }
);

SearchInput.displayName = 'SearchInput';
