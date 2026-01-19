'use client';

import { ReactNode } from 'react';
import { Check, Star } from 'lucide-react';
import { GlassCard } from './glass-card';
import { GlassButton } from './glass-button';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  currency: string;
  popular?: boolean;
  features: string[];
  benefits: string[];
  onPayment: (method: string) => void;
  className?: string;
}

export function PricingCard({
  name,
  duration,
  price,
  originalPrice,
  currency,
  popular = false,
  features,
  benefits,
  onPayment,
  className
}: PricingCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <GlassCard className={cn(
      'relative overflow-hidden',
      popular && 'border-primary/50 shadow-primary/20',
      className
    )}>
      {popular && (
        <div className="absolute -top-1 -right-1 z-10">
          <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Best Value
          </div>
        </div>
      )}
      
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-foreground">{name}</h3>
          <p className="text-muted-foreground">{duration}</p>
          
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2">
              {originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {currency} {originalPrice.toLocaleString('id-ID')}
                </span>
              )}
              <span className="text-4xl font-bold gradient-text">
                {currency} {price.toLocaleString('id-ID')}
              </span>
            </div>
            {discount > 0 && (
              <p className="text-sm text-primary font-medium">
                Save {discount}%
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-3">Features</h4>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3">Benefits</h4>
            <ul className="space-y-2">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <GlassButton 
            className="w-full neon glow text-white"
            onClick={() => onPayment('midtrans')}
          >
            Pay Now - Midtrans
          </GlassButton>
          
          <div className="grid grid-cols-2 gap-2">
            <GlassButton 
              variant="outline"
              size="sm"
              className="text-white"
              onClick={() => onPayment('xendit')}
            >
              Xendit
            </GlassButton>
            <GlassButton 
              variant="outline"
              size="sm"
              className="text-white"
              onClick={() => onPayment('stripe')}
            >
              Stripe
            </GlassButton>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <GlassButton 
              variant="outline"
              size="sm"
              className="text-white"
              onClick={() => onPayment('qris')}
            >
              QRIS
            </GlassButton>
            <GlassButton 
              variant="outline"
              size="sm"
              className="text-white"
              onClick={() => onPayment('whatsapp')}
            >
              WhatsApp
            </GlassButton>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}