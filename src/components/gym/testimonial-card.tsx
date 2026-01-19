'use client';

import { ReactNode } from 'react';
import { Star } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';

interface TestimonialCardProps {
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  className?: string;
}

export function TestimonialCard({ name, role, rating, comment, date, className }: TestimonialCardProps) {
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'w-4 h-4',
          index < rating ? 'text-primary fill-current' : 'text-muted-foreground'
        )}
      />
    ));
  };

  return (
    <GlassCard className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Photo</span>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{name}</h4>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
        <div className="flex gap-1">
          {renderStars()}
        </div>
      </div>
      
      <p className="text-muted-foreground text-sm leading-relaxed italic">
        "{comment}"
      </p>
      
      <p className="text-xs text-muted-foreground">
        {new Date(date).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </p>
    </GlassCard>
  );
}