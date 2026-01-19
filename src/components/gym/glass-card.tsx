'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  neon?: boolean;
}

export function GlassCard({ children, className, hover = false, neon = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card rounded-xl p-6 transition-all duration-300',
        hover && 'glass-card-hover cursor-pointer',
        neon && 'neon-border',
        className
      )}
    >
      {children}
    </div>
  );
}