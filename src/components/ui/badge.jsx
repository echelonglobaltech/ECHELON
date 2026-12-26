import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-[0.04em] border transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-muted text-foreground border-border',
        primary: 'bg-[#2D4EFF]/10 text-[#2D4EFF] border-[#2D4EFF]/25',
        live: 'bg-[#10B981]/10 text-[#059669] dark:text-[#10B981] border-[#10B981]/25',
        outline: 'bg-transparent text-muted-foreground border-border',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
