import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[#111216] text-white hover:bg-[#2D4EFF] dark:bg-[#F5F5F7] dark:text-[#111216] dark:hover:bg-[#2D4EFF] dark:hover:text-white',
        primary: 'bg-[#2D4EFF] text-white hover:bg-[#1E3CE0] shadow-soft',
        outline: 'border border-border bg-white/80 dark:bg-[#12141A]/80 text-foreground hover:border-[#2D4EFF]/50',
        ghost: 'hover:bg-black/[0.05] dark:hover:bg-white/[0.07] text-foreground',
      },
      size: {
        default: 'h-10 px-5',
        sm: 'h-8 px-3.5 text-xs',
        lg: 'h-12 px-7 text-[15px]',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
));
Button.displayName = 'Button';

export { Button, buttonVariants };
