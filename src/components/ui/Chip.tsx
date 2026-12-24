import React from 'react';
import { cn } from '@/lib/utils';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Chip({ children, className, ...props }: ChipProps) {
  return (
    <div className={cn('chip', className)} {...props}>
      {children}
    </div>
  );
}
