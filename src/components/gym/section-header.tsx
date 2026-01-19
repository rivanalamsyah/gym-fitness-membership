'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
  center?: boolean;
  neon?: boolean;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  description, 
  className, 
  center = false,
  neon = false 
}: SectionHeaderProps) {
  return (
    <div className={cn(
      'mb-12 space-y-4',
      center && 'text-center',
      className
    )}>
      {subtitle && (
        <p className={cn(
          'text-sm font-medium uppercase tracking-wider text-primary',
          neon && 'neon-text'
        )}>
          {subtitle}
        </p>
      )}
      <h2 className={cn(
        'text-4xl md:text-5xl font-bold text-foreground',
        neon && 'gradient-text'
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          'text-lg text-muted-foreground max-w-2xl',
          center && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </div>
  );
}