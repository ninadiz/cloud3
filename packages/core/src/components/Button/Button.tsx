import { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { buttonVariants } from '../../theme/variants/Button.variants';
import { ButtonProps } from './Button.types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(buttonVariants({ variant, size }), className)}
        disabled={disabled ?? loading}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
