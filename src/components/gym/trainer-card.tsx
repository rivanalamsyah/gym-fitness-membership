'use client';

import { ReactNode } from 'react';
import { Award, Calendar, Instagram, Facebook } from 'lucide-react';
import { GlassCard } from './glass-card';
import { GlassButton } from './glass-button';
import { cn } from '@/lib/utils';

interface TrainerCardProps {
  name: string;
  specialty: string;
  experience: string;
  certification: string;
  bio: string;
  achievements: string[];
  social?: {
    instagram?: string;
    facebook?: string;
  };
  className?: string;
}

export function TrainerCard({
  name,
  specialty,
  experience,
  certification,
  bio,
  achievements,
  social,
  className
}: TrainerCardProps) {
  return (
    <GlassCard className={cn('glass-card-hover space-y-4', className)}>
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
          <span className="text-xs text-muted-foreground text-center px-2">Photo</span>
        </div>
        
        <div className="flex-1 space-y-2">
          <h3 className="text-xl font-bold text-foreground">{name}</h3>
          <p className="text-primary font-medium">{specialty}</p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {experience}
            </div>
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              {certification}
            </div>
          </div>
        </div>
      </div>
      
      <p className="text-muted-foreground text-sm leading-relaxed">
        {bio}
      </p>
      
      <div>
        <h4 className="font-semibold text-foreground mb-2">Achievements</h4>
        <ul className="space-y-1">
          {achievements.map((achievement, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
              <Award className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
              {achievement}
            </li>
          ))}
        </ul>
      </div>
      
      {social && (social.instagram || social.facebook) && (
        <div className="flex gap-2">
          {social.instagram && (
            <GlassButton size="sm" variant="outline" className="p-2">
              <Instagram className="w-4 h-4" />
            </GlassButton>
          )}
          {social.facebook && (
            <GlassButton size="sm" variant="outline" className="p-2">
              <Facebook className="w-4 h-4" />
            </GlassButton>
          )}
        </div>
      )}
    </GlassCard>
  );
}