import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlowingBorderProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'green' | 'blue';
}

const GlowingBorder = ({ children, className, glowColor = 'green' }: GlowingBorderProps) => {
  return (
    <div className={cn(
      "relative group",
      className
    )}>
      {/* Animated border gradient */}
      <div className={cn(
        "absolute -inset-[1px] rounded-lg opacity-75 blur-sm transition-all duration-500 group-hover:opacity-100 group-hover:blur",
        glowColor === 'green' 
          ? "bg-gradient-to-r from-primary via-secondary to-primary" 
          : "bg-gradient-to-r from-secondary via-primary to-secondary"
      )} 
      style={{ backgroundSize: '200% 200%', animation: 'border-flow 3s ease infinite' }}
      />
      
      {/* Content container */}
      <div className="relative bg-card rounded-lg">
        {children}
      </div>
    </div>
  );
};

export default GlowingBorder;
