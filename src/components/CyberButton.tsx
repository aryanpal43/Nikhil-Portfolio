import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CyberButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  href?: string;
}

const CyberButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  className,
  href
}: CyberButtonProps) => {
  const baseStyles = cn(
    "relative inline-flex items-center justify-center font-display font-semibold tracking-wider uppercase transition-all duration-300",
    "before:absolute before:inset-0 before:border before:transition-all before:duration-300",
    "after:absolute after:inset-0 after:opacity-0 after:transition-all after:duration-300",
    "hover:after:opacity-100 overflow-hidden group",
    {
      // Size variants
      'px-4 py-2 text-xs': size === 'sm',
      'px-6 py-3 text-sm': size === 'md',
      'px-8 py-4 text-base': size === 'lg',
      
      // Color variants
      'bg-primary text-primary-foreground before:border-primary hover:bg-primary/90 after:bg-primary/20': 
        variant === 'primary',
      'bg-secondary text-secondary-foreground before:border-secondary hover:bg-secondary/90 after:bg-secondary/20': 
        variant === 'secondary',
      'bg-transparent text-primary before:border-primary/50 hover:before:border-primary hover:bg-primary/10': 
        variant === 'outline',
    },
    className
  );

  // Glitch effect spans
  const glitchEffect = (
    <>
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseStyles}>
        {glitchEffect}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles}>
      {glitchEffect}
    </button>
  );
};

export default CyberButton;
