'use client';

import { ReactNode } from 'react';
import { Heart, Dumbbell, Target, Flower, TreePine, GlassWater } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';

interface FacilityCardProps {
  name: string;
  description: string;
  icon: string;
  image?: string;
  className?: string;
}

const iconMap = {
  Heart,
  Dumbbell,
  Target,
  Flower,
  TreePine,
  GlassWater,
};

export function FacilityCard({ name, description, icon, image, className }: FacilityCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Heart;

  return (
    <GlassCard className={cn('glass-card-hover text-center space-y-4', className)}>
      <div className="flex justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <IconComponent className="w-8 h-8 text-primary" />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-foreground">{name}</h3>
      
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
      
      {image && (
        <div className="relative h-44 md:h-56 rounded-lg overflow-hidden bg-muted/20">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
          <div className="absolute left-4 bottom-4 text-left">
            <h4 className="text-sm font-semibold text-white">{name}</h4>
          </div>
        </div>
      )}
    </GlassCard>
  );
}